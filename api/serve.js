const fs = require("fs");
const path = require("path");

// All served files live here. Anything outside this folder must never be readable.
const TEXT_DIR = path.join(process.cwd(), "text");

/**
 * Resolve a request slug to a file inside TEXT_DIR.
 *
 * A slug may omit the extension ("example") or include it ("example.md").
 * When omitted, the first file whose name (without extension) matches wins.
 *
 * Returns the absolute file path, or null if nothing matches.
 */
function resolveFile(slug) {
  // Strip any leading/trailing slashes so "/example/" behaves like "example".
  const cleanSlug = slug.replace(/^\/+|\/+$/g, "");

  // Reject path traversal and nested paths — we only serve flat files in text/.
  if (cleanSlug === "" || cleanSlug.includes("/") || cleanSlug.includes("..")) {
    return null;
  }

  const files = fs.readdirSync(TEXT_DIR);

  // Exact filename match first (handles "example.md" requested directly).
  if (files.includes(cleanSlug)) {
    return path.join(TEXT_DIR, cleanSlug);
  }

  // Otherwise match on the base name, ignoring extension ("example" -> "example.txt").
  const match = files.find((name) => name.slice(0, name.lastIndexOf(".")) === cleanSlug);
  return match ? path.join(TEXT_DIR, match) : null;
}

module.exports = (req, res) => {
  const slug = req.query.slug || "";
  const filePath = resolveFile(slug);

  if (!filePath) {
    res.status(404).type("text/plain").send("Not found");
    return;
  }

  try {
    const content = fs.readFileSync(filePath, "utf8");
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.status(200).send(content);
  } catch (err) {
    res.status(500).type("text/plain").send(`Failed to read file: ${err.message}`);
  }
};
