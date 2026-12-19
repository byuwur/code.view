/*
 * File: pkg/index.d.mts
 * Desc: Declares the public options, input values and instance API.
 * Deps: None.
 * Copyright (c) 2026 Andrés Trujillo [Mateus] @byUwUr
 */

export interface URLSource {
  url: string;
}

export type Palette =
  | "github"
  | "monokai"
  | "solarized"
  | "high-contrast"
  | "dracula"
  | "darcula"
  | "nord"
  | "catppuccin"
  | "catppuccin-frappe"
  | "catppuccin-macchiato"
  | "rose-pine"
  | "rose-pine-moon"
  | "gruvbox"
  | "gruvbox-material"
  | "tokyo-night"
  | "tokyo-storm"
  | "tokyo-moon"
  | "one"
  | "material"
  | "material-ocean"
  | "night-owl"
  | "synthwave"
  | "ayu"
  | "everforest"
  | "kanagawa"
  | "selenized"
  | "vscode"
  | "monokai-dimmed"
  | "discord"
  | "slack"
  | "bonyur"
  | "sakura"
  | "bubblegum"
  | "candy"
  | "rose-gold"
  | "lavender"
  | "cyberpunk"
  | "sunset"
  | "volcano"
  | "amber"
  | "terminal"
  | "paper"
  | "ink"
  | "ocean"
  | "forest"
  | "mint"
  | "ice"
  | "sepia"
  | (string & {});

export type Language =
  | "html"
  | "xml"
  | "javascript"
  | "typescript"
  | "css"
  | "json"
  | "yaml"
  | "php"
  | "sql"
  | "python"
  | "bash"
  | "jsx"
  | "tsx"
  | "scss"
  | "less"
  | "jsonc"
  | "json5"
  | "c"
  | "cpp"
  | "csharp"
  | "java"
  | "kotlin"
  | "scala"
  | "swift"
  | "objectivec"
  | "go"
  | "rust"
  | "zig"
  | "dart"
  | "d"
  | "groovy"
  | "ruby"
  | "perl"
  | "lua"
  | "r"
  | "julia"
  | "matlab"
  | "powershell"
  | "batch"
  | "awk"
  | "haskell"
  | "elixir"
  | "erlang"
  | "fsharp"
  | "ocaml"
  | "clojure"
  | "lisp"
  | "scheme"
  | "racket"
  | "nim"
  | "crystal"
  | "pascal"
  | "fortran"
  | "cobol"
  | "vbnet"
  | "ada"
  | "solidity"
  | "verilog"
  | "systemverilog"
  | "vhdl"
  | "glsl"
  | "hlsl"
  | "wgsl"
  | "graphql"
  | "protobuf"
  | "toml"
  | "ini"
  | "dockerfile"
  | "makefile"
  | "cmake"
  | "nginx"
  | "hcl"
  | "markdown"
  | "diff"
  | "assembly"
  | "v"
  | "odin"
  | "gdscript"
  | "gml"
  | "plain"
  | (string & {});

export type Value = string | URLSource;

export interface Options {
  /** Treat URL-shaped strings as literal content. */
  sourceType?: "auto" | "text";
  /** @default "plain" */
  language?: Language;
  /** @default false */
  languageSelect?: boolean;
  /** @default true */
  lineNumbers?: boolean;
  /** @default true */
  wordWrap?: boolean;
  /** @default true */
  animations?: boolean;
  /** @default false */
  appearAnimation?: boolean;
  /** @default true */
  toolbar?: boolean;
  /** @default true */
  credits?: boolean;
  /** @default true */
  displayContainer?: boolean;
  /** @default true */
  statusBar?: boolean;
  /** @default false */
  wrapControl?: boolean;
  /** @default Container */
  theme?: "light" | "dark" | null;
  /** @default Container or GitHub */
  palette?: Palette | null;
  /** @default Container */
  fontSize?: number | string | null;
  /** @default true */
  themeToggle?: boolean;
  /** @default true */
  fontSizeControls?: boolean;
  /** @default true */
  copyButton?: boolean;
  /** @default "regular" */
  controlsSize?: "xs" | "small" | "regular" | "large" | "xl";
  /** @default true */
  controlsCompact?: boolean;
  /** @default "top" */
  controlsPosition?: "top" | "bottom";
}

export interface Controller {
  readonly ready: Promise<boolean>;
  setOptions(changes: Options): void | Promise<boolean>;
  destroy(): void;
}

export const byCODEviewer: {
  (host: HTMLElement, value?: Value, options?: Options): Controller;
  readonly VERSION: string;
  readonly initialized: true;
  readonly languages: readonly Language[];
  tokenize(source: string, language?: Language): Generator<{ type: string; text: string }, void>;
  highlight(source: string, language?: Language, options?: Pick<Options, "theme" | "palette" | "lineNumbers" | "statusBar"> & { highlighting?: boolean }): DocumentFragment;
};
export default byCODEviewer;

export interface Instance {
  readonly ready: Promise<boolean>;
  readonly api: Controller;
  update(value: Value | undefined, options?: Options): Promise<boolean>;
  destroy(): void;
}

/** Replaces an earlier instance on this host. Each update supplies a complete options snapshot. */
export function createInstance(host: HTMLElement, value?: Value, options?: Options): Instance;
