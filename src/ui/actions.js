// @ts-check
/** @param {number} port */
export function portUrl(port) {
  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) throw new RangeError('Invalid port')
  return `http://localhost:${port}`
}

/** Some iframe hosts do not expose the async clipboard API. @param {string} text */
export async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const field = document.createElement('textarea')
    field.value = text
    field.readOnly = true
    field.style.cssText = 'position:fixed;opacity:0;inset:0;pointer-events:none'
    const previous = document.activeElement
    document.body.append(field)
    try {
      field.select()
      if (!document.execCommand('copy')) throw new Error('Copy unavailable')
    } finally {
      field.remove()
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }
}
