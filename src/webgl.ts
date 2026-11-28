let webgl: boolean | undefined

export function supportsWebGl() {
  if (webgl !== undefined) return webgl
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    webgl = Boolean(context)
    context?.getExtension('WEBGL_lose_context')?.loseContext()
  } catch {
    webgl = false
  }
  return webgl
}
