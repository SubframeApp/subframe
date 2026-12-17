const globals = require("globals")
const tsParser = require("@typescript-eslint/parser")
const reactHooks = require("eslint-plugin-react-hooks")
const importPlugin = require("eslint-plugin-import")
const simpleImportSort = require("eslint-plugin-simple-import-sort")
const unusedImports = require("eslint-plugin-unused-imports")
const turbo = require("eslint-plugin-turbo")
const prettier = require("eslint-config-prettier")

// Project-local ESLint rules, registered as a native flat-config plugin object
// under the `local/` namespace. The rule definitions in ./rules/*.js are plain
// CommonJS ESLint rule modules.
const localPlugin = {
  rules: {
    "restrict-tw-classnames": require("./rules/restrict-tw-classnames"),
    "restrict-create-tw-classnames": require("./rules/restrict-create-tw-classnames"),
    "restrict-lodash-clone-deep": require("./rules/restrict-lodash-clone-deep"),
    "restrict-lodash-bare-import": require("./rules/restrict-lodash-bare-import"),
    "restrict-monaco-editor": require("./rules/restrict-monaco-editor"),
    "restrict-chroma-js": require("./rules/restrict-chroma-js"),
    "restrict-z-index": require("./rules/restrict-z-index"),
    "restrict-backdrop-filter": require("./rules/restrict-backdrop-filter"),
    "restrict-uneven-rounded-clip": require("./rules/restrict-uneven-rounded-clip"),
    "no-raw-token-alias": require("./rules/no-raw-token-alias"),
  },
}

// Flat config has no `--ext`; file types are opted in via `files`. Restricting to
// ts/tsx means non-matching files (e.g. plain .js config files) are silently
// skipped rather than linted.
const TS_FILES = ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"]

// Scope a flat-config preset that declares no `files` of its own to TS_FILES, so
// imported `recommended` presets don't leak onto plain .js files (preserving the
// old `--ext ts,tsx` coverage). Shared here so workspace configs don't each redefine it.
function scopeToTs(config) {
  return config.files ? config : { ...config, files: TS_FILES }
}

// Files that may import devDependencies: tests, test setup, config and scripts.
const DEV_DEPENDENCY_FILES = [
  "**/*.spec.{ts,tsx}",
  "**/*.test.{ts,tsx}",
  "**/tests/**",
  "**/vitest.setup.*",
  "**/setup*Tests.*",
  "**/*.config.*",
  "**/scripts/**",
]

// Apps are leaves: code that two apps need moves into a package. Workspace configs that set their own
// no-restricted-imports must include this pattern.
const APP_IMPORT_BAN = {
  regex: "^(chrome-extension|desktop|mcp|public-ui|screenshot|web)(/|$)",
  message: "Apps cannot import other apps; move the shared code into a package.",
}

// Server code that outlives a response goes through background-work's waitUntil, which also records the work for
// shutdown. Workspace configs that set their own no-restricted-imports must include this pattern.
const WAIT_UNTIL_IMPORT_BAN = {
  regex: "^@vercel/functions$",
  importNames: ["waitUntil"],
  message: "Use backgroundWork.add from web/src/server/utils/background-work so shutdown can wait for the work.",
}

// Workspace configs that set their own no-restricted-syntax replace this array, so they must spread it.
const BASE_ENV_ALLOW_LIST = ["^NODE_ENV$", "^VERCEL_"]

const BASE_RESTRICTED_SYNTAX = [
  {
    selector: "ReturnStatement > Identifier[name='undefined']",
    message: "Use a bare `return`",
  },
  {
    // A literal under a type assertion is still a literal: it keeps tsc from resolving a build output git ignores.
    selector: "ImportExpression > .source:not(Literal):not(TSAsExpression[expression.type='Literal'])",
    message:
      "Import a module by a string literal. A computed import is invisible to the module graph that selects a pull request's specs (docs/infra/test-selection.md)",
  },
  // The default export holds every icon and component, so a bundler that keeps it ships all of @subframe/core.
  // A syntax rule, not no-restricted-imports: that rule also rejects `import * as SubframeCore`.
  {
    selector: "ImportDeclaration[source.value='@subframe/core'] > ImportDefaultSpecifier",
    message: 'Use `import * as SubframeCore from "@subframe/core"` or named imports; the default export is deprecated.',
  },
  {
    selector: "ImportDeclaration[source.value='@subframe/core'] > ImportSpecifier[imported.name='default']",
    message: 'Use `import * as SubframeCore from "@subframe/core"` or named imports; the default export is deprecated.',
  },
  {
    selector: "CallExpression > FunctionExpression.callee",
    message: "Extract to a named function or module-level variable",
  },
  {
    selector: "CallExpression > ArrowFunctionExpression.callee",
    message: "Extract to a named function or module-level variable",
  },
  ...[
    "JSXAttribute[name.name='className'] > Literal[value='']",
    "JSXAttribute[name.name='className'] > JSXExpressionContainer > Literal[value='']",
    "JSXAttribute[name.name='className'] > JSXExpressionContainer > TemplateLiteral[expressions.length=0][quasis.0.value.raw='']",
  ].map((selector) => ({
    selector,
    message: "Drop the empty className; use SubframeUtils.twClassNames for conditional classes",
  })),
]

