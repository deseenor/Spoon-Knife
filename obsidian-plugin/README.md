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

## Release a new version

```bash
npm version patch   # or minor, major, 1.2.3
```

Updates `package.json` and `package-lock.json`, and the `version` script copies the
new version into `manifest.json`. npm does not commit or tag here, because the plugin
is in a subfolder of the Git repository, so commit the three files yourself.
