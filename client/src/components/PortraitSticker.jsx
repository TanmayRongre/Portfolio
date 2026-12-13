import { Asterisk, ImagePlus } from "lucide-react";
import portraitSrc from "../assets/portrait-sticker.webp";

/**
 * Die-cut sticker portrait.
 *
 * Default artwork is the real transparent cut-out in
 * `src/assets/portrait-sticker.webp` — its thick white sticker border is
 * baked into the image itself, so it renders as-is and only a hard drop
 * shadow is added here. In the hero it sits on the yellow (#FDD82D)
 * sheet, which matches the source photo's original backdrop colour, so the
 * cut-out edge melts seamlessly into the paper.
 *
 * The 132KB WebP is derived from the processed 900×900 PNG cut-out
 * (alpha preserved, quality 82) — ~8× smaller than shipping the PNG.
 *
 * Swapping photos:
 *  - Pass any other `src` (URL or imported asset) to replace it.
 *  - Pass `src=""` to fall back to the blob-masked placeholder frame.
 *  - The untouched 2048px master lives at
 *    `src/assets/portrait-original.png` (not bundled — never imported);
 *    re-derive the WebP from it (or from a PNG cut-out) with:
 *    `PIL.Image.save(..., "WEBP", quality=82)`.
 *    To re-cut a new square photo on a solid backdrop: flood-fill key
 *    the background, keep the largest alpha component, defringe,
 *    trim, downscale to ~900px.
 */
const BLOB =
  "polygon(4% 7%, 23% 2%, 49% 4%, 75% 1%, 93% 6%, 98% 27%, 96% 53%, 99% 77%, 91% 94%, 67% 98%, 41% 96%, 15% 99%, 3% 91%, 1% 63%, 3% 35%, 2% 17%)";

export default function PortraitSticker({
  src = portraitSrc,
  alt = "Tanmay Rongre portrait",
  label = "Your cut-out portrait here",
  className = "",
}) {
  return (
    <div
      className={`relative ${className}`}
      style={{ filter: "drop-shadow(10px 14px 0 rgba(3,2,2,0.85))" }}
    >
      {/* washi tape strips (placeholder frame only — the real cut-out
          carries its own baked-in die-cut border) */}
      {!src && (
        <>
          <div
            aria-hidden="true"
            className="absolute -top-3 left-[8%] z-20 h-7 w-24 -rotate-6 bg-cream/60 shadow-hard-sm"
          />
          <div
            aria-hidden="true"
            className="absolute -top-3 right-[8%] z-20 h-7 w-20 rotate-[7deg] bg-cream/50"
          />
        </>
      )}

      {/* spinning asterisk badge — anchored near the shoulder silhouette
          of the square cut-out (its top corners are transparent) */}
      <div
        aria-hidden="true"
        className="absolute right-[9%] top-[36%] z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm"
      >
        <Asterisk
          className="h-7 w-7 animate-spin [animation-duration:10s]"
          strokeWidth={2.5}
        />
      </div>

      {src ? (
        /* Real cut-out: silhouette (incl. baked white border) comes from
           the image's own alpha channel — no CSS clip needed. */
        <img
          src={src}
          alt={alt}
          draggable={false}
          className="block w-full select-none"
        />
      ) : (
        /* Placeholder frame: cream blob border with a clipped photo area */
        <div
          className="relative aspect-[4/5] w-full bg-cream"
          style={{ clipPath: BLOB }}
        >
          <div
            className="absolute inset-[7%] overflow-hidden bg-paper"
            style={{ clipPath: BLOB }}
          >
            <div aria-hidden="true" className="halftone-dots absolute inset-0" />
            <div className="relative flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-ink">
              <ImagePlus className="h-10 w-10" strokeWidth={1.75} />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em]">
                {label}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-wider opacity-60">
                Pass src="/portrait.png"
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}