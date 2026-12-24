const STROKE = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.35,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  pathLength: 1,
};

export function LoaderSketch() {
  return (
    <svg
      className="site-loader__sketch"
      viewBox="0 0 720 560"
      fill="none"
      aria-hidden="true"
    >
      <g className="site-loader__sketch-grid">
        <path {...STROKE} d="M36 86 H684" style={{ animationDelay: "0ms" }} />
        <path {...STROKE} d="M36 168 H684" style={{ animationDelay: "40ms" }} />
        <path {...STROKE} d="M36 250 H684" style={{ animationDelay: "80ms" }} />
        <path {...STROKE} d="M36 332 H684" style={{ animationDelay: "120ms" }} />
        <path {...STROKE} d="M36 414 H684" style={{ animationDelay: "160ms" }} />
        <path {...STROKE} d="M92 42 V508" style={{ animationDelay: "50ms" }} />
        <path {...STROKE} d="M214 42 V508" style={{ animationDelay: "90ms" }} />
        <path {...STROKE} d="M336 42 V508" style={{ animationDelay: "130ms" }} />
        <path {...STROKE} d="M458 42 V508" style={{ animationDelay: "170ms" }} />
        <path {...STROKE} d="M580 42 V508" style={{ animationDelay: "210ms" }} />
      </g>

      <g className="site-loader__sketch-mass">
        <path {...STROKE} d="M78 448 H612" style={{ animationDelay: "180ms" }} />
        <path {...STROKE} d="M96 448 V392 H590 V448" style={{ animationDelay: "220ms" }} />
        <path {...STROKE} d="M96 392 H590" style={{ animationDelay: "250ms" }} />
        <path {...STROKE} d="M118 392 V268 H568 V392" style={{ animationDelay: "280ms" }} />
        <path {...STROKE} d="M118 268 H568" style={{ animationDelay: "320ms" }} />
        <path {...STROKE} d="M132 268 V156 H548 V268" style={{ animationDelay: "350ms" }} />
        <path {...STROKE} d="M118 156 H568 L548 132 H132 Z" style={{ animationDelay: "390ms" }} />
        <path {...STROKE} d="M132 132 H548" style={{ animationDelay: "420ms" }} />
        <path {...STROKE} d="M148 132 V108 H532 V132" style={{ animationDelay: "450ms" }} />
      </g>

      <g className="site-loader__sketch-detail">
        <path {...STROKE} d="M156 392 V292 H248 V392" style={{ animationDelay: "470ms" }} />
        <path {...STROKE} d="M156 342 H248" style={{ animationDelay: "500ms" }} />
        <path {...STROKE} d="M202 292 V392" style={{ animationDelay: "520ms" }} />
        <path {...STROKE} d="M286 392 V300 H430 V392" style={{ animationDelay: "540ms" }} />
        <path {...STROKE} d="M286 346 H430" style={{ animationDelay: "560ms" }} />
        <path {...STROKE} d="M358 300 V392" style={{ animationDelay: "580ms" }} />
        <path {...STROKE} d="M462 392 V308 H534 V392" style={{ animationDelay: "600ms" }} />
        <path {...STROKE} d="M168 268 V178 H252 V268" style={{ animationDelay: "620ms" }} />
        <path {...STROKE} d="M168 222 H252" style={{ animationDelay: "640ms" }} />
        <path {...STROKE} d="M210 178 V268" style={{ animationDelay: "660ms" }} />
        <path {...STROKE} d="M292 268 V172 H430 V268" style={{ animationDelay: "680ms" }} />
        <path {...STROKE} d="M292 220 H430" style={{ animationDelay: "700ms" }} />
        <path {...STROKE} d="M361 172 V268" style={{ animationDelay: "720ms" }} />
        <path {...STROKE} d="M462 268 V186 H526 V268" style={{ animationDelay: "740ms" }} />
        <path {...STROKE} d="M118 318 H568" style={{ animationDelay: "500ms" }} />
        <path {...STROKE} d="M132 206 H548" style={{ animationDelay: "560ms" }} />
        <path {...STROKE} d="M250 392 V448" style={{ animationDelay: "640ms" }} />
        <path {...STROKE} d="M430 392 V448" style={{ animationDelay: "680ms" }} />
      </g>

      <g className="site-loader__sketch-dim">
        <path {...STROKE} d="M96 478 H590" style={{ animationDelay: "760ms" }} />
        <path {...STROKE} d="M96 470 V486" style={{ animationDelay: "780ms" }} />
        <path {...STROKE} d="M590 470 V486" style={{ animationDelay: "800ms" }} />
        <path {...STROKE} d="M64 156 V448" style={{ animationDelay: "820ms" }} />
        <path {...STROKE} d="M56 156 H72" style={{ animationDelay: "840ms" }} />
        <path {...STROKE} d="M56 448 H72" style={{ animationDelay: "860ms" }} />
        <path {...STROKE} d="M612 268 V392" style={{ animationDelay: "880ms" }} />
        <path {...STROKE} d="M604 268 H620" style={{ animationDelay: "900ms" }} />
        <path {...STROKE} d="M604 392 H620" style={{ animationDelay: "920ms" }} />
      </g>
    </svg>
  );
}
