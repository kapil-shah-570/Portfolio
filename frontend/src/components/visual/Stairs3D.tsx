import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

/** Isometric staircase of solid blocks: a visual for career growth. */
export function Stairs3D({ steps }: { steps: string[] }) {
  const labels = steps.slice(0, 4);
  while (labels.length < 4) labels.unshift(["Learn", "Build", "Ship", "Lead"][3 - labels.length]);

  return (
    <Scene3D className="stairs3d" intensity={10}>
      <div className="stairs3d-stage" data-stage aria-hidden="true">
        <div className="stairs3d-floor">
          {labels.map((label, index) => (
            <div key={`${label}-${index}`} className="stairs3d-block" style={{ "--i": index } as CSSProperties}>
              <span className="stairs3d-face stairs3d-side-front" />
              <span className="stairs3d-face stairs3d-side-back" />
              <span className="stairs3d-face stairs3d-side-left" />
              <span className="stairs3d-face stairs3d-side-right" />
              <span className="stairs3d-face stairs3d-top"><b>{label}</b></span>
            </div>
          ))}
        </div>
      </div>
    </Scene3D>
  );
}
