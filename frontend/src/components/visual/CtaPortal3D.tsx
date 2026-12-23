import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

const BUBBLES = [
  { text: "Hi there 👋", x: "-6%", y: "12%", z: 90, d: "0s" },
  { text: "New project?", x: "58%", y: "4%", z: 140, d: "-2s" },
  { text: "Let’s build it 🚀", x: "50%", y: "74%", z: 110, d: "-4s" },
];

/**
 * The 3D scene beside the "Start a conversation" call to action: a glowing message core
 * inside three gyroscope rings, a paper plane flying an orbit, chat bubbles floating at
 * different depths, sonar pulses and a moving grid floor. Leans toward the pointer.
 * Decorative only.
 */
export function CtaPortal3D() {
  return (
    <Scene3D className="cta3d" intensity={16}>
      <div className="cta3d-stage" data-stage aria-hidden="true">
        <div className="cta3d-floor"><span /></div>
        <span className="cta3d-pulse" />
        <span className="cta3d-pulse cta3d-pulse-b" />
        <div className="cta3d-gyro">
          <span className="cta3d-ring cta3d-ring-a"><i /></span>
          <span className="cta3d-ring cta3d-ring-b"><i /></span>
          <span className="cta3d-ring cta3d-ring-c"><i /></span>
          <span className="cta3d-core">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
              <path className="cta3d-dots" d="M8.5 12h.01M12 12h.01M15.5 12h.01" strokeWidth="2.6" />
            </svg>
          </span>
        </div>
        <div className="cta3d-plane-orbit">
          <span className="cta3d-plane">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M2.5 11.2 21 3.5l-4.6 17.3-5.2-5.6-4.6 3.2 1-5.4L2.5 11.2Zm6.6 1.9 9.3-7.1-7.6 8.3" /></svg>
          </span>
        </div>
        {BUBBLES.map((bubble) => (
          <span
            key={bubble.text}
            className="cta3d-bubble"
            style={{ "--x": bubble.x, "--y": bubble.y, "--z": `${bubble.z}px`, "--d": bubble.d } as CSSProperties}
          >
            {bubble.text}
          </span>
        ))}
        {Array.from({ length: 8 }, (_, index) => <i key={index} className="cta3d-spark" style={{ "--k": index } as CSSProperties} />)}
      </div>
    </Scene3D>
  );
}
