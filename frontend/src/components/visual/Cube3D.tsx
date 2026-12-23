import type { CSSProperties } from "react";

const defaultFaces = ["Next.js", "Node.js", "MongoDB", "AWS", "Docker", "React"];

export function Cube3D({ faces = defaultFaces, size = 132 }: { faces?: string[]; size?: number }) {
  return (
    <div className="cube-scene" style={{ "--cube": `${size}px` } as CSSProperties} aria-hidden="true">
      <div className="cube">
        {faces.slice(0, 6).map((face) => (
          <span key={face} className="cube-face">{face}</span>
        ))}
      </div>
      <div className="cube-shadow" />
    </div>
  );
}
