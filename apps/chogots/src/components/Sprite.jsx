// A game sprite drawn pixel-crisp at a whole-number scale. For sheets, `cols`/`rows`
// give the grid and `col`/`row` pick the cell; `w`/`h` are one cell's source size.
export default function Sprite({ name, w = 16, h = w, scale = 3, cols = 1, rows = 1, col = 0, row = 0, className = '', label }) {
  const style = {
    width: w * scale,
    height: h * scale,
    backgroundImage: `url(/chogots/${name}.png)`,
    backgroundSize: `${cols * w * scale}px ${rows * h * scale}px`,
    backgroundPosition: `${-col * w * scale}px ${-row * h * scale}px`,
  };
  return (
    <span
      className={`sprite ${className}`}
      style={style}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
    ></span>
  );
}
