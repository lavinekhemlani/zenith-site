// One type scale for the whole site, from the deck (design/zenith-slides/deck.css) scaled to the web.
// Used by font_check.mjs (fails the build on an off-scale size) and by snap_type.mjs (moves source onto it).
export const SCALE = [11, 12, 13, 15, 17, 20, 24, 32, 40, 48, 56, 64, 76, 88];
export const WEIGHTS = [300, 400, 500];
export const snap = (px) => SCALE.reduce((b, s) => (Math.abs(s - px) < Math.abs(b - px) || (Math.abs(s - px) === Math.abs(b - px) && s > b) ? s : b), SCALE[0]);
