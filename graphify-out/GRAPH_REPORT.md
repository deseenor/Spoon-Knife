# Graph Report - Spoon-Knife  (2026-12-27)

## Corpus Check
- 12 files · ~912 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 3)

## Summary
- 79 nodes · 81 edges · 8 communities (7 shown, 1 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.9)
- Token cost: 84,305 input · 0 output

## Graph Freshness
- Built from commit: `2aade12e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Plugin Build Dependencies
- TypeScript Compiler Config
- Firecrawl Scraper Setup
- Obsidian Plugin Manifest
- Spoon-Knife Fork Demo
- Plugin Lifecycle Hooks
- Plugin Build Scripts
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 13 edges
2. `Spoon-Knife Sample Plugin` - 5 edges
3. `Spoon-Knife (repository)` - 4 edges
4. `SpoonKnifeSamplePlugin` - 3 edges
5. `builtin-modules` - 3 edges
6. `esbuild` - 3 edges
7. `firecrawl` - 3 edges
8. `obsidian` - 3 edges
9. `scripts` - 3 edges
10. `Spoon-Knife (page title)` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Spoon-Knife Sample Plugin` --conceptually_related_to--> `Spoon-Knife (repository)`  [INFERRED]
  obsidian-plugin/README.md → README.md
- `Spoon-Knife (page title)` --conceptually_related_to--> `Spoon-Knife (repository)`  [INFERRED]
  index.html → README.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared 'Spoon-Knife' project identity across files** — readme_spoon_knife, index_spoon_knife, obsidian_plugin_readme_spoon_knife_sample_plugin [INFERRED 0.75]

## Communities (8 total, 1 thin omitted)

### Community 0 - "Plugin Build Dependencies"
Cohesion: 0.15
Nodes (14): description, devDependencies, builtin-modules@^3.3.0, esbuild@^0.21.0, @types/node@^20.0.0, typescript@^5.4.0, main, name (+6 more)

### Community 1 - "TypeScript Compiler Config"
Cohesion: 0.13
Nodes (14): compilerOptions, allowJs, baseUrl, importHelpers, inlineSourceMap, inlineSources, isolatedModules, lib (+6 more)

### Community 2 - "Firecrawl Scraper Setup"
Cohesion: 0.15
Nodes (12): firecrawl, dependencies, firecrawl@^4.30.0, description, main, name, private, scripts (+4 more)

### Community 3 - "Obsidian Plugin Manifest"
Cohesion: 0.25
Nodes (7): author, description, id, isDesktopOnly, minAppVersion, name, version

### Community 4 - "Spoon-Knife Fork Demo"
Cohesion: 0.14
Nodes (13): forkit.gif, @octocat, Spoon-Knife (page title), styles.css, "Hello" notice command, main.js, Obsidian, Spoon-Knife Sample Plugin (+5 more)

### Community 5 - "Plugin Lifecycle Hooks"
Cohesion: 0.33
Nodes (3): SpoonKnifeSamplePlugin, obsidian@^1.5.0, obsidian

### Community 6 - "Plugin Build Scripts"
Cohesion: 0.67
Nodes (3): scripts, build, dev

## Knowledge Gaps
- **8 isolated node(s):** `"Hello" notice command`, `main.js`, `Obsidian`, `styles.css`, `@octocat` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 48 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Spoon-Knife Sample Plugin` connect `Spoon-Knife Fork Demo` to `Obsidian Plugin Manifest`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `Spoon-Knife (repository)` (e.g. with `Spoon-Knife (page title)` and `Spoon-Knife Sample Plugin`) actually correct?**
  _`Spoon-Knife (repository)` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `"Hello" notice command`, `main.js`, `Obsidian` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TypeScript Compiler Config` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `obsidian` connect `Plugin Lifecycle Hooks` to `Plugin Build Dependencies`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Should `Spoon-Knife Fork Demo` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._