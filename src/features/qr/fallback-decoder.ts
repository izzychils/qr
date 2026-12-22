type JsQr = typeof import("jsqr")["default"];

let jsQrPromise: Promise<JsQr> | null = null;

const loadJsQr = () => {
  if (!jsQrPromise) {
    jsQrPromise = import("jsqr").then((mod) => mod.default);
  }
  return jsQrPromise;
};

type Crop = { x: number; y: number; width: number; height: number };

/**
 * Backup QR decoder. html5-qrcode decodes with ZXing, which fails on some valid
 * codes (for example https://sideplate.online/order/table-7 at level M, even as
 * a clean image). jsQR reads the same pixels, so it runs when ZXing finds
 * nothing.
 */
export async function decodeWithJsQr(
  source: CanvasImageSource,
  width: number,
  height: number,
  crop?: Crop,
): Promise<string | null> {
  const region = crop ?? { x: 0, y: 0, width, height };
  if (region.width <= 0 || region.height <= 0) return null;
  const jsQR = await loadJsQr();
  const scale = Math.min(1, 1024 / Math.max(region.width, region.height));
  const w = Math.max(1, Math.round(region.width * scale));
  const h = Math.max(1, Math.round(region.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return null;
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, w, h);
  context.drawImage(source, region.x, region.y, region.width, region.height, 0, 0, w, h);
  const pixels = context.getImageData(0, 0, w, h);
  return jsQR(pixels.data, w, h)?.data ?? null;
}
