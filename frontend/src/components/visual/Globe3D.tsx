import type { CSSProperties } from "react";

export function Globe3D({ size = 150, label }: { size?: number; label?: string }) {
  return (
    <div className="globe" style={{ "--globe": `${size}px` } as CSSProperties} aria-hidden="true">
      <div className="globe-tilt">
        <div className="globe-spin">
          {Array.from({ length: 6 }, (_, index) => (
            <span key={`m${index}`} className="globe-ring" style={{ "--i": index } as CSSProperties} />
          ))}
          <span className="globe-lat" style={{ "--lat": 0, "--scale": 1 } as CSSProperties} />
          <span className="globe-lat" style={{ "--lat": 0.5, "--scale": 0.866 } as CSSProperties} />
          <span className="globe-lat" style={{ "--lat": -0.5, "--scale": 0.866 } as CSSProperties} />
        </div>
      </div>
      <span className="globe-pin" />
      {label && <span className="globe-label">{label}</span>}
    </div>
  );
}
