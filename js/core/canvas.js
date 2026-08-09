export function createResponsiveCanvas(canvas, {
  maxDevicePixelRatio = 2,
  onResize = null
} = {}) {
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new TypeError("createResponsiveCanvas expects an HTMLCanvasElement.");
  }

  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas context is not available.");

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(Math.max(1, window.devicePixelRatio || 1), maxDevicePixelRatio);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    onResize?.({ width, height, dpr, context });
  }

  const observer = typeof ResizeObserver === "function"
    ? new ResizeObserver(resize)
    : null;

  if (observer) observer.observe(canvas);
  else window.addEventListener("resize", resize);

  resize();

  return {
    context,
    getSize: () => ({ width, height, dpr }),
    clear: () => context.clearRect(0, 0, width, height),
    resize,
    destroy() {
      observer?.disconnect();
      window.removeEventListener("resize", resize);
    }
  };
}

