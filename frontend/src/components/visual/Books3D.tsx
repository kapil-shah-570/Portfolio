import type { CSSProperties } from "react";
import { Scene3D } from "./Scene3D";

const BOOKS = [
  { w: 226, t: 46, turn: "-4deg", tone: "a" },
  { w: 206, t: 40, turn: "7deg", tone: "b" },
  { w: 190, t: 44, turn: "-9deg", tone: "c" },
];
// Each book rests on the ones below it: its top edge sits at the summed thickness.
const OFFSETS = BOOKS.map((_, index) => BOOKS.slice(0, index + 1).reduce((sum, book) => sum + book.t, 0));
const PILE_HEIGHT = OFFSETS[OFFSETS.length - 1];
const SYMBOLS = ["∑", "π", "{ }", "</>", "λ", "A+", "∫", "01"];

/** A stack of solid books (six faces each) with a graduation cap floating above. */
export function Books3D({ labels = [] }: { labels?: string[] }) {
  const spines = [...labels.slice(0, 3)];
  const defaults = ["Fundamentals", "Engineering", "Lifelong learning"];
  while (spines.length < 3) spines.push(defaults[spines.length]);

  return (
    <Scene3D className="books3d" intensity={14}>
      <div className="books3d-stage" data-stage aria-hidden="true">
        <div className="books3d-glow" />
        <div className="books3d-pile">
          {BOOKS.map((book, index) => {
            const style = { "--w": `${book.w}px`, "--t": `${book.t}px`, "--y": `${-OFFSETS[index]}px`, "--turn": book.turn, "--i": index } as CSSProperties;
            return (
              <div key={index} className={`books3d-book tone-${book.tone}`} style={style}>
                <span className="bf bf-spine"><b>{spines[index]}</b></span>
                <span className="bf bf-back" />
                <span className="bf bf-top" />
                <span className="bf bf-bottom" />
                <span className="bf bf-pages bf-right" />
                <span className="bf bf-pages bf-left" />
              </div>
            );
          })}
          <div className="books3d-cap" style={{ "--y": `${-PILE_HEIGHT - 70}px` } as CSSProperties}>
            <div className="cap-spin">
              <span className="cap-board" />
              <span className="cap-crown" />
              <span className="cap-tassel" />
            </div>
          </div>
        </div>
        <div className="books3d-shadow" />
        {/* Knowledge symbols drifting up out of the books. */}
        {SYMBOLS.map((symbol, index) => (
          <span key={symbol} className="books3d-symbol" style={{ "--i": index, "--x": `${18 + ((index * 37) % 64)}%` } as CSSProperties}>{symbol}</span>
        ))}
      </div>
    </Scene3D>
  );
}
