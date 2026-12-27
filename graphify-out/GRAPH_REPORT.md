# Graph Report - Spoon-Knife  (2026-12-27)

## Corpus Check
- Corpus is ~588 words - fits in a single context window. You may not need a graph.

## Summary
- 77 nodes · 93 edges · 7 communities (6 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Obsidian Plugin Dependencies
- Firecrawl Scraper
- TypeScript Compiler Config
- Plugin Manifest & Installation
- Forking Demo Page
- Plugin Build Pipeline
- Sample Plugin Code

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 13 edges
2. `firecrawl` - 4 edges
3. `Forking` - 4 edges
4. `Firecrawl URL scraping` - 4 edges
5. `main.js build artifact` - 4 edges
6. `Vault plugin installation` - 4 edges
7. `SpoonKnifeSamplePlugin` - 3 edges
8. `scripts` - 3 edges
9. `build` - 3 edges
10. `builtin-modules` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Vault plugin installation` --references--> `id`  [INFERRED]
  obsidian-plugin/README.md → obsidian-plugin/manifest.json
- `README.md (obsidian-plugin)` --references--> `dev`  [EXTRACTED]
  obsidian-plugin/README.md → obsidian-plugin/package.json
- `build` --conceptually_related_to--> `main.js build artifact`  [EXTRACTED]
  obsidian-plugin/package.json → obsidian-plugin/README.md
- `README.md (obsidian-plugin)` --references--> `build`  [EXTRACTED]
  obsidian-plugin/README.md → obsidian-plugin/package.json
- `Firecrawl URL scraping` --references--> `scrape`  [EXTRACTED]
  README.md → package.json

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Obsidian Plugin Build Pipeline** — obsidian_plugin_package_scripts_build, obsidian_plugin_esbuild_config, obsidian_plugin_main, obsidian_plugin_readme_main_js [INFERRED 0.95]

## Communities (7 total, 1 thin omitted)

### Community 0 - "Obsidian Plugin Dependencies"
Cohesion: 0.15
Nodes (16): description, devDependencies, builtin-modules@^3.3.0, esbuild@^0.21.0, obsidian@^1.5.0, @types/node@^20.0.0, typescript@^5.4.0, main (+8 more)

### Community 1 - "Firecrawl Scraper"
Cohesion: 0.15
Nodes (14): firecrawl, dependencies, firecrawl@^4.30.0, description, main, name, private, scripts (+6 more)

### Community 2 - "TypeScript Compiler Config"
Cohesion: 0.13
Nodes (14): compilerOptions, allowJs, baseUrl, importHelpers, inlineSourceMap, inlineSources, isolatedModules, lib (+6 more)

### Community 3 - "Plugin Manifest & Installation"
Cohesion: 0.25
Nodes (8): author, description, id, isDesktopOnly, minAppVersion, name, version, Vault plugin installation

### Community 4 - "Forking Demo Page"
Cohesion: 0.36
Nodes (6): "Fork me? Fork you, @octocat!", #octocat image (forkit.gif), Forking, Forking Projects guide, Pull Request, styles.css

### Community 5 - "Plugin Build Pipeline"
Cohesion: 0.38
Nodes (5): scripts, build, dev, README.md (obsidian-plugin), main.js build artifact

## Knowledge Gaps
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Vault plugin installation` connect `Plugin Manifest & Installation` to `Plugin Build Pipeline`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `TypeScript Compiler Config` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `main.js build artifact` connect `Plugin Build Pipeline` to `Plugin Manifest & Installation`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `README.md (obsidian-plugin)` connect `Plugin Build Pipeline` to `Plugin Manifest & Installation`, `Sample Plugin Code`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._