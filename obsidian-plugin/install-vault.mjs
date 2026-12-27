import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const pluginDir = path.dirname(fileURLToPath(import.meta.url));

function fail(message) {
  console.error(message);
  process.exit(1);
}

async function readJson(file) {
  return JSON.parse(await readFile(path.join(pluginDir, file), "utf8"));
}

const vaultArg = process.argv[2] ?? process.env.OBSIDIAN_VAULT;
if (!vaultArg) {
  fail("Usage: npm run install:vault -- <vault> (or set OBSIDIAN_VAULT)");
}

const manifest = await readJson("manifest.json");
const pkg = await readJson("package.json");
if (manifest.id !== pkg.name) {
  fail(`Name mismatch: manifest.json id "${manifest.id}", package.json name "${pkg.name}".`);
}
if (manifest.version !== pkg.version) {
  fail(`Version mismatch: manifest.json ${manifest.version}, package.json ${pkg.version}.`);
}

// npm runs scripts in the package directory; INIT_CWD is where the user called it.
const vault = path.resolve(process.env.INIT_CWD ?? process.cwd(), vaultArg);
const config = await stat(path.join(vault, ".obsidian")).catch(() => null);
if (!config?.isDirectory()) {
  fail(`Not an Obsidian vault (no .obsidian folder): ${vault}`);
}

const target = path.join(vault, ".obsidian", "plugins", manifest.id);
await mkdir(target, { recursive: true });
for (const file of ["manifest.json", "main.js"]) {
  await copyFile(path.join(pluginDir, file), path.join(target, file));
}
console.log(`Installed ${manifest.id} ${manifest.version} to ${target}`);
