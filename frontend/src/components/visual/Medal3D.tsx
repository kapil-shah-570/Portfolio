import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

/** A spinning medal with real thickness (stacked discs) and a front and back face. */
export function Medal3D({ front = "Certified", back = "Verified" }: { front?: string; back?: string }) {
  return (
    <Scene3D className="medal3d" intensity={12}>
      <div className="medal3d-stage" data-stage aria-hidden="true">
        <div className="medal3d-ribbon medal3d-ribbon-a" />
        <div className="medal3d-ribbon medal3d-ribbon-b" />
        <div className="medal3d-spin">
          {Array.from({ length: 10 }, (_, index) => (
            <span key={index} className="medal3d-edge" style={{ "--d": index } as CSSProperties} />
          ))}
          <div className="medal3d-face medal3d-front">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="m9 12 2 2 4-4" /><circle cx="12" cy="12" r="8.5" /></svg>
            <strong>{front}</strong>
          </div>
          <div className="medal3d-face medal3d-back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 3.5 14.6 9l6 .6-4.5 4 1.3 5.9L12 16.6l-5.4 2.9 1.3-5.9-4.5-4 6-.6Z" /></svg>
            <strong>{back}</strong>
          </div>
        </div>
        <div className="medal3d-shadow" />
      </div>
    </Scene3D>
  );
}
