export function isGrayOnWhite(color) {
  const [r, g, b, a = 1] = color.match(/[\d.]+/g).map(Number);
  const blend = (c) => Math.round(c * a + 255 * (1 - a));
  const [br, bg, bb] = [blend(r), blend(g), blend(b)];

  const isGray =
    Math.abs(br - bg) <= 10 &&
    Math.abs(bg - bb) <= 10 &&
    br > 80 &&
    br < 220;

  return { isGray, blended: `rgb(${br}, ${bg}, ${bb})` };
}