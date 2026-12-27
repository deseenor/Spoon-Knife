# Spoon-Knife Sample Plugin

A minimal Obsidian plugin scaffold. Adds a command that shows a "Hello" notice.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Produces `main.js`.

## Install into a vault

```bash
npm run install:vault -- /path/to/vault
```

Builds the plugin, checks that name and version match in `manifest.json` and
`package.json`, and copies `manifest.json` and `main.js` into
`<vault>/.obsidian/plugins/spoon-knife-sample-plugin/`. The vault path can also be
set with the `OBSIDIAN_VAULT` environment variable. Then enable the plugin in Obsidian.
