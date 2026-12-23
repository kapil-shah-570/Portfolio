import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

/** Labels spread evenly over a rotating sphere (Fibonacci lattice). */
export function SkillSphere({ items }: { items: string[] }) {
  const labels = items.slice(0, 22);
  const count = labels.length;
  const golden = Math.PI * (3 - Math.sqrt(5));

  return (
    <Scene3D className="sphere3d" intensity={10}>
      <div className="sphere3d-stage" data-stage aria-hidden="true">
        <div className="sphere3d-core" />
        <div className="sphere3d-tilt">
          <div className="sphere3d-spin">
            {labels.map((label, index) => {
              const y = count === 1 ? 0 : 1 - (index / (count - 1)) * 2;
              const radius = Math.sqrt(1 - y * y);
              const theta = golden * index;
              const style = {
                "--x": (Math.cos(theta) * radius).toFixed(3),
                "--y": y.toFixed(3),
                "--z": (Math.sin(theta) * radius).toFixed(3),
              } as CSSProperties;
              return (
                <div key={label} className="sphere3d-item" style={style}>
                  <div className="sphere3d-face"><span>{label}</span></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Scene3D>
  );
}
