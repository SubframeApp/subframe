// Backdrop-filter policy: Chromium re-runs a backdrop-filter on every frame that anything beneath it
// changes, so a blurred surface over the canvas costs GPU time on every pan and zoom frame (MGR-461).
// Flags Tailwind backdrop filter classes and inline `backdropFilter` values in JSX style props.

const { utilityOf } = require("./tailwind-utility")

const FILTER_UTILITY =
  /^backdrop-(?:(?:blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia)(?:-.+)?|filter-.+)$/
const ARBITRARY_PROPERTY = /^\[(?:-webkit-)?backdrop-filter:/

function isBackdropFilterClass(token) {
  const utility = utilityOf(token)
  if (ARBITRARY_PROPERTY.test(utility)) {
    return true
  }
  return FILTER_UTILITY.test(utility) && !utility.endsWith("-none")
}

function findBackdropTokens(str) {
  if (typeof str !== "string" || !str.includes("backdrop")) {
    return []
  }
  return str.split(/\s+/).filter((token) => token.includes("backdrop") && isBackdropFilterClass(token))
}

function isInsideJsxStyleProp(node) {
  for (let current = node.parent; current; current = current.parent) {
    switch (current.type) {
      case "JSXAttribute":
        return current.name.name === "style"
      case "FunctionDeclaration":
      case "FunctionExpression":
      case "ArrowFunctionExpression":
      case "JSXElement":
      case "Program":
        return false
    }
  }
  return false
}

const STYLE_KEYS = new Set(["backdropFilter", "WebkitBackdropFilter"])

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description:
        "Disallow backdrop-filter in editor UI: Chromium re-runs it on every frame the content beneath changes, so over the canvas it costs GPU time on every pan and zoom.",
      category: "Best Practices",
    },
    messages: {
      backdropClass:
        '"{{token}}" adds a backdrop-filter, which Chromium re-runs on every frame the content beneath it changes: over the canvas, every pan and zoom frame. Use an opaque surface such as bg-panel-solid. If nothing beneath it moves while it is on screen, disable this rule on the line and say why.',
      backdropStyle:
        "An inline backdrop-filter is re-run on every frame the content beneath it changes: over the canvas, every pan and zoom frame. Use an opaque surface such as bg-panel-solid. If nothing beneath it moves while it is on screen, disable this rule on the line and say why.",
    },
    schema: [],
  },

  create(context) {
    function checkString(node, value) {
      for (const token of findBackdropTokens(value)) {
        context.report({ node, messageId: "backdropClass", data: { token } })
      }
    }

    return {
      Literal(node) {
        if (typeof node.value === "string") {
          checkString(node, node.value)
        }
      },
      TemplateElement(node) {
        if (node.value && typeof node.value.cooked === "string") {
          checkString(node, node.value.cooked)
        }
      },
      Property(node) {
        const key = node.key
        const name = key.type === "Identifier" ? key.name : key.type === "Literal" ? key.value : null
        if (!STYLE_KEYS.has(name) || !isInsideJsxStyleProp(node)) {
          return
        }
        context.report({ node, messageId: "backdropStyle" })
      },
    }
  },
}
