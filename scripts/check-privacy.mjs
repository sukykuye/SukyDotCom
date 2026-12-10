import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { extname } from "node:path";

const files = execFileSync(
  "git",
  ["ls-files", "--cached", "--others", "--exclude-standard"],
  { encoding: "utf8" },
)
  .split("\n")
  .filter(Boolean);

const textExtensions = new Set([
  ".astro",
  ".md",
  ".mdx",
  ".mjs",
  ".js",
  ".ts",
  ".json",
  ".css",
  ".html",
  ".yml",
  ".yaml",
  ".txt",
  ".svg",
]);
const imageExtensions = new Set([".jpg", ".jpeg", ".tif", ".tiff", ".heic"]);
const skipped = new Set(["package-lock.json", "LICENSE"]);

const email = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const phone =
  /(?<![\d.])(?:\+?1[\s.-]?)?\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}(?!\d)/g;

const problems = [];

const hasGpsTag = (bytes) => {
  const exif = bytes.indexOf(Buffer.from("Exif\0\0"));
  if (exif === -1) return false;
  const segment = bytes.subarray(exif, exif + 65536);
  return (
    segment.includes(Buffer.from([0x88, 0x25])) ||
    segment.includes(Buffer.from([0x25, 0x88]))
  );
};

for (const file of files) {
  if (skipped.has(file)) continue;
  const extension = extname(file).toLowerCase();
  if (imageExtensions.has(extension)) {
    if (hasGpsTag(readFileSync(file)))
      problems.push(`${file}: photo has location (GPS) data`);
    continue;
  }
  if (!textExtensions.has(extension)) continue;
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, index) => {
    for (const match of line.match(email) ?? []) {
      problems.push(`${file}:${index + 1}: email address "${match}"`);
    }
    for (const match of line.match(phone) ?? []) {
      problems.push(`${file}:${index + 1}: possible phone number "${match}"`);
    }
  });
}

if (problems.length > 0) {
  console.error("Privacy check failed:\n" + problems.join("\n"));
  process.exit(1);
}
console.log(`Privacy check passed (${files.length} files).`);
