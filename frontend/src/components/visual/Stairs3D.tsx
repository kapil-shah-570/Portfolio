import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

export type StairStep = { year: string; title: string; company?: string };

const BLOCKS = 8;

type Sign = StairStep & { at: number; kind: "past" | "now" | "next" };

/**
 * An endless 3D career staircase. Eight solid steps flow down the stairs and are
 * recycled at the top, so the stairs never end, while an avatar hops up one step
 * per beat: it reads as climbing forever. Signposts stay in place along the
 * stairs: past roles below, the current role above the avatar, "Next" at the top.
 */
export function Stairs3D({
  steps,
  current,
  since,
  avatar = "/profile-picture.png",
}: {
  /** Roles in chronological order (oldest first). */
  steps: StairStep[];
  /** The role held now; defaults to the latest step. */
  current?: StairStep;
  /** Year the climb started, e.g. "2021". */
  since?: string;
  avatar?: string;
}) {
  const now = current ?? steps.at(-1);
  // The most recent earlier role; the full history is in the timeline below the hero.
  const previous = steps.filter((step) => !(now && step.title === now.title && step.year === now.year)).at(-1);
  // Positions are step numbers (0 = bottom, 7 = top); the avatar stands on step 3.
  const signs: Sign[] = [
    ...(previous ? [{ ...previous, at: 0.5, kind: "past" as const }] : []),
    ...(now ? [{ ...now, year: `Now · ${now.year}`, at: 3, kind: "now" as const }] : []),
    { year: "Next", title: "Your team?", company: "Let’s build it", at: 6, kind: "next" },
  ];

  return (
    <Scene3D className="stairs3d" intensity={9}>
      <div className="stairs3d-stage" data-stage>
        <div className="stairs3d-glow" aria-hidden="true" />
        <div className="stairs3d-beam" aria-hidden="true" />
        <div className="stairs3d-floor" aria-hidden="true">
          <span className="stairs3d-shadow" />
          {Array.from({ length: BLOCKS }, (_, block) => (
            <div key={block} className="stairs3d-block" style={{ "--i": block } as CSSProperties}>
              <span className="stairs3d-face stairs3d-side-front" />
              <span className="stairs3d-face stairs3d-side-back" />
              <span className="stairs3d-face stairs3d-side-left" />
              <span className="stairs3d-face stairs3d-side-right" />
              <span className="stairs3d-face stairs3d-top" />
            </div>
          ))}
          {signs.map((sign) => (
            <span key={`${sign.kind}-${sign.at}`} className={`stairs3d-sign is-${sign.kind}`} style={{ "--sp": sign.at } as CSSProperties}>
              <b>{sign.year}</b>
              <strong>{sign.title}</strong>
              {sign.company && <small>{sign.company}</small>}
            </span>
          ))}
          <span className="stairs3d-climber">
            <span className="stairs3d-climber-hop">
              {/* eslint-disable-next-line @next/next/no-img-element -- tiny decorative avatar */}
              <img src={avatar} alt="" />
            </span>
            <span className="stairs3d-landing" />
            <span className="stairs3d-trail" />
            <span className="stairs3d-trail" />
          </span>
        </div>

        <span className="stairs3d-spark stairs3d-spark-a" aria-hidden="true" />
        <span className="stairs3d-spark stairs3d-spark-b" aria-hidden="true" />
        <span className="stairs3d-spark stairs3d-spark-c" aria-hidden="true" />
        <span className="stairs3d-spark stairs3d-spark-d" aria-hidden="true" />
        <span className="stairs3d-spark stairs3d-spark-e" aria-hidden="true" />
        <span className="stairs3d-spark stairs3d-spark-f" aria-hidden="true" />

        <div className="stairs3d-card stairs3d-card-loop">
          <b aria-hidden="true">∞</b>
          <span>
            <strong>{since ? `Climbing since ${since}` : "Always climbing"}</strong>
            <small>Every role is a step up</small>
          </span>
        </div>
      </div>
    </Scene3D>
  );
}
