# Changelog

## [1.0.6] - 2026-12-05
### Fixed
- `VECTORCRAFT_DIR` naming a folder called like the app (e.g. `D:\Tools\VectorCraft`) was taken for the macOS executable and
  the folder above it was searched, so `vectorcraft-cli` was not found. Now that only happens when the folder does not
  hold the CLI.
### Added
- VectorCraft is also found in `C:\Program Files\ArtCraft\VectorCraft`, where the ArtCraft Launcher installs the Craft apps.
### Verified
- Windows 11: unit tests (new install-detection tests fail on 1.0.5) and every end-to-end check pass.

## [1.0.5] - 2026-10-13
### Added
- DeepSeek Harness: the plugin folder in the Craft Bridges marketplace is also a Harness bundle (`cordis.patch.yml`
  inserting Harness's own MCP client, `@deepseek-ai/dsh-mcp-client`, over stdio with a 1-hour tool timeout).
  Install it with `github:jhonsu01/craft-marketplace#path:/plugins/vectorcraft-mcp-server` in *Plugins → Add plugin*.
- Server instructions: when the app has a tool that delivers files (`present` in Harness), also call it with the
  output files, so they appear as cards that open in the app.
### Verified
- DeepSeek Harness 0.2.0-rc.2 on Windows 11: installed from GitHub, tools listed as `mcp__<server>__<tool>`, outputs
  shown as cards that open in Harness's viewer. Windows 11 and Debian 12 end-to-end checks pass.

## [1.0.4] - 2026-10-13
### Added
- Every result that names output files now carries `files_markdown`: ready-made links (percent-encoded `file:///`
  URLs) to each file and folder written, and the server instructions ask the assistant to show them as given. Paths
  with spaces, accents or parentheses no longer break the links, so agent apps (Codex, SunsamCode, Claude...) can
  open every output from the chat, also when a tool writes many files.
### Verified
- Windows 11 and Debian 12 (Docker): 20/20 end-to-end checks each (new: every `files_markdown` link is a valid
  `file:///` URL to an existing output); the `.mcpb` and the Codex plugin tested unpacked.

## [1.0.3] - 2026-10-10
### Added
- Codex (OpenAI) plugin: each release also ships `vectorcraft-mcp-server-<version>-codex.zip` with
  `.codex-plugin/plugin.json` and `.mcp.json` (a local stdio server, `node ./dist/bundle.cjs`), built by
  `npm run pack:codex` from the same bundle and manifest as the `.mcpb`. The plugin is also listed in the
  [Craft Bridges](https://github.com/jhonsu01/craft-marketplace) Codex marketplace, which delivers updates.
- No changes to the tools.
### Verified
- Windows 11 and Debian 12 (Docker): all end-to-end checks pass; the `.mcpb` and the Codex plugin tested
  unpacked; the plugin installed from the marketplace with the Codex CLI and a tool call answered.

## [1.0.2] - 2026-10-09
### Fixed
- Chart series and category names with commas. VectorCraft's own CSV reader splits on every comma, even inside
  quotes, so `,"Costs, net",Sales` became three series ("Costs", "net", "Sales") and the 1.0.1 note below about
  quotes did not hold. The connector now parses the chart CSV itself (quotes and `""` escapes honoured, blank
  values as 0, a clear error for non-numbers) and gives the engine plain series / categories / rows arrays, which it
  keeps intact.
### Added
- Chart data can also be given without CSV: `series`, `categories` and `rows` (one array of values per category).
### Verified
- Windows 11 and Debian 12 (Docker): 19/19 end-to-end checks each (new: names with commas, from quoted CSV and
  from arrays, keep their names and colours).

## [1.0.1] - 2026-10-09
### Added
- Chart colours in `create_design` and `edit_vector` (`add`): `colors` gives one colour per series in the order of
  the CSV header (bars, slices, lines, areas and their legend swatches), `text_color` colours the axes, tick and
  category labels and the legend text, so charts read well on dark backgrounds. Works for column, bar, stacked,
  line, area, pie, scatter and radar charts; each series is recoloured inside its own group, so the first series'
  black never touches the labels.
- CSV series names honour quotes (`,"Costs, net",Sales`) — only in the connector's own colour mapping; the engine
  still split them, fixed in 1.0.2.
### Verified
- Windows 11 and Debian 12 (Docker): 18/18 end-to-end checks each (new: per-series chart colours on a dark background).

## [1.0.0] - 2026-10-09
### Added
- MCP server on VectorCraft's own engine (`vectorcraft-cli mcp --headless`): one private, headless engine per
  job, so it never edits a VectorCraft window that is open; calls sent one at a time so object ids carry over.
- 10 tools: `vectorize_image` (Image Trace with presets or mode / colours / threshold / paths / corners / noise /
  transparent background, single image or folder), `convert_vector` (20 readable and 19 writable formats, several
  at once, one file per artboard), `create_design` (background, shapes, SVG paths, text, placed images, charts,
  fill / stroke / opacity, live effects), `edit_vector` (recolor, reduce colours, transform, effects, text to
  outlines, add elements, fit artboard, metadata, list colours), `render_preview`, `get_vector_info`,
  `list_vector_catalog` (685 commands, 51 effects, trace and document presets), `run_vector_commands` (any engine
  tool, `$steps` references, headless or live), `open_in_vectorcraft`, `get_vectorcraft_status`.
- Windows, macOS and Linux install detection (Program Files, deb/rpm in /usr/bin, tar.gz in /opt/vectorcraft/bin,
  VectorCraft.app plus the CLI zip, PATH); `VECTORCRAFT_DIR`, `VECTORCRAFT_CLI`, `VECTORCRAFT_APP`,
  `VECTORCRAFT_CONTROL_PORT` settings.
- Input schemas use plain arrays only (no JSON Schema tuples).
- README in 9 languages.
### Verified
- Windows 11 and Debian 12 (Docker, headless, VectorCraft 0.7.0 tar.gz): 17/17 end-to-end checks each.
  macOS is supported by the same code paths but not yet tested on a Mac.
