/* Does this device have a real graphics chip? Without one the sky and mist effects would be worked out
   by the main processor and make the whole page stutter, so those visitors get the plain photographs. */
let answer;
export const gpu = () => {
  if (answer !== undefined) return answer;
  try {
    if (localStorage.getItem('pinus-gl') === 'on') return (answer = true); // for testing
  } catch {}
  try {
    const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!g) return (answer = false);
    const info = g.getExtension('WEBGL_debug_renderer_info');
    const name = String(g.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : g.RENDERER));
    g.getExtension('WEBGL_lose_context')?.loseContext();
    return (answer = !/swiftshader|llvmpipe|software|basic render/i.test(name));
  } catch {
    return (answer = false);
  }
};
