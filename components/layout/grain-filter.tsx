/** Hidden singleton SVG filter (grain/turbulence distortion) referenced by the nav's liquid-glass backdrop-filter. */
export const LIQUID_GLASS_FILTER_ID = "liquid-glass-grain";

export function GrainFilter() {
  return (
    <svg aria-hidden="true" className="absolute h-0 w-0 overflow-hidden">
      <filter
        id={LIQUID_GLASS_FILTER_ID}
        x="-20%"
        y="-20%"
        width="140%"
        height="140%"
        colorInterpolationFilters="sRGB"
      >
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.014 0.02"
          numOctaves={2}
          seed={13}
          stitchTiles="stitch"
          result="noise"
        />
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.2" result="surface" />
        <feDisplacementMap
          in="surface"
          in2="noise"
          scale={25}
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
    </svg>
  );
}
