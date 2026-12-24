/**
 * Glowing circles that drift diagonally across a photo, from the bottom-left corner to
 * the top-right, with a light streak following the same path. Place it inside a
 * positioned frame that clips its overflow. Decorative only.
 */
export function ImageOrbs() {
  return (
    <span className="img-orbs" aria-hidden="true">
      <b className="img-orbs-streak" />
      {Array.from({ length: 6 }, (_, index) => <i key={index} />)}
    </span>
  );
}