module.exports = [
  {
    files: TS_FILES,
    languageOptions: {
      parser: tsParser,
      ecmaVersion: 2022,
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { ...globals.browser, ...globals.node },
    },
    settings: {
      // Provided by the Electron runtime like a Node built-in, so it is never a declared dependency.
      "import/core-modules": ["electron"],
      // Without a working resolver, import/no-extraneous-dependencies silently skips subpath and workspace imports.
      "import/resolver": {
        typescript: { project: "./tsconfig.json" },
        node: { extensions: [".ts", ".tsx", ".js", ".jsx"] },
      },
    },
    plugins: {
      import: importPlugin,
      "react-hooks": reactHooks,
      "simple-import-sort": simpleImportSort,
      "unused-imports": unusedImports,
      turbo,
      local: localPlugin,
    },
    rules: {
      "sort-imports": "off", // replaced by simple-import-sort

      eqeqeq: ["error", "always"],
      "no-restricted-syntax": ["error", ...BASE_RESTRICTED_SYNTAX],

      // plugin:react-hooks/recommended (flat)
      ...reactHooks.configs.recommended.rules,

      // eslint-config-turbo
      // NODE_ENV is set by each tool; Vercel's system variables reach every task in strict mode without being declared.
      "turbo/no-undeclared-env-vars": ["error", { allowList: BASE_ENV_ALLOW_LIST }],

      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            [
              "^\\u0000", // Side effect imports.
              "^@?\\w", // Things that start with a letter (or digit or underscore), or `@` followed by a letter.
              "^[^.]", // Absolute imports and other imports such as Vue-style `@/foo`. Does not start with a dot.
              "^\\.", // Relative imports. Starts with a dot.
            ],
          ],
        },
      ],

      "unused-imports/no-unused-imports": "error",

      "import/no-extraneous-dependencies": [
        "error",
        {
          includeTypes: true,
          peerDependencies: true,
          devDependencies: DEV_DEPENDENCY_FILES,
        },
      ],
      "import/no-relative-packages": "error",
      "import/no-empty-named-blocks": "error",
      "no-restricted-imports": ["error", { patterns: [APP_IMPORT_BAN, WAIT_UNTIL_IMPORT_BAN] }],

      "local/restrict-tw-classnames": "error",
      "local/restrict-create-tw-classnames": "error",
      "local/restrict-lodash-clone-deep": "error",
      "local/restrict-lodash-bare-import": "error",
      "local/restrict-monaco-editor": "error",
      "local/restrict-chroma-js": "error",
      "local/restrict-z-index": "error",
      "local/no-raw-token-alias": "error",
    },
  },
  {
    files: ["**/*.spec.ts", "**/*.spec.tsx", "**/tests/**"],
    rules: { "local/no-raw-token-alias": "off" },
  },
  {
    // eslint-config-prettier (flat) — disable formatting rules that conflict with Prettier.
    files: TS_FILES,
    ...prettier,
  },
  {
    // After the prettier entry, which turns curly off.
    files: TS_FILES,
    rules: { curly: ["error", "all"] },
  },
]

// Exposed (as properties on the config array) so workspace flat configs can scope
// their own imported presets consistently instead of redefining the glob/helper.
module.exports.TS_FILES = TS_FILES
module.exports.scopeToTs = scopeToTs
module.exports.DEV_DEPENDENCY_FILES = DEV_DEPENDENCY_FILES
module.exports.APP_IMPORT_BAN = APP_IMPORT_BAN
module.exports.WAIT_UNTIL_IMPORT_BAN = WAIT_UNTIL_IMPORT_BAN
module.exports.BASE_RESTRICTED_SYNTAX = BASE_RESTRICTED_SYNTAX
module.exports.BASE_ENV_ALLOW_LIST = BASE_ENV_ALLOW_LIST
// For CLI-synced UI a workspace otherwise leaves unlinted: the canvas pays for a backdrop-filter wherever it was written.
module.exports.BACKDROP_FILTER_ONLY = {
  languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } },
  plugins: { local: localPlugin },
  rules: { "local/restrict-backdrop-filter": "error" },
}
