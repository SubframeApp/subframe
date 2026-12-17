import { RuleTester } from "eslint"
import { describe, it } from "vitest"
import rule from "./restrict-backdrop-filter"

RuleTester.describe = describe
RuleTester.it = it

new RuleTester({
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
}).run("restrict-backdrop-filter", rule, {
  valid: [
    'const c = "rounded-lg bg-panel-solid blur-sm"',
    // the ::backdrop variant styles a dialog's backdrop element, not a backdrop-filter
    'const c = "backdrop:bg-black/50"',
    'const c = "backdrop-blur-none md:backdrop-filter-none"',
    'const label = "backdrop-filter backdrop-blurry"',
    "const style = { backdropFilter: 'blur(4px)' }",
  ],
  invalid: [
    {
      code: 'const c = "flex bg-panel backdrop-blur-xl backdrop-saturate-50"',
      errors: [
        { messageId: "backdropClass", data: { token: "backdrop-blur-xl" } },
        { messageId: "backdropClass", data: { token: "backdrop-saturate-50" } },
      ],
    },
    {
      code: 'const c = "backdrop-blur"',
      errors: [{ messageId: "backdropClass", data: { token: "backdrop-blur" } }],
    },
    {
      code: 'const c = "dark:hover:!backdrop-blur-[8px] [&:hover]:backdrop-blur-sm group-hover/menu:backdrop-blur-sm @md:backdrop-blur-sm"',
      errors: [
        { messageId: "backdropClass", data: { token: "dark:hover:!backdrop-blur-[8px]" } },
        { messageId: "backdropClass", data: { token: "[&:hover]:backdrop-blur-sm" } },
        { messageId: "backdropClass", data: { token: "group-hover/menu:backdrop-blur-sm" } },
        { messageId: "backdropClass", data: { token: "@md:backdrop-blur-sm" } },
      ],
    },
    {
      code: 'const c = "-backdrop-hue-rotate-60 backdrop-filter-[blur(4px)]"',
      errors: [
        { messageId: "backdropClass", data: { token: "-backdrop-hue-rotate-60" } },
        { messageId: "backdropClass", data: { token: "backdrop-filter-[blur(4px)]" } },
      ],
    },
    {
      code: 'const c = "hover:[-webkit-backdrop-filter:blur(2px)]"',
      errors: [{ messageId: "backdropClass", data: { token: "hover:[-webkit-backdrop-filter:blur(2px)]" } }],
    },
    {
      code: "const c = `p-2 ${x} backdrop-brightness-50`",
      errors: [{ messageId: "backdropClass", data: { token: "backdrop-brightness-50" } }],
    },
    {
      code: "const el = <div style={{ WebkitBackdropFilter: 'blur(4px)' }} />",
      errors: [{ messageId: "backdropStyle" }],
    },
    {
      code: "const el = <div style={ok ? { ...base, ...{ backdropFilter: 'blur(4px)' } } : {}} />",
      errors: [{ messageId: "backdropStyle" }],
    },
  ],
})
