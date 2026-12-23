import type { CSSProperties } from "react";

/** Labels orbiting in true 3D: chips behind the subject pass behind it. */
export function OrbitRing({ items }: { items: string[] }) {
  return (
    <div className="orbit" aria-hidden="true">
      <div className="orbit-spin">
        <div className="orbit-track" />
        {items.map((item, index) => (
          <div
            key={item}
            className="orbit-chip"
            style={{ "--i": index, "--n": items.length } as CSSProperties}
          >
            <div className="orbit-face">
              <span>{item}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
