import { readFile, writeFile } from "node:fs/promises";

// Run by `npm version` after it has updated package.json.
const manifestUrl = new URL("manifest.json", import.meta.url);
const { version } = JSON.parse(await readFile(new URL("package.json", import.meta.url), "utf8"));
const manifest = JSON.parse(await readFile(manifestUrl, "utf8"));

manifest.version = version;
await writeFile(manifestUrl, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`manifest.json set to ${version}`);
