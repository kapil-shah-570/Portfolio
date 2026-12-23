import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

export type StackCard = { title: string; image?: string; label?: string };

/** A fanned deck of cards in 3D. It spreads out further when hovered. */
export function CardStack3D({ cards, fallbackLabel = "Portfolio" }: { cards: StackCard[]; fallbackLabel?: string }) {
  const deck = cards.slice(0, 3);
  while (deck.length < 3) deck.push({ title: ["Design", "Build", "Ship"][deck.length], label: fallbackLabel });

  return (
    <Scene3D className="stack3d" intensity={16}>
      <div className="stack3d-stage" data-stage aria-hidden="true">
        <div className="stack3d-glow" />
        {deck.map((card, index) => (
          <div key={`${card.title}-${index}`} className="stack3d-card" style={{ "--i": index } as CSSProperties}>
            {card.image
              ? <img src={card.image} alt="" />
              : <div className="stack3d-placeholder"><span>{card.label ?? fallbackLabel}</span></div>}
            <div className="stack3d-caption">
              <small>{card.label ?? fallbackLabel}</small>
              <strong>{card.title}</strong>
            </div>
          </div>
        )).reverse()}
      </div>
    </Scene3D>
  );
}
