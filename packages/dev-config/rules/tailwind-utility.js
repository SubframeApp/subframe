// The utility is what follows the last variant colon; colons inside brackets ([&:hover], [prop:value]) don't count.
function utilityOf(token) {
  let depth = 0
  let lastColon = -1
  for (let i = 0; i < token.length; i++) {
    const char = token[i]
    if (char === "[") {
      depth++
    } else if (char === "]") {
      depth--
    } else if (char === ":" && depth === 0) {
      lastColon = i
    }
  }
  return token
    .slice(lastColon + 1)
    .replace(/^!|!$/g, "")
    .replace(/^-/, "")
}

module.exports = { utilityOf }
