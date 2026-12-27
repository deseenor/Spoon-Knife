# Graph Report - Spoon-Knife  (2026-12-27)

## Corpus Check
- 3 files · ~801 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 90 nodes · 118 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 88% EXTRACTED · 12% INFERRED · 0% AMBIGUOUS · INFERRED: 14 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Firecrawl Scraper & Repo README
- Obsidian Plugin Dependencies
- TypeScript Compiler Config
- Vault Install Script
- Plugin Manifest & Version Check
- Plugin Build & Installation
- Sample Plugin Code
- Forking Demo Page

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 13 edges
2. `Vault plugin installation` - 8 edges
3. `Name and version consistency check` - 7 edges
4. `install:vault` - 5 edges
5. `firecrawl` - 4 edges
6. `Firecrawl URL scraping` - 4 edges
7. `Forking` - 4 edges
8. `scripts` - 4 edges
9. `build` - 4 edges
10. `main.js build artifact` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Vault plugin installation` --references--> `id`  [INFERRED]
  obsidian-plugin/README.md → obsidian-plugin/manifest.json
- `Name and version consistency check` --references--> `version`  [INFERRED]
  obsidian-plugin/README.md → obsidian-plugin/manifest.json
- `Name and version consistency check` --references--> `version`  [INFERRED]
  obsidian-plugin/README.md → obsidian-plugin/package.json
- `README.md (obsidian-plugin)` --references--> `dev`  [EXTRACTED]
  obsidian-plugin/README.md → obsidian-plugin/package.json
- `Firecrawl URL scraping` --references--> `scrape`  [EXTRACTED]
  README.md → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Obsidian Plugin Build Pipeline** — obsidian_plugin_package_scripts_build, obsidian_plugin_esbuild_config, obsidian_plugin_main, obsidian_plugin_readme_main_js [INFERRED 0.95]

## Communities (8 total, 1 thin omitted)

### Community 0 - "Firecrawl Scraper & Repo README"
Cohesion: 0.13
Nodes (17): firecrawl, dependencies, firecrawl@^4.30.0, description, main, name, private, scripts (+9 more)

### Community 1 - "Obsidian Plugin Dependencies"
Cohesion: 0.15
Nodes (15): description, devDependencies, builtin-modules@^3.3.0, esbuild@^0.21.0, obsidian@^1.5.0, @types/node@^20.0.0, typescript@^5.4.0, main (+7 more)

### Community 2 - "TypeScript Compiler Config"
Cohesion: 0.13
Nodes (14): compilerOptions, allowJs, baseUrl, importHelpers, inlineSourceMap, inlineSources, isolatedModules, lib (+6 more)

### Community 3 - "Vault Install Script"
Cohesion: 0.20
Nodes (3): pluginDir, target, vault

### Community 4 - "Plugin Manifest & Version Check"
Cohesion: 0.22
Nodes (9): author, description, id, isDesktopOnly, minAppVersion, name, version, version (+1 more)

### Community 5 - "Plugin Build & Installation"
Cohesion: 0.50
Nodes (8): scripts, build, dev, install:vault, README.md (obsidian-plugin), main.js build artifact, OBSIDIAN_VAULT, Vault plugin installation

### Community 7 - "Forking Demo Page"
Cohesion: 0.67
Nodes (3): "Fork me? Fork you, @octocat!", #octocat image (forkit.gif), styles.css

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Name and version consistency check` connect `Plugin Manifest & Version Check` to `Obsidian Plugin Dependencies`, `Vault Install Script`, `Plugin Build & Installation`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Vault plugin installation` (e.g. with `install-vault.mjs` and `id`) actually correct?**
  _`Vault plugin installation` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `Firecrawl Scraper & Repo README` be split into smaller, more focused modules?**
  _Cohesion score 0.13157894736842105 - nodes in this community are weakly interconnected._
- **Why does `Vault plugin installation` connect `Plugin Build & Installation` to `Vault Install Script`, `Plugin Manifest & Version Check`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `Name and version consistency check` (e.g. with `install-vault.mjs` and `version`) actually correct?**
  _`Name and version consistency check` has 3 INFERRED edges - model-reasoned connections that need verification._
- **Should `TypeScript Compiler Config` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `README.md (obsidian-plugin)` connect `Plugin Build & Installation` to `Plugin Manifest & Version Check`, `Sample Plugin Code`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._