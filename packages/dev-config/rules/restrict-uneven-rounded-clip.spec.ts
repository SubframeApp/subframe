import { RuleTester } from "eslint"
import { describe, it } from "vitest"
import rule from "./restrict-uneven-rounded-clip"

RuleTester.describe = describe
RuleTester.it = it

new RuleTester({
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
}).run("restrict-uneven-rounded-clip", rule, {
  valid: [
    // four equal corners add no layers
    'const el = <div className="overflow-hidden rounded-lg md:rounded-[12px] hover:rounded-sm" />',
    'const el = <div className="rounded-l-lg overflow-visible" />',
    'const el = <div className="overflow-hidden rounded-[calc(var(--radius)_-_2px)]" />',
    'const el = <div className="overflow-hidden [&>img]:rounded-t-lg *:rounded-l-md before:rounded-r-md" />',
    // the clip stays square when the rounding is on another element
    'const el = <div className="overflow-hidden"><div className="rounded-l-lg" /></div>',
    'const el = <Panel bodyClassName="overflow-hidden rounded-l-lg" className />',
  ],
  invalid: [
    {
      code: 'const el = <div className={twClassNames("flex overflow-hidden", { "rounded-lg": a, "rounded-l-lg": !a })} />',
      errors: [{ messageId: "unevenRoundedClip", data: { rounded: "rounded-l-lg", clip: "overflow-hidden" } }],
    },
    {
      code: 'const el = <div className="overflow-y-auto rounded-lg md:!rounded-tr-none" />',
      errors: [{ messageId: "unevenRoundedClip", data: { rounded: "md:!rounded-tr-none", clip: "overflow-y-auto" } }],
    },
    {
      code: "const el = <div className={`overflow-clip ${x} rounded-[12px_0_0_12px]`} />",
      errors: [{ messageId: "unevenRoundedClip", data: { rounded: "rounded-[12px_0_0_12px]", clip: "overflow-clip" } }],
    },
    {
      code: 'const el = <div className={cond ? "rounded-b overflow-hidden" : null} />',
      errors: [{ messageId: "unevenRoundedClip", data: { rounded: "rounded-b", clip: "overflow-hidden" } }],
    },
  ],
})
