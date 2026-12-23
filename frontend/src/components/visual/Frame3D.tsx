import type { ReactNode } from "react";
import { Scene3D } from "./Scene3D";

/** An image (or custom content) in a tilting frame with chips floating at different depths. */
export function Frame3D({
  src,
  alt = "",
  chips = [],
  contain = false,
  children,
}: {
  src?: string;
  alt?: string;
  chips?: string[];
  contain?: boolean;
  children?: ReactNode;
}) {
  return (
    <Scene3D className="frame3d" intensity={12}>
      <div className="frame3d-stage" data-stage>
        <div className="frame3d-back" aria-hidden="true" />
        <figure className={`frame3d-figure ${contain ? "is-contain" : ""}`}>
          {src ? <img src={src} alt={alt} /> : children}
        </figure>
        {chips.slice(0, 3).map((chip, index) => (
          <span key={chip} className={`frame3d-chip frame3d-chip-${index + 1}`} aria-hidden="true">{chip}</span>
        ))}
      </div>
    </Scene3D>
  );
}
