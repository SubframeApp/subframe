// Uneven-clip policy: macOS can't draw a clip whose corners differ, so Chromium masks it with a layer the size of the
// clip, and adds another for every backdrop-filter inside. Around the canvas, where a design can hold dozens, that runs
// it out of tile memory and parts of the window go blank (MGR-461). Four equal corners, or a square clip, add none.

const { utilityOf } = require("./tailwind-utility")

const UNEVEN_ROUNDED_UTILITY = /^rounded-(?:[lrtbse]|tl|tr|bl|br|ss|se|es|ee)(?:-.+)?$/
// Several radii in one arbitrary value, where Tailwind writes spaces as underscores; those inside calc() don't count.
const UNEVEN_ARBITRARY_RADIUS = /^rounded-\[[^\](]*[_/]/
// Variants that style a child or a pseudo-element rather than the element itself.
const OTHER_ELEMENT_VARIANT = /(?:^|:)(?:\*{1,2}:|before:|after:|\[&)/
const CLIP_UTILITY = /^overflow-(?:[xy]-)?(?:hidden|clip|auto|scroll)$/

function isUnevenRoundedClass(token) {
  if (OTHER_ELEMENT_VARIANT.test(token)) {
    return false
  }
  const utility = utilityOf(token)
  return UNEVEN_ROUNDED_UTILITY.test(utility) || UNEVEN_ARBITRARY_RADIUS.test(utility)
}

function isClipClass(token) {
  return CLIP_UTILITY.test(utilityOf(token))
}

function classTokens(sourceCode, node) {
  if (node.type === "Literal") {
    return typeof node.value === "string" ? node.value.split(/\s+/) : []
  }
  if (node.type === "TemplateElement") {
    return node.value.cooked.split(/\s+/)
  }
  const children = (sourceCode.visitorKeys[node.type] ?? []).flatMap((key) => node[key])
  return children
    .filter((child) => child !== null && child !== undefined)
    .flatMap((child) => classTokens(sourceCode, child))
}

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow clipping to corners that aren't all the same: on macOS, Chromium adds a clip-sized layer for every backdrop-filter inside.",
      category: "Best Practices",
    },
    messages: {
      unevenRoundedClip:
        '"{{rounded}}" with "{{clip}}" clips to corners that aren\'t all the same. Inside such a clip, Chromium on macOS adds a layer the size of the clip for every backdrop-filter, so around a design it can run out of memory and leave parts of the window blank. Round all four corners alike, or keep the clip square and paint the corners over it, as SessionPanes does. If a design can never be inside, disable this rule on the line and say why.',
    },
    schema: [],
  },

  create(context) {
    return {
      JSXAttribute(node) {
        if (node.name.name !== "className" || node.value === null) {
          return
        }
        const tokens = classTokens(context.sourceCode, node.value)
        const rounded = tokens.find(isUnevenRoundedClass)
        const clip = tokens.find(isClipClass)
        if (rounded === undefined || clip === undefined) {
          return
        }
        context.report({ node, messageId: "unevenRoundedClip", data: { rounded, clip } })
      },
    }
  },
}
