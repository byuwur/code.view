# CODE.view

<!--
  File: README.md
  Desc: Introduces CODE.view and documents its usage and setup.
  Deps: None.
  Copyright (c) 2026 Andrés Trujillo [Mateus] byUwUr
-->

Show source code with syntax highlighting, line numbers and wrapping.

[Live playground](https://code.byuwur.co/) · [HTML quick start](#quick-start) · [npm and frameworks](#npm-and-frameworks)

![CODE.view preview](prev.jpg)

## Index

1. [Quick start](#quick-start)
2. [Try it](#try-it)
3. [Downloads](#downloads)
4. [API and options](#api-and-options)
5. [Themes](#themes)
6. [Checks and releases](#checks-and-releases)
7. [Related projects](#related-projects)
8. [License](#license)

## Quick start

### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/html5/html5-original.svg" width="18" alt="" /> HTML

```html
<link href="https://cdn.jsdelivr.net/gh/byuwur/code.view@latest/code.min.css" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/gh/byuwur/code.view@latest/code.min.js" defer></script>
<div id="viewer" data-theme="light"></div>
<script>
  document.addEventListener("DOMContentLoaded", () => {
    byCODEviewer(document.getElementById("viewer"), 'const greeting = "Hello";', {
      language: "javascript",
      lineNumbers: true,
      wordWrap: true
    });
  });
</script>
```

Pin a published tag in place of `@latest` for a fixed version.

### Offline use and Content Security Policy

The renderer loads no remote scripts, fonts, or styles. Local library files work without a CDN, including in a `file://` host. Host optional `code.themes.css` locally for extra palettes. The online playground and exported CDN starter still require internet access; a local starter requires all referenced files beside it. Playground fetches and clipboard permissions remain subject to browser restrictions.

Allow the script and style origins in your CSP. Authorize inline initialization and custom theme CSS separately, or move them into local files. The controls use static HTML templates and do not support enforced Trusted Types.

### npm and frameworks

Use plain JavaScript, a web component or an adapter for React, Vue, Svelte, Angular or Solid.

```sh
npm install @byuwur/code.view
```

The examples import the base stylesheet. Add `@byuwur/code.view/themes.css` for optional palettes. The package uses modern ES modules with top-level await. Mount it on the client. The browser uses the first loaded copy of this library’s classic global.

| Entry                                 | Verified consumer versions                                               |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Vanilla JS and native custom elements | Modern browsers with ES modules and top-level await. No framework peer.  |
| React                                 | 16.8.0 through 19.x (hooks)                                              |
| Vue                                   | 2.7.16, or 3.0.3 through 3.x (component instance exposure)               |
| Svelte                                | 5.59.0 through 5.x (component source and compiled client/server entries) |
| Solid                                 | 1.5.0 through 1.x (typed package exports)                                |
| Angular core                          | 21.2.26 through 22.x (partially compiled with Angular 21.2.26)           |

Optional peers use minimum versions only. Check the table for Vue 3 compatibility. Solid 2.0.5 lacks the required exports. TypeScript consumers need a resolver that understands package exports and `.d.mts`. The early React, Vue and Solid boundaries were checked with TypeScript 4.7.4 and NodeNext resolution. Preact/compat, Next.js, Nuxt, SvelteKit and Astro are application recipes.

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg" width="18" alt="" /> Vanilla JS</summary>

`src/main.js`

```javascript
import { createInstance } from "@byuwur/code.view";
import "@byuwur/code.view/style.css";

const host = document.createElement("div");
document.body.append(host);
const view = createInstance(host, "const count = 1;");
await view.ready;
// Call view.update(value, options) for changes and view.destroy() on unmount.
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/react/react-original.svg" width="18" alt="" /> React</summary>

`src/App.jsx`

```jsx
import React from "react";
import CODEview from "@byuwur/code.view/react";
import "@byuwur/code.view/style.css";

export default function App() {
  const value = "const count = 1;";
  return <CODEview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/angular/angular-original.svg" width="18" alt="" /> Angular</summary>

`src/main.ts`

```typescript
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import CODEview from "@byuwur/code.view/angular";
import "@byuwur/code.view/style.css";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [CODEview],
  template: '<CODEview [value]="value" />'
})
class App {
  value = "const count = 1;";
}

bootstrapApplication(App).catch(console.error);
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/vuejs/vuejs-original.svg" width="18" alt="" /> Vue</summary>

`src/App.vue`

```vue
<script setup>
import CODEview from "@byuwur/code.view/vue";
import "@byuwur/code.view/style.css";

const value = "const count = 1;";
</script>

<template>
  <CODEview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/svelte/svelte-original.svg" width="18" alt="" /> Svelte</summary>

`src/App.svelte`

```svelte
<script>
  import CODEview from "@byuwur/code.view/svelte";
  import "@byuwur/code.view/style.css";

  const value = "const count = 1;";
</script>

<CODEview {value} />
```

</details>

<details>
<summary><img src="https://github.com/solidjs.png?size=48" width="18" alt="" /> Solid</summary>

`src/App.jsx`

```jsx
import CODEview from "@byuwur/code.view/solid";
import "@byuwur/code.view/style.css";

export default function App() {
  const value = "const count = 1;";
  return <CODEview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/preactjs/preact-www@f934b07c6929c03bc72701a9c141afdacfed481e/src/assets/app-icon.png" width="18" alt="" /> Preact</summary>

Use a Preact project with `@preact/preset-vite`, which aliases React to `preact/compat`.

`src/app.jsx`

```jsx
import React from "react";
import CODEview from "@byuwur/code.view/react";
import "@byuwur/code.view/style.css";

export function App() {
  const value = "const count = 1;";
  return <CODEview value={value} />;
}

export default App;
```

</details>

<details>
<summary><img src="https://assets.vercel.com/image/upload/v1662130559/nextjs/Icon_dark_background.png" width="18" alt="" /> Next.js</summary>

`app/page.jsx`

```jsx
"use client";

import React from "react";
import CODEview from "@byuwur/code.view/react";
import "@byuwur/code.view/style.css";

export default function App() {
  const value = "const count = 1;";
  return <CODEview value={value} />;
}
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/nuxt/nuxt.com@1f83e35d457732b156cc3be1a6f0c726c1496220/public/icon.png" width="18" alt="" /> Nuxt</summary>

`app/app.vue`

```vue
<script setup>
import CODEview from "@byuwur/code.view/vue";
import "@byuwur/code.view/style.css";

const value = "const count = 1;";
</script>

<template>
  <CODEview :value="value" />
</template>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/sveltejs/svelte.dev@7fb7bc77f670eab419ca992eccc2b8d7b01138f6/apps/svelte.dev/static/favicon.png" width="18" alt="" /> SvelteKit</summary>

`src/routes/+page.svelte`

```svelte
<script>
  import CODEview from "@byuwur/code.view/svelte";
  import "@byuwur/code.view/style.css";

  const value = "const count = 1;";
</script>

<CODEview {value} />
```

</details>

<details>
<summary><img src="https://github.com/withastro.png?size=48" width="18" alt="" /> Astro</summary>

`src/pages/index.astro`

```astro
---
import { CODEview } from "@byuwur/code.view/element";
import "@byuwur/code.view/style.css";
---

<CODEview value={"const count = 1;"} />
<script>
  import { defineElement } from "@byuwur/code.view/element";
  defineElement();
</script>
```

</details>

<details>
<summary><img src="https://cdn.jsdelivr.net/gh/webcomponents/webcomponents-icons@9e5e637a1951c1e27dd06ca7076fb28ced4e8f77/logo/logo_48x48.png" width="18" alt="" /> Web Components</summary>

The native HTML tag is `<by-code-view>`. `defineElement()` registers it and returns its constructor.

`src/main.js`

```javascript
import { defineElement } from "@byuwur/code.view/element";
import "@byuwur/code.view/style.css";

const CODEview = defineElement();
const element = new CODEview();
element.value = "const count = 1;";
document.body.append(element);
```

</details>

## Try it

[Playground](https://code.byuwur.co/)

The library contains no tracking. The [privacy policy](https://byuwur.co/privacy/dotview) and [cookie policy](https://byuwur.co/cookies/dotview) apply only to the hosted landing page and playground.

Open [index.html](index.html) locally. Its host assets use the network. Exported starters use the default settings. The playground accepts local files up to 6 MiB.

## Downloads

[ZIP](https://github.com/byuwur/code.view/releases/latest/download/code.view.zip) · [Minified ZIP](https://github.com/byuwur/code.view/releases/latest/download/code.view.minified.zip)

## API and options

1. [API](#api)
2. [Code options](#code-options)
3. [Supported languages](#supported-languages)
4. [Stateful highlighting architecture](#stateful-highlighting-architecture)
5. [Limits and known gaps](#limits-and-known-gaps)
6. [Optional Markdown integration contract](#optional-markdown-integration-contract)
7. [Shared controls and lifecycle](#shared-controls-and-lifecycle)

### API

`byCODEviewer(element, source?, options?)` accepts source text, a URL string, or a `{ url }` reference. Omitted input uses the target's text. Invalid source/target types throw `TypeError`. Empty input displays one line; unsupported languages use plain text. Display splits LF/CRLF lines, while Copy preserves the source, including CR characters and final newlines. Size/token-limit errors display a message and resolve `ready` false.

Relative URLs resolve against the page. A source string beginning with `https://`, `http://`, `/`, `./`, or `../` and containing no whitespace loads a file. Use `{ url: "example.js" }` for a bare filename. To display a URL string literally, pass `{ sourceType: "text" }` in the options.

```javascript
const viewer = byCODEviewer(document.getElementById("viewer"), "./examples/hello.js", { language: "javascript" });
await viewer.ready;
```

The viewer fetches the file once and reuses its text when options change. HTTP and network errors appear in the viewer and resolve `ready` to `false`. Replacing or destroying the viewer cancels a pending fetch. Cross-origin files require CORS, and the page's `connect-src` policy must allow the source origin. Remote files are limited to 6 MiB each.

`byCODEviewer.highlight(source, language = "plain", options = {})` synchronously returns a `DocumentFragment` with one `.byCODEhighlight` wrapper. Its textContent exactly preserves the source, including whitespace and CRLF. It creates no controls, changes no caller DOM, and never evaluates input.

`byCODEviewer.tokenize(source, language = "plain")` returns a lazy iterator of `{ type, text }` tokens using the same scanner. Joining their text reproduces the source exactly. Editors can consume it in short slices without creating a viewer or DOM. Validation and token-limit errors occur during iteration; the same highlighting limits apply.

```javascript
const tokens = byCODEviewer.tokenize("const answer = 42;\r\n", "js");
const original = [...tokens].map((token) => token.text).join("");
// Consuming all tokens here is synchronous; editors can iterate in scheduled slices.
```

Load `code.css` to style fragments, even without a viewer instance. Unthemed fragments inherit `--by-code-*` colors from any container; missing colors use GitHub Light.

Pass `{ theme: "dark", palette: "github" }` as the third argument to set the fragment's mode and palette, including unclassified text. Both options follow the viewer's validation rules. Omit them to inherit the host's colors.

You can also use `.light` / `.dark` with a named `data-theme` on the returned wrapper. The `data-theme="light"` / `"dark"` aliases remain supported. Explicit themes override inherited colors.

Pass `{ lineNumbers: true, statusBar: true }` as the third argument for a compact framed block. Both options default to `false` and work independently. Line numbers and status are presentation labels; `textContent` still preserves the exact source, including final newlines. Set `highlighting: false` to keep the language label without coloring tokens. The block creates no viewer instance, toolbar, or asynchronous lifecycle.

Invalid source/size throws `TypeError`/`RangeError` before returning a fragment. Unsupported languages use plain text.

```javascript
const code = document.querySelector("pre code");
const fragment = byCODEviewer.highlight(code.textContent, "javascript", { theme: "dark" });
code.replaceChildren(fragment);
```

`byCODEviewer.languages` is the frozen array of 80 canonical language names. Names and aliases are case-insensitive; surrounding whitespace is ignored. There is no automatic language detection. All languages are built in: no extra script, network lookup, or grammar dependency is needed.

The playground includes a source sample for every language, using the same canonical names as the viewer's language selector. Selecting a sample never executes its code.

### Code options

| Option           | Default   | Behavior                                                                    |
| ---------------- | --------- | --------------------------------------------------------------------------- |
| `language`       | `"plain"` | Canonical name or alias from the tables below. Unsupported names use plain. |
| `languageSelect` | `false`   | Show a language selector. Changing it supersedes unfinished rendering.      |
| `lineNumbers`    | `true`    | Show a separate, non-copying line-number gutter.                            |
| `wordWrap`       | `true`    | Wrap long lines; `false` keeps horizontal scrolling inside the viewer.      |

### Supported languages

| Family | Canonical languages |
| --- | --- |
| Web | HTML + CSS + JavaScript (`html`), JavaScript (`javascript`), TypeScript (`typescript`), JSX (`jsx`), TSX (`tsx`), CSS (`css`), SCSS (`scss`), Less (`less`), PHP + HTML (`php`) |
| Data | XML (`xml`), JSON (`json`), JSON with comments (`jsonc`), JSON5 (`json5`), YAML (`yaml`), SQL (`sql`), GraphQL (`graphql`), Protocol Buffers (`protobuf`) |
| Scripting | Python (`python`), Ruby (`ruby`), Perl (`perl`), Lua (`lua`) |
| Shell & build | Bash (`bash`), PowerShell (`powershell`), Windows Batch (`batch`), AWK (`awk`), Dockerfile (`dockerfile`), Makefile (`makefile`), CMake (`cmake`) |
| Systems | C (`c`), C++ (`cpp`), Go (`go`), Rust (`rust`), Zig (`zig`), D (`d`), Nim (`nim`), Solidity (`solidity`), Assembly (x86) (`assembly`), V (`v`), Odin (`odin`) |
| Application languages | C# (`csharp`), Java (`java`), Kotlin (`kotlin`), Scala (`scala`), Swift (`swift`), Objective-C (`objectivec`), Dart (`dart`), Groovy (`groovy`), Crystal (`crystal`), GDScript (`gdscript`), GameMaker Language (`gml`) |
| Scientific | R (`r`), Julia (`julia`), MATLAB (`matlab`), Fortran (`fortran`) |
| Functional | Haskell (`haskell`), Elixir (`elixir`), Erlang (`erlang`), F# (`fsharp`), OCaml (`ocaml`), Clojure (`clojure`), Common Lisp (`lisp`), Scheme (`scheme`), Racket (`racket`) |
| Classic | Pascal (`pascal`), COBOL (`cobol`), Visual Basic .NET (`vbnet`), Ada (`ada`) |
| Hardware & shaders | Verilog (`verilog`), SystemVerilog (`systemverilog`), VHDL (`vhdl`), GLSL (`glsl`), HLSL (`hlsl`), WGSL (`wgsl`) |
| Configuration | TOML (`toml`), INI (`ini`), Nginx (`nginx`), Terraform / HCL (`hcl`) |
| Documents | Markdown (`markdown`), Unified diff (`diff`), Plain text (`plain`) |

Common aliases include `js`, `ts`, `htm`, `py`, `sh`, `c++`/`cc`/`cxx`, `c#`/`cs`, `golang`, `rs`, `kt`, `objc`, `rb`, `pl`, `jl`, `ps1`/`pwsh`, `bat`/`cmd`, `hs`, `ex`, `erl`, `f#`/`fs`, `clj`, `ml`, `pas`, `f90`, `vb`, `sol`, `sv`, `vhd`, `frag`/`vert`, `gql`, `proto`, `tf`/`terraform`, `md`, `patch`, `asm`/`nasm`, and `gd`. `text`, `txt`, and `plaintext` select uncolored source. Unknown names also fall back to plain text.

### Stateful highlighting architecture

Language profiles provide keywords, literals, comment delimiters, quote rules, and common variable/directive forms to the shared scanner. Strings and comments own their contents before keyword matching. Lookup sets are created once; tokenization still yields original source slices lazily, with the existing source/token limits.

Dedicated boundaries handle HTML/XML, PHP inside an HTML host, JSX/TSX markup and brace expressions, Markdown, and unified diffs. JavaScript templates and JSX expressions share a nesting limit of 32. JSX text stays text, while braces return to the JavaScript or TypeScript scanner.

The scanner handles nested comments where applicable, Lua long brackets, Rust and Swift raw strings, C++ delimited raw strings, C# verbatim and variable-length raw strings, triple-quoted strings, Bash/Ruby heredocs, PowerShell here-strings, and Verilog based numbers. These are lexical rules, not compiler grammars. Raw-string boundaries follow the [Rust reference](https://doc.rust-lang.org/reference/tokens.html#raw-string-literals) and [C# reference](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/tokens/raw-string).

### Limits and known gaps

Lexical highlighting does not validate or format code. Ambiguous/incomplete syntax may be colored incorrectly; JavaScript regex/division detection uses heuristics.

The added languages provide lexical highlighting, not full parsing, validation, or compilation. Interpolation inside most non-JavaScript strings is colored as part of the string. Advanced macro systems, Ruby/Perl quote operators, MATLAB transpose ambiguity, fixed-column Fortran/COBOL, assembler dialects, and language-specific semantic rules are not resolved. Markdown coloring covers headings, lists, quotes, links, emphasis, inline code, and fenced regions; it does not replace MD.view.

JS decorators, Python f-string expression highlighting, Bash command-substitution parsing and full expansion support, SQL dialect extensions, PHP interpolation in strings, and YAML semantic validation remain outside the scanner. HTML script bodies use JavaScript regardless of `type`; style bodies use CSS. XML declarations/DTDs are colored as text; CSS selectors have no semantic resolution.

Limits: 2 million source characters, 20,000 LF-delimited display lines, 100,000 lexical tokens, 32 nested JS template-expression scanner levels. Rendering yields while processing token/line chunks and cancels obsolete work; an individual long token or string scan is synchronous. `.highlight()` is synchronous and builds a full fragment, so callers should keep code fences reasonably small.

All accepted lines are mounted; large snippets can create substantial DOMs.

Customize `--by-code-comment`, `--by-code-keyword`, `--by-code-string`, `--by-code-number`, `--by-code-property`, and `--by-code-tag` on `.byCODEdocument` or `.byCODEhighlight`, alongside the shared appearance options below. The returned fragment owns token colors; its caller owns typography, whitespace, theme selection, and block layout.

### Optional Markdown integration contract

Load `code.js` and `code.css` alongside `md.js` and `md.css` before rendering. [MD.view](https://github.com/byuwur/md.view) uses `highlight()` for fenced blocks by default when available. Fence labels select the language; inline code stays plain. Use `{ codeHighlighting: false }` in the Markdown options to disable it.

Fragments inherit Markdown's palette, Light/Dark mode, and custom `--by-code-*` colors, including High Contrast. Markdown's `codeLineNumbers` and `codeStatusBar` options add the optional frame, gutter, and language/line-count row. No nested viewer instance or toolbar is created. Highlighting errors leave the original fence text intact, and Markdown works independently when this library is absent.

For other host pages, call `highlight(source, language)` and insert its fragment into your existing `<pre><code>`. The fragment API adds no controls or shared runtime state. No other viewer loads this library automatically.

[MD.edit](https://github.com/byuwur/md.edit) uses `tokenize()` while editing and the Markdown viewer's `highlight()` integration in Preview. Load the companion scripts before creating the editor.

### Shared controls and lifecycle

| Option             | Default             | Behavior                                                                                                                                                   |
| ------------------ | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `animations`       | `true`              | Animate controls, disclosures and theme backgrounds. Overrides the system motion preference.                                                               |
| `appearAnimation`  | `false`             | Fade the viewer in on each render when `animations` is enabled. Initial rendering remains immediate by default.                                            |
| `toolbar`          | `true`              | Show the viewer header; secondary tools are configured separately.                                                                                         |
| `credits`          | `true`              | Show attribution in the header.                                                                                                                            |
| `displayContainer` | `true`              | Show the content panel frame and inner horizontal padding. `false` also hides status information.                                                          |
| `statusBar`        | `true`              | Show counts and metadata when `displayContainer` is true. With `statusBar: false`, loading and empty results remain visible; errors always remain visible. |
| `wrapControl`      | `false`             | Show the word-wrap switch; wordWrap also works without it.                                                                                                 |
| `theme`            | Container           | Initial `"light"` or `"dark"` mode class.                                                                                                                  |
| `palette`          | Container or GitHub | Initial `data-theme` palette, including custom CSS names.                                                                                                  |
| `fontSize`         | Container           | Number in rem or a CSS size such as `"1.25em"` or `"20px"`; bounded to `0.5rem`-`3rem`.                                                                    |
| `themeToggle`      | `true`              | Show the theme toggle.                                                                                                                                     |
| `fontSizeControls` | `true`              | Show text-size controls.                                                                                                                                   |
| `copyButton`       | `true`              | Show full source copy button.                                                                                                                              |
| `controlsSize`     | `"regular"`         | `"xs"` (0.5rem), `"small"` (0.7rem), `"regular"` (0.875rem), `"large"` (1rem), or `"xl"` (1.25rem); invalid values use `"regular"`.                        |
| `controlsCompact`  | `true`              | Keep credits beside controls; `false` stacks them. Wraps as needed.                                                                                        |
| `controlsPosition` | `"top"`             | Sticky `"top"` or `"bottom"` toolbar; invalid values use `"top"`.                                                                                          |

The controller exposes `ready`, `setOptions(changes)`, and `destroy()`. `ready` resolves `true` after initial rendering, or `false` on a displayed data error or cancellation. Invalid targets/options can throw synchronously.

`ready` describes the initial render only; it does not track later language selections.

```javascript
const viewer = byCODEviewer(target, source, { language: "js" });
const rendered = await viewer.ready; // false on data errors or cancellation.
viewer.destroy(); // Call when the host panel is removed.
```

Re-rendering disposes the previous instance. `destroy()` cancels pending work and clears the target only if the instance still owns it. Duplicate script loads preserve the API. Read its version with `byCODEviewer.VERSION`.

Input is displayed as text, never executed. Style `.byCODEdocument` with `--by-view-bg`, `--by-view-text`, `--by-view-muted`, `--by-view-border`, `--by-view-accent`, `--by-view-alt`, `--by-view-string`, and `--by-view-literal`. The container uses system-ui; source/tree content uses monospace. Override the class or target's inline font/size as needed.

Copy requires clipboard permission in a secure context.

Requires a modern browser with async functions, WeakMap, ES2022 array methods, and CSS variables. The browser suites can run in Chromium, Firefox, and WebKit (see Checks).

`--by-view-content-font` and `--by-view-line-height` set source/tree typography.

The playground disables header-only settings while Viewer header is off, preserving their values. Appearing animation is disabled while Animations is off.

Use `toolbar: false` to hide the header, or disable `credits`, `themeToggle`, `fontSizeControls`, and `copyButton` individually. Content actions such as search and format-specific buttons use their own options.

Controls use monospace by default; override `--by-view-controls-font` to change it.

## Themes

Use `theme` for light or dark mode and `palette` for the color scheme. GitHub is the default palette. Monokai, Solarized and High Contrast are also built in. Load [code.themes.css](code.themes.css) after the base stylesheet for the other palettes.

Options override container settings. Omit an option or pass `null` to keep its current value. Call `setOptions(changes)` on the returned viewer to apply settings immediately. Presentation changes preserve the displayed document. The text controls resize content in `0.125rem` steps. Content padding stays fixed. The document frame, toolbar, and status line keep their size. Reset restores the configured or inherited size. Numeric `fontSize` uses rem. CSS sizes such as `20px` also work within the `0.5rem` to `3rem` range. Invalid appearance values throw `RangeError` before replacing the document.

```html
<div id="viewer" class="dark" data-theme="github"></div>
```

Use **Copy CSS** in the playground to export appearance settings. Set `--by-view-document-bg` for the outer background and `--by-view-container-bg` for panels and controls. Define custom palette variables on the component’s mode class and `[data-theme]` selector. For example:

```css
.byCODEdocument.dark[data-theme="my-ocean"] {
  --by-view-bg: #102a43;
  --by-view-text: #f0f6fc;
}
```

### Palette names

`github`, `monokai`, `solarized`, `high-contrast`, `dracula`, `darcula`, `nord`, `catppuccin`, `catppuccin-frappe`, `catppuccin-macchiato`, `rose-pine`, `rose-pine-moon`, `gruvbox`, `gruvbox-material`, `tokyo-night`, `tokyo-storm`, `tokyo-moon`, `one`, `material`, `material-ocean`, `night-owl`, `synthwave`, `ayu`, `everforest`, `kanagawa`, `selenized`, `vscode`, `monokai-dimmed`, `discord`, `slack`, `bonyur`, `sakura`, `bubblegum`, `candy`, `rose-gold`, `lavender`, `cyberpunk`, `sunset`, `volcano`, `amber`, `terminal`, `paper`, `ink`, `ocean`, `forest`, `mint`, `ice`, `sepia`.

High Contrast text colors target at least [7:1 contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html), with [3:1 contrast for control boundaries and focus cues](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Check contrast again when you override colors.

Legacy integrations can use `#byVIEWtheme` or a detected `code.light.css` / `code.dark.css` link. The toggle keeps its path, query, and hash and updates viewers sharing the link. Explicit container themes stay independent. Separate theme files are no longer shipped; retain your hosted legacy files to use this alternative. Standalone `.byCODEhighlight` wrappers accept the same palette.

## Checks and releases

When all nine viewer and editor repositories are checked out side by side, run `node .github/scripts/check-family.mjs` from CODE.view to check their shared functions for drift.

Use Node.js 24 LTS and run these commands from the repository root. For playground checks, check out the companion repositories beside this repository using the tags in [the rendering workflow](.github/workflows/rendering.yml).

```sh
npm ci
npx playwright install chromium
npm run test:core
node .github/scripts/build.mjs --tag v0.0.0-local
npm run release:test
```

[CI](.github/workflows/rendering.yml) runs Chromium, Firefox and WebKit by default. Manual runs can target one browser.

The [release workflow](.github/workflows/release.yml) tests the regular and minified ZIPs. Both contain the runtime files, README and license. The build manifest records the version and source commit. The local build writes `dist/assets/` and `dist/RELEASE_NOTES.md`. Use `--offline` for local minification. Publish by pushing a version tag matching the library’s `VERSION` (for example, `v2` for version 2).

Run `npm run verify:package` to pack, install and check this package in a fresh consumer. It prints the tested tarball path and SHA-512. For the first public npm release, verify that the tag and its commit on `main` both passed the release checks before running `npm publish <verified-tarball-path> --access public --ignore-scripts`. For subsequent releases, configure the npm trusted publisher for this repository, workflow `release.yml`, environment `npm`. A matching tag waits for the same commit to pass the release workflow on `main` before publishing the GitHub release and then the verified npm tarball. To retry an unpublished npm version, dispatch the workflow on that tag. The retry requires the same passing checks and a published GitHub release for that commit.

## Related projects

[CSV.view](https://github.com/byuwur/csv.view) · [DIFF.view](https://github.com/byuwur/diff.view) · [JSON.view](https://github.com/byuwur/json.view) · [LOG.view](https://github.com/byuwur/log.view) · [MD.edit](https://github.com/byuwur/md.edit) · [MD.view](https://github.com/byuwur/md.view) · [XML.view](https://github.com/byuwur/xml.view) · [YAML.view](https://github.com/byuwur/yaml.view)

## License

MIT (c) 2026 Andres Trujillo [Mateus] byUwUr. See [LICENSE](LICENSE.md).
