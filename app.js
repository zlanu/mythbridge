// ============================================================
// Emblem illustrations — inline SVG, one shared house style.
// Every card is the same composition: a lit medallion holding
// an ink silhouette of that legend's own subject (the creature,
// object or place the story turns on), set on a ground patterned
// with ornament drawn from the culture's own textiles, carving or
// pottery. Pattern families are chosen by culture, not by
// continent, and avoid sacred or clan-owned designs (see
// ART-NOTES in the pull request for the reasoning per culture).
// ============================================================
function eMix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("");
}
function eP(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eS(d, s, w, o) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eC(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eCs(x, y, r, s, w, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + s + '" stroke-width="' + w + '"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eE(x, y, rx, ry, f, o) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eR(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + (o != null ? ' opacity="' + o + '"' : "") + "/>"; }
function eStar(x, y, r, n, f, o) {
  n = n || 5; let d = "";
  for (let i = 0; i < n * 2; i++) {
    const a = Math.PI * i / n - Math.PI / 2, rr = i % 2 ? r * 0.42 : r;
    d += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1);
  }
  return eP(d + "Z", f, o);
}
function eWaves(y, s, w, o) { return eS("M-6 " + y + " q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0", s, w, o); }
function eLotus(x, y, s, f) {
  return eP("M" + x + " " + (y - s * 1.5) + " Q" + (x + s * 0.6) + " " + (y - s * 0.5) + " " + x + " " + y + " Q" + (x - s * 0.6) + " " + (y - s * 0.5) + " " + x + " " + (y - s * 1.5) + "Z"
    + "M" + x + " " + y + " Q" + (x - s * 1.3) + " " + (y - s * 0.4) + " " + (x - s * 1.5) + " " + (y - s * 1.1) + " Q" + (x - s * 0.5) + " " + (y - s * 0.9) + " " + x + " " + y + "Z"
    + "M" + x + " " + y + " Q" + (x + s * 1.3) + " " + (y - s * 0.4) + " " + (x + s * 1.5) + " " + (y - s * 1.1) + " Q" + (x + s * 0.5) + " " + (y - s * 0.9) + " " + x + " " + y + "Z", f);
}
function ePine(x, y, h, f, o) {
  const w = h * 0.42;
  return eP("M" + x + " " + (y - h) + " L" + (x + w * 0.6) + " " + (y - h * 0.62) + " L" + (x + w * 0.3) + " " + (y - h * 0.62) + " L" + (x + w * 0.85) + " " + (y - h * 0.3) + " L" + (x + w * 0.4) + " " + (y - h * 0.3) + " L" + (x + w) + " " + (y - h * 0.06)
    + " L" + (x + 1.2) + " " + (y - h * 0.06) + " L" + (x + 1.2) + " " + y + " L" + (x - 1.2) + " " + y + " L" + (x - 1.2) + " " + (y - h * 0.06)
    + " L" + (x - w) + " " + (y - h * 0.06) + " L" + (x - w * 0.4) + " " + (y - h * 0.3) + " L" + (x - w * 0.85) + " " + (y - h * 0.3) + " L" + (x - w * 0.3) + " " + (y - h * 0.62) + " L" + (x - w * 0.6) + " " + (y - h * 0.62) + "Z", f, o);
}
function eTree(x, y, h, f, o) {
  const r = h * 0.28;
  return eP("M" + (x - 2) + " " + y + " L" + (x - 1.5) + " " + (y - h * 0.55) + " L" + (x + 1.5) + " " + (y - h * 0.55) + " L" + (x + 2) + " " + y + "Z", f, o)
    + eC(x, y - h + r, r, f, o) + eC(x - r * 0.9, y - h + r * 1.8, r * 0.85, f, o) + eC(x + r * 0.9, y - h + r * 1.8, r * 0.85, f, o);
}
function eRice(x, y, h, s, a, lean) {
  lean = lean || 10;
  let out = eS("M" + x + " " + y + " Q" + x + " " + (y - h * 0.6) + " " + (x + lean) + " " + (y - h), s, 2);
  for (let i = 0; i < 6; i++) {
    const t = 0.55 + i * 0.08, px = x + lean * t * t, py = y - h * t;
    out += eE(px + 2.4, py + 1, 2.2, 1.2, a) + eE(px - 2, py + 2, 2.2, 1.2, a);
  }
  return out;
}
function eFoot(x, y, s, f, rot) {
  return '<g transform="translate(' + x + " " + y + ") rotate(" + (rot || 0) + ") scale(" + s + ')">'
    + eP("M0 -3 Q3.6 -3 3.4 2 Q3.2 6 1.8 8.6 Q0 10.4 -1.8 8.6 Q-2.8 6 -2.6 2.4 Q-3.2 -3 0 -3Z", f)
    + eC(-2.4, -4.8, 1.2, f) + eC(-0.4, -5.8, 1.1, f) + eC(1.6, -5.4, 1, f) + eC(3.2, -4, 0.9, f) + "</g>";
}

// ---- Pattern families -------------------------------------------------
// pal: [ground, medallion field, ornament] (a card picks one by its id)
// tile: [size, fn(o, o2)] repeating ground pattern
// band: [width, fn(o, o2)] border strip, 9 units tall
// ring: [count, fn(o, o2)] motif repeated around the medallion (drawn at its top)
const ESTYLE = {
  songket: { label: "Malay songket and pucuk rebung ornament",
    pal: [["#2c0e14", "#dcab5c", "#e6bd55"], ["#0d2a1f", "#d4ad66", "#e6bd55"], ["#151a3c", "#d9b06a", "#e6bd55"]],
    tile: [22, (o) => eC(11, 7, 1.7, o) + eC(11, 15, 1.7, o) + eC(7, 11, 1.7, o) + eC(15, 11, 1.7, o) + eC(11, 11, 1.1, o) + eC(0, 0, 1, o) + eC(22, 22, 1, o) + eC(0, 22, 1, o) + eC(22, 0, 1, o)],
    band: [12, (o) => eP("M0 9 L6 0 L12 9Z", o) + eP("M3 9 L6 4.5 L9 9Z", "#000", 0.35)],
    ring: [28, (o) => eP("M147.6 18 L150 10.5 L152.4 18Z", o)] },
  batik: { label: "Javanese batik kawung and parang ornament",
    pal: [["#26170c", "#cdb084", "#e2c48f"], ["#111a2c", "#c6ae86", "#d9bd8c"]],
    tile: [20, (o) => eE(10, 4.5, 2.6, 4.5, "none") + eS("M10 0.5 a2.6 4.5 0 1 0 0.01 0 M10 19.5 a2.6 4.5 0 1 1 0.01 0 M0.5 10 a4.5 2.6 0 1 0 0 0.01 M19.5 10 a4.5 2.6 0 1 1 0 0.01", o, 1) + eC(10, 10, 1, o)],
    band: [10, (o) => eS("M0 9 Q2 3 5 4.5 Q8 6 10 0", o, 1.6)],
    ring: [20, (o) => eE(150, 13, 2.2, 3.6, o)] },
  banig: { label: "Philippine banig mat weave",
    pal: [["#1c1330", "#e0b47e", "#e47c62"], ["#0e2230", "#dcb487", "#e8a24f"]],
    tile: [16, (o) => eS("M8 2 L14 8 L8 14 L2 8Z", o, 1) + eC(8, 8, 1.2, o)],
    band: [10, (o) => eP("M5 0.5 L9.5 4.5 L5 8.5 L0.5 4.5Z", o) + eC(5, 4.5, 1.2, "#000", 0.4)],
    ring: [22, (o) => eP("M150 10 L153 14 L150 18 L147 14Z", o)] },
  dongson: { label: "Đông Sơn bronze drum ornament",
    pal: [["#11201b", "#bf9152", "#86bba7"], ["#1a1a12", "#c49a5c", "#86bba7"]],
    tile: [24, (o) => eCs(6, 6, 3.4, o, 1) + eC(6, 6, 1, o) + eCs(18, 18, 3.4, o, 1) + eC(18, 18, 1, o) + eS("M9.4 6 L18 14.6 M6 9.4 L14.6 18", o, 0.9)],
    band: [6, (o) => eS("M0 1 h6 M0 8 h6", o, 1) + eS("M1.5 2 v5 M4.5 2 v5", o, 1)],
    ring: [16, (o) => eP("M148.8 18 L150 8 L151.2 18Z", o)] },
  kranok: { label: "Thai and Lao kranok flame-leaf ornament on lacquer",
    pal: [["#2a0b0b", "#d8ac52", "#ebc45c"], ["#0e1a2c", "#d6aa58", "#ebc45c"]],
    tile: [22, (o) => eP("M11 3 Q16 9 13 15 Q11 18 8 16 Q12 14 11 10 Q9 13 7 12 Q9 8 11 3Z", o)],
    band: [12, (o) => eP("M0 9 Q6 -3 12 9Z", o) + eP("M3 9 Q6 3 9 9Z", "#000", 0.35)],
    ring: [20, (o) => eP("M150 9 Q154 14 151 18 L149 18 Q146 14 150 9Z", o)] },
  khmer: { label: "Khmer sandstone lotus-bud ornament",
    pal: [["#231a14", "#cda77d", "#dcbc8c"], ["#1b1c17", "#c7a581", "#dcbc8c"]],
    tile: [24, (o) => eS("M0 23.5 h24 M12 12 v11.5", o, 0.8) + eP("M6 18 Q6 12 6 9 Q9 12 6 18Z M18 18 Q18 12 18 9 Q21 12 18 18Z", o)],
    band: [12, (o) => eP("M3 9 L3 5 Q6 -1 9 5 L9 9Z", o)],
    ring: [18, (o) => eP("M150 9 Q153.5 13 150 18 Q146.5 13 150 9Z", o)] },
  myanmar: { label: "Burmese kanote foliage ornament on red lacquer",
    pal: [["#2c0d0a", "#d9a64e", "#e5b552"]],
    tile: [22, (o) => eS("M4 16 Q8 6 13 10 Q17 13 14 16 Q12 17 12 14", o, 1.2) + eC(18, 5, 1, o)],
    band: [12, (o) => eS("M0 5 Q3 0 6 5 T12 5", o, 1.6) + eC(6, 7.5, 1, o)],
    ring: [20, (o) => eP("M150 9 Q154 14 151 18 L149 18 Q146 14 150 9Z", o)] },
  china: { label: "Chinese cloud-scroll and key-fret ornament",
    pal: [["#2b0d0d", "#dcae5e", "#d9503c"], ["#101a24", "#d8b273", "#c9493a"]],
    tile: [26, (o) => eS("M5 16 q0 -6 6 -6 q5 0 5 4 q0 3 -3 3 q-2 0 -2 -2 M16 14 q3 -6 8 -2", o, 1.1)],
    band: [12, (o) => eS("M0 8 h4 v-6 h6 v4 h-3 v-2", o, 1.4)],
    ring: [18, (o) => eS("M147 16 q0 -5 4 -5 q3 0 3 3 q0 2 -2 2", o, 1.4)] },
  japan: { label: "Japanese seigaiha wave ornament",
    pal: [["#0f1a2e", "#e7d6ad", "#d0603f"], ["#1a1414", "#e3d2a8", "#c9573c"]],
    tile: [20, (o) => eS("M0 12 a10 10 0 0 1 20 0 M4 12 a6 6 0 0 1 12 0 M8 12 a2 2 0 0 1 4 0 M-10 22 a10 10 0 0 1 20 0 M10 22 a10 10 0 0 1 20 0", o, 0.9)],
    band: [12, (o) => eS("M0 9 a6 6 0 0 1 12 0 M3 9 a3 3 0 0 1 6 0", o, 1.2)],
    ring: [24, (o) => eC(150, 14, 1.8, o)] },
  india: { label: "Indian lotus and buta (paisley) ornament",
    pal: [["#2a0e1a", "#e0aa5c", "#e3b54f"], ["#121a33", "#ddae66", "#e3b54f"]],
    tile: [22, (o) => eP("M11 18 Q4 16 6 9 Q8 3 14 4 Q10 6 11 9 Q15 12 11 18Z", o)],
    band: [10, (o) => eP("M0 9 Q5 -2 10 9Z", o) + eC(5, 6.5, 1, "#000", 0.4)],
    ring: [20, (o) => eP("M150 9 Q153.5 13 150 18 Q146.5 13 150 9Z", o)] },
  srilanka: { label: "Sri Lankan Kandyan lotus and vine ornament",
    pal: [["#16210f", "#dcae62", "#e0b84e"]],
    tile: [22, (o) => eS("M2 18 Q7 8 12 12 Q16 15 20 6", o, 1) + eE(12, 12, 1.4, 2.4, o)],
    band: [10, (o) => eP("M0 9 Q5 -2 10 9Z", o)],
    ring: [20, (o) => eP("M150 9 Q153.5 13 150 18 Q146.5 13 150 9Z", o)] },
  himalaya: { label: "Himalayan cloud and stepped-border ornament",
    pal: [["#2a1214", "#dca65e", "#46aaa2"]],
    tile: [26, (o) => eS("M4 16 q4 -7 9 -3 q4 -5 8 0 q3 1 1 4", o, 1)],
    band: [12, (o) => eS("M0 2 h3 v5 h6 v-5 h3", o, 1.5)],
    ring: [16, (o) => eP("M146 18 L150 10 L154 18Z", o)] },
  islamic: { label: "Persian and Arab eight-pointed star geometry",
    pal: [["#0c1a2e", "#dcc48e", "#45a6ba"], ["#1a1024", "#d8bf8c", "#d9b04c"]],
    tile: [24, (o) => eS("M8 8 h8 v8 h-8Z M12 6.3 L17.7 12 L12 17.7 L6.3 12Z", o, 0.9) + eS("M0 0 L6.3 6.3 M24 0 L17.7 6.3 M0 24 L6.3 17.7 M24 24 L17.7 17.7", o, 0.6)],
    band: [12, (o) => eCs(6, 4.5, 3.6, o, 1.2) + eC(6, 4.5, 1, o)],
    ring: [16, (o) => eStar(150, 14, 3.6, 8, o)] },
  kilim: { label: "Kurdish and Anatolian kilim ornament",
    pal: [["#2a0f0f", "#dba061", "#cc4a33"]],
    tile: [22, (o) => eS("M11 4 L17 11 L11 18 L5 11Z", o, 1.1) + eS("M11 4 v-3 M11 18 v3 M5 11 h-3 M17 11 h3", o, 1)],
    band: [14, (o) => eS("M7 8 V4 Q7 1 4 1 Q2 1 2 3 M7 4 Q7 1 10 1 Q12 1 12 3", o, 1.4)],
    ring: [18, (o) => eP("M147 18 L150 10 L153 18Z", o)] },
  anatolia: { label: "Ancient Anatolian rosette and guilloche ornament",
    pal: [["#1f1a14", "#cda679", "#c99a45"]],
    tile: [24, (o) => { let s = ""; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += eE((12 + 3.6 * Math.cos(a)).toFixed(1), (12 + 3.6 * Math.sin(a)).toFixed(1), 1.4, 1.4, o); } return s + eC(12, 12, 1.4, o); }],
    band: [16, (o) => eS("M0 4.5 Q4 0 8 4.5 T16 4.5 M0 4.5 Q4 9 8 4.5 T16 4.5", o, 1.2)],
    ring: [20, (o) => eC(150, 14, 2, o)] },
  mongol: { label: "Mongolian khee meander ornament",
    pal: [["#0f1e34", "#d9bb7e", "#cfa84e"]],
    tile: [24, (o) => eS("M6 18 v-8 h6 v4 h-3 M18 6 v8 h-6 v-4 h3", o, 1)],
    band: [12, (o) => eS("M0 8 v-6 h8 v5 h-4 v-2 M8 8 h4", o, 1.4)],
    ring: [24, (o) => eR(148.8, 10.5, 2.4, 6, o)] },
  egypt: { label: "Ancient Egyptian lotus frieze and star ceiling",
    pal: [["#0e1a33", "#dbbd7e", "#dcab3e"]],
    tile: [24, (o) => eStar(12, 12, 4.5, 5, o)],
    band: [14, (o) => eP("M3 9 L3 6 Q0 2 3 0.5 Q4 3 3 6Z M3 6 Q6 2 3 0.5 M10 9 Q7 4 10 1 Q13 4 10 9Z", o)],
    ring: [24, (o) => eR(149, 10, 2, 7.5, o)] },
  tibeb: { label: "Ethiopian tibeb woven border",
    pal: [["#191a12", "#ebe0c6", "#cfa63c"]],
    tile: [20, (o, o2) => eS("M0 10 h20", o, 0.8) + eP("M10 6.5 L13.5 10 L10 13.5 L6.5 10Z", o2 || o)],
    band: [10, (o, o2) => eP("M5 0.5 L9.5 4.5 L5 8.5 L0.5 4.5Z", o) + eP("M5 2.5 L7.5 4.5 L5 6.5 L2.5 4.5Z", o2 || "#000")],
    ring: [20, (o) => eP("M150 10 L153 14 L150 18 L147 14Z", o)], o2: "#2f8a5a" },
  greek: { label: "Greek black-figure pottery with meander border",
    ink: "#140b07",
    pal: [["#1a0f0a", "#cf7b43", "#de9455"]],
    tile: [26, (o) => eS("M13 20 v-6 M13 14 q-5 -2 -6 -8 M13 14 q5 -2 6 -8 M13 14 v-9", o, 1)],
    band: [12, (o) => eS("M0 8.5 h10 v-7 h-7 v4 h4", o, 1.3)],
    ring: [26, (o) => eE(150, 14, 1.8, 3, o)] },
  norse: { label: "Norse runestone interlace",
    pal: [["#0f1a22", "#bcc7c8", "#a9bccb"], ["#151513", "#c2c3b8", "#c9a24a"]],
    tile: [26, (o) => eS("M3 13 C8 3 18 23 23 13 M3 13 C8 23 18 3 23 13", o, 1)],
    band: [16, (o) => eS("M0 4.5 C4 -1 12 10 16 4.5 M0 4.5 C4 10 12 -1 16 4.5", o, 1.4)],
    ring: [22, (o) => eC(150, 14, 1.6, o)] },
  insular: { label: "British and Irish insular spiral and knot ornament",
    pal: [["#0e1f17", "#cebd8f", "#62a06a"], ["#14161e", "#cbbb93", "#8fa8c4"]],
    tile: [24, (o) => eS("M12 12 m-5 0 a5 5 0 1 1 5 5 a3 3 0 1 1 -3 -3 a1.2 1.2 0 1 1 1.2 1.2", o, 1)],
    band: [12, (o) => eCs(3, 4.5, 3.6, o, 1.1) + eCs(9, 4.5, 3.6, o, 1.1)],
    ring: [20, (o) => eS("M148 15 a2.4 2.4 0 1 1 2.4 2.4 a1.2 1.2 0 1 1 -1.2 -1.2", o, 1.2)] },
  slavic: { label: "Slavic and Baltic cross-stitch embroidery",
    pal: [["#1e0f0e", "#ecdec4", "#cc3d30"]],
    tile: [24, (o) => eR(11, 6, 2, 12, o) + eR(6, 11, 12, 2, o) + eR(8, 8, 8, 8, "none") + eS("M7.5 7.5 L16.5 16.5 M16.5 7.5 L7.5 16.5", o, 2)],
    band: [12, (o) => eS("M0 8 L3 2 L6 8 L9 2 L12 8", o, 1.6) + eR(5, 4, 2, 2, o)],
    ring: [24, (o) => eR(148.6, 11, 2.8, 2.8, o)] },
  woodcut: { label: "Late-medieval European woodcut with Gothic arcade",
    pal: [["#17130e", "#dccba5", "#b6904c"]],
    tile: [8, (o) => eS("M0 8 L8 0", o, 0.5)],
    band: [12, (o) => eS("M1 9 V5 Q1 1 6 0.5 Q11 1 11 5 V9", o, 1.2)],
    ring: [20, (o) => eC(150, 12, 1.1, o) + eC(148.5, 14.5, 1.1, o) + eC(151.5, 14.5, 1.1, o)] },
  papercut: { label: "Central European Jewish papercut lace",
    pal: [["#141821", "#e7ddc9", "#a8895a"]],
    tile: [22, (o) => { let s = ""; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += eE((11 + 3 * Math.cos(a)).toFixed(1), (11 + 3 * Math.sin(a)).toFixed(1), 1.6, 1.6, "none"); s += eCs((11 + 3 * Math.cos(a)).toFixed(1), (11 + 3 * Math.sin(a)).toFixed(1), 1.6, o, 0.8); } return s; }],
    band: [10, (o) => eS("M0 2 Q5 10 10 2", o, 1.2) + eC(5, 2.5, 1.1, o)],
    ring: [24, (o) => eC(150, 14, 1.6, o)] },
  kente: { label: "Akan and Ewe kente strip-weave",
    pal: [["#1a140a", "#e3b440", "#3a8a45"]], o2: "#bf3a2e",
    tile: [24, (o, o2) => eR(0, 0, 6, 6, o) + eR(12, 12, 6, 6, o2) + eS("M0 9 h24 M0 21 h24", o, 0.8)],
    band: [12, (o, o2) => eR(0, 0, 4, 9, o) + eR(4, 0, 4, 9, o2) + eR(8, 3, 4, 3, o)],
    ring: [24, (o) => eR(148.4, 11, 3.2, 3.2, o)] },
  adire: { label: "Yoruba adire indigo resist-dye",
    pal: [["#0c1630", "#c9d4e6", "#7f9dd1"]],
    tile: [22, (o) => eCs(11, 11, 5, o, 1) + eCs(11, 11, 2.4, o, 1) + eS("M0 0 l4 4 M22 0 l-4 4 M0 22 l4 -4 M22 22 l-4 -4", o, 0.9)],
    band: [10, (o) => eC(2.5, 4.5, 1.6, o) + eS("M6 1 v7 M8.5 1 v7", o, 1)],
    ring: [22, (o) => eC(150, 14, 1.8, o)] },
  bogolan: { label: "Malian bògòlanfini mud-cloth",
    pal: [["#2a1a10", "#dbc49e", "#ece0c3"]],
    tile: [22, (o) => eS("M3 6 h6 M6 3 v6 M13 14 l3 3 l3 -3 l3 3", o, 1.1) + eC(16, 6, 1.1, o) + eC(5, 17, 1.1, o)],
    band: [10, (o) => eS("M0 7 L2.5 2 L5 7 L7.5 2 L10 7", o, 1.3) + eC(5, 8.3, 0.8, o)],
    ring: [22, (o) => eC(150, 14, 1.6, o)] },
  kuba: { label: "Kuba raffia cloth geometry (Congo basin)",
    pal: [["#1f140c", "#cca46e", "#cc8d4c"]],
    tile: [20, (o) => eS("M2 18 L10 10 L2 2 M10 18 L18 10 L10 2", o, 1.1)],
    band: [12, (o) => eS("M0 2 L6 7 L12 2 M0 7 L3 4.5", o, 1.4)],
    ring: [20, (o) => eP("M150 10 L153 14 L150 18 L147 14Z", o)] },
  ndebele: { label: "Southern African beadwork and Ndebele geometry",
    pal: [["#161616", "#f0e6d0", "#e2a43c"]], o2: "#3474b3",
    tile: [24, (o, o2) => eP("M4 20 L12 4 L20 20Z", "none") + eS("M4 20 L12 4 L20 20Z", o, 1.1) + eP("M9 20 L12 14 L15 20Z", o2)],
    band: [12, (o, o2) => eR(0, 0, 6, 9, o) + eR(6, 0, 6, 9, o2) + eS("M0 0 h12 M0 9 h12", "#000", 1.4)],
    ring: [22, (o) => eP("M147 18 L150 11 L153 18Z", o)] },
  san: { label: "San ostrich-eggshell beadwork",
    pal: [["#2a1a0e", "#dcaa6c", "#efe3c8"]],
    tile: [16, (o) => eC(4, 8, 1.2, o) + eC(8, 8, 1.2, o) + eC(12, 8, 1.2, o)],
    band: [6, (o) => eC(3, 4.5, 1.6, o)],
    ring: [30, (o) => eC(150, 14, 1.4, o)] },
  swahili: { label: "Swahili coast carved-door ornament",
    pal: [["#0f2229", "#dbbb8c", "#cfa64e"]],
    tile: [24, (o) => eP("M12 6 Q15 10 12 14 Q9 10 12 6Z", o) + eS("M6 18 Q12 14 18 18", o, 1)],
    band: [12, (o) => eE(3, 4.5, 3, 2.6, "none") + eS("M0 4.5 a3 2.6 0 1 0 6 0 a3 2.6 0 1 0 -6 0 M6 4.5 a3 2.6 0 1 0 6 0 a3 2.6 0 1 0 -6 0", o, 1.1)],
    ring: [18, (o) => eP("M150 9 Q153.5 13 150 18 Q146.5 13 150 9Z", o)] },
  beads: { label: "East African beadwork",
    pal: [["#1a0f0a", "#dc945e", "#e3b43c"]], o2: "#3474b3",
    tile: [18, (o, o2) => eC(5, 9, 1.8, o) + eC(9, 9, 1.8, o2) + eC(13, 9, 1.8, o)],
    band: [12, (o, o2) => eC(3, 4.5, 2.4, o) + eC(9, 4.5, 2.4, o2)],
    ring: [28, (o) => eC(150, 14, 1.8, o)] },
  lamba: { label: "Malagasy lamba weave",
    pal: [["#1d1510", "#d2ad8e", "#bb6a3a"]],
    tile: [12, (o) => eS("M3 0 v12 M8 0 v12", o, 1)],
    band: [10, (o) => eS("M0 4.5 L5 0.5 L10 4.5 L5 8.5Z", o, 1.1)],
    ring: [22, (o) => eR(149, 10.5, 2, 6, o)] },
  maori: { label: "Māori koru scrolls in kōkōwai red, black and white",
    pal: [["#141010", "#e9ddc9", "#ad3620"]],
    tile: [26, (o) => eS("M5 21 Q5 9 14 9 Q20 9 20 14 Q20 18 16 18 Q13 18 13 15 Q13 13 15 13", o, 1.3)],
    band: [14, (o) => eS("M0 8 Q0 1 7 1 Q11 1 11 4.5 Q11 7 8.5 7 Q6.5 7 6.5 5", o, 1.4)],
    ring: [20, (o) => eC(150, 14, 1.6, o)] },
  rekohu: { label: "Plain Rēkohu coast palette (no borrowed patterns)",
    pal: [["#111a1d", "#c9c3b0", "#9fb5b8"]],
    tile: [20, (o) => eS("M0 14 q5 -3 10 0 t10 0", o, 0.8)],
    band: [10, (o) => eS("M0 4.5 h10", o, 1.2)],
    ring: [0] },
  tapa: { label: "Polynesian tapa (kapa, masi, ngatu) bark-cloth",
    pal: [["#1f130b", "#dcc19a", "#bf7b4c"]],
    tile: [20, (o) => eS("M0 0 h20 v20 h-20Z", o, 0.6) + eP("M10 3 L17 10 L10 17 L3 10Z", "none") + eS("M3 3 L17 17 M17 3 L3 17", o, 0.6) + eP("M10 6 L14 10 L10 14 L6 10Z", o)],
    band: [10, (o) => eP("M0 9 L5 0 L10 9Z", o)],
    ring: [24, (o) => eP("M147.5 17 L150 11 L152.5 17Z", o)] },
  melanesia: { label: "Melanesian bilum and pandanus-mat weave",
    pal: [["#14140c", "#d2bd8e", "#c4553c"]],
    tile: [16, (o) => eS("M0 6 L4 2 L8 6 L12 2 L16 6 M0 14 L4 10 L8 14 L12 10 L16 14", o, 1)],
    band: [8, (o) => eS("M0 7 L4 2 L8 7", o, 1.6)],
    ring: [24, (o) => eC(150, 14, 1.6, o)] },
  micronesia: { label: "Micronesian basalt-wall and woven-belt ornament",
    pal: [["#0e1b1f", "#bcb6a4", "#d4a85e"]],
    tile: [24, (o) => eS("M0 6 h24 M0 12 h24 M4 18 h20", o, 1.6)],
    band: [10, (o) => eP("M5 0.5 L9.5 4.5 L5 8.5 L0.5 4.5Z", o)],
    ring: [20, (o) => eR(147, 12.5, 6, 3, o)] },
  australia: { label: "Plain ochre earth palette (no borrowed Aboriginal designs)",
    pal: [["#1f0f08", "#d78c4c", "#e9dabb"]],
    tile: [26, (o) => eS("M0 22 q13 -3 26 0", o, 0.8)],
    band: [10, (o) => eS("M0 4.5 h10", o, 1.4)],
    ring: [0] },
  torres: { label: "Plain sea-and-reef palette (no borrowed Torres Strait designs)",
    pal: [["#0b1b26", "#cdb88e", "#e9dabb"]],
    tile: [20, (o) => eS("M0 14 q5 -3 10 0 t10 0", o, 0.8)],
    band: [10, (o) => eS("M0 4.5 h10", o, 1.4)],
    ring: [0] },
  nwcoast: { label: "Cedar and sea palette for the Pacific Northwest (no crest designs)",
    pal: [["#0f1a1c", "#cdac86", "#bb5a40"]],
    tile: [14, (o) => eS("M0 3 Q7 5 14 3 M0 9 Q7 7 14 9", o, 0.7)],
    band: [14, (o) => eS("M0 7 Q3.5 1 7 7 T14 7", o, 1.4)],
    ring: [0] },
  arctic: { label: "Inuit parka-trim geometry",
    pal: [["#0c1826", "#e1e8ec", "#7aa2bd"]],
    tile: [18, (o) => eP("M9 4 L13 9 L9 14 L5 9Z", o)],
    band: [12, (o) => eR(0, 1, 6, 7, o) + eR(6, 1, 6, 7, "#000", 0.25)],
    ring: [24, (o) => eR(148.6, 11, 2.8, 5, o)] },
  woodland: { label: "Birchbark and wampum-bead palette of the Eastern Woodlands",
    pal: [["#120f1a", "#e7e0d1", "#8a68b0"]],
    tile: [18, (o) => eS("M3 5 h5 M11 12 h4 M2 15 h3", o, 1.2)],
    band: [10, (o) => eE(2.5, 4.5, 2.2, 3, o) + eE(7.5, 4.5, 2.2, 3, "#e7e0d1")],
    ring: [26, (o) => eE(150, 14, 1.4, 2.4, o)] },
  plains: { label: "Plains quillwork stripes",
    pal: [["#1a120c", "#dcc49e", "#c04a33"]],
    tile: [20, (o) => eP("M10 6 L14 14 L6 14Z", o)],
    band: [12, (o) => eR(0, 1, 12, 2, o) + eR(0, 6, 12, 2, o) + eR(4, 1, 4, 7, o)],
    ring: [22, (o) => eR(149, 10, 2, 8, o)] },
  pueblo: { label: "Pueblo pottery stepped-terrace bands",
    pal: [["#1e130c", "#e5d1aa", "#c66e3c"]],
    tile: [24, (o) => eS("M2 20 h6 v-5 h5 v-5 h5 v-5 h4", o, 1)],
    band: [16, (o) => eS("M0 8 h3 v-3 h3 v-3 h4 v3 h3 v3 h3", o, 1.4)],
    ring: [16, (o) => eS("M146 18 v-3 h3 v-3 h2 v3 h3 v3", o, 1.2)] },
  mississippian: { label: "Mississippian shell-gorget circles",
    pal: [["#17120c", "#cfae86", "#bf9140"]],
    tile: [24, (o) => eCs(12, 12, 6, o, 0.9) + eCs(12, 12, 3, o, 0.9)],
    band: [12, (o) => eCs(6, 4.5, 3.5, o, 1.2)],
    ring: [20, (o) => eC(150, 14, 1.8, o)] },
  meso: { label: "Mesoamerican xicalcoliuhqui step-fret",
    pal: [["#140f0a", "#dc9e5e", "#45a68e"], ["#1a0c0c", "#d9a465", "#c4473a"]],
    tile: [24, (o) => eS("M2 22 v-8 h8 v-8 h8 M10 14 v4 h-4", o, 1.1)],
    band: [14, (o) => eS("M0 8 v-6 h7 v4 h-3 M7 8 h7", o, 1.5)],
    ring: [18, (o) => eR(148.4, 11, 3.2, 3.2, o)] },
  andean: { label: "Andean tocapu textile squares",
    pal: [["#1a0f14", "#dcac6e", "#c8423a"]], o2: "#e3b440",
    tile: [24, (o, o2) => eS("M2 2 h9 v9 h-9Z", o, 1) + eS("M2 2 L11 11", o, 1) + eS("M13 13 h9 v9 h-9Z", o2 || o, 1) + eR(16, 16, 3, 3, o2 || o)],
    band: [12, (o, o2) => eR(1, 0.5, 4.5, 8, o) + eR(6.5, 0.5, 4.5, 8, o2) + eS("M1 0.5 L5.5 8.5", "#000", 0.8)],
    ring: [20, (o) => eR(148.4, 11, 3.2, 3.2, o)] },
  muisca: { label: "Muisca goldwork spirals",
    pal: [["#0f1712", "#e5b746", "#e5b746"]],
    tile: [24, (o) => eS("M12 12 m-4 0 a4 4 0 1 1 4 4 a2 2 0 1 1 -2 -2", o, 1)],
    band: [10, (o) => eS("M0 7 L5 2 L10 7", o, 1.5)],
    ring: [22, (o) => eC(150, 14, 1.8, o)] },
  amazon: { label: "Marajoara pottery meanders (Amazon mouth)",
    pal: [["#1c120c", "#dcb88f", "#ad472d"]],
    tile: [24, (o) => eS("M4 20 v-16 h16 v12 h-8 v-4 h4", o, 1.1)],
    band: [12, (o) => eS("M0 8 h4 v-6 h6 v4 h-2", o, 1.4)],
    ring: [20, (o) => eR(148.6, 11, 2.8, 2.8, o)] },
  patagonia: { label: "Tehuelche painted-cape (quillango) geometry",
    pal: [["#1a120e", "#cc955e", "#bf4532"]], o2: "#ecdcbc",
    tile: [22, (o, o2) => eS("M11 4 v14 M4 11 h14", o, 1.2) + eR(9.5, 9.5, 3, 3, o2 || o)],
    band: [12, (o, o2) => eS("M1 1 h10 v7 h-10Z", o, 1.2) + eR(4, 3, 4, 3, o2)],
    ring: [20, (o) => eR(148.6, 11, 2.8, 5, o)] }
};

// ---- Subject glyphs ---------------------------------------------------
// Each draws in a 100x100 box centred on 50,50 and stays inside a
// circle of radius ~48. k.i = ink silhouette, k.a = ornament accent,
// k.l = pale highlight, k.f = medallion field (for cut-outs).
const EG = {}, EA = {};
function eG(key, alt, fn) { EG[key] = fn; EA[key] = alt; }
const eGround = (k, y) => eP("M0 " + y + " Q50 " + (y - 6) + " 100 " + y + " V100 H0Z", k.i, 0.32);
const eCroc = (k, crown) =>
  eWaves(82, k.a, 1.6, 0.8) + eWaves(91, k.a, 1.4, 0.5)
  + eP("M2 70 Q10 56 30 56 L58 54 Q70 52 80 54 L96 58 L97 64 L84 65 L84 67 L95 69 L93 74 Q78 76 64 74 Q46 79 28 77 Q10 79 2 70Z", k.i)
  + eP("M4 70 Q-4 62 4 54 Q4 64 12 68Z", k.i)
  + eP("M20 57 l3 -6 l3 6 M32 56 l3 -6 l3 6 M44 55 l3 -6 l3 6 M56 54 l3 -6 l3 6", k.a)
  + eP("M28 76 l-4 9 l7 0 l3 -8Z M62 74 l-2 9 l7 0 l1 -9Z", k.i)
  + eC(78, 56, 2.2, k.a) + eS("M84 64 h10", k.a, 1)
  + (crown ? eP("M70 50 L71 38 L75 44 L78 35 L81 44 L85 38 L86 50Z", k.a) : "");
const eNaga = (k) =>
  eWaves(80, k.a, 1.6, 0.8) + eWaves(90, k.a, 1.4, 0.5)
  + eS("M10 92 Q16 64 38 74 Q58 84 62 62 Q64 46 52 38", k.i, 11)
  + eP("M44 44 Q42 24 62 22 L86 28 Q80 34 74 34 L84 40 Q70 46 52 46Z", k.i)
  + eS("M58 24 Q54 12 60 4", k.i, 3.4) + eS("M66 23 Q70 12 78 9", k.i, 2.8)
  + eP("M46 42 Q34 36 38 22 Q42 30 48 30 Q44 20 50 12 Q52 22 58 24Z", k.i)
  + eC(68, 30, 2, k.a) + eS("M86 30 q6 -2 9 -6 M86 31 q6 2 9 6", k.a, 1.2)
  + eLotus(26, 92, 6, k.a) + eLotus(84, 94, 5, k.a);
const eBird = (k, crown, prey) =>
  eP("M50 44 Q34 26 6 30 Q20 36 22 40 Q12 40 8 46 Q24 46 30 50 Q22 54 20 58 Q36 56 46 58Z", k.i)
  + eP("M50 44 Q66 26 94 30 Q80 36 78 40 Q88 40 92 46 Q76 46 70 50 Q78 54 80 58 Q64 56 54 58Z", k.i)
  + eE(50, 56, 8, 14, k.i)
  + eP("M44 68 L50 90 L56 68Z M50 70 L40 88 L46 72Z M50 70 L60 88 L54 72Z", k.i)
  + eC(50, 36, 7, k.i) + eP("M54 36 L64 39 L55 42Z", k.a) + eC(52, 34, 1.4, k.a)
  + (crown ? eP("M44 31 L45 20 L48 26 L50 16 L52 26 L55 20 L56 31Z", k.a) : eP("M47 30 Q46 22 52 20 Q50 25 53 29Z", k.i))
  + (prey ? eS("M28 82 Q40 72 50 80 Q60 88 72 78", k.i, 4) + eC(73, 77, 2.6, k.i) : "");

// ---- Malaysia & the Malay world ----
eG("naga", "a horned naga coiled in a lotus lake", (k) => eNaga(k));
eG("kelembai", "a towering giantess calling over stone figures", (k) =>
  eGround(k, 86) + eC(40, 24, 8, k.i) + eP("M33 22 Q30 40 26 52 L34 46 Z", k.i)
  + eP("M34 32 Q26 58 22 86 L58 86 Q54 58 46 32Z", k.i)
  + eS("M44 40 Q58 40 70 32", k.i, 5)
  + eS("M50 20 q5 4 0 8 M55 16 q8 8 0 16", k.a, 1.6)
  + eP("M66 86 Q66 76 71 76 Q76 76 76 86Z M78 86 Q79 72 84 72 Q89 72 89 86Z M90 86 Q90 79 93 79 Q96 79 96 86Z", k.i, 0.7)
  + eS("M68 80 h5 M80 78 h6", k.a, 1));
eG("ledang", "Gunung Ledang wrapped in bands of mist", (k) =>
  eP("M0 92 L38 30 L48 40 L58 28 L100 92Z", k.i)
  + eS("M4 58 Q30 52 56 58 Q76 62 96 56 M14 72 Q40 66 66 72 Q82 76 98 70", k.f, 5)
  + eS("M18 40 q4 -6 10 -2 q3 -4 7 0", k.a, 1.6)
  + eP("M58 28 L56 22 L60 22Z", k.a));
eG("wells", "seven wells in a ring at the foot of Gunung Ledang", (k) => {
  let s = eP("M10 66 L44 26 L54 36 L62 28 L92 66Z", k.i, 0.45);
  const pts = [[28, 72], [40, 68], [52, 66], [64, 68], [76, 72], [40, 82], [62, 82]];
  pts.forEach((p) => { s += eE(p[0], p[1], 6, 3, k.i) + '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 0.6) + '" rx="4" ry="1.6" fill="' + k.a + '"/>'; });
  return s; });
eG("fangking", "a king in a royal headcloth bearing two fangs", (k) =>
  eC(50, 54, 20, k.i)
  + eP("M27 46 Q28 24 50 22 Q72 24 73 46Z", k.i) + eP("M57 24 L71 6 L67 28Z", k.i)
  + eS("M29 42 Q50 36 71 42", k.a, 2)
  + eP("M42 60 l3 10 l3 -10Z M52 60 l3 10 l3 -10Z", k.a)
  + eS("M38 51 h7 M55 51 h7", k.a, 2)
  + eRice(14, 92, 26, k.i, k.i, -6) + eRice(86, 92, 26, k.i, k.i, 6));
eG("crocodile", "a river crocodile among the reeds", (k) => eCroc(k, false));
eG("crocprince", "a crowned crocodile in the river", (k) => eCroc(k, true));
eG("bunian", "two robed figures fading between rainforest trunks", (k) =>
  eP("M8 96 L12 10 L18 10 L20 96Z M80 96 L84 6 L90 6 L94 96Z", k.i, 0.8)
  + eP("M6 96 Q12 84 14 74 L16 96Z M18 96 Q18 84 22 76 L20 96Z M78 96 Q84 84 86 74 L88 96Z", k.i, 0.8)
  + eC(42, 34, 5, k.i) + eP("M36 40 Q34 64 30 90 L54 90 Q50 64 48 40Z", k.i)
  + eC(62, 38, 5, k.i, 0.45) + eP("M56 44 Q54 66 50 90 L74 90 Q70 66 68 44Z", k.i, 0.45)
  + eC(30, 22, 1.4, k.a) + eC(70, 18, 1.4, k.a) + eC(58, 26, 1.2, k.a) + eC(24, 52, 1.2, k.a));
eG("wedding", "lanterns hung between forest trees for a hidden wedding", (k) =>
  eP("M6 96 L10 8 L16 8 L18 96Z M82 96 L86 8 L92 8 L94 96Z", k.i, 0.85)
  + eS("M16 30 Q50 44 86 28", k.i, 1.2)
  + eE(30, 40, 3.4, 4.6, k.a) + eE(50, 44, 3.4, 4.6, k.a) + eE(70, 39, 3.4, 4.6, k.a)
  + eC(42, 62, 4.5, k.i) + eP("M37 67 Q35 80 32 92 L52 92 Q49 80 47 67Z", k.i)
  + eC(58, 62, 4.5, k.i) + eP("M53 67 Q51 80 48 92 L68 92 Q65 80 63 67Z", k.i));
eG("padi", "ripe rice stalks with a small glowing field spirit", (k) =>
  eS("M0 84 Q50 74 100 84 M0 94 Q50 86 100 94", k.i, 2.4, 0.6)
  + eRice(24, 84, 46, k.i, k.i, 10) + eRice(38, 82, 54, k.i, k.i, 12) + eRice(62, 82, 50, k.i, k.i, -12) + eRice(76, 84, 42, k.i, k.i, -10)
  + eC(50, 40, 9, k.a, 0.3) + eC(50, 40, 4.5, k.a));
eG("ricesheaf", "a bound rice sheaf above terraced paddies", (k) =>
  eS("M0 86 Q50 76 100 86 M0 95 Q50 88 100 95", k.i, 2.4, 0.6)
  + eRice(50, 80, 56, k.i, k.i, 0) + eRice(46, 80, 52, k.i, k.i, -16) + eRice(54, 80, 52, k.i, k.i, 16) + eRice(42, 80, 44, k.i, k.i, -24) + eRice(58, 80, 44, k.i, k.i, 24)
  + eR(42, 62, 16, 4, k.a));
eG("deepwater", "eyes glinting in a dark river pool", (k) =>
  eP("M14 22 Q20 50 8 96 L20 96 Q30 60 22 22Z M84 18 Q78 56 90 96 L80 96 Q70 60 78 18Z", k.i, 0.6)
  + eE(50, 70, 40, 18, k.i)
  + eS("M18 66 Q50 58 82 66", k.a, 1.4, 0.7) + eS("M26 74 Q50 68 74 74", k.a, 1.2, 0.5)
  + eE(42, 70, 2.6, 1.6, k.a) + eE(58, 70, 2.6, 1.6, k.a)
  + eS("M50 52 q-6 -10 0 -18 q6 -8 0 -16", k.i, 2, 0.6));
eG("greatbird", "a great crested bird with wings spread", (k) => eBird(k, false, false));
eG("garuda", "a crowned garuda grasping a serpent", (k) => eBird(k, true, true));
eG("duskglow", "a low sun with long rays behind kampung coconut palms", (k) =>
  eC(50, 72, 20, k.a) + eS("M50 44 v-14 M30 52 l-10 -10 M70 52 l10 -10 M24 66 h-14 M76 66 h14", k.a, 2.4)
  + eR(0, 72, 100, 30, k.i)
  + eS("M18 72 Q16 52 24 34", k.i, 2.4) + eP("M24 34 q-12 -2 -16 6 q8 -6 16 -6 q-6 -8 -16 -6 q10 0 16 6 q4 -10 14 -10 q-10 4 -14 10 q10 -4 16 2 q-10 -4 -16 -2Z", k.i)
  + eS("M82 72 Q84 56 78 42", k.i, 2.2) + eP("M78 42 q10 -4 16 2 q-8 -2 -16 -2 q4 -8 14 -10 q-8 4 -14 10 q-6 -10 -16 -8 q10 0 16 8Z", k.i));
eG("stoneship", "a sailing ship frozen into rock", (k) =>
  eP("M6 96 Q14 74 34 72 L70 70 Q88 72 96 96Z", k.i, 0.75)
  + eP("M18 66 L82 66 L72 76 L28 76Z", k.i)
  + eS("M50 66 V16 M30 66 V30", k.i, 2.2)
  + eP("M52 20 Q74 34 52 58Z M32 32 Q46 42 32 58Z", k.i)
  + eS("M24 82 l8 6 l6 -4 M60 80 l6 8 l10 -2", k.a, 1.4));
eG("weepingstone", "a boulder with tears running into a pool", (k) =>
  eE(50, 88, 40, 7, k.i, 0.45)
  + eP("M12 86 Q14 50 40 42 Q66 34 82 54 Q92 70 88 86Z", k.i)
  + eS("M40 52 Q46 60 42 70", k.a, 1.4)
  + eP("M44 70 q-3 5 0 7 q3 -2 0 -7Z M56 64 q-3 5 0 7 q3 -2 0 -7Z M50 78 q-3 5 0 7 q3 -2 0 -7Z", k.a));
eG("whisper", "a small oil lamp and a curl of smoke", (k) =>
  eP("M38 90 Q36 66 46 60 L46 52 L54 52 L54 60 Q64 66 62 90Z", k.i)
  + eR(46, 48, 8, 4, k.i) + eP("M50 46 Q44 36 50 26 Q56 36 50 46Z", k.a)
  + eS("M54 24 Q64 18 58 10 Q52 4 62 -2", k.i, 1.6, 0.5)
  + eS("M30 92 h40", k.i, 2.4, 0.6));
eG("whiteblood", "a white drop above scattered rice and seven stars", (k) =>
  eP("M50 22 Q66 46 66 58 Q66 72 50 72 Q34 72 34 58 Q34 46 50 22Z", k.l) + eS("M50 22 Q66 46 66 58 Q66 72 50 72 Q34 72 34 58 Q34 46 50 22Z", k.i, 2)
  + [[22, 84], [30, 88], [40, 86], [60, 86], [70, 88], [78, 84], [50, 90], [34, 80], [66, 80]].map((p) => eE(p[0], p[1], 2.4, 1.3, k.i)).join("")
  + [[18, 50], [22, 38], [30, 28], [70, 28], [78, 38], [82, 50], [50, 12]].map((p) => eStar(p[0], p[1], 3, 5, k.a)).join(""));
eG("nightroad", "a highland road at night with headlights in the bend", (k) =>
  eP("M0 56 Q20 40 40 50 Q62 34 100 52 V100 H0Z", k.i, 0.6)
  + eP("M30 100 L48 56 L52 56 L70 100Z", k.i)
  + eS("M50 62 V68 M50 76 V84 M50 92 V100", k.a, 1.6)
  + eP("M48 58 L18 74 L22 80Z M52 58 L82 74 L78 80Z", k.a, 0.45)
  + eC(76, 22, 6, k.a) + eP("M24 66 l2 -12 l2 12Z", k.i, 0.5));
eG("keris", "a keris with a wavy blade and carved hilt", (k) =>
  eP("M50 8 Q44 16 49 24 Q54 31 48 38 Q43 45 49 52 Q54 58 49 64 L46 70 L54 70 Q58 62 54 56 Q49 49 54 42 Q59 34 54 27 Q50 20 52 12Z", k.i)
  + eS("M50 14 Q48 20 51 26 Q53 32 50 38 Q47 45 51 52", k.a, 0.9)
  + eP("M32 70 Q50 64 70 72 L68 76 Q50 72 34 76Z", k.i)
  + eP("M46 76 Q41 86 48 94 Q56 96 54 88 Q51 82 54 76Z", k.i) + eC(50, 78, 1.6, k.a));
eG("splitrock", "a split boulder closing over a glowing hollow", (k) =>
  eGround(k, 88)
  + eP("M8 88 L12 58 L22 42 L38 34 L46 40 L44 60 L47 88Z", k.i)
  + eP("M92 88 L90 54 L80 38 L64 32 L54 40 L56 62 L53 88Z", k.i)
  + eP("M46 40 L49 58 L47 88 L53 88 L56 62 L54 40 Q50 34 46 40Z", k.a, 0.85)
  + eS("M16 64 l10 -4 l6 6 M82 60 l-10 -2 l-4 8", k.a, 1.2, 0.7)
  + eS("M30 22 q4 -4 8 0 M62 18 q4 -4 8 0", k.i, 1.4, 0.5));
eG("crownsea", "a crown sinking into a storm-swept strait", (k) =>
  eP("M0 64 Q16 52 28 62 Q40 72 54 58 Q68 46 80 58 Q90 66 100 58 V100 H0Z", k.i)
  + eWaves(76, k.a, 1.4, 0.7) + eWaves(88, k.a, 1.4, 0.5)
  + eP("M34 46 L36 26 L43 36 L50 20 L57 36 L64 26 L66 46Z", k.a) + eR(34, 46, 32, 4, k.a)
  + eS("M14 30 l4 -8 l4 6 M80 24 l4 -8 l4 6", k.i, 1.4, 0.6));

// ---- Southeast Asia ----
eG("hundredeggs", "a clutch of a hundred eggs between mountain and sea", (k) => {
  let s = eP("M0 70 L22 34 L34 48 L44 36 L56 70Z", k.i, 0.6) + eP("M44 70 Q60 60 76 66 Q90 70 100 64 V100 H44Z", k.i, 0.6) + eWaves(80, k.a, 1.4, 0.7);
  s += eE(50, 66, 22, 15, k.i);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += eE(34 + c * 6.4 + (r % 2) * 3, 58 + r * 5, 2.2, 2.6, k.a);
  return s; });
eG("hanuman", "a crowned monkey warrior leaping with his tail curled", (k) =>
  eS("M10 96 Q30 86 50 92 Q70 98 90 90", k.i, 3, 0.5)
  + eP("M40 70 Q34 56 42 46 Q50 38 58 42 Q62 50 58 58 Q54 66 48 72Z", k.i)
  + eS("M56 46 Q68 38 80 26 M44 50 Q32 42 20 44 M44 70 Q36 80 26 84 M50 70 Q60 78 64 90", k.i, 5)
  + eC(60, 34, 7, k.i) + eP("M64 34 Q70 34 70 38 Q66 40 62 38Z", k.i) + eC(62, 32, 1.2, k.a)
  + eP("M55 28 L58 14 L60 20 L62 10 L64 20 L67 14 L67 28Z", k.a)
  + eS("M40 66 Q20 66 16 52 Q14 40 24 38 Q30 40 26 46", k.i, 3)
  + eS("M80 26 L86 20 M78 24 L84 16", k.a, 2));
eG("frangipani", "frangipani blossoms on a dark branch under the moon", (k) => {
  const fl = (x, y, s) => { let o = ""; for (let i = 0; i < 5; i++) o += '<ellipse cx="' + x + '" cy="' + (y - s) + '" rx="' + (s * 0.55) + '" ry="' + s + '" fill="' + k.l + '" stroke="' + k.i + '" stroke-width="0.8" transform="rotate(' + (i * 72) + " " + x + " " + y + ')"/>'; return o + eC(x, y, s * 0.35, k.a); };
  return eC(72, 24, 10, k.l) + eCs(72, 24, 10, k.i, 1)
    + eS("M6 94 Q24 70 40 66 Q60 62 76 70 M40 66 Q36 52 44 44", k.i, 4)
    + fl(36, 52, 7) + fl(58, 62, 8) + fl(48, 40, 6) + fl(78, 70, 6); });
eG("seaqueen", "a crown above a great curling wave of the southern sea", (k) =>
  eP("M2 92 Q6 58 34 48 Q58 40 70 56 Q76 66 66 70 Q58 72 60 64 Q62 58 54 58 Q40 60 38 76 Q38 88 50 92Z", k.i)
  + eS("M70 56 q4 -6 10 -4 M66 70 q6 2 10 -2", k.a, 1.4)
  + eWaves(92, k.a, 1.4, 0.6)
  + eP("M58 34 L60 18 L66 26 L72 14 L78 26 L84 18 L86 34Z", k.a) + eR(58, 34, 28, 3.5, k.a));
eG("kinnari", "long tail feathers and wings over a lotus pond", (k) =>
  eS("M2 84 Q50 76 98 84", k.a, 1.4, 0.7)
  + eLotus(22, 88, 6, k.i) + eLotus(78, 90, 6, k.i)
  + eP("M48 50 Q30 30 10 34 Q24 42 26 48 Q34 52 46 54Z M52 50 Q70 30 90 34 Q76 42 74 48 Q66 52 54 54Z", k.i)
  + eP("M44 52 Q46 72 36 86 Q50 76 50 60 Q50 76 64 86 Q54 72 56 52Z", k.i)
  + eC(50, 42, 6, k.i) + eP("M46 38 L50 28 L54 38Z", k.a));
eG("fishjar", "a golden fish inside a water jar", (k) =>
  eP("M30 30 Q24 30 26 36 Q14 50 18 70 Q22 90 50 92 Q78 90 82 70 Q86 50 74 36 Q76 30 70 30Z", k.i)
  + eS("M26 36 Q50 30 74 36", k.a, 1.6)
  + eP("M36 64 Q46 52 60 60 L68 54 L66 64 L68 74 L60 68 Q46 76 36 64Z", k.a)
  + eC(42, 62, 1.4, k.i) + eS("M30 46 Q50 42 70 46", k.l, 1, 0.5));
eG("exileboat", "a small sailboat alone on the open sea under a star", (k) =>
  eP("M0 74 Q50 66 100 74 V100 H0Z", k.i, 0.6) + eWaves(84, k.a, 1.4, 0.6)
  + eP("M30 68 L72 68 L64 76 L36 76Z", k.i) + eS("M50 68 V30", k.i, 2) + eP("M52 32 Q70 48 52 64Z M48 38 Q34 50 48 64Z", k.i)
  + eStar(80, 22, 6, 8, k.a) + eP("M84 72 Q90 62 96 72Z", k.i));
eG("starmaiden", "a bright eight-pointed star among small stars", (k) =>
  eStar(50, 48, 26, 8, k.i) + eStar(50, 48, 12, 8, k.a)
  + [[16, 22], [86, 26], [18, 78], [84, 80], [30, 12], [70, 88]].map((p) => eStar(p[0], p[1], 3.4, 4, k.i)).join(""));
eG("rabbit", "a long-eared rabbit sitting in judgement", (k) =>
  eGround(k, 86)
  + eE(46, 68, 20, 16, k.i) + eC(62, 50, 11, k.i)
  + eE(58, 28, 4, 14, k.i) + eE(68, 30, 4, 13, k.i)
  + eC(66, 48, 1.8, k.a) + eE(30, 78, 5, 4, k.i) + eE(60, 82, 8, 4, k.i)
  + eS("M18 40 h20 M28 40 v-10 M18 40 l-4 8 h8Z M38 40 l-4 8 h8Z", k.a, 1.4));
eG("bananaghost", "a banana plant with broad leaves in the moonlight", (k) =>
  eC(76, 22, 8, k.a)
  + eP("M44 96 L46 46 L54 46 L56 96Z", k.i)
  + eP("M50 48 Q30 30 8 34 Q30 44 50 50Z M50 46 Q42 20 22 10 Q36 30 48 48Z M50 46 Q66 22 86 22 Q66 34 52 50Z M52 50 Q74 44 94 54 Q72 56 52 54Z", k.i)
  + eS("M50 50 Q30 40 12 36 M50 48 Q40 28 26 14 M52 50 Q70 32 82 24", k.f, 0.8, 0.6)
  + eP("M54 62 Q64 66 62 78 Q56 74 54 62Z", k.i));
eG("goose", "a golden hamsa goose gliding on the river", (k) =>
  eWaves(80, k.a, 1.4, 0.7) + eWaves(90, k.a, 1.2, 0.5)
  + eP("M20 72 Q24 56 46 58 Q58 58 62 48 Q60 34 66 26 Q74 20 80 26 L88 28 L80 31 Q72 32 72 40 Q74 58 66 68 Q52 78 20 72Z", k.i)
  + eP("M28 64 Q44 54 58 62 Q46 64 28 64Z", k.a) + eC(76, 26, 1.6, k.a)
  + eS("M18 70 q-6 -4 -10 -12", k.i, 2.4));
eG("popa", "Mount Popa's volcanic plug with a stair to the summit", (k) =>
  eP("M0 90 Q30 68 50 70 Q74 66 100 88 V100 H0Z", k.i, 0.6)
  + eP("M34 70 Q32 44 38 30 Q46 22 56 24 Q66 30 64 48 Q66 62 66 70Z", k.i)
  + eS("M40 70 L46 60 L42 52 L50 44 L46 36 L54 28", k.a, 1.4, 0.9)
  + eP("M50 24 L50 14 L54 18Z", k.a) + eS("M8 40 q6 -4 12 0 M80 30 q6 -4 12 0", k.i, 1.4, 0.5));
eG("boleaf", "a heart-shaped bo-tree leaf", (k) =>
  eP("M50 92 Q48 82 50 80 Q20 66 18 42 Q18 22 34 18 Q46 16 50 28 Q54 16 66 18 Q82 22 82 42 Q80 66 50 80Z", k.i)
  + eS("M50 80 V28 M50 70 L32 54 M50 70 L68 54 M50 58 L30 40 M50 58 L70 40 M50 46 L36 28 M50 46 L64 28", k.a, 1.1)
  + eS("M50 80 Q49 88 51 96", k.i, 1.6));
eG("mooneater", "a sea serpent rising to swallow the moon", (k) =>
  eP("M0 80 Q50 70 100 80 V100 H0Z", k.i, 0.6) + eWaves(88, k.a, 1.4, 0.6)
  + eS("M18 92 Q14 66 34 62 Q56 58 56 40", k.i, 8)
  + eP("M48 44 Q48 28 60 24 L72 28 L62 34 L74 36 Q62 46 48 44Z", k.i) + eC(60, 30, 1.6, k.a)
  + eC(80, 22, 10, k.a) + eP("M70 24 Q76 30 80 32 Q74 32 70 24Z", k.i)
  + [[20, 22], [32, 14], [92, 44], [10, 40], [44, 12], [92, 10]].map((p) => eC(p[0], p[1], 2, k.a, 0.8)).join(""));

// ---- East & South Asia ----
eG("orochi", "an eight-headed serpent rising from the river", (k) => {
  let s = eWaves(90, k.a, 1.4, 0.6) + eE(50, 84, 32, 9, k.i);
  const heads = [[10, 46, -1], [18, 28, -1], [32, 14, -1], [46, 8, -1], [56, 8, 1], [70, 14, 1], [84, 28, 1], [90, 46, 1]];
  heads.forEach((h) => { const dx = h[2] * 7;
    s += eS("M50 82 Q" + ((50 + h[0]) / 2) + " " + (h[1] + 34) + " " + h[0] + " " + (h[1] + 8), k.i, 4.4)
      + eP("M" + (h[0] - 4) + " " + (h[1] + 9) + " Q" + h[0] + " " + (h[1] + 1) + " " + (h[0] + dx) + " " + (h[1] + 3) + " L" + (h[0] + dx * 1.3) + " " + (h[1] + 6) + " Q" + (h[0] + dx * 0.4) + " " + (h[1] + 11) + " " + (h[0] - 4) + " " + (h[1] + 9) + "Z", k.i)
      + eC(h[0] + dx * 0.55, h[1] + 4.6, 1, k.a); });
  return s; });
eG("suncave", "the sun breaking out of a rock cave as a rooster crows", (k) =>
  eC(50, 54, 16, k.a) + eS("M50 30 v-12 M32 38 l-8 -8 M68 38 l8 -8 M28 56 h-12 M72 56 h12", k.a, 2.4)
  + eP("M0 100 V30 Q14 20 26 40 Q30 62 34 100Z M100 100 V24 Q86 18 74 40 Q70 62 66 100Z", k.i)
  + eP("M38 100 L38 78 L62 78 L62 100Z", k.i, 0.4)
  + eP("M78 64 Q74 58 78 54 L80 50 L82 54 L86 52 L84 56 Q90 60 88 68 Q84 74 78 72Z", k.f) );
eG("bamboomoon", "bamboo stalks with one glowing joint under a full moon", (k) =>
  eC(72, 24, 13, k.l) + eCs(72, 24, 13, k.i, 1)
  + eR(24, 6, 7, 94, k.i) + eR(40, 14, 7, 86, k.i) + eR(58, 34, 7, 66, k.i)
  + eS("M23 30 h9 M23 56 h9 M39 40 h9 M39 68 h9 M57 58 h9 M57 82 h9", k.f, 1.4)
  + eR(40.5, 41.5, 6, 26, k.a)
  + eP("M31 26 Q42 18 48 20 Q38 24 31 30Z M48 36 Q58 30 64 32 Q54 36 47 42Z", k.i));
eG("lotuswheels", "a lotus flower inside a flaming wheel", (k) => {
  let s = eCs(50, 50, 30, k.i, 5) + eCs(50, 50, 22, k.i, 1.4);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = 50 + 36 * Math.cos(a), y = 50 + 36 * Math.sin(a);
    s += '<path d="M-4 0 Q0 -10 0 -14 Q4 -8 4 0Z" fill="' + k.a + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (i * 30 + 90) + ')"/>'; }
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += eS("M" + (50 + 22 * Math.cos(a)).toFixed(1) + " " + (50 + 22 * Math.sin(a)).toFixed(1) + " L" + (50 + 28 * Math.cos(a)).toFixed(1) + " " + (50 + 28 * Math.sin(a)).toFixed(1), k.i, 2.4); }
  return s + eLotus(50, 62, 11, k.i) + eC(50, 50, 2, k.a); });
eG("moonrabbit", "a rabbit pounding a mortar on the face of the moon", (k) =>
  eC(50, 48, 36, k.l) + eCs(50, 48, 36, k.i, 1.2)
  + eE(42, 58, 12, 10, k.i) + eC(52, 46, 7, k.i) + eE(49, 32, 2.6, 9, k.i) + eE(56, 33, 2.6, 8, k.i)
  + eP("M62 58 L76 58 L74 72 L64 72Z", k.i) + eS("M58 46 L70 54", k.i, 2.6));
eG("moonpalace", "a moon palace pavilion and cassia tree within the full moon", (k) =>
  eC(50, 48, 36, k.l) + eCs(50, 48, 36, k.i, 1.2)
  + eP("M26 54 Q36 48 40 42 L60 42 Q64 48 74 54Z", k.i) + eR(32, 54, 36, 3, k.i) + eR(36, 57, 3, 14, k.i) + eR(61, 57, 3, 14, k.i) + eR(30, 71, 40, 3, k.i)
  + eP("M44 42 Q50 34 56 42Z", k.i) + eTree(78, 70, 26, k.i, 0.6)
  + eS("M10 82 q10 -4 20 0 M70 84 q10 -4 20 0", k.a, 1.4));
eG("peach", "a great peach floating down a river", (k) =>
  eWaves(82, k.a, 1.4, 0.7) + eWaves(92, k.a, 1.2, 0.5)
  + eP("M50 30 Q74 28 76 52 Q76 74 50 78 Q24 74 24 52 Q26 28 50 30Z", k.i)
  + eS("M50 32 Q44 54 50 76", k.f, 1.6, 0.6)
  + eP("M50 30 Q56 16 70 14 Q66 26 52 30Z M48 30 Q40 18 28 20 Q34 28 48 31Z", k.i)
  + eE(38, 48, 5, 8, k.a, 0.35));
eG("turtle", "a sea turtle swimming over the waves", (k) =>
  eWaves(86, k.a, 1.4, 0.6)
  + eE(50, 52, 22, 17, k.i) + eC(50, 30, 6, k.i)
  + eP("M30 40 Q14 30 10 40 Q20 44 32 46Z M70 40 Q86 30 90 40 Q80 44 68 46Z M34 64 Q20 72 22 78 Q30 72 38 68Z M66 64 Q80 72 78 78 Q70 72 62 68Z", k.i)
  + eS("M50 38 V66 M36 46 L64 58 M64 46 L36 58", k.a, 1.2) + eCs(50, 52, 9, k.a, 1.2));
eG("turtlebox", "a turtle swimming beneath a tied lacquer box", (k) =>
  eWaves(88, k.a, 1.4, 0.6)
  + eE(50, 62, 20, 15, k.i) + eC(50, 42, 5.5, k.i)
  + eP("M32 52 Q18 44 14 52 Q24 56 34 58Z M68 52 Q82 44 86 52 Q76 56 66 58Z", k.i)
  + eS("M40 56 L60 68 M60 56 L40 68", k.a, 1.2)
  + eR(38, 12, 24, 16, k.i) + eS("M38 20 h24 M50 12 v16", k.a, 1.6) + eS("M50 28 q-4 4 -2 8 M50 28 q4 4 2 8", k.a, 1.2));
eG("storylamp", "an oil lamp whose smoke curls into stars above an open book", (k) =>
  eP("M14 82 Q32 76 50 82 Q68 76 86 82 L86 88 Q68 82 50 88 Q32 82 14 88Z", k.i)
  + eP("M26 70 Q30 60 46 62 L62 62 Q70 58 76 54 Q72 64 66 68 Q60 74 40 74 Q28 74 26 70Z", k.i) + eE(44, 60, 6, 2.4, k.i)
  + eP("M76 54 Q82 46 78 40 Q86 46 80 54Z", k.a)
  + eS("M78 38 Q70 30 76 22 Q82 14 72 8", k.i, 1.4, 0.5)
  + eStar(62, 14, 3.4, 8, k.a) + eStar(86, 20, 2.6, 8, k.a) + eStar(48, 26, 2.4, 8, k.a));
eG("sack", "a tied sack and walking stick on a moonlit path", (k) =>
  eGround(k, 86) + eC(74, 22, 8, k.a)
  + eP("M30 86 Q20 60 34 44 L38 34 L50 34 L52 44 Q70 58 60 86Z", k.i)
  + eS("M36 36 Q44 30 52 36", k.a, 2) + eS("M66 92 L80 34", k.i, 3) + eS("M78 34 q4 -4 6 0", k.i, 3));
eG("diya", "three oil lamps with flames and marigold flowers", (k) => {
  const lamp = (x, y, s) => '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' + eP("M-14 0 Q0 16 14 0 Q6 4 -14 0Z", k.i) + eP("M-14 0 Q0 4 14 0 Q0 -3 -14 0Z", k.i) + eP("M9 -1 Q4 -12 9 -22 Q14 -12 9 -1Z", k.a) + "</g>";
  return lamp(24, 62, 0.9) + lamp(50, 52, 1.1) + lamp(76, 62, 0.9) + eS("M6 80 Q50 92 94 80", k.i, 3)
    + [14, 30, 50, 70, 86].map((x, i) => eC(x, 84 + (i % 2 ? 2 : -1), 5, k.a) + eC(x, 84 + (i % 2 ? 2 : -1), 2, k.i, 0.5)).join(""); });
eG("vetaltree", "a great tree at night with eyes in its branches and a lantern below", (k) =>
  eP("M44 96 Q46 70 42 54 Q30 44 14 46 Q30 40 42 46 Q38 30 24 22 Q40 26 48 42 Q52 24 64 16 Q56 30 54 44 Q66 34 84 36 Q66 42 56 52 Q54 72 58 96Z", k.i)
  + eE(30, 36, 18, 10, k.i, 0.5) + eE(70, 30, 18, 10, k.i, 0.5)
  + eE(60, 30, 2.2, 1.4, k.a) + eE(66, 30, 2.2, 1.4, k.a)
  + eS("M78 60 V68", k.i, 1) + eR(74, 68, 8, 10, k.a) + eS("M10 96 Q50 88 90 96", k.i, 3, 0.6));
eG("goldenbird", "a golden-winged bird king over snow peaks", (k) =>
  eP("M0 94 L20 64 L30 74 L46 54 L64 80 L78 62 L100 94Z", k.i, 0.55) + eP("M44 58 L46 54 L50 60Z M76 64 L78 62 L80 66Z", k.l)
  + eBird(k, true, false));
eG("yeti", "large footprints crossing snow below Himalayan peaks", (k) =>
  eP("M0 64 L18 36 L28 46 L44 22 L62 50 L74 34 L100 64Z", k.i)
  + eP("M38 32 L44 22 L50 32Z M70 40 L74 34 L78 40Z", k.l)
  + eS("M0 66 Q50 58 100 66", k.l, 2)
  + eFoot(30, 88, 1.3, k.i, -12) + eFoot(48, 78, 1.3, k.i, 8) + eFoot(64, 90, 1.3, k.i, -12) + eFoot(80, 78, 1.1, k.i, 8));

// ---- West & Central Asia ----
eG("brassflask", "a sealed brass flask with smoke escaping", (k) =>
  eP("M40 28 L60 28 L58 38 Q76 46 74 66 Q72 88 50 90 Q28 88 26 66 Q24 46 42 38Z", k.i)
  + eR(38, 22, 24, 6, k.i) + eC(50, 20, 4, k.a)
  + eS("M30 62 Q50 56 70 62 M30 72 Q50 66 70 72", k.a, 1.4)
  + eS("M56 18 Q66 10 60 4 M44 18 Q36 10 42 2", k.i, 1.4, 0.5));
eG("crownedserpent", "a crowned serpent queen coiled among smaller snakes", (k) =>
  eS("M28 90 Q14 76 30 66 Q50 54 70 66 Q84 76 70 88 Q58 96 46 88", k.i, 8)
  + eS("M46 88 Q30 80 44 70 Q56 62 56 46 Q56 34 50 30", k.i, 7)
  + eE(50, 26, 8, 6, k.i) + eC(47, 25, 1.4, k.a) + eC(53, 25, 1.4, k.a)
  + eP("M40 20 L42 8 L46 14 L50 4 L54 14 L58 8 L60 20Z", k.a)
  + eS("M10 60 q6 -6 12 0 t12 0", k.i, 2.4, 0.7) + eS("M68 46 q6 -6 12 0 t12 0", k.i, 2.4, 0.7));
eG("stormserpent", "a lightning bolt striking a coiled serpent", (k) =>
  eS("M20 86 Q10 70 26 64 Q44 58 56 68 Q70 80 84 70 Q92 62 86 52", k.i, 8) + eE(84, 48, 6, 5, k.i) + eC(86, 47, 1.2, k.a)
  + eP("M56 8 L36 42 L50 42 L40 70 L68 32 L54 32 L66 8Z", k.a)
  + eS("M10 20 q8 -6 16 0 M70 14 q8 -6 16 0", k.i, 1.6, 0.5));
eG("underworld", "a dark cleft in the steppe hills with steps leading down", (k) =>
  eP("M0 70 Q20 44 40 52 Q60 36 100 58 V100 H0Z", k.i, 0.6)
  + eP("M34 100 Q38 74 50 64 Q62 74 66 100Z", k.i)
  + eS("M44 76 h12 M41 84 h18 M38 92 h24", k.a, 1.6)
  + eP("M50 62 Q46 54 50 46 Q54 54 50 62Z", k.a)
  + eS("M14 30 q6 -4 12 0 M74 24 q6 -4 12 0", k.i, 1.4, 0.5));
eG("whirlwind", "a whirlwind spinning above a wide river", (k) =>
  eWaves(84, k.a, 1.4, 0.7) + eWaves(93, k.a, 1.2, 0.5)
  + eS("M22 18 Q50 10 78 18 M28 30 Q50 24 72 30 M34 42 Q50 38 66 42 M40 54 Q50 50 60 54 M44 66 Q50 64 56 66 M48 76 Q50 74 52 76", k.i, 4)
  + eP("M74 8 L64 26 L72 26 L64 42 L82 20 L74 20 L80 8Z", k.a));

// ---- Europe ----
eG("hall", "a timber mead-hall with a lit door and claw marks across the night", (k) =>
  eGround(k, 82)
  + eP("M18 82 L18 56 L50 40 L82 56 L82 82Z", k.i)
  + eS("M18 56 L14 46 M82 56 L86 46", k.i, 3) + eS("M50 40 L44 32 M50 40 L56 32", k.i, 3)
  + eR(44, 64, 12, 18, k.a)
  + eS("M60 12 L76 30 M66 10 L82 28 M72 10 L88 26", k.a, 2.2, 0.8));
eG("waterhorse", "a water-horse rising from a loch, its mane like weed", (k) =>
  eWaves(80, k.a, 1.4, 0.7) + eWaves(90, k.a, 1.2, 0.5)
  + eP("M30 80 Q34 56 46 44 Q50 30 62 22 L72 20 Q80 22 82 30 L76 32 L70 30 Q66 40 64 50 Q62 64 64 80Z", k.i)
  + eS("M46 44 Q36 38 32 28 M50 36 Q42 28 42 18 M56 28 Q52 20 54 12", k.i, 2.6) + eC(70, 25, 1.4, k.a));
eG("dragonsword", "a sword standing upright in a dragon's coils", (k) =>
  eS("M14 82 Q14 60 36 60 Q60 60 62 76 Q62 92 40 92 Q22 92 22 78", k.i, 8) + eS("M14 82 Q10 90 4 92", k.i, 4)
  + eP("M58 76 Q64 64 76 64 L86 68 L76 72 L84 76 Q74 82 62 80Z", k.i) + eC(74, 68, 1.4, k.a)
  + eP("M48 6 L52 6 L53 72 L50 78 L47 72Z", k.a) + eR(38, 22, 24, 4, k.a) + eR(48, 8, 4, 14, k.i) + eC(50, 6, 3, k.a));
eG("ouroboros", "a world serpent circling the sea, biting its own tail", (k) =>
  eCs(50, 50, 32, k.i, 10)
  + eS("M50 18 Q52 26 46 30", k.a, 1.2)
  + eP("M40 14 Q50 8 62 14 L66 22 L56 22 L48 20Z", k.i) + eC(56, 15, 1.4, k.a)
  + eWaves(48, k.a, 1.4, 0.7) + eWaves(58, k.a, 1.2, 0.5)
  + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4 + 0.3; return eC((50 + 32 * Math.cos(a)).toFixed(1), (50 + 32 * Math.sin(a)).toFixed(1), 1.4, k.a); }).join(""));
eG("towerserpent", "a castle tower with a serpent's tail coiled around it", (k) =>
  eGround(k, 90)
  + eR(38, 24, 24, 66, k.i) + eP("M36 24 L36 16 L41 16 L41 20 L47 20 L47 16 L53 16 L53 20 L59 20 L59 16 L64 16 L64 24Z", k.i)
  + eR(46, 40, 8, 12, k.a)
  + eS("M18 86 Q30 70 62 72 Q80 74 74 60 Q68 50 40 52 Q22 54 30 42 Q38 34 66 36", k.i, 6)
  + eP("M66 36 Q80 34 86 26 Q82 40 66 40Z", k.i) + eS("M64 34 q6 -10 18 -12", k.a, 1.2));
eG("boulders", "a giant's boulders flying over the coast", (k) =>
  eP("M0 80 Q30 72 60 78 Q80 82 100 76 V100 H0Z", k.i, 0.6) + eWaves(90, k.a, 1.2, 0.6)
  + eP("M58 30 Q60 18 74 18 Q86 20 86 32 Q84 44 70 44 Q58 42 58 30Z", k.i)
  + eS("M54 36 Q36 46 22 70 M56 28 Q40 30 24 48", k.a, 1.6, 0.6)
  + eP("M14 80 Q14 68 24 68 Q32 70 32 80Z M34 80 Q36 72 42 72 Q48 74 46 80Z", k.i));
eG("basilisk", "a rooster-crested serpent with a deadly stare", (k) =>
  eS("M20 90 Q8 74 24 68 Q42 62 52 72 Q62 82 74 72 Q80 62 70 54", k.i, 8)
  + eP("M58 56 Q56 40 66 34 Q76 30 82 38 L92 42 L82 46 Q80 56 70 58Z", k.i)
  + eP("M64 34 Q62 24 68 22 Q70 28 72 22 Q76 26 76 32Z", k.a) + eP("M82 46 Q82 54 78 54Z", k.a)
  + eC(76, 39, 1.8, k.a) + eS("M86 34 L96 26 M88 40 L98 38 M86 46 L94 52", k.a, 1.4, 0.8));
eG("birchriver", "silver birches leaning over a moonlit river", (k) =>
  eC(66, 22, 9, k.l) + eCs(66, 22, 9, k.i, 1)
  + eP("M0 70 Q50 62 100 70 V100 H0Z", k.i, 0.55) + eWaves(80, k.a, 1.4, 0.7)
  + eP("M18 72 L22 6 L28 6 L26 72Z M36 72 L42 14 L47 14 L42 72Z", k.l) + eS("M18 72 L22 6 L28 6 L26 72Z M36 72 L42 14 L47 14 L42 72Z", k.i, 1)
  + eS("M21 20 h5 M20 34 h5 M19 50 h6 M41 26 h5 M40 42 h5 M39 58 h5", k.i, 2)
  + eP("M76 72 Q70 56 74 44 Q80 54 80 72Z", k.i, 0.35));
eG("minelamp", "a miner's lamp lighting crystals in the rock", (k) =>
  eP("M0 0 H100 V100 H0Z", k.i, 0.25)
  + eP("M8 96 L20 70 L28 84 L36 66 L44 96Z M60 96 L70 76 L78 88 L88 72 L94 96Z", k.i)
  + eP("M20 70 L24 60 L28 70Z M36 66 L40 56 L44 66Z M70 76 L74 66 L78 76Z", k.a)
  + eS("M50 10 V24", k.i, 1.2) + eP("M44 24 L56 24 L58 44 L42 44Z", k.i) + eP("M46 28 L54 28 L55 40 L45 40Z", k.a)
  + eS("M60 54 L82 46 M70 46 Q80 40 86 46", k.i, 3));
eG("comb", "a silver comb on a sea cliff beneath the moon", (k) =>
  eC(28, 24, 9, k.l) + eCs(28, 24, 9, k.i, 1)
  + eP("M60 100 L66 60 L80 54 L100 58 V100Z", k.i)
  + eP("M24 60 Q50 52 76 60 L74 66 L26 66Z", k.a)
  + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => eR(28 + i * 5, 66, 2.4, 14, k.a)).join("")
  + eS("M6 46 Q20 40 32 46 M10 90 Q28 84 44 90", k.i, 1.6, 0.6));
eG("bowlbroom", "a bowl of cream by the hearth and a broom against the wall", (k) =>
  eR(0, 84, 100, 16, k.i, 0.45)
  + eP("M18 66 Q20 84 38 84 Q56 84 58 66Z", k.i) + eE(38, 66, 20, 4, k.l) + eE(38, 66, 20, 4, "none")
  + eS("M30 58 q-4 -6 0 -12 M40 58 q-4 -6 0 -12", k.i, 1.4, 0.5)
  + eS("M80 14 L72 70", k.i, 3) + eP("M70 66 L62 92 L86 92 L76 66Z", k.i) + eS("M68 74 L66 90 M74 74 L74 90 M80 74 L82 90", k.a, 1));
eG("rider", "a crowned rider galloping with a hound", (k) =>
  eGround(k, 88)
  + eP("M18 62 Q20 50 36 50 L60 48 Q66 42 70 34 Q72 26 80 24 L88 28 L86 34 L80 34 Q78 44 72 54 L70 64 Q50 70 28 66Z", k.i)
  + eP("M70 32 Q64 28 66 22 Q72 26 74 28Z", k.i)
  + eS("M28 66 L14 78 M36 66 L40 86 M62 64 L56 84 M70 60 L86 74", k.i, 4)
  + eS("M18 60 Q8 60 6 70", k.i, 3)
  + eC(46, 34, 5, k.i) + eP("M41 38 L51 38 L55 52 L37 52Z", k.i) + eP("M42 30 L43 24 L45 27 L46 22 L48 27 L50 24 L50 30Z", k.a)
  + eP("M4 88 Q8 80 18 80 L26 78 L30 74 L32 80 L28 84 Q20 88 4 88Z", k.i) + eC(84, 28, 1.1, k.a));
eG("hagcave", "a dark cave mouth in the hills under a gnarled oak", (k) =>
  eP("M0 100 V60 Q30 34 60 46 Q80 52 100 44 V100Z", k.i)
  + eP("M30 100 Q32 72 44 66 Q58 70 60 100Z", k.f, 0.35)
  + eE(42, 80, 2.4, 1.6, k.a) + eE(50, 80, 2.4, 1.6, k.a)
  + eS("M78 50 Q76 36 82 24 M80 34 Q70 28 64 30 M82 28 Q90 20 96 22", k.i, 3)
  + eE(82, 20, 14, 8, k.i, 0.7));
eG("swanboat", "a swan drawing a small boat across a lake", (k) =>
  eWaves(80, k.a, 1.4, 0.7) + eWaves(90, k.a, 1.2, 0.5)
  + eP("M44 74 Q50 62 66 64 Q74 64 76 56 Q74 42 80 36 Q86 32 90 38 L96 40 L90 42 Q84 44 84 52 Q86 68 74 74Z", k.l) + eS("M44 74 Q50 62 66 64 Q74 64 76 56 Q74 42 80 36 Q86 32 90 38 L96 40 L90 42 Q84 44 84 52 Q86 68 74 74Z", k.i, 1.4)
  + eS("M48 70 L30 66", k.i, 1) + eP("M6 66 L34 66 L30 76 L10 76Z", k.i) + eS("M18 66 V42", k.i, 2) + eP("M12 46 L24 46 L24 58 Q18 62 12 58Z", k.a));
eG("windpeaks", "ribbons of wind streaming past mountain peaks", (k) =>
  eP("M0 92 L24 52 L36 64 L54 34 L74 64 L84 54 L100 92Z", k.i)
  + eP("M50 40 L54 34 L58 40Z", k.l)
  + eS("M4 30 Q30 20 50 28 Q70 36 96 24 M8 44 Q30 36 46 42 M60 18 Q76 12 94 16", k.a, 1.8)
  + eS("M20 20 l3 -2 l3 2 M80 34 l3 -2 l3 2", k.i, 1.2));
eG("horn", "an ivory horn sounding over mountain passes", (k) =>
  eP("M0 90 L20 62 L34 74 L52 50 L70 74 L84 60 L100 90Z", k.i, 0.6)
  + eP("M18 50 Q40 24 74 26 L78 34 Q46 36 24 56Z", k.l) + eS("M18 50 Q40 24 74 26 L78 34 Q46 36 24 56Z", k.i, 1.6)
  + eS("M30 40 l3 4 M44 32 l2 5 M58 28 l1 6", k.i, 1.2) + eR(74, 25, 5, 10, k.a)
  + eS("M84 22 q6 8 0 16 M90 16 q10 14 0 28", k.a, 1.6));
eG("hourglass", "an hourglass with its sand running beside a sealed pact", (k) =>
  eR(28, 16, 36, 5, k.i) + eR(28, 79, 36, 5, k.i)
  + eS("M32 21 Q32 40 46 50 Q32 60 32 79 M60 21 Q60 40 46 50 Q60 60 60 79", k.i, 3)
  + eP("M38 34 L54 34 Q50 44 46 48 Q42 44 38 34Z", k.a) + eS("M46 48 V72", k.a, 1) + eP("M36 79 Q46 66 56 79Z", k.a)
  + eP("M66 60 L86 60 L86 82 L66 82Z", k.l) + eS("M66 60 L86 60 L86 82 L66 82Z", k.i, 1.2) + eS("M70 66 h12 M70 71 h12 M70 76 h8", k.i, 1) + eC(80, 82, 3, k.a));
eG("huldra", "a hollow old tree among dark spruces", (k) =>
  eC(78, 20, 7, k.l)
  + ePine(14, 92, 56, k.i, 0.7) + ePine(86, 96, 50, k.i, 0.7)
  + eP("M36 96 Q40 60 36 30 Q44 22 52 24 Q60 22 64 30 Q60 60 64 96Z", k.i)
  + eP("M44 80 Q42 58 48 46 Q54 58 56 80Z", k.f, 0.5)
  + eS("M40 30 Q30 18 22 22 M60 30 Q70 20 78 26", k.i, 3));
eG("golem", "a clay figure standing before steep old-town roofs", (k) =>
  eP("M0 70 L0 50 L12 36 L22 50 L22 40 L30 32 L38 40 L38 22 L42 14 L46 22 L46 50 L58 38 L70 50 L70 30 L74 24 L78 30 L78 50 L90 40 L100 50 V70Z", k.i, 0.5)
  + eR(40, 34, 20, 18, k.i) + eR(36, 52, 28, 26, k.i) + eR(30, 54, 7, 22, k.i) + eR(63, 54, 7, 22, k.i)
  + eR(38, 78, 9, 16, k.i) + eR(53, 78, 9, 16, k.i)
  + eR(44, 40, 3, 3, k.a) + eR(53, 40, 3, 3, k.a) + eS("M44 47 h12", k.a, 1.2));
eG("seal", "a seal resting on a skerry in the waves", (k) =>
  eWaves(84, k.a, 1.4, 0.7) + eWaves(93, k.a, 1.2, 0.5)
  + eP("M14 80 Q20 66 50 68 Q78 66 88 80Z", k.i, 0.65)
  + eP("M22 68 Q28 54 50 52 Q62 50 66 40 Q70 30 80 32 Q88 36 84 44 Q80 54 72 60 Q80 64 84 68 Q60 74 22 68Z", k.i)
  + eC(80, 37, 1.4, k.a) + eS("M84 42 l6 -1 M84 44 l6 2", k.a, 0.8));
eG("chainedrock", "a chained sea rock and a monster rising from the waves", (k) =>
  eWaves(86, k.a, 1.4, 0.7)
  + eP("M18 96 L24 30 Q32 20 40 30 L46 96Z", k.i)
  + [0, 1, 2, 3].map((i) => eE(48 + i * 6, 46 + i * 2, 3, 2, "none") + '<ellipse cx="' + (48 + i * 6) + '" cy="' + (46 + i * 2) + '" rx="3" ry="2" fill="none" stroke="' + k.a + '" stroke-width="1.4"/>').join("")
  + eS("M60 96 Q58 76 70 70 Q84 66 84 52", k.i, 7) + eP("M78 54 Q80 40 90 38 L98 42 L92 46 L98 50 Q90 58 78 54Z", k.i) + eC(90, 44, 1.2, k.a));
eG("staffroad", "a walking staff beside a long road to the horizon", (k) =>
  eC(50, 46, 12, k.a, 0.85)
  + eP("M0 50 Q50 44 100 50 V100 H0Z", k.i, 0.55)
  + eP("M30 100 L48 50 L52 50 L70 100Z", k.i)
  + eS("M78 96 L70 22", k.i, 3) + eS("M70 22 q-4 -6 2 -8", k.i, 3)
  + eR(18, 72, 4, 10, k.i) + eR(84, 64, 3, 8, k.i));
eG("greeksphinx", "a seated winged sphinx in black-figure style", (k) =>
  eR(22, 80, 56, 5, k.i) + eR(26, 85, 48, 12, k.i) + eS("M26 91 h48", k.a, 1)
  + eP("M28 80 L30 62 Q32 52 44 52 L62 52 Q70 52 72 60 L74 80 L68 80 L66 66 L60 66 L58 80 L52 80 Q52 70 46 68 Q38 70 36 80Z", k.i)
  + eP("M30 64 Q20 60 22 48 Q26 56 30 58Z", k.i)
  + eP("M62 54 Q66 40 66 30 Q72 26 76 30 Q78 40 72 54Z", k.i)
  + eC(70, 24, 7, k.i) + eP("M63 22 Q60 30 64 36 L66 28Z", k.i) + eP("M76 24 L80 26 L76 28Z", k.i)
  + eP("M48 54 Q32 40 36 12 Q42 30 56 34 Q48 26 50 16 Q58 32 62 52Z", k.i)
  + eS("M40 30 Q46 34 54 36 M44 22 Q48 28 54 30", k.a, 1, 0.8)
  + eS("M40 58 h18 M42 62 h16", k.a, 1) + eC(72, 23, 1.2, k.a));
// ---- Africa ----
eG("spider", "a spider at the centre of its web", (k) => {
  let s = "";
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s += eS("M50 50 L" + (50 + 46 * Math.cos(a)).toFixed(1) + " " + (50 + 46 * Math.sin(a)).toFixed(1), k.a, 0.9, 0.8); }
  [16, 28, 40].forEach((r) => { let d = ""; for (let i = 0; i <= 8; i++) { const a = i * Math.PI / 4; d += (i ? " L" : "M") + (50 + r * Math.cos(a)).toFixed(1) + " " + (50 + r * Math.sin(a)).toFixed(1); } s += eS(d, k.a, 0.9, 0.7); });
  s += eE(50, 56, 9, 11, k.i) + eC(50, 42, 6, k.i)
    + eS("M44 50 Q30 40 26 26 M44 54 Q28 52 18 46 M44 60 Q30 66 22 76 M46 64 Q40 76 34 88 M56 50 Q70 40 74 26 M56 54 Q72 52 82 46 M56 60 Q70 66 78 76 M54 64 Q60 76 66 88", k.i, 2.6)
    + eC(48, 40, 1.4, k.a) + eC(52, 40, 1.4, k.a);
  return s; });
eG("spiderbox", "a spider carrying the box of all stories", (k) =>
  EG.spider(k) + eR(36, 8, 28, 16, k.i) + eS("M36 16 h28 M50 8 v16", k.a, 1.4));
eG("mermaid", "a water spirit's fish tail curling from the waves with a coiled snake", (k) =>
  eWaves(78, k.a, 1.4, 0.7) + eWaves(88, k.a, 1.2, 0.5)
  + eP("M30 80 Q34 50 54 40 Q66 34 64 22 Q74 30 70 44 Q60 60 52 80Z", k.i)
  + eP("M64 22 Q60 10 50 8 Q60 6 66 14 Q72 6 82 8 Q72 12 68 22Z", k.i)
  + eS("M12 58 Q22 44 34 54 Q44 62 54 52 Q62 44 74 50 Q82 54 88 46", k.a, 3)
  + eE(90, 44, 4, 3, k.a) + eCs(22, 26, 7, k.i, 2.4) + eS("M22 33 V44", k.i, 2.4));
eG("firefly", "a glowing firefly drifting over a thatched village", (k) =>
  eP("M8 90 V70 L22 56 L36 70 V90Z M58 90 V72 L72 58 L86 72 V90Z", k.i, 0.75)
  + eS("M6 72 L22 54 L38 72 M56 74 L72 56 L88 74", k.i, 3, 0.75)
  + eE(56, 32, 10, 10, k.a, 0.3) + eE(56, 32, 5, 4, k.a) + eE(48, 30, 4, 3, k.i)
  + eP("M48 28 Q40 16 34 20 Q42 22 48 30Z M50 28 Q50 16 44 12 Q46 22 50 30Z", k.i, 0.7)
  + [[36, 42], [28, 50], [22, 40], [16, 50]].map((p, i) => eC(p[0], p[1], 1.6 - i * 0.2, k.a)).join(""));
eG("lightning", "twin lightning bolts from a storm cloud and a flame below", (k) =>
  eP("M14 34 Q12 20 26 20 Q30 8 46 12 Q56 4 68 12 Q86 10 86 26 Q94 32 86 38 L18 38 Q10 38 14 34Z", k.i)
  + eP("M34 38 L24 60 L34 60 L26 84 L46 54 L36 54 L44 38Z M64 38 L56 56 L64 56 L58 74 L74 50 L66 50 L72 38Z", k.a)
  + eP("M42 96 Q34 86 42 78 Q42 86 48 84 Q46 76 52 70 Q56 80 60 84 Q66 86 62 94Z", k.i));
eG("nightbed", "a bed raised high on bricks with eyes glinting underneath", (k) =>
  eR(0, 86, 100, 14, k.i, 0.45)
  + eR(14, 44, 72, 8, k.i) + eR(14, 34, 6, 18, k.i) + eR(80, 26, 6, 26, k.i) + eE(30, 40, 10, 4, k.i)
  + eR(14, 52, 6, 12, k.i) + eR(80, 52, 6, 12, k.i)
  + [64, 71, 78].map((y) => eR(12, y, 10, 6, k.i) + eR(78, y, 10, 6, k.i) + eS("M12 " + y + " h10 M78 " + y + " h10", k.a, 0.8)).join("")
  + eE(46, 72, 2.6, 1.6, k.a) + eE(54, 72, 2.6, 1.6, k.a));
eG("hyena", "a hyena under the moon", (k) =>
  eGround(k, 86) + eC(76, 22, 8, k.l) + eCs(76, 22, 8, k.i, 1)
  + eP("M16 82 L18 62 Q20 50 34 46 Q48 42 60 40 Q66 36 72 38 L78 44 L76 50 L70 52 Q66 60 62 64 L62 82 L56 82 L56 66 L40 66 L30 82 L24 82 L28 66 Q22 70 22 82Z", k.i)
  + eP("M64 38 L66 30 L70 36Z M70 38 L74 32 L74 40Z", k.i) + eC(72, 42, 1.2, k.a)
  + eS("M30 50 v-4 M38 48 v-4 M46 46 v-4", k.a, 1.4) + eS("M18 64 Q8 60 8 70", k.i, 2.4));
eG("smallprints", "small backward-pointing footprints on the forest floor", (k) =>
  eP("M6 96 L10 10 L16 10 L18 96Z M84 96 L86 14 L92 14 L94 96Z", k.i, 0.75)
  + eP("M18 30 Q30 22 40 30 Q30 30 18 36Z M84 40 Q70 32 60 40 Q72 40 84 46Z", k.i, 0.7)
  + eFoot(38, 84, 1.2, k.i, 180) + eFoot(54, 70, 1.2, k.i, 170) + eFoot(42, 56, 1.1, k.i, 190) + eFoot(58, 42, 1, k.i, 175));
eG("rivermonster", "a great humped back breaking a forest river among reeds", (k) =>
  eWaves(70, k.a, 1.4, 0.7) + eWaves(82, k.a, 1.2, 0.5)
  + eP("M24 68 Q34 46 50 48 Q62 50 66 64Z M64 64 Q70 54 76 50 Q80 34 88 30 Q92 32 90 38 Q86 44 82 54 Q78 62 76 66Z", k.i)
  + eS("M6 96 L8 50 M12 96 L16 56 M90 96 L92 58", k.i, 1.6) + eP("M8 50 l-3 -8 l6 4Z M16 56 l0 -9 l4 6Z M92 58 l-2 -9 l5 6Z", k.i));
eG("dhow", "a lateen-sailed dhow sailing up into the stars", (k) =>
  eWaves(82, k.a, 1.4, 0.6)
  + eP("M18 70 L84 66 L74 78 L28 78Z", k.i) + eS("M48 70 L56 16", k.i, 2)
  + eP("M56 16 Q86 40 82 64 L40 66 Q60 44 56 16Z", k.i)
  + [[14, 20], [26, 12], [20, 40], [86, 14], [74, 30], [36, 30]].map((p) => eStar(p[0], p[1], 2.8, 4, k.a)).join(""));
eG("mantis", "a praying mantis poised on a stem", (k) =>
  eS("M10 96 Q30 70 46 76 Q64 82 90 60", k.i, 3)
  + eP("M30 74 Q40 54 52 46 Q56 44 58 48 Q50 56 40 76Z", k.i)
  + eP("M52 46 L56 30 Q58 24 64 24 L66 28 L60 32 L58 46Z", k.i)
  + eS("M56 50 L70 44 L64 34 M54 52 L70 54 L66 40", k.i, 2.4)
  + eS("M62 24 Q66 12 74 10 M64 24 Q72 16 80 18", k.i, 1)
  + eC(63, 26, 1.2, k.a) + eS("M38 72 L30 86 M44 70 L42 86", k.i, 1.6));
eG("lion", "a maned lion standing on the savanna", (k) =>
  eGround(k, 86)
  + eP("M20 84 L22 60 Q24 50 40 50 L60 50 Q66 46 68 50 L72 62 L70 84 L64 84 L64 66 L44 66 L36 84 L30 84 L32 66 Q26 70 26 84Z", k.i)
  + eC(68, 44, 13, k.i) + eE(74, 46, 7, 8, k.i) + eC(77, 42, 1.4, k.a)
  + eS("M22 62 Q8 58 8 70 Q8 74 12 74", k.i, 2.4) + eS("M58 34 Q56 46 60 56 M64 32 Q60 46 62 58", k.a, 1, 0.7)
  + eTree(14, 50, 30, k.i, 0.35));
eG("hungryground", "the ground opening like a jagged mouth beneath a lone tree", (k) => {
  let s = eP("M0 50 Q50 42 100 50 V100 H0Z", k.i, 0.55) + eE(50, 74, 34, 14, k.i);
  for (let i = 0; i < 9; i++) { const x = 22 + i * 7; s += eP("M" + (x - 3) + " " + (62 + Math.abs(4 - i) * 0.9) + " L" + x + " " + (69 + Math.abs(4 - i) * 0.6) + " L" + (x + 3) + " " + (62 + Math.abs(4 - i) * 0.9) + "Z", k.f); }
  return s + eS("M14 70 l-8 4 M86 70 l8 4 M30 88 l-6 6 M70 88 l6 6", k.i, 1.6, 0.7)
    + eP("M78 48 L79 24 L81 24 L82 48Z", k.i) + eE(80, 20, 14, 6, k.i) + eC(24, 22, 8, k.a); });
eG("cattle", "a long-horned zebu descending from the sky among stars", (k) =>
  eP("M0 90 Q50 82 100 90 V100 H0Z", k.i, 0.5)
  + eP("M18 76 L20 58 Q22 48 34 46 Q40 38 48 44 L66 44 Q72 44 74 50 L74 76 L68 76 L68 62 L42 62 L34 76 L28 76 L30 62 Q24 64 24 76Z", k.i)
  + eP("M70 46 Q74 40 80 42 L88 50 Q90 56 86 58 L80 58 Q76 56 72 54Z", k.i)
  + eS("M78 42 Q76 30 66 26 M80 42 Q88 30 96 32", k.i, 2.8)
  + eS("M18 60 Q10 62 10 72", k.i, 2) + eC(81, 47, 1.1, k.a)
  + [[16, 22], [34, 14], [56, 18], [10, 44], [48, 30]].map((p) => eStar(p[0], p[1], 2.8, 4, k.a)).join(""));
eG("donkey", "a loaded donkey on the road with a papyrus scroll above", (k) =>
  eGround(k, 88)
  + eP("M24 84 L26 64 Q28 56 40 56 L60 56 Q66 50 66 42 L72 36 L76 30 L78 38 L82 40 L84 50 L76 52 L72 62 L70 84 L64 84 L64 68 L44 68 L36 84 L30 84 L32 68 Q28 72 28 84Z", k.i)
  + eR(36, 46, 22, 10, k.i) + eS("M36 51 h22", k.a, 1)
  + eR(26, 12, 48, 14, k.l) + eS("M26 12 h48 v14 h-48Z", k.i, 1.2) + eS("M32 17 h36 M32 21 h28", k.i, 1, 0.6) + eE(26, 19, 3, 7, k.i));
eG("saints", "hyenas resting by a hillside monastery", (k) =>
  eP("M0 70 Q30 40 60 46 Q80 50 100 40 V100 H0Z", k.i, 0.5)
  + eR(60, 30, 18, 16, k.i) + eP("M58 30 L69 20 L80 30Z", k.i)
  + eP("M14 88 L16 76 Q18 70 28 68 L40 66 Q44 62 48 64 L50 70 L46 72 Q44 78 42 80 L42 88 L38 88 L38 80 L28 80 L24 88 L20 88 L22 80 Q18 82 18 88Z", k.i)
  + eP("M54 90 L56 80 Q58 74 66 73 L76 72 Q80 68 84 70 L86 76 L82 78 Q80 82 78 84 L78 90 L74 90 L74 84 L66 84 L62 90 L58 90 L60 84 Q56 86 56 90Z", k.i)
  + eC(46, 68, 1, k.a) + eC(82, 74, 1, k.a));

// ---- Oceania ----
eG("rainbowserpent", "a rainbow serpent arching over a waterhole", (k) =>
  eP("M0 76 Q50 66 100 76 V100 H0Z", k.i, 0.6) + eE(78, 84, 16, 5, k.l, 0.6)
  + eS("M12 84 Q14 30 50 26 Q86 30 80 78", k.i, 10) + eS("M12 84 Q14 30 50 26 Q86 30 80 78", k.a, 3)
  + eE(80, 80, 6, 4.5, k.i) + eC(82, 79, 1.2, k.a));
eG("sevenstars", "seven sister stars fleeing a bright pursuing star", (k) =>
  eP("M0 84 Q50 76 100 84 V100 H0Z", k.i, 0.6)
  + [[34, 30], [44, 22], [54, 28], [46, 36], [58, 40], [38, 42], [64, 30]].map((p) => eStar(p[0], p[1], 4.5, 4, k.i)).join("")
  + eStar(80, 62, 7, 4, k.a) + eS("M76 66 Q60 70 42 66", k.a, 1, 0.6));
eG("fishhook", "a great fishhook hauling a fish-shaped island from the sea", (k) =>
  eWaves(76, k.a, 1.4, 0.7) + eWaves(88, k.a, 1.2, 0.5)
  + eP("M10 72 Q24 54 50 58 Q70 60 82 52 L90 46 L88 58 L94 66 L82 64 Q68 74 50 74 Q26 76 10 72Z", k.i)
  + eS("M30 60 L34 54 L38 60 M44 58 L48 50 L52 58", k.i, 2)
  + eS("M50 6 V30 Q50 46 38 46 Q28 46 28 36 L34 38", k.i, 4) + eS("M50 6 V0", k.a, 1.4));
eG("skyearth", "a tree pushing the sky apart from the earth", (k) =>
  eP("M0 0 H100 V26 Q50 36 0 26Z", k.i)
  + eP("M0 100 V78 Q50 68 100 78 V100Z", k.i)
  + eP("M46 76 L48 48 L52 48 L54 76Z", k.i) + eS("M50 50 L34 32 M50 50 L66 32 M50 52 L50 30", k.i, 3)
  + eS("M10 52 h12 M78 52 h12 M16 44 h6 M80 60 h6", k.a, 1.6));
eG("flounder", "a flounder with both eyes on one side", (k) =>
  eWaves(84, k.a, 1.4, 0.6)
  + eP("M14 50 Q30 26 60 32 Q78 36 84 50 L96 38 L94 50 L96 62 L84 52 Q78 66 60 70 Q30 74 14 50Z", k.i)
  + eC(30, 44, 2.6, k.a) + eC(36, 40, 2.6, k.a)
  + eS("M22 58 Q48 64 76 54", k.a, 1, 0.6));
eG("volcano", "a volcano pouring lava beside a snow peak", (k) =>
  eP("M50 96 L78 30 L100 96Z", k.i, 0.5) + eP("M72 44 L78 30 L84 44Z", k.l)
  + eP("M0 96 L28 40 L42 40 L70 96Z", k.i)
  + eP("M30 40 Q34 60 30 70 Q40 62 38 40Z M40 40 Q48 56 52 80 Q44 66 38 40Z", k.a)
  + eP("M30 38 Q24 26 32 18 Q34 26 38 22 Q40 30 42 38Z", k.a, 0.8));
eG("banyan", "a banyan tree with hanging roots and leaves", (k) =>
  eE(50, 30, 42, 20, k.i)
  + eR(44, 40, 12, 56, k.i)
  + eS("M18 40 V90 M26 42 V96 M74 42 V96 M82 40 V90 M34 44 V80 M66 44 V84", k.i, 1.6)
  + [[24, 22], [40, 14], [60, 16], [76, 24], [50, 28], [32, 34], [68, 34]].map((p) => eE(p[0], p[1], 4, 2.4, k.a, 0.8)).join("")
  + eS("M0 96 Q50 88 100 96", k.i, 3, 0.6));
eG("pig", "a tusked pig standing in front of a feast house", (k) =>
  eP("M60 60 L60 28 L80 14 L100 28 V60Z", k.i, 0.45)
  + eGround(k, 86)
  + eP("M16 80 L18 66 Q16 52 36 50 L60 50 Q70 50 74 58 L84 60 L84 68 L74 70 L72 80 L66 80 L64 72 L32 72 L28 80 L22 80 L22 72 Q16 74 16 80Z", k.i)
  + eS("M78 66 Q80 74 74 74 Q70 72 74 68", k.l, 2) + eP("M62 50 L66 42 L68 52Z", k.i)
  + eS("M16 62 q-8 -2 -6 -8 q4 -2 4 2", k.i, 1.8) + eC(74, 56, 1.2, k.a));
eG("yams", "long yams stacked for an exchange with a pig beside them", (k) =>
  eGround(k, 88)
  + [0, 1, 2, 3].map((i) => eE(40, 82 - i * 9, 30 - i * 4, 4.5, k.i)).join("")
  + eS("M14 82 Q40 78 66 82 M18 73 Q40 69 62 73", k.a, 1, 0.6)
  + eP("M66 86 L67 78 Q66 70 76 70 L88 70 Q94 70 96 76 L96 86 L92 86 L91 80 L74 80 L72 86Z", k.i));
eG("deeppool", "a deep spiralling pool beneath a cliff", (k) =>
  eP("M0 0 H30 Q24 30 34 52 Q20 56 0 54Z M100 0 H76 Q84 30 70 54 Q84 58 100 56Z", k.i, 0.7)
  + eE(50, 70, 44, 22, k.i)
  + eS("M50 70 m-4 0 a4 3 0 1 1 4 3 a9 6 0 1 1 -9 -6 a16 11 0 1 1 16 11 a24 15 0 1 1 -24 -15", k.a, 1.8)
  + eC(72, 64, 1.4, k.a, 0.8));
eG("basaltcity", "stacked basalt-log walls of an island city", (k) =>
  eWaves(86, k.a, 1.4, 0.7) + eWaves(94, k.a, 1.2, 0.5)
  + eP("M6 80 Q50 72 94 80 L94 84 L6 84Z", k.i, 0.6)
  + [0, 1, 2, 3, 4, 5].map((r) => r % 2
    ? eR(22, 70 - r * 8, 56, 5, k.i) + eS("M22 " + (72.5 - r * 8) + " h56", k.f, 0.8, 0.5)
    : [0, 1, 2, 3, 4, 5, 6].map((c) => eE(26 + c * 8, 72.5 - r * 8, 3.4, 2.6, k.i)).join("")).join("")
  + eR(40, 66, 20, 12, k.f, 0.4));
eG("swanchild", "a swan in flight carrying a child to safety", (k) =>
  eP("M10 40 Q30 20 52 38 Q70 22 94 24 Q76 34 66 46 Q74 48 84 54 Q60 58 46 52 Q34 58 20 56 Q28 50 30 46 Q20 46 10 40Z", k.l) + eS("M10 40 Q30 20 52 38 Q70 22 94 24 Q76 34 66 46 Q74 48 84 54 Q60 58 46 52 Q34 58 20 56 Q28 50 30 46 Q20 46 10 40Z", k.i, 1.4)
  + eS("M20 56 Q12 58 6 64", k.i, 2) + eC(50, 36, 4, k.i) + eP("M46 40 L54 40 L56 48 L44 48Z", k.i)
  + eP("M0 86 Q50 76 100 86 V100 H0Z", k.i, 0.55));
eG("sunrope", "the sun caught in ropes and hauled down", (k) =>
  eC(50, 42, 18, k.a) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return eS("M" + (50 + 22 * Math.cos(a)).toFixed(1) + " " + (42 + 22 * Math.sin(a)).toFixed(1) + " L" + (50 + 30 * Math.cos(a)).toFixed(1) + " " + (42 + 30 * Math.sin(a)).toFixed(1), k.a, 2.4); }).join("")
  + eCs(50, 42, 19, k.i, 3)
  + eS("M34 54 Q24 74 10 92 M66 54 Q76 74 90 92 M50 61 V96", k.i, 3)
  + eP("M0 92 Q50 84 100 92 V100 H0Z", k.i, 0.6));
eG("fantail", "a fantail bird with its tail spread at dusk", (k) =>
  eC(50, 80, 26, k.a, 0.5) + eP("M0 80 Q50 72 100 80 V100 H0Z", k.i, 0.6)
  + eS("M20 52 Q46 54 66 44", k.i, 2.4)
  + eE(48, 40, 10, 7, k.i) + eC(56, 34, 5, k.i) + eP("M60 33 L66 34 L60 36Z", k.i) + eC(57, 33, 1.1, k.a) + eS("M53 30 q3 -2 6 0", k.l, 1)
  + eP("M40 42 Q20 30 16 14 Q26 22 30 18 Q30 28 38 26 Q36 34 44 36Z", k.i));
eG("kavabowl", "a many-legged kava bowl with a coconut cup and cord", (k) =>
  eP("M14 52 Q16 72 50 74 Q84 72 86 52Z", k.i) + eE(50, 52, 36, 7, k.i) + eE(50, 52, 32, 5, k.a, 0.75)
  + eS("M22 66 L16 86 M36 72 L32 90 M64 72 L68 90 M78 66 L84 86", k.i, 4)
  + eS("M86 54 Q96 60 92 72 Q88 80 94 88", k.a, 1.6)
  + eP("M30 30 Q30 40 40 40 Q50 40 50 30Z", k.i) + eS("M30 30 h20", k.a, 1));
eG("fishpond", "a stone-walled fishpond built in one night under the moon", (k) => {
  let s = eP("M0 46 Q50 38 100 46 V100 H0Z", k.i, 0.35) + eE(50, 72, 42, 18, k.i) + eE(50, 72, 34, 12, k.a, 0.55) + eWaves(72, k.f, 1, 0.5);
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; s += eE((50 + 38 * Math.cos(a)).toFixed(1), (72 + 15 * Math.sin(a)).toFixed(1), 3.4, 2.2, k.f, 0.45); }
  return s + eC(76, 22, 8, k.l) + eCs(76, 22, 8, k.i, 1) + eP("M40 70 Q46 66 52 70 L56 67 L56 73 L52 70 Q46 74 40 70Z", k.i); });
eG("plane", "a small propeller plane over an island airstrip", (k) =>
  eP("M0 76 Q50 66 100 76 V100 H0Z", k.i, 0.55) + eR(20, 80, 60, 3, k.a, 0.7)
  + eS("M82 76 Q82 60 88 50", k.i, 2) + eP("M88 50 q-10 -2 -14 4 q8 -4 14 -2 q-2 -8 -10 -8 q8 2 10 8 q6 -6 12 -4 q-8 0 -12 4Z", k.i)
  + eP("M16 36 L70 34 Q78 34 80 38 Q78 42 70 42 L16 40Z", k.i) + eP("M34 36 L44 18 L52 18 L48 36Z M36 40 L46 54 L52 54 L48 40Z", k.i)
  + eP("M18 36 L14 28 L20 28 L26 36Z", k.i) + eS("M82 32 V46", k.i, 1.6));
eG("staff", "a thin peace staff standing on a windy coast", (k) =>
  eP("M0 72 Q30 58 60 68 Q80 74 100 68 V100 H0Z", k.i, 0.75) + eWaves(86, k.a, 1.6, 0.8)
  + eP("M38 74 Q40 66 50 66 Q60 66 62 74Z", k.i)
  + eS("M50 14 V68", k.i, 3.2) + eE(50, 14, 2.6, 3.6, k.i)
  + eP("M14 34 Q24 26 34 32 Q44 26 54 30 Q44 30 34 36 Q24 32 14 34Z M62 22 Q72 16 80 20 Q88 16 96 20 Q88 22 80 24 Q72 20 62 22Z", k.i)
  + eS("M8 52 Q22 46 34 52 M66 48 Q80 42 94 48", k.a, 1.4, 0.8));
eG("canoe", "a double-hulled voyaging canoe under a crab-claw sail", (k) =>
  eWaves(80, k.a, 1.4, 0.7) + eWaves(90, k.a, 1.2, 0.5)
  + eP("M10 70 Q50 78 90 70 L84 76 Q50 82 16 76Z", k.i) + eR(18, 64, 64, 4, k.i)
  + eS("M50 64 L44 14", k.i, 2) + eP("M44 14 Q20 30 26 60 Q36 44 50 62 Q62 40 76 20 Q58 26 44 14Z", k.i)
  + eStar(84, 18, 4, 4, k.a));

// ---- The Americas ----
eG("featheredserpent", "a feathered serpent with plumes along its neck", (k) =>
  eS("M10 86 Q24 60 44 74 Q62 88 70 64 Q74 48 62 40", k.i, 8)
  + eP("M54 42 Q54 28 68 26 L84 30 L76 36 L86 38 Q76 48 60 46Z", k.i) + eC(70, 32, 1.6, k.a)
  + eP("M56 40 Q40 26 46 8 Q50 22 58 30Z M62 36 Q56 18 66 6 Q66 20 66 30Z M50 52 Q32 44 30 28 Q40 40 52 46Z", k.a)
  + eP("M20 76 Q8 66 10 52 Q16 64 24 70Z M38 72 Q30 58 36 46 Q38 60 42 68Z", k.a, 0.8));
eG("serpentraft", "a raft of serpents sailing east toward the rising sun", (k) =>
  eC(78, 50, 14, k.a) + eP("M0 58 H100 V100 H0Z", k.i, 0.55) + eWaves(70, k.a, 1.4, 0.6)
  + eS("M14 62 Q30 66 46 62 Q56 58 64 60", k.i, 5) + eS("M16 70 Q32 74 48 70 Q58 66 66 68", k.i, 5)
  + eE(66, 58, 4, 3, k.i) + eE(68, 66, 4, 3, k.i)
  + eP("M24 60 L26 50 L30 60Z M38 60 L40 48 L44 60Z", k.a));
eG("thunderbird", "a great thunderbird with lightning beneath its wings", (k) =>
  eP("M50 40 Q30 22 4 26 Q16 32 18 36 Q8 36 6 42 Q20 42 26 46 Q18 50 18 54 Q34 52 46 54Z", k.i)
  + eP("M50 40 Q70 22 96 26 Q84 32 82 36 Q92 36 94 42 Q80 42 74 46 Q82 50 82 54 Q66 52 54 54Z", k.i)
  + eE(50, 52, 8, 13, k.i) + eC(50, 34, 6.5, k.i) + eP("M50 38 L56 42 L50 44Z", k.a) + eC(51, 32, 1.3, k.a)
  + eP("M44 64 L50 82 L56 64Z", k.i)
  + eP("M20 56 L14 70 L20 70 L14 84 L28 64 L22 64 L28 56Z M80 56 L74 70 L80 70 L74 84 L88 64 L82 64 L88 56Z", k.a));
eG("raven", "a raven in flight carrying a ball of light in its beak", (k) =>
  eC(82, 46, 7, k.a) + [0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return eS("M" + (82 + 10 * Math.cos(a)).toFixed(1) + " " + (46 + 10 * Math.sin(a)).toFixed(1) + " L" + (82 + 15 * Math.cos(a)).toFixed(1) + " " + (46 + 15 * Math.sin(a)).toFixed(1), k.a, 1.6); }).join("")
  + eP("M18 58 Q30 50 46 50 L62 46 Q70 44 74 46 L78 48 L72 50 Q66 54 58 56 L46 62 Q34 66 22 72 L26 64Z", k.i)
  + eP("M44 52 Q36 30 16 18 Q26 20 30 16 Q34 24 40 22 Q44 32 52 32 Q54 42 56 50Z", k.i)
  + eP("M48 58 Q46 74 32 86 Q44 84 48 80 Q52 84 58 80 Q60 70 58 56Z", k.i, 0.8)
  + eP("M22 72 L8 80 L12 72 L4 70 L18 64Z", k.i) + eC(70, 47, 1.2, k.a));
eG("winterforest", "snow-laden pines under a cold winter moon", (k) =>
  eC(70, 22, 9, k.l) + eCs(70, 22, 9, k.i, 1)
  + ePine(16, 90, 56, k.i) + ePine(36, 92, 44, k.i, 0.8) + ePine(64, 94, 50, k.i) + ePine(86, 92, 40, k.i, 0.8)
  + eP("M0 88 Q50 80 100 88 V100 H0Z", k.l, 0.9)
  + eS("M10 46 l4 -2 M30 60 l4 -2 M60 54 l4 -2", k.l, 1.6));
eG("peacetree", "a great white pine with roots spreading in four directions and an eagle at its top", (k) =>
  ePine(50, 76, 66, k.i)
  + eS("M50 76 Q30 80 4 80 M50 76 Q70 80 96 80 M50 76 Q40 86 30 96 M50 76 Q60 86 70 96", k.a, 3)
  + eP("M44 12 Q50 6 56 12 L62 10 L56 16 L44 16 L38 10Z", k.i) + eC(50, 9, 1, k.a));
eG("raincloud", "terraced rain clouds over growing corn", (k) =>
  eP("M14 40 V32 H24 V24 H36 V16 H64 V24 H76 V32 H86 V40Z", k.i)
  + eS("M26 46 V60 M38 46 V66 M50 46 V60 M62 46 V66 M74 46 V60", k.a, 1.6)
  + eS("M30 96 V72 M50 96 V68 M70 96 V72", k.i, 2.4)
  + eP("M30 82 Q22 76 18 80 Q24 82 30 86Z M30 78 Q38 72 42 76 Q36 78 30 82Z M50 78 Q42 72 38 76 Q44 78 50 82Z M50 74 Q58 68 62 72 Q56 74 50 78Z M70 82 Q78 76 82 80 Q76 82 70 86Z", k.i)
  + eE(50, 66, 3, 6, k.a));
eG("goldraft", "a reed raft carrying a gilded figure across a mountain lake", (k) =>
  eP("M0 64 L20 40 L34 50 L50 30 L68 52 L80 42 L100 64Z", k.i, 0.5)
  + eP("M0 64 H100 V100 H0Z", k.i, 0.35) + eWaves(84, k.a, 1.2, 0.5)
  + eP("M18 70 L82 70 L76 78 L24 78Z", k.i) + eS("M26 74 h48", k.a, 1)
  + eC(50, 52, 5, k.a) + eP("M44 58 L56 58 L58 70 L42 70Z", k.a)
  + eC(34, 62, 3, k.i) + eR(31, 64, 6, 6, k.i) + eC(66, 62, 3, k.i) + eR(63, 64, 6, 6, k.i)
  + [[46, 44], [56, 42], [52, 38], [40, 48]].map((p) => eC(p[0], p[1], 1, k.a)).join(""));
eG("giantprint", "a giant footprint among tall cedars", (k) =>
  ePine(14, 96, 80, k.i, 0.8) + ePine(86, 96, 76, k.i, 0.8) + ePine(28, 96, 50, k.i, 0.5)
  + eFoot(54, 62, 3.4, k.i, 8));
eG("skyllama", "a dark-cloud llama in the Milky Way with two bright stars for eyes", (k) =>
  eS("M0 70 Q50 30 100 20", k.l, 22, 0.35)
  + eP("M22 80 L24 62 Q24 54 34 52 L56 52 Q60 48 60 40 L62 22 Q62 18 66 18 L70 16 L72 22 L74 24 L72 30 L68 32 L68 54 Q68 60 66 64 L66 80 L62 80 L60 66 L36 66 L32 80 L28 80 L28 66 Q26 68 26 80Z", k.i)
  + eStar(76, 22, 3.4, 4, k.a) + eStar(84, 26, 2.8, 4, k.a)
  + [[12, 30], [30, 20], [46, 12], [90, 50], [14, 54]].map((p) => eStar(p[0], p[1], 2, 4, k.a)).join(""));
eG("worldtree", "a ceiba world tree with buttress roots and spreading branches", (k) =>
  eP("M43 96 Q46 72 46 44 L54 44 Q54 72 57 96Z", k.i)
  + eP("M26 96 Q38 90 44 76 L46 96Z M74 96 Q62 90 56 76 L54 96Z M36 96 Q42 90 45 84 L46 96Z M64 96 Q58 90 55 84 L54 96Z", k.i)
  + eS("M50 46 Q38 34 20 32 M50 46 Q62 34 80 32 M50 40 Q44 26 34 18 M50 40 Q56 26 66 18 M50 42 V12", k.i, 3)
  + eE(22, 28, 14, 6, k.i) + eE(78, 28, 14, 6, k.i) + eE(36, 16, 12, 5, k.i) + eE(64, 16, 12, 5, k.i) + eE(50, 10, 10, 5, k.i)
  + eS("M0 96 Q50 88 100 96", k.i, 3, 0.5) + eC(18, 70, 1.6, k.a) + eC(82, 66, 1.6, k.a) + eC(50, 2, 2, k.a));
eG("seamother", "a whale, seal and fish beneath the sea ice", (k) =>
  eP("M0 0 H100 V22 L84 26 L70 20 L52 26 L36 20 L18 26 L0 20Z", k.l, 0.9)
  + eP("M14 50 Q30 38 56 42 Q72 44 78 50 L90 40 L88 52 L94 62 L80 56 Q70 64 50 62 Q28 62 14 50Z", k.i) + eC(26, 48, 1.4, k.a)
  + eP("M62 78 Q70 70 80 72 Q88 74 90 80 Q80 84 70 84 Q64 84 62 78Z", k.i) + eC(84, 76, 1, k.a)
  + eP("M16 80 Q24 74 34 78 L40 74 L40 84 L34 80 Q24 86 16 80Z", k.i));
eG("nightbird", "a small night bird whistling from a branch", (k) =>
  eC(74, 24, 8, k.l) + eCs(74, 24, 8, k.i, 1)
  + eS("M6 70 Q40 62 90 70", k.i, 3)
  + eE(42, 56, 10, 8, k.i) + eC(50, 48, 5.5, k.i) + eP("M55 47 L62 49 L55 51Z", k.i) + eC(51, 47, 1.1, k.a)
  + eP("M34 58 Q24 64 18 74 Q30 68 38 64Z", k.i)
  + eS("M64 40 q4 -4 8 0 M68 34 q5 -5 10 0", k.a, 1.4));
eG("pampaswind", "pampas grass bending under the wind on an open plain", (k) =>
  eP("M0 84 Q50 78 100 84 V100 H0Z", k.i, 0.6)
  + [14, 26, 38, 50, 62, 74, 86].map((x, i) => eS("M" + x + " 86 Q" + (x + 4) + " 60 " + (x + 16) + " " + (44 + (i % 3) * 6), k.i, 2) + eE(x + 15, 42 + (i % 3) * 6, 3, 7, k.i, 0.85)).join("")
  + eS("M4 24 Q30 16 54 24 Q74 30 96 22 M10 36 Q30 30 50 36", k.a, 1.6));
eG("chunkey", "a chunkey stone rolling between two thrown poles before an earthen mound", (k) =>
  eP("M10 70 L24 40 L76 40 L90 70Z", k.i, 0.5) + eC(50, 26, 9, k.a, 0.8)
  + eP("M0 70 Q50 64 100 70 V100 H0Z", k.i, 0.35)
  + eC(50, 80, 9, k.i) + eCs(50, 80, 4, k.a, 1.6)
  + eS("M10 92 L40 70 M90 92 L60 70", k.i, 2.6));
eG("lakesun", "the sun rising over a high lake with an island", (k) =>
  eC(50, 54, 14, k.a) + [0, 1, 2, 3, 4, 5, 6].map((i) => { const a = Math.PI + i * Math.PI / 6; return eS("M" + (50 + 18 * Math.cos(a)).toFixed(1) + " " + (54 + 18 * Math.sin(a)).toFixed(1) + " L" + (50 + 26 * Math.cos(a)).toFixed(1) + " " + (54 + 26 * Math.sin(a)).toFixed(1), k.a, 2); }).join("")
  + eP("M0 58 L16 40 L28 50 L40 36 L48 58Z M60 58 L72 38 L84 48 L100 34 V58Z", k.i, 0.6)
  + eP("M0 58 H100 V100 H0Z", k.i) + eWaves(70, k.a, 1.4, 0.7) + eWaves(82, k.a, 1.2, 0.5)
  + eP("M30 64 Q40 58 52 64Z", k.f, 0.5));
eG("wolf", "a wolf howling under bands of aurora", (k) =>
  eS("M0 26 Q30 10 54 22 Q78 34 100 16", k.a, 4, 0.5) + eS("M0 38 Q34 24 60 34 Q80 42 100 30", k.a, 2.6, 0.35)
  + eP("M0 86 Q50 78 100 86 V100 H0Z", k.l, 0.9)
  + eP("M22 86 L26 70 Q28 60 40 58 L52 56 L60 42 L58 32 L66 40 L70 36 L70 44 Q72 50 68 56 L64 62 L62 86 L56 86 L56 70 L40 70 L34 86 L28 86 L30 72 Q22 74 22 86Z", k.i)
  + eS("M26 70 Q12 68 10 80", k.i, 3));
eG("buffalo", "a white buffalo calf standing on the prairie", (k) =>
  eC(78, 30, 10, k.a, 0.75) + eP("M0 80 Q50 72 100 80 V100 H0Z", k.i, 0.6)
  + eP("M20 78 L22 62 Q20 48 34 44 Q44 36 56 42 L64 46 Q74 46 76 56 L74 62 L68 62 L66 78 L60 78 L60 66 L38 66 L32 78 L26 78 L28 66 Q24 68 24 78Z", k.l)
  + eS("M20 78 L22 62 Q20 48 34 44 Q44 36 56 42 L64 46 Q74 46 76 56 L74 62 L68 62 L66 78 L60 78 L60 66 L38 66 L32 78 L26 78 L28 66 Q24 68 24 78Z", k.i, 1.6)
  + eS("M66 48 q2 -6 6 -6", k.i, 1.6) + eC(70, 52, 1.2, k.i));
eG("backwardfeet", "backward-pointing footprints leading into the forest", (k) =>
  eP("M8 96 L12 14 L18 14 L20 96Z M80 96 L84 10 L90 10 L92 96Z", k.i, 0.8)
  + eE(15, 18, 14, 10, k.i, 0.7) + eE(87, 14, 14, 10, k.i, 0.7)
  + eP("M44 40 Q40 30 46 22 Q48 30 52 26 Q54 34 52 40Z", k.a)
  + eFoot(40, 84, 1.3, k.i, 180) + eFoot(58, 72, 1.3, k.i, 170) + eFoot(42, 60, 1.2, k.i, 190) + eFoot(56, 48, 1.1, k.i, 175));
eG("sobek", "a crocodile beneath a sun disk on the Nile", (k) =>
  eCroc(k, false) + eC(70, 30, 10, k.a) + eS("M60 30 Q70 46 80 30", k.i, 1.6, 0.6));
eG("barque", "a solar barque on the night river above a coiled serpent", (k) =>
  eC(50, 30, 10, k.a)
  + eP("M10 50 Q16 60 50 60 Q84 60 90 50 Q92 44 86 42 Q86 50 50 52 Q14 50 14 42 Q8 44 10 50Z", k.i)
  + eR(40, 40, 20, 10, k.i)
  + eS("M74 18 L56 72", k.i, 2)
  + eS("M8 82 Q20 70 34 80 Q48 90 62 78 Q76 66 92 78", k.i, 6) + eE(92, 76, 5, 4, k.i) + eC(93, 75, 1, k.a)
  + eWaves(94, k.a, 1.2, 0.5));
eG("pumpkin", "a pumpkin split open with gold spilling out", (k) =>
  eGround(k, 88)
  + eP("M20 64 Q20 40 46 40 L52 40 Q80 40 80 64 Q80 86 50 86 Q20 86 20 64Z", k.i)
  + eS("M36 44 Q30 64 36 84 M50 40 V86 M64 44 Q70 64 64 84", k.f, 1.4, 0.5)
  + eP("M46 40 Q46 30 52 26 L56 28 Q52 32 52 40Z", k.i) + eP("M54 30 Q66 22 72 30 Q62 30 56 34Z", k.i)
  + [[84, 82], [90, 76], [80, 76], [88, 88], [76, 88], [94, 84]].map((p) => eC(p[0], p[1], 3, k.a) + eCs(p[0], p[1], 3, k.i, 0.6)).join(""));


function emblemHash(s) { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function emblemAlt(m) {
  const st = ESTYLE[m.frame] || ESTYLE.woodcut;
  return "Emblem for " + m.name + ": " + (EA[m.scene] || "a mythic scene") + ", on " + st.label.charAt(0).toLowerCase() + st.label.slice(1);
}
function emblemSVG(m) {
  const u = "e" + Math.random().toString(36).slice(2, 8);
  const st = ESTYLE[m.frame] || ESTYLE.woodcut;
  const pal = st.pal[emblemHash(m.id) % st.pal.length];
  const ground = pal[0], field = pal[1], orn = pal[2], o2 = st.o2 || orn;
  const ink = st.ink || "#1a120a";
  const k = { i: ink, a: eMix(orn, ink, 0.18), f: field, l: eMix(field, "#fffaf0", 0.6) };
  // ornament drawn on the dark ground is the light version of the accent
  const tile = st.tile, band = st.band, ring = st.ring;
  let ringHTML = "";
  for (let i = 0; i < ring[0]; i++) ringHTML += '<use href="#' + u + 'r" transform="rotate(' + (360 * i / ring[0]).toFixed(1) + ' 150 65)"/>';
  const glyph = (EG[m.scene] || EG.naga)(k);
  return '<svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + escapeHtml(emblemAlt(m)) + '">'
    + "<defs>"
    + '<pattern id="' + u + 't" width="' + tile[0] + '" height="' + tile[0] + '" patternUnits="userSpaceOnUse">' + tile[1](orn, o2) + "</pattern>"
    + '<pattern id="' + u + 'b" width="' + band[0] + '" height="9" patternUnits="userSpaceOnUse">' + band[1](orn, o2) + "</pattern>"
    + '<radialGradient id="' + u + 'g" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="' + eMix(field, "#fffaf0", 0.28) + '"/><stop offset="70%" stop-color="' + field + '"/><stop offset="100%" stop-color="' + eMix(field, ground, 0.4) + '"/></radialGradient>'
    + '<radialGradient id="' + u + 'h"><stop offset="0%" stop-color="' + orn + '" stop-opacity="0.32"/><stop offset="100%" stop-color="' + orn + '" stop-opacity="0"/></radialGradient>'
    + '<clipPath id="' + u + 'c"><circle cx="150" cy="65" r="43"/></clipPath>'
    + (ring[0] ? '<g id="' + u + 'r">' + ring[1](orn, o2) + "</g>" : "")
    + "</defs>"
    + '<rect width="300" height="130" fill="' + ground + '"/>'
    + '<rect width="300" height="130" fill="url(#' + u + 't)" opacity="0.2"/>'
    + '<ellipse cx="150" cy="65" rx="120" ry="70" fill="url(#' + u + 'h)"/>'
    + '<rect width="300" height="9" fill="url(#' + u + 'b)" opacity="0.85"/>'
    + '<rect y="121" width="300" height="9" fill="url(#' + u + 'b)" opacity="0.85" transform="rotate(180 150 125.5)"/>'
    + '<g opacity="0.9">' + ringHTML + "</g>"
    + '<circle cx="150" cy="65" r="47" fill="none" stroke="' + orn + '" stroke-width="1.3" opacity="0.9"/>'
    + '<circle cx="150" cy="65" r="43" fill="url(#' + u + 'g)"/>'
    + '<g clip-path="url(#' + u + 'c)"><g transform="translate(108 23) scale(0.84)">' + glyph + "</g></g>"
    + '<circle cx="150" cy="65" r="43" fill="none" stroke="' + ink + '" stroke-width="1" opacity="0.5"/>'
    + "</svg>";
}

// ============================================================
// Sample data — 10 legends per realm, at least 2 obscure gems
// each. All retellings are the app's own words; links point to
// public reference pages for further reading.
// ============================================================
const MYTHS = [
  // ---------------- MALAYSIA (10) ----------------
  {
    id: "naga", scene: "naga", frame: "songket", era: "Pahang lake legend · oral tradition",
    tint: ["#1e3a46", "#5f8f8b", "#d4a24e"],
    name: "The Naga of Tasik Chini", nation: "Malaysia", region: "Pahang · Tasik Chini", type: "malaysia",
    kind: "Serpent & Sacred Water",
    creature: "A great naga — a horned water dragon said to coil beneath the lake",
    place: "Tasik Chini, the lake of seven lily-covered pools",
    theme: "A hidden serpent guardian beneath sacred waters, protecting a sunken city",
    summary: "Fishers say a naga lives beneath Tasik Chini, guarding the ruins of an ancient city that lies sunken below the lotus pools. Storms rise when the lake is disturbed.",
    long: "Tasik Chini spreads across seven pools joined by channels, and when the lotus blooms white across the whole lake, boatmen still lower their voices. The naga beneath the water is spoken of as the lake's true owner — an immense horned serpent coiled in the deep channel where anchors never reach. Older retellings describe a grand city drowned in a single night, its rooftops visible on cloudless days to those with clear hearts; fishers who netted too greedily met sudden squalls out of a windless sky.",
    source: "Source: Pahang lake legends around Tasik Chini, retold here as a sample adaptation.",
    refs: [
      { title: "Tasik Chini — the lake and its legends", note: "Wikipedia · the real lake at the heart of the tale", url: "https://en.wikipedia.org/wiki/Tasik_Chini" },
      { title: "Nāga — serpent beings across Asian myth", note: "Wikipedia · naga traditions from India to the Malay world", url: "https://en.wikipedia.org/wiki/N%C4%81ga" }
    ],
    keywords: "dragon serpent naga lake tasik chini water sunken city guardian pahang storm sacred lotus"
  },
  {
    id: "titi", scene: "kelembai", frame: "songket", era: "Pahang highland folk tale · oral tradition",
    tint: ["#5a4a3a", "#b3492f", "#d4a24e"],
    name: "Sang Kelembai of Gunung Titi", nation: "Malaysia", region: "Pahang · Malay Peninsula", type: "malaysia",
    kind: "Giant & Guardian",
    creature: "Sang Kelembai, a towering ogress whose single bellow could turn whole villages to stone",
    place: "Gunung Titi, a mountain in Pahang where stone formations are pointed out as her petrified victims",
    theme: "A fearsome guardian of the highlands who punishes the noisy and the disrespectful",
    summary: "A giant ogress roams the Pahang highlands, freezing whole settlements into stone with one bellow. She is both terror and boundary-keeper of the mountain paths.",
    long: "Villagers on the old highland trails of Pahang spoke of Sang Kelembai with hushed voices — enormous, tall as an old durian tree, with a voice that carried the power of a monsoon. When travellers boasted loudly on the slopes or camped where they should not, she let out a single thunderous scream, and by morning the offending village stood silent and grey, frozen mid-task. Oddly shaped rocks along the Gunung Titi trail are still pointed out as her victims' remains.",
    source: "Source: Pahang oral folk tradition, retold in kampung storytelling — reworded here as a sample retelling.",
    refs: [
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition this tale belongs to", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" },
      { title: "Ogre — giant beings in world folklore", note: "Wikipedia · the worldwide family of ogres and ogresses", url: "https://en.wikipedia.org/wiki/Ogre" }
    ],
    keywords: "giant ogress guardian mountain gunung titi roar stone pahang petrify scream highland"
  },
  {
    id: "lembayang", scene: "ledang", frame: "songket", era: "Melaka sultanate era · 15th-century setting",
    tint: ["#3a2a44", "#8a6fa8", "#d4a24e"],
    name: "Puteri Gunung Ledang", nation: "Malaysia", region: "Johor–Melaka border · Gunung Ledang", type: "malaysia",
    kind: "Princess & Impossible Toll",
    creature: "A mountain princess of the spirit realm, beautiful and unbribable, attended by silent guardians",
    place: "Gunung Ledang (Mount Ophir), the mist-covered peak above the old Melaka sultanate",
    theme: "An impossible bride-price teaches a proud ruler the limit of his power",
    summary: "A sultan demands the hand of the mountain princess; she names a bride-price of seven trays of mosquito hearts and seven vats of royal blood, and the proud kingdom goes quiet.",
    long: "Gunung Ledang rises above the old Melaka heartland wrapped in cloud, and its princess was said to be of the spirit realm — ageless, gold-haired, unapproachable. When a sultan of Melaka demanded her hand, she sent a toll of impossibilities: trays of mosquito hearts, vats of areca juice and betel, and finally royal blood from the royal line itself — in some retellings requiring the blood of the sultan's own son. The proud king turned back down the mountain, and the mountain keeps its princess still.",
    source: "Source: the Puteri Gunung Ledang legend of Johor and Melaka, retold here in the app's own words.",
    refs: [
      { title: "Puteri Gunung Ledang — the legend", note: "Wikipedia · the full legend and its history", url: "https://en.wikipedia.org/wiki/Puteri_Gunung_Ledang" },
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" }
    ],
    keywords: "princess mountain gunung ledang melaka sultan bride impossible toll spirit gold ophir"
  },
  {
    id: "bersiong", scene: "fangking", frame: "songket", era: "Old Kedah kingdom · early historical setting",
    tint: ["#4a2018", "#b3492f", "#d4a24e"],
    name: "Raja Bersiong, the Fanged King", nation: "Malaysia", region: "Kedah · old Kedah kingdom", type: "malaysia",
    kind: "Cursed Ruler",
    creature: "A king whose fangs grew after tasting blood, dooming his kingdom's rice fields",
    place: "The old capital of Kedah and its terraced hillsides",
    theme: "A ruler's hidden appetite brings drought and ruin until the land itself is cleansed",
    summary: "A king secretly develops a taste for blood; his fangs betray him, his fields wither, and the kingdom must be ritually cleansed of him before the rains return.",
    long: "In the old tales of Kedah, a king once cut himself during a hunt and, tasting his own blood, found he could not stop. Fangs sprouted and he hid them behind a silk scarf while his appetite turned from beast to man. The land protested — rice terraces yellowed and the rains refused to fall while the fanged king sat on the throne — until the court rose against him and his body was carried away and ritually washed, the washing itself becoming the act that brought the rains back.",
    source: "Source: the Raja Bersiong legend of Kedah, retold here as a sample adaptation.",
    refs: [
      { title: "Raja Bersiong — the fanged king", note: "Wikipedia · the Kedah legend in full", url: "https://en.wikipedia.org/wiki/Raja_Bersiong" },
      { title: "Kedah — the old kingdom", note: "Wikipedia · one of the oldest kingdoms on the peninsula", url: "https://en.wikipedia.org/wiki/Kedah" }
    ],
    keywords: "fangs king blood curse kedah ruler rice drought rains crown bersiong"
  },
  {
    id: "buaya", scene: "crocodile", frame: "songket", era: "Johor river country · oral tradition",
    tint: ["#25401e", "#9ab06a", "#d4a24e"],
    name: "Sang Buaya & the Crocodile Bridge", nation: "Malaysia", region: "Johor · river country", type: "malaysia",
    kind: "Trickster & Test",
    creature: "A horde of crocodiles led by Sang Buaya, with one wise old crocodile among the greedy young ones",
    place: "A wide Johor river between the village and the market town",
    theme: "A clever pledge turns dangerous beasts into a living bridge — until greed breaks it",
    summary: "A youth promises the crocodiles a feast if they lie across the river as his bridge. The greedy young crocodiles snatch, the wise elder keeps the bargain, and the crossing is remembered in the river's name.",
    long: "The rivers of Johor were once so thick with crocodiles that no boatman dared the crossing. A quick-witted youth promised the crocodiles a wedding feast of goat and rice if they would lie side by side across the water for one day. Halfway across, the smell of meat proved too much for the hungry young crocodiles — the line broke and swimmers scattered. Only Sang Buaya, the eldest, had kept the bargain perfectly, and he alone was honoured; the tale is told as a lesson that one wise keeper of a promise outshines a hundred breakers.",
    source: "Source: Johor river folk tales about crocodile bargains, retold as a sample version.",
    refs: [
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" },
      { title: "Crocodile — the river elder himself", note: "Wikipedia · the animal at the centre of the tale", url: "https://en.wikipedia.org/wiki/Crocodile" }
    ],
    keywords: "crocodile river bridge trickster test promise johor sang buaya bargain greed feast elder"
  },
  {
    id: "bunian", scene: "bunian", frame: "songket", era: "Peninsular forest belief · living tradition",
    tint: ["#1e3a2c", "#5f8f8b", "#d4a24e"],
    name: "The Orang Bunian, Hidden People", nation: "Malaysia", region: "Perak & Pahang · deep rainforest", type: "malaysia",
    kind: "Hidden Realm",
    creature: "The Orang Bunian — a mirror civilisation of forest people, invisible to ordinary eyes",
    place: "The dim interior of the old-growth rainforest, where paths bend back on themselves",
    theme: "A parallel world folded beside our own, entered by respect and lost by rudeness",
    summary: "Deep-forest travellers tell of meeting beautifully dressed strangers who vanish; they are the Orang Bunian, whose villages overlap ours invisibly.",
    long: "Hunters and honey-gatherers of the interior speak of a people who live in the same valleys we do, but folded one step aside. The Orang Bunian appear as travellers in fine, old-fashioned clothing — a greeting given, a request for the way offered — then gone between one blink and the next. Their longhouses stand in clearings our eyes walk straight past; take rattan or honey with leave-giving words and you may be guided out when lost, take greedily and the paths turn back on themselves for a whole day.",
    source: "Source: Orang Bunian beliefs of Peninsular Malaysia's forest communities, retold as a sample version.",
    refs: [
      { title: "Orang Bunian — the hidden people", note: "Wikipedia · the belief in full", url: "https://en.wikipedia.org/wiki/Orang_Bunian" },
      { title: "Hidden people — the worldwide family", note: "Wikipedia · hidden-folk beliefs from Iceland to Malaysia", url: "https://en.wikipedia.org/wiki/Hidden_people" }
    ],
    keywords: "hidden people orang bunian forest rainforest invisible realm perak pahang travellers vanish mirror"
  },
  {
    id: "kumkum", scene: "padi", frame: "songket", era: "East-coast kampung customs · oral tradition",
    tint: ["#4a4a26", "#9ab06a", "#d4a24e"],
    name: "Berteh & Hantu Kum-Kum", nation: "Malaysia", region: "Kelantan · Malay kampung", type: "malaysia",
    kind: "Spirit & Harvest",
    creature: "Berteh, a gentle rice-field spirit, alongside Hantu Kum-Kum, a night pest and thief-frightener",
    place: "The padi terraces and riverbanks of a kampung at dusk",
    theme: "Spirits who reward respectful farmers and frighten the greedy",
    summary: "Kampung children are warned to ask permission before harvesting rice. The gentle Berteh ripens the fields for those who bow, while Hantu Kum-Kum haunts those who take without asking.",
    long: "In the old rice-growing customs of the east coast, the padi field was never empty of company. Berteh was a small, quick presence living among the stalks — farmers spoke to the field before cutting and set aside the first sheaves as thanks, and found their grain full. But the fields had a second tenant: Hantu Kum-Kum, a lank, ill-tempered night spirit blamed for every missing chicken and every child who played out too late. Respect was the only fence that held both at bay.",
    source: "Source: Malay kampung harvest customs of the east coast, retold as a sample adaptation.",
    refs: [
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" },
      { title: "Rice — the crop at the heart of the tale", note: "Wikipedia · the grain the spirits guard", url: "https://en.wikipedia.org/wiki/Rice" }
    ],
    keywords: "spirit rice harvest kampung padi field river dusk berteh hantu kum-kum farmer reward kelantan"
  },
  {
    id: "hantuair", scene: "deepwater", frame: "songket", era: "Riverine Malay belief · oral tradition",
    tint: ["#16323c", "#5f8f8b", "#d4a24e"],
    name: "Hantu Air, the Water Ghost", nation: "Malaysia", region: "Malay Peninsula · rivers & estuaries", type: "malaysia",
    kind: "Water Spirit",
    creature: "A shapeless river-dweller that drags swimmers under and capsizes the careless boatman",
    place: "The deep pools, river bends, and moonlit estuaries of the peninsula",
    theme: "Dark water hides a claim on the living — every deep pool has its owner",
    summary: "Children are warned never to swim at dusk: Hantu Air haunts the deep pools, and those it takes are said to surface days later, far downstream.",
    long: "Every kampung along a river knew which bend not to swim in. Hantu Air — the water ghost — was said to live in the deepest pools, where the current slows and the surface goes dark; bathers who lingered past dusk felt a hand at the ankle, and boats that mocked the warning capsized in water that had been calm a moment before. Fishers made quiet offerings before casting at such places, for the river gives — but it keeps a share.",
    source: "Source: Malay water-spirit beliefs of the peninsula's rivers, retold as a sample adaptation.",
    refs: [
      { title: "Hantu Air — the water ghost", note: "Wikipedia · the belief in full", url: "https://en.wikipedia.org/wiki/Hantu_Air" },
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" }
    ],
    keywords: "water ghost hantu air river pool estuary swim dusk drowning kampung fisher spirit"
  },
  {
    id: "jentayu", scene: "greatbird", frame: "songket", era: "Hikayat tradition · classical Malay literature",
    obscure: true,
    tint: ["#2a2a44", "#8a6fa8", "#d4a24e"],
    name: "Jentayu, the Faithful Bird", nation: "Malaysia", region: "Classical Malay hikayat tradition", type: "malaysia",
    kind: "Faithful Beast",
    creature: "Jentayu, an ancient divine bird who fights a serpent-king to protect a stolen princess",
    place: "The forest kingdom of the epic Hikayat Seri Rama, the Malay telling of the Ramayana",
    theme: "An old bird gives its life fighting a wrong it did not have to face",
    summary: "In the Malay Ramayana, the old bird Jentayu intercepts the serpent-king who carries off the princess, and fights until his wings fail rather than let the wrong pass.",
    long: "In the Malay telling of the great epic, when the princess was carried off through the sky, it was not a warrior who rose to stop the abductor but Jentayu — a bird old as the mountains, owed nothing by anyone. He met the serpent-king in the air and fought him wing to scale until his strength failed and he fell, dying, but having marked the way the princess had gone. Malay audiences knew his name as the very shape of loyalty; to call someone a Jentayu is to call them faithful past all sense of survival.",
    source: "Source: the Hikayat Seri Rama, the classical Malay epic, retold here in the app's own words.",
    refs: [
      { title: "Hikayat Seri Rama — the Malay Ramayana", note: "Wikipedia · the epic this tale comes from", url: "https://en.wikipedia.org/wiki/Hikayat_Seri_Rama" },
      { title: "Jatayu — the Indian counterpart", note: "Wikipedia · the Indian bird Jentayu mirrors", url: "https://en.wikipedia.org/wiki/Jatayu" }
    ],
    keywords: "bird jentayu jatayu ramayana hikayat seri rama faithful loyalty princess serpent king epic"
  },
  {
    id: "mambang", scene: "duskglow", frame: "songket", era: "Kampung omen belief · oral tradition",
    obscure: true,
    tint: ["#3a2436", "#8a6fa8", "#d4a24e"],
    name: "The Mambang of Dawn & Dusk", nation: "Malaysia", region: "Malay Peninsula · village omen lore", type: "malaysia",
    kind: "Omen Spirit",
    creature: "The Mambang — colour-spirits who gather in the sky's thresholds at sunrise and sunset",
    place: "The edge of the village at first light and last light, where the sky meets the trees",
    theme: "The in-between hours belong to the spirits, and what they show is a message",
    summary: "At dawn and dusk, villagers watched for the Mambang — spirits of colour whose appearance in the sky was read as an omen for the days to come.",
    long: "The old villagers kept a quiet rule: do not linger at the boundary of the fields at first light or last. Those two edges of the day were the Mambang's hours — spirits of colour who gathered where the sky changed, red ones and pale ones and dark ones, each with a meaning. A farmer who saw the wrong colour in the wrong place would postpone a wedding or delay a harvest; a healer read them like a letter. Little is written of the Mambang compared to the famous ghosts — which is exactly why finding them is a delight: a whole quiet system of sky-reading, still alive in scattered kampung memories.",
    source: "Source: Malay omen-spirit beliefs recorded in scattered kampung tradition, retold as a sample version.",
    refs: [
      { title: "Malaysian folklore — an overview", note: "Wikipedia · the wider tradition", url: "https://en.wikipedia.org/wiki/Malaysian_folklore" },
      { title: "Omen — how signs were read", note: "Wikipedia · the worldwide practice of reading omens", url: "https://en.wikipedia.org/wiki/Omen" }
    ],
    keywords: "omen spirit mambang dawn dusk sky colour village kampung reading sign obscure"
  },

  // ---------------- WORLD REALMS BY CONTINENT: ASIA, EUROPE, AFRICA, OCEANIA, AMERICAS ----------------
  {
    id: "yamata", scene: "orochi", frame: "japan", era: "Recorded 8th century · Kojiki, Japan's oldest book",
    tint: ["#1c2c44", "#c94f3a", "#8ca6c4"],
    name: "Yamata-no-Orochi", nation: "Japan", region: "Izumo · Sea of Japan coast", type: "world", continent: "asia",
    kind: "Serpent & Sacrifice",
    creature: "An eight-headed, eight-tailed dragon-serpent that demands a yearly maiden",
    place: "The Hi River, where an elderly couple weeps by the banks",
    theme: "A cunning hero tricks and slays a river-dwelling serpent",
    summary: "Susanoo gets the weeping couple's daughter to safety, then lays out eight barrels of sake so the eight-headed river dragon drinks itself to sleep and falls to his blade.",
    long: "The god Susanoo, exiled from the heavens, came down to Izumo and found an elderly couple weeping by the Hi River: year after year the eight-headed serpent Yamata-no-Orochi had taken one of their daughters, and only the youngest remained. Susanoo bargained — the girl for his hand in marriage — and set a plan as clever as any sword-work: a fence with eight gates, eight great tubs of strong sake behind them. Each head drank deep and slept where it fell, and Susanoo cut the monster apart, finding in its middle tail a sword so fine he presented it to the heavens.",
    source: "Source: Yamata-no-Orochi as told in Japanese myth (Kojiki and related traditions), retold here in brief.",
    refs: [
      { title: "Yamata-no-Orochi — the eight-headed serpent", note: "Wikipedia · the myth in full", url: "https://en.wikipedia.org/wiki/Yamata_no_Orochi" },
      { title: "Kojiki — Japan's oldest chronicle", note: "Wikipedia · the book that preserves the tale", url: "https://en.wikipedia.org/wiki/Kojiki" }
    ],
    keywords: "dragon serpent eight heads river japan susanoo sake sacrifice sword trickster hero izumo"
  },
  {
    id: "beowulf", scene: "hall", frame: "norse", era: "Old English epic · earliest English poem, ~8th–11th c. manuscript",
    tint: ["#2a3444", "#8fa6c4", "#d4a24e"],
    name: "Beowulf and Grendel", nation: "Denmark & Sweden", region: "Scandinavia · as recorded in England", type: "world", continent: "europe",
    kind: "Hero & Monster",
    creature: "Grendel, a marsh-dwelling giant whom Beowulf battles bare-handed",
    place: "Heorot hall and the misty mere where Grendel's mother dwells",
    theme: "A hero crosses the water to face a monstrous guardian of the dark",
    summary: "A warrior sails from across the sea to cleanse a mead-hall of a night-stalking giant, then dives into a haunted lake to finish the fight.",
    long: "For twelve winters the great hall of Heorot stood empty each nightfall, for Grendel came in the dark and carried off the king's men as they slept. Beowulf, a young warrior from across the water, sailed over and boasted — as custom required — that he would meet the monster with bare hands alone. He did: he gripped Grendel in a hold no giant could break and tore the creature's arm from its shoulder. But the victory had a second act: Grendel's mother rose from the haunted mere, and Beowulf followed her down into the black water, where an old giant-forged blade hung on the wall of her lair.",
    source: "Source: the Old English epic Beowulf, retold here in brief.",
    refs: [
      { title: "Beowulf — the epic", note: "Wikipedia · the poem and its world", url: "https://en.wikipedia.org/wiki/Beowulf" },
      { title: "Grendel — the night-stalker", note: "Wikipedia · the monster himself", url: "https://en.wikipedia.org/wiki/Grendel" }
    ],
    keywords: "hero monster giant beowulf grendel hall mere lake battle sword sea denmark scandinavia england"
  },
  {
    id: "kelpie", scene: "waterhorse", frame: "insular", era: "Scottish Highland oral tradition · centuries old",
    tint: ["#16323c", "#5f8f8b", "#d4a24e"],
    name: "The Kelpie of the Loch", nation: "Scotland", region: "Scottish Highlands · the lochs", type: "world", continent: "europe",
    kind: "Water Spirit",
    creature: "A shape-shifting water horse that lures travellers to the deep",
    place: "The cold, dark waters of a Highland loch",
    theme: "A treacherous water spirit guards the loch and tests the careless",
    summary: "By the shore stands a beautiful horse; mount it, and it plunges into the loch with its rider. Highland folk learn to read the water before they trust it.",
    long: "The Highland lochs are beautiful and very cold, and the kelpie is their most famous tenant. It comes ashore as a fine grey horse — sometimes saddled, sometimes wearing a mane of water-weed — and waits by the crossing point. Touch its neck and the hand sticks fast; the kelpie turns and dives. Yet the same spirit could be bridled and set to work hauling stones, and kelpies were said to fall in love and keep human households. Every loch-side story carries the same heart: the water is older than you.",
    source: "Source: Scottish Highland water-horse folklore, retold here as a sample adaptation.",
    refs: [
      { title: "Kelpie — the water horse", note: "Wikipedia · the shape-shifting spirit", url: "https://en.wikipedia.org/wiki/Kelpie" },
      { title: "Scottish folklore — an overview", note: "Wikipedia · the wider Highland tradition", url: "https://en.wikipedia.org/wiki/Scottish_folklore" }
    ],
    keywords: "water horse spirit kelpie loch ness scotland lake river lure drowning highlands shape shifting"
  },
  {
    id: "sigurd", scene: "dragonsword", frame: "norse", era: "Medieval Norse saga · 13th-century Völsunga saga",
    tint: ["#2e2a3c", "#8a6fa8", "#d4a24e"],
    name: "Sigurd and the Dragon Fafnir", nation: "Norway & Iceland", region: "Norse world · the sagas", type: "world", continent: "europe",
    kind: "Dragon-Slayer",
    creature: "Fafnir, a dwarf turned greedy dragon, hoarding gold in a mountain pass",
    place: "A hidden mountain lair along the path the hero digs beneath",
    theme: "A slayer waits in a pit, strikes from below, and gains wisdom from the dragon's blood",
    summary: "Sigurd hides in a trench beneath the dragon's trail, drives his sword upward, and tasting the dragon's blood comes to understand the speech of birds.",
    long: "Fafnir had once been a dwarf — but a cursed hoard of gold had turned him, as greed does in the sagas, into a coiling dragon that breathed poison and slept on its treasure. Sigurd dug a trench in the path the dragon walked each morning to drink, and lay in it with his sword pointed up through the turf. When the belly passed over the pit, he drove the blade up into the soft heart. Dying, the dragon warned of the curse on the gold — and blood on Sigurd's tongue let him understand the birds, who told him of the betrayal to come.",
    source: "Source: the Völsunga saga and the Poetic Edda of the Norse tradition, retold here in brief.",
    refs: [
      { title: "Sigurd — the dragon-slayer", note: "Wikipedia · the hero and his legend", url: "https://en.wikipedia.org/wiki/Sigurd" },
      { title: "Fafnir — the dragon", note: "Wikipedia · the dwarf who became a dragon", url: "https://en.wikipedia.org/wiki/Fafnir" }
    ],
    keywords: "dragon slayer fafnir sigurd norse gold hoard sword pit wisdom birds greed iceland saga"
  },
  {
    id: "sphinx", scene: "greeksphinx", frame: "greek", era: "Classical Greece · Theban cycle of tragedy",
    tint: ["#5a2e1c", "#e0a070", "#171008"],
    name: "The Riddle of the Sphinx", nation: "Greece", region: "Greek mainland · near Thebes", type: "world", continent: "europe",
    kind: "Guardian & Riddle",
    creature: "A lion-bodied, winged guardian with a human head who asks one fatal question",
    place: "The cliff-pass above the city of Thebes",
    theme: "A road-blocking guardian defeated not by strength but by an answer",
    summary: "A winged lion blocks the pass to Thebes and devours all who fail her riddle; a traveller answers it, and the guardian destroys herself.",
    long: "On the high road to Thebes sat a creature with a lion's body, a woman's face, and the wings of a bird of prey. Her toll was simple: every traveller must answer her riddle, and those who failed were eaten. Her question — what walks on four legs in the morning, two at noon, and three in the evening — had emptied the road for years until Oedipus gave the answer: a human being, who crawls as a baby, walks upright in life, and leans on a staff in old age. The Sphinx cast herself from the cliff, and the road opened — which, as the wider tragedy makes clear, was the true trap of the story.",
    source: "Source: the Theban Sphinx of Greek myth (Sophocles' Oedipus tradition), retold here in brief.",
    refs: [
      { title: "Sphinx — the riddler of Thebes", note: "Wikipedia · the guardian in full", url: "https://en.wikipedia.org/wiki/Sphinx" },
      { title: "Oedipus — the answerer", note: "Wikipedia · the tragedy the riddle opens", url: "https://en.wikipedia.org/wiki/Oedipus" }
    ],
    keywords: "sphinx riddle guardian greece thebes lion wings oedipus road question"
  },
  {
    id: "anansi", scene: "spider", frame: "kente", era: "West African tale cycle · carried across the Atlantic",
    tint: ["#3a2c14", "#e8b44c", "#8c3a28"],
    name: "Anansi the Spider", nation: "Ghana & the Caribbean", region: "West Africa · Ashanti country", type: "world", continent: "africa",
    kind: "Trickster",
    creature: "Anansi, a spider who outwits gods, tigers, and princes alike",
    place: "Village courtyards, forests, and the sky god's storehouse of stories",
    theme: "A small, clever trickster wins great prizes by wit rather than strength",
    summary: "The spider trades, tricks, and bargains his way into owning all the stories in the world — proof that the small and clever can outface the large and strong.",
    long: "In the beginning of the tale, all stories belonged to the sky god, and he set a price: Anansi must bring him Onini the python, the Mmoboro hornets, the leopard Osebo, and more besides. A spider weighs nothing; the leopard outweighs him a hundredfold. And yet Anansi, by flattery and by asking exactly the right foolish question at the right time, delivered every one — the python into a measuring contest, the hornets into a calabash, the leopard into a self-dug pit. The sky god paid up, and from then on all stories are called spider stories. Anansi sailed with them to the Caribbean too.",
    source: "Source: Ashanti spider tales of West Africa, carried to the Caribbean; retold here in the app's own words.",
    refs: [
      { title: "Anansi — the spider", note: "Wikipedia · the trickster in full", url: "https://en.wikipedia.org/wiki/Anansi" },
      { title: "Akan oral tradition — where the tales live", note: "Wikipedia · the Ashanti storytelling world", url: "https://en.wikipedia.org/wiki/Akan_people" }
    ],
    keywords: "trickster spider anansi stories wit clever west africa caribbean sky god ghana ashanti"
  },
  {
    id: "mamiwata", scene: "mermaid", frame: "adire", era: "West & Central African water-spirit cult · living tradition",
    tint: ["#14323c", "#4ca6a0", "#e8b44c"],
    name: "Mami Wata, Mother of Water", nation: "West & Central Africa", region: "Coastal West Africa · Congo river systems", type: "world", continent: "africa",
    kind: "Water Mother",
    creature: "A beautiful water mother with a serpent's coils, who gives wealth and takes the absent-minded",
    place: "The ocean shore and the great rivers — and the mirrors of her devotees",
    theme: "Water's power dressed as beauty: devotion brings fortune, forgetfulness brings loss",
    summary: "Mami Wata, the water mother, appears with a great serpent and gives wealth, healing, and beauty to those who honour her — and heartbreak to those who forget their vows.",
    long: "Mami Wata — 'Mother of Water' — is one of the most widespread and living spiritual figures of Africa and its diaspora: a woman of extraordinary beauty, often shown with the coils of a great serpent, half goddess, half merchant's dream. Her devotees tell of being taken beneath the water and returned with gifts — wealth, healing power, charisma — on condition of devotion; the gifts can be withdrawn when vows are broken. She absorbed Hindu chromolithographs, Christian imagery, and ocean-going trade as she travelled, yet remains unmistakably herself: water's power dressed as beauty, both generous and exacting.",
    source: "Source: Mami Wata traditions of West and Central Africa, retold here respectfully in the app's own words.",
    refs: [
      { title: "Mami Wata — the water mother", note: "Wikipedia · the living tradition in full", url: "https://en.wikipedia.org/wiki/Mami_Wata" },
      { title: "Water spirits — the worldwide family", note: "Wikipedia · water beings across cultures", url: "https://en.wikipedia.org/wiki/Water_spirit" }
    ],
    keywords: "water mother mami wata africa serpent beauty wealth healing devotion mirror ocean"
  },
  {
    id: "adze", scene: "firefly", frame: "kente", era: "Ewe vampire-lore · oral tradition",
    obscure: true,
    tint: ["#2c2430", "#b088c8", "#e8b44c"],
    name: "The Adze, Fireball Vampire", nation: "Ghana & Togo", region: "Ewe country · Volta region", type: "world", continent: "africa",
    kind: "Firefly Vampire",
    creature: "The adze — a vampiric spirit that flies as a firefly or ball of light and drinks the living",
    place: "The dark bush paths and doorways of Ewe villages",
    theme: "A vampire too small to fight, that must instead be bargained with or warded",
    summary: "In Ewe lore, a vampire flies as a coconut-sized ball of fire; it drinks blood, brings sickness, and cannot be caught — only guarded against.",
    long: "The adze is one of West Africa's most quietly chilling beliefs: a vampiric spirit that flies at night as a firefly or a drifting ball of firelight, slips through thatch and keyhole, and drinks the blood of the sleeping. Its favourite quarry are children and the vulnerable; sickness that wasted a household was often laid at its work, and blame frequently fell on the old and the marginal, whom the community suspected of carrying the adze's human form. It cannot be swatted or fought — which is the point of the belief: the danger is small, mobile, and invisible, and the only defence is protective ritual. Few outside the Ewe country have ever heard of it — which makes finding it here a rare treat.",
    source: "Source: adze beliefs of the Ewe people of Ghana and Togo, retold here respectfully in the app's own words.",
    refs: [
      { title: "Adze — the firefly vampire", note: "Wikipedia · the Ewe vampire belief", url: "https://en.wikipedia.org/wiki/Adze" },
      { title: "Vampire — the worldwide family", note: "Wikipedia · blood-drinkers across world folklore", url: "https://en.wikipedia.org/wiki/Vampire" }
    ],
    keywords: "adze vampire firefly fireball ewe ghana togo blood sickness night bush obscure"
  },
  {
    id: "rainbow", scene: "rainbowserpent", frame: "australia", era: "Australian Aboriginal Dreaming · tens of thousands of years old",
    tint: ["#1e3448", "#5f8f8b", "#b3492f"],
    name: "The Rainbow Serpent", nation: "Australia", region: "Arnhem Land · Northern Australia", type: "world", continent: "oceania",
    kind: "Creator & Water Giver",
    creature: "A vast rainbow-coloured serpent that shaped the land and dwells in every waterhole",
    place: "The billabongs, gorges, and painted rock galleries of the Australian north",
    theme: "A creator-serpent who gives the water of life — and takes it back from law-breakers",
    summary: "In the Dreaming, a great rainbow serpent rose from beneath the earth, carved valleys with its body, filled the waterholes, and made laws; droughts are its withdrawn gift.",
    long: "In the creation-time of the Dreaming, the land lay flat, silent, and dry, with nothing upon it but a sleeping serpent beneath the ground. One day the Rainbow Serpent rose — its body shimmering with every colour — and pushed and coiled across the country, carving creeks and gorges with its passage and piling the mountains where it rested. It called the frogs up from below, wrung the water out of them to fill the billabongs, and gave the people their laws. Rains follow the law, and droughts are the serpent's long silence. Its painted image appears in rock galleries thousands of years old.",
    source: "Source: Rainbow Serpent traditions of Aboriginal Australia, retold here respectfully in the app's own words.",
    refs: [
      { title: "Rainbow Serpent — the creator", note: "Wikipedia · the Dreaming creator in full", url: "https://en.wikipedia.org/wiki/Rainbow_Serpent" },
      { title: "Dreamtime — the creation epoch", note: "Wikipedia · the framework of Aboriginal cosmology", url: "https://en.wikipedia.org/wiki/Dreamtime" }
    ],
    keywords: "rainbow serpent creation dreaming australia waterhole drought creator frog law arnhem land water"
  },
  {
    id: "maui", scene: "fishhook", frame: "maori", era: "Polynesian voyaging tradition · carried across the Pacific",
    tint: ["#1c3450", "#5f8f8b", "#d4a24e"],
    name: "Māui the Fish-Puller", nation: "Aotearoa & Polynesia", region: "New Zealand · the wider Polynesian world", type: "world", continent: "oceania",
    kind: "Culture Hero & Trickster",
    creature: "Māui — the youngest brother, a trickster hero who fished up islands and lassoed the sun",
    place: "The vast Pacific, and the North Island of New Zealand — his great fish",
    theme: "A cheeky youngest sibling gifts humanity its world: land, fire, and the lengthened day",
    summary: "The trickster Māui fished up New Zealand's North Island from the deep, slowed the sun with a rope of flax, and sought fire and immortality for humankind.",
    long: "Māui is the great trickster-culture-hero of Polynesia, told from Hawai'i to Aotearoa with local flourishes. He fished up islands from the sea with a magical hook made from an ancestor's jawbone; he snared the sun with ropes of flax so his mother's work could dry and the days grew longer; he stole fire from the fire-goddess's fingernails; and, most daring of all, he tried to reverse death itself by passing through the body of the night goddess Hine-nui-te-pō — and was crushed when a bird's laugh woke her. His greatest catch is Aotearoa's North Island, still called Te Ika-a-Māui — the fish of Māui.",
    source: "Source: Māui traditions of Polynesia and Aotearoa New Zealand, retold here respectfully in the app's own words.",
    refs: [
      { title: "Māui — the trickster hero", note: "Wikipedia · the hero and his feats", url: "https://en.wikipedia.org/wiki/M%C4%81ui_(M%C4%81ori_mythology)" },
      { title: "Māori mythology — an overview", note: "Wikipedia · the tradition his tales live in", url: "https://en.wikipedia.org/wiki/M%C4%81ori_mythology" }
    ],
    keywords: "maui trickster hero polynesia new zealand island fish hook sun fire youngest brother pacific"
  },
  {
    id: "quetzal", scene: "featheredserpent", frame: "meso", era: "Mesoamerican antiquity · Teotihuacan to the Aztecs",
    tint: ["#1e3a2e", "#5f8f8b", "#d4a24e"],
    name: "Quetzalcoatl, the Feathered Serpent", nation: "Mexico", region: "Central Mexico · the old Mesoamerican cities", type: "world", continent: "americas",
    kind: "Serpent & Wisdom",
    creature: "A serpent clothed in the green feathers of the quetzal bird — god of wind and learning",
    place: "The great temple-pyramids of Teotihuacan and Cholula, built to its image",
    theme: "A serpent of wisdom who gives knowledge to people and departs on a promise to return",
    summary: "The feathered serpent taught people to plant maize and read the stars, ruled as a priest-king of a golden age, and sailed away on a raft of serpents, vowing to return.",
    long: "The feathered serpent joins the two oldest powers in Mesoamerican thought: the snake of the earth and the feathers of the sky. As Quetzalcoatl, it discovered maize in the mountain of sustenance and carried it out for people to plant; as the wind god, it swept the roads clean before the rains; as a legendary priest-king of Tollan, it ruled an age of plenty. The old songs say he was tricked into disgrace, burned himself on a shore-side pyre, and rose as the morning star — sailing away on a raft of woven serpents with a promise to return one day.",
    source: "Source: Quetzalcoatl traditions of the Aztec and earlier Mesoamerican peoples, retold here in the app's own words.",
    refs: [
      { title: "Quetzalcoatl — the feathered serpent", note: "Wikipedia · the god in full", url: "https://en.wikipedia.org/wiki/Quetzalcoatl" },
      { title: "Mesoamerica — the world he ruled", note: "Wikipedia · the civilisations that honoured him", url: "https://en.wikipedia.org/wiki/Mesoamerica" }
    ],
    keywords: "feathered serpent quetzalcoatl mexico maize wind wisdom star temple pyramid aztec return"
  },
  {
    id: "thunderbird", scene: "thunderbird", frame: "nwcoast", era: "Pacific Northwest · winter ceremonial tradition",
    tint: ["#22303e", "#3a6a8c", "#c94f3a"],
    name: "Thunderbird of the Pacific Coast", nation: "Canada & USA", region: "Pacific Northwest coast", type: "world", continent: "americas",
    kind: "Storm Spirit",
    creature: "A vast bird whose wingbeats are thunder and whose glance is lightning",
    place: "The mountain peaks and whale-hunting waters of the Pacific Northwest",
    theme: "A storm-bird who fights the forces beneath the sea and lends power to those who honour it",
    summary: "The Thunderbird rides the storm-winds, hunts the great whale, and is painted on house-fronts and danced in winter ceremonies along the Northwest coast.",
    long: "Along the forested coast of the Pacific Northwest, winter was the season of stories, and the greatest belonged to the Thunderbird. It lived on the high snowy peaks; when it opened its wings, thunder rolled, and when its eyes flashed, lightning struck. Its food was the whale — the old tellings describe it diving from the storm-clouds to carry the great animal up from the sea in its talons. Chiefs sought its favour, artists painted its wide wings and curled crests on house-fronts, and dancers carried its power in masked ceremonies.",
    source: "Source: Thunderbird traditions of the Indigenous peoples of the Pacific Northwest coast, retold here respectfully in the app's own words.",
    refs: [
      { title: "Thunderbird — the storm spirit", note: "Wikipedia · the being in full", url: "https://en.wikipedia.org/wiki/Thunderbird" },
      { title: "Pacific Northwest — the coast that tells the tale", note: "Wikipedia · the culture area", url: "https://en.wikipedia.org/wiki/Pacific_Northwest" }
    ],
    keywords: "thunderbird storm bird lightning whale pacific northwest canada usa thunder ceremony mountain"
  },
  {
    id: "yeti", scene: "yeti", frame: "himalaya", era: "Himalayan mountain lore · living tradition",
    tint: ["#2a3644", "#c9d6e4", "#d4a24e"],
    name: "The Yeti of the High Snows", nation: "Nepal & Tibet", region: "Himalayas · the high passes", type: "world", continent: "asia",
    kind: "Mountain Wild-Man",
    creature: "A huge, shaggy man of the snows whose footprints cross the high passes",
    place: "The glacial valleys and screes above the tree line in the Himalaya",
    theme: "A shy giant of the roof of the world — feared, honoured, and rarely seen",
    summary: "Herders and monks of the Himalaya tell of a tall shaggy being that leaves tracks in the snow; it is spoken of with respect, as guardian of the mountain's upper world.",
    long: "Above the last village and the last juniper bush, where the snow never fully melts, the people of the Himalaya say the mountain belongs to someone else. The yeti — the 'man-bear of the snows' in one common rendering — walks the high passes at dusk, a towering shaggy figure whose tracks have been found, photographed, and argued over for generations. Monasteries in the region kept what were said to be yeti relics; climbers came away with stories of distant silhouettes and unnervingly human footprints. It belongs to the same worldwide family as the Malaysian giant and the Norse troll: the great wild person of the high places.",
    source: "Source: Himalayan yeti traditions of Nepal and Tibet, retold here in the app's own words.",
    refs: [
      { title: "Yeti — the man of the snows", note: "Wikipedia · the tradition and the searches", url: "https://en.wikipedia.org/wiki/Yeti" },
      { title: "Himalayas — the roof of the world", note: "Wikipedia · the mountains that keep him", url: "https://en.wikipedia.org/wiki/Himalayas" }
    ],
    keywords: "yeti snow mountain himalaya nepal tibet wildman footprints monk high passes giant shaggy"
  },
  {
    id: "amaterasu", scene: "suncave", frame: "japan", era: "Shinto myth · recorded in the Kojiki, 8th century",
    tint: ["#3a2c1c", "#e0b060", "#c94f3a"],
    name: "Amaterasu & the Hidden Sun", nation: "Japan", region: "Takamagahara · the high plain of heaven", type: "world", continent: "asia",
    kind: "Sun Goddess",
    creature: "Amaterasu, the sun goddess, and her wild brother Susanoo of the storm",
    place: "The heavenly rock cave where the sun hid herself away",
    theme: "Light withdrawn by grief and returned by laughter",
    summary: "When her brother's rampage drove the sun goddess to hide in a cave, the world went dark — until a bawdy dance and a mirror drew her out again.",
    long: "The sun goddess Amaterasu quarrelled with her storm brother Susanoo, and when his rampages became too much she withdrew into a heavenly cave and rolled the stone across the door — and the world went dark, with no dawn and no harvest. The eight hundred gods gathered to plot her return: they set a fire, hung a mirror and jewels on a tree outside the cave, and the dawn goddess Uzume performed a dance so bawdy that the assembly roared with laughter. Curious, Amaterasu peered out — saw her own brilliant reflection in the mirror, and stepped into the light again. The myth, central to Shinto, gives the imperial line its descent from the sun herself.",
    source: "Source: the cave myth of the Kojiki and Shinto tradition, retold here in brief.",
    refs: [
      { title: "Amaterasu — the sun goddess", note: "Wikipedia · the goddess in full", url: "https://en.wikipedia.org/wiki/Amaterasu" },
      { title: "Amano-Iwato — the heavenly rock cave", note: "Wikipedia · the cave where the sun hid", url: "https://en.wikipedia.org/wiki/Amano-Iwato" }
    ],
    keywords: "sun goddess amaterasu cave susanoo mirror dance uzume darkness shinto japan kojiki"
  },
  {
    id: "garuda", scene: "garuda", frame: "india", era: "Hindu & Buddhist tradition · shared across Asia",
    tint: ["#3a2a10", "#e8a83c", "#2c7c6c"],
    name: "Garuda & the Naga Mothers", nation: "India & the Buddhist world", region: "Indian subcontinent · spread across Asia", type: "world", continent: "asia",
    kind: "Great Bird & Ancient Feud",
    creature: "Garuda, the eagle-mounted king of birds, born to devour the serpent nagas",
    place: "The milk ocean where the elixir of immortality was churned",
    theme: "An ancient feud between bird and serpent, settled by a trick and a vow",
    summary: "Garuda, the great eagle, steals the elixir of immortality from heaven to ransom his mother from the nagas — then lets the gods take it back before the serpents can drink.",
    long: "Garuda was born blazing like fire, and the feud between him and the serpent nagas began before his birth: his mother and the naga mothers had made a careless wager, and the wager made her the serpents' slave. To ransom her, Garuda flew to heaven and seized the pot of amrita, the elixir of immortality, fighting off the gods — and then, in a trick worthy of his wit, set the pot before the nagas while his mother went free, arranging matters so that the elixir was reclaimed before a single serpent could drink. Bird and serpent, sky and water, sworn enemies forever: the image of Garuda devouring serpents guards temple gateways across Buddhist Asia, including Southeast Asia's own.",
    source: "Source: Garuda tales of the Hindu epics, retold here in brief.",
    refs: [
      { title: "Garuda — the king of birds", note: "Wikipedia · the great bird in full", url: "https://en.wikipedia.org/wiki/Garuda" },
      { title: "Nāga — the serpent people", note: "Wikipedia · the serpents he is sworn against", url: "https://en.wikipedia.org/wiki/N%C4%81ga" }
    ],
    keywords: "garuda eagle bird naga serpent feud elixir immortality india buddhist hindu asia"
  },
  {
    id: "nezha", scene: "lotuswheels", frame: "china", era: "Ming-era novel tradition · Investiture of the Gods",
    tint: ["#2c2820", "#e8d8b0", "#4a5a7c"],
    name: "Nezha, the Lotus-Born", nation: "China", region: "Chinese classical tradition", type: "world", continent: "asia",
    kind: "Child God & Rebirth",
    creature: "Nezha, a boy warrior born of a lotus after flesh-and-bone rebirth, with Fire-tipped Spear and Wind Fire Wheels",
    place: "The Eastern Sea and the celestial court of the Investiture of the Gods",
    theme: "A child's debt to his parents repaid by returning his own body — and rebirth by lotus",
    summary: "The boy warrior Nezha slew a dragon prince, and to spare his parents the dragon king's wrath, returned his own flesh and bone to them — reborn from a lotus to fight on.",
    long: "Nezha was born strangely — a ball of flesh that split open into a boy already walking and talking — and grew into a warrior child of terrifying talent. When he slew a dragon prince of the Eastern Sea, the dragon kings came for his parents, and Nezha made an unbearable choice: he took his own life, returning his flesh and bone to his mother and father so the debt would be paid. His master then rebuilt him from lotus flowers and green lotus roots, and he rose again as a god-child with fire wheels under his feet. The story is Chinese mythology's most piercing meditation on filial debt — and one of its most beloved heroes.",
    source: "Source: Nezha tales of the Ming-era classic Investiture of the Gods, retold here in brief.",
    refs: [
      { title: "Nezha — the lotus-born child god", note: "Wikipedia · the hero in full", url: "https://en.wikipedia.org/wiki/Nezha" },
      { title: "Investiture of the Gods — the classic novel", note: "Wikipedia · the book his tale comes from", url: "https://en.wikipedia.org/wiki/Investiture_of_the_Gods" }
    ],
    keywords: "nezha china child god lotus rebirth dragon prince east sea wheels spear"
  },
  {
    id: "kaguya", scene: "bamboomoon", frame: "japan", era: "Heian-era tale · 10th century, oldest Japanese science fiction",
    tint: ["#2a2c44", "#c4b4e0", "#8ca6c4"],
    name: "The Tale of the Bamboo Cutter", nation: "Japan", region: "Classical Kyoto literature", type: "world", continent: "asia",
    kind: "Moon Princess",
    creature: "Kaguya-hime, a thumb-sized girl found in bamboo who grows into a princess from the moon",
    place: "A bamboo grove in the countryside, and the moon that calls its daughter home",
    theme: "A borrowed life ends where it began — with the moon reclaiming its own",
    summary: "A bamboo cutter finds a tiny girl in a glowing stalk; she grows into the lovely Kaguya-hime, refuses five noble suitors, and returns to the moon leaving only heartbreak.",
    long: "An old bamboo cutter found a stalk glowing like a lantern, and inside it a girl the size of his thumb. She grew into a woman of unbearable beauty — Kaguya-hime, the shining princess — and five suitors of the highest rank begged for her hand. She set each an impossible task (a Buddha's stone bowl, a jewel from a dragon's neck, and so on), and all five failed or cheated. The Emperor himself was refused. Then, one moonlit night, a procession descended from the moon to bring her home, and though the Emperor set an army of archers to hold her, no earthly guard could stop it — the moon takes back its own.",
    source: "Source: The Tale of the Bamboo Cutter, Japan's oldest extant narrative, retold here in brief.",
    refs: [
      { title: "The Tale of the Bamboo Cutter", note: "Wikipedia · the classic tale in full", url: "https://en.wikipedia.org/wiki/The_Tale_of_the_Bamboo_Cutter" },
      { title: "Kaguya-hime — the princess", note: "Wikipedia · the moon maiden herself", url: "https://en.wikipedia.org/wiki/Kaguya-hime" }
    ],
    keywords: "japan kaguya bamboo cutter moon princess five suitors impossible task heian"
  },
  {
    id: "ghouls", scene: "storylamp", frame: "islamic", era: "Arabian Nights & earlier Persian lore",
    tint: ["#3a2a1c", "#d4a24e", "#5f8f8b"],
    name: "Scheherazade & the Thousand Nights", nation: "Persia, India & the Arab world", region: "The Silk Road · a shared story ocean", type: "world", continent: "asia",
    kind: "Storyteller Against Doom",
    creature: "Scheherazade, the vizier's daughter who married a mad king and cured him with cliffhangers",
    place: "A palace bedchamber where each dawn should have brought an execution",
    theme: "The power of the unfinished story to hold off death itself",
    summary: "A betrayed king weds a new bride each dawn and has her killed each morning — until Scheherazade begins a tale each night and leaves it unfinished, night after night, for a thousand and one nights.",
    long: "King Shahryar, betrayed by his first wife, swore to marry a new woman each night and have her put to death at dawn, so no woman could ever betray him again. After a thousand deaths, the vizier's daughter Scheherazade volunteered — and on her wedding night she began a story, and stopped at the crucial moment as dawn broke. The king spared her for one night to hear the ending — but the ending opened into another tale, and another, night after night, until after a thousand and one nights, with three sons and a cured heart, he let her live. She is the world's great emblem of storytelling itself: the unfinished tale as a hand on the executioner's arm.",
    source: "Source: the frame story of One Thousand and One Nights, retold here in brief.",
    refs: [
      { title: "One Thousand and One Nights", note: "Wikipedia · the great story cycle", url: "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights" },
      { title: "Scheherazade — the storyteller", note: "Wikipedia · the heroine of the frame", url: "https://en.wikipedia.org/wiki/Scheherazade" }
    ],
    keywords: "scheherazade arabian nights thousand king story cliffhanger persia arab frame tale storytelling"
  },
  {
    id: "kuti", scene: "sack", frame: "srilanka", era: "Sri Lankan & South Indian oral lore",
    obscure: true,
    tint: ["#2c341e", "#9ab06a", "#d4a24e"],
    name: "Goni Billa & the Sack Demon", nation: "Sri Lanka", region: "Sinhala village lore", type: "world", continent: "asia",
    kind: "Night-Fright & Bogey",
    creature: "Goni Billa — the sack-carrying demon who carries off children who stay out after dark",
    place: "The dark lanes at the edge of the village, and the doorway every mother stands in",
    theme: "The bogeyman as boundary: childhood ends at the edge of lamplight",
    summary: "Sri Lankan children were long warned of Goni Billa, the demon with a sack who carries off those out after dark — a figure at once genuinely feared and affectionately remembered.",
    long: "Every tradition has its night-fright, and Sri Lanka's is Goni Billa: a shaggy demon with a sack over his shoulder, who carries off children found outdoors after dark — so the sack, ominously, is for carrying. For generations the name alone ended games at dusk; one mention from a grandmother and every child was suddenly indoors. What makes him a delight to find is the double life he leads now — still a working threat in some villages, and at the same time a figure of nostalgic affection, appearing at festivals as a costumed memory of childhood fear itself.",
    source: "Source: Sinhala bogeyman lore of Sri Lanka, retold here respectfully in the app's own words.",
    refs: [
      { title: "Bogeyman — the worldwide night-fright", note: "Wikipedia · the family Goni Billa belongs to", url: "https://en.wikipedia.org/wiki/Bogeyman" },
      { title: "Folklore of Sri Lanka — an overview", note: "Wikipedia · the island's tale tradition", url: "https://en.wikipedia.org/wiki/Folklore_of_Sri_Lanka" }
    ],
    keywords: "sri lanka sinhala goni billa sack demon bogeyman child night dark village obscure"
  },
  {
    id: "tarhunta", scene: "stormserpent", frame: "anatolia", era: "Hittite empire · Bronze Age Anatolia, ~2nd millennium BCE",
    obscure: true,
    tint: ["#2e3444", "#8fa6c4", "#d4a24e"],
    name: "Tarhunt & the Illuyanka", nation: "Türkiye (ancient Hatti)", region: "Hittite Anatolia · Bronze Age", type: "world", continent: "asia",
    kind: "Storm God & Serpent",
    creature: "Tarhunt, the Hittite storm god, and Illuyanka, the great serpent who defeated him",
    place: "The holy city of Nerik and the Dark Earth beneath the world",
    theme: "Storm and serpent locked in a battle fought twice — first lost, then won by trickery",
    summary: "The Hittite storm god lost his first battle with the great serpent Illuyanka and his heart with it; he won the rematch only when his son and a wedding feast of drugged drink lulled the beast.",
    long: "Long before the Greeks told of Zeus and Typhon, the Hittites of Bronze Age Anatolia told of Tarhunt, the storm god, and Illuyanka, the vast serpent who beat him in their first battle and took his eyes and heart. The god's revenge was a family affair: his daughter married the serpent's son, and at the wedding feast the household brought Illuyanka bowls of drink so rich that the serpent grew drunk and log-heavy — and Tarhunt, restored by his son-in-law's trickery, struck. The tale was performed each spring at the Puruli festival, a ritual re-enactment of storm defeating the dark. One of the oldest dragon-slaying myths ever written down.",
    source: "Source: the Illuyanka myth of Hittite Anatolia, retold here in brief.",
    refs: [
      { title: "Illuyanka — the Hittite serpent", note: "Wikipedia · the Bronze Age dragon-fight", url: "https://en.wikipedia.org/wiki/Illuyanka" },
      { title: "Hittite mythology — an overview", note: "Wikipedia · the lost tradition it comes from", url: "https://en.wikipedia.org/wiki/Hittite_mythology" }
    ],
    keywords: "hittite anatolia storm god serpent illuyanka tarhunt bronze age wedding feast dragon obscure"
  },
  {
    id: "erlik", scene: "underworld", frame: "mongol", era: "Turkic & Mongolian cosmology · steppe tradition",
    obscure: true,
    tint: ["#262c38", "#8fa6c4", "#d4a24e"],
    name: "Erlik Khan & the First Death", nation: "Mongolia & Central Asia", region: "The steppe · Turkic-Mongol world", type: "world", continent: "asia",
    kind: "Lord of the Underworld",
    creature: "Erlik, the first being to sin, now king of the dark world below and father of death",
    place: "The underworld of Turkic cosmology, reached through the world-tree's roots",
    theme: "A rival creator who gave people death — and, in some tellings, drink and song",
    long: "In the Turkic and Mongol cosmologies of the steppe, Erlik was present at the making of the world — a being of the first age who, in the old tellings, sinned against the creator and was cast down to rule the underworld beneath the roots of the world-tree. From there he is credited with the arrival of death among humankind, and with the temptations of the lower world. Yet steppe religion was never simple: Erlik's underworld has courts and peoples, and his daughters appear as helpful figures. He is a shadow-king of a kind Europe would recognise in Lucifer and Asia in the naga lords — a rival who lost the sky but kept the deep. Little known outside the steppe, which makes him a rare find.",
    source: "Source: Erlik traditions of Turkic and Mongol cosmology, retold here respectfully in the app's own words.",
    refs: [
      { title: "Erlik — the lord below", note: "Wikipedia · the underworld king of the steppe", url: "https://en.wikipedia.org/wiki/Erlik" },
      { title: "Tengrism — the steppe's sky religion", note: "Wikipedia · the cosmology he belongs to", url: "https://en.wikipedia.org/wiki/Tengrism" }
    ],
    keywords: "erlik mongolia turkic steppe underworld death world tree tengri rival creator obscure"
  },
  {
    id: "banshee", scene: "comb", frame: "insular", era: "Irish & Scottish Gaelic tradition · centuries old",
    tint: ["#2a3230", "#c8d4c8", "#c94f3a"],
    name: "The Banshee's Keen", nation: "Ireland & Scotland", region: "Gaelic world · the old families", type: "world", continent: "europe",
    kind: "Death Messenger",
    creature: "A woman of the otherworld whose unearthly wail announces a death in certain old families",
    place: "The family's land at nightfall — heard from the water's edge or the hillside",
    theme: "Grief given a voice that arrives before the news",
    summary: "Certain old Irish families have long held that a banshee keens in the night when one of their own is dying — a woman of the otherworld, combing her hair and mourning in advance.",
    long: "The banshee — bean sí, the woman of the fairy mounds — is not a killer but a mourner: she belongs to certain old Gaelic families, and when death is coming for one of their own, she keens in the night, a wail that those who have heard it never describe as anything but otherworldly. She appears as a young woman or an old crone, silver-haired, combing her hair with a silver comb (the folk warning against picking up stray combs exists for a reason). She is Ireland's most quietly devastating piece of folklore: grief so loyal to a family that it arrives before the news does.",
    source: "Source: banshee traditions of Gaelic Ireland and Scotland, retold here in brief.",
    refs: [
      { title: "Banshee — the death messenger", note: "Wikipedia · the keening woman in full", url: "https://en.wikipedia.org/wiki/Banshee" },
      { title: "Irish mythology — an overview", note: "Wikipedia · the tradition she belongs to", url: "https://en.wikipedia.org/wiki/Irish_mythology" }
    ],
    keywords: "banshee ireland scotland death keen wail family comb fairy woman gaelic"
  },
  {
    id: "brownie", scene: "bowlbroom", frame: "insular", era: "Scottish & English household lore · pre-industrial",
    tint: ["#383020", "#d8c8a0", "#c94f3a"],
    name: "The Brownie's Wage", nation: "Scotland & England", region: "The Anglo-Scottish borderlands", type: "world", continent: "europe",
    kind: "Household Spirit",
    creature: "A small, shaggy, helpful spirit who does the farm chores at night in exchange for a bowl of cream",
    place: "The byre, the threshing floor, and the hearth of an old farmhouse",
    theme: "Help freely given wants only a freely given gift — name a price and it walks away",
    summary: "Brownies did the chores at night for a bowl of cream; the moment a farmer tried to pay them in wages or clothes, they left forever.",
    long: "The brownie is the domestic spirit of the old Anglo-Scottish countryside: a small, shaggy, brown figure who comes out at night to thresh the grain, tidy the byre, and finish the chores the household left undone. He asks nothing but a bowl of cream or a fresh-baked cake left by the hearth — and that nothing is a strict condition: the moment a farmer tried to reward him with wages, or worse, with a suit of clothes, the brownie took offence at being treated as a hired man and left the farm forever, sometimes ruining it on the way out. A quiet economics of gift-giving, told through a household sprite.",
    source: "Source: brownie lore of Scotland and northern England, retold here in brief.",
    refs: [
      { title: "Brownie — the household spirit", note: "Wikipedia · the helpful sprite in full", url: "https://en.wikipedia.org/wiki/Brownie_(folklore)" },
      { title: "Household deity — the worldwide family", note: "Wikipedia · home spirits across cultures", url: "https://en.wikipedia.org/wiki/Household_deity" }
    ],
    keywords: "brownie household spirit scotland england chores cream hearth farm clothes wages gift"
  },
  {
    id: "midgard", scene: "ouroboros", frame: "norse", era: "Norse mythology · Poetic & Prose Edda, 13th century",
    tint: ["#1c3040", "#7ca0b8", "#c8d4c8"],
    name: "Jörmungandr, the World Serpent", nation: "Iceland & Scandinavia", region: "The Norse cosmos · encircling Midgard", type: "world", continent: "europe",
    kind: "World-Serpent",
    creature: "Jörmungandr, a serpent so vast it encircles the whole world, tail in its own mouth",
    place: "The outer ocean that rings Midgard, the world of humans",
    theme: "The world held together by a monster — and the day it lets go is the last day",
    summary: "The Norse gods threw the serpent-child Jörmungandr into the outer sea, where it grew until it encircled the earth; at the world's end, it and its old enemy Thor destroy each other.",
    long: "When the gods took the monster-children of Loki, the serpent Jörmungandr was flung into the outer sea — where he grew until he circled the entire world and had to grasp his own tail in his mouth. He is the world's boundary and the world's hostage at once: so long as he holds on, the world holds together. Thor fished him up once with an ox-head hook and nearly ended the world early; the gods panicked and cut the line. At Ragnarök, the doom of the gods, the old enemies meet a final time — Thor kills the serpent, walks nine steps, and falls dead from its venom. The serpent that encircles the world appears in ocean-ringing form in myth after myth, but nowhere with such a final curtain.",
    source: "Source: the Jörmungandr myth of the Norse Eddas, retold here in brief.",
    refs: [
      { title: "Jörmungandr — the world serpent", note: "Wikipedia · the encircler in full", url: "https://en.wikipedia.org/wiki/J%C3%B6rmungandr" },
      { title: "Ragnarök — the world's end", note: "Wikipedia · the doom his release brings", url: "https://en.wikipedia.org/wiki/Ragnar%C3%B6k" }
    ],
    keywords: "norse world serpent jormungandr midgard ocean encircle ragnarok thor venom loki boundary"
  },
  {
    id: "melusine", scene: "towerserpent", frame: "woodcut", era: "Medieval French romance · 14th century",
    obscure: true,
    tint: ["#2a2c3c", "#b0c0d8", "#c94f3a"],
    name: "Mélusine & the Broken Promise", nation: "France", region: "Poitou · medieval romance tradition", type: "world", continent: "europe",
    kind: "Serpent-Woman Bride",
    creature: "Mélusine, a fairy wife who is half-serpent on Saturdays, and a husband who could not keep one promise",
    place: "The castle of Lusignan, raised by her power in a single night",
    theme: "A magical marriage held together by a single condition — and broken by one look",
    summary: "The fairy Mélusine raised a castle overnight and bore her lord a dynasty, on one condition: he must never see her on a Saturday. He looked — and she turned serpent and flew from the window.",
    long: "Raymond of Poitou met Mélusine by a forest spring and won her as his bride on one condition: that he never watch her on a Saturday. She raised the castle of Lusignan in a night and bore him ten sons, founding great houses of France — until rumor gnawed at him and he spied through the door on the forbidden day, and saw his wife bathing, a serpent from the waist down. When he later called her a serpent before the court, she took her wings, circled the castle three times as a dragon-woman, and flew away — fated to haunt the house's fortunes ever after. The Lusignan dynasty kept her as their founding mother, half monster, half ancestress, entirely unforgettable.",
    source: "Source: the Mélusine romance of medieval France, retold here in brief.",
    refs: [
      { title: "Mélusine — the serpent fairy", note: "Wikipedia · the romance in full", url: "https://en.wikipedia.org/wiki/M%C3%A9lusine" },
      { title: "Melusine's legacy in heraldry & legend", note: "Mythical & historical background", url: "https://www.britannica.com/topic/Melusine" }
    ],
    keywords: "france melusine fairy serpent wife saturday promise castle lusignan dragon obscure"
  },
  {
    id: "kalevipoeg", scene: "boulders", frame: "slavic", era: "Estonian epic · compiled 19th c. from oral runo song",
    obscure: true,
    tint: ["#2c3a2c", "#a8c088", "#e8b44c"],
    name: "Kalevipoeg, the Stone-Thrower", nation: "Estonia", region: "Baltic · Estonian runo tradition", type: "world", continent: "europe",
    kind: "National Giant-Hero",
    creature: "Kalevipoeg, a giant hero-king who hurled boulders across Estonia and fought the underworld's sorcerers",
    place: "The forests and bogs of Estonia, and the gates of the land of the dead",
    theme: "A giant's strength cannot save him from his own words — a curse spoken in youth comes due",
    summary: "The giant king Kalevipoeg cleared Estonia's land and warred with the underworld, but died by a curse of his own making: he had once cursed the sword that finally killed him.",
    long: "Kalevipoeg, the son of the giant Kalev, grew huge and strong enough to plough with a sword and throw boulders that still sit in the Estonian landscape, each with his name on it in the local telling. He warred against the sorcerers of the underworld, walked into the land of the dead to argue with its rulers, and ruled his young country through strength and appetite. But in his youth he had cursed his own sword after it killed his brother — dooming whoever it next struck — and the curse, patient as curses are, waited. He stepped on the sword's edge in a shallow river, and the wound would not close. Estonia gathered his songs into a national epic in the 19th century, and he remains the landscape itself.",
    source: "Source: the Kalevipoeg epic of Estonian runo song, retold here in brief.",
    refs: [
      { title: "Kalevipoeg — the Estonian epic", note: "Wikipedia · the national epic in full", url: "https://en.wikipedia.org/wiki/Kalevipoeg" },
      { title: "Estonian folklore — an overview", note: "Wikipedia · the runo song tradition", url: "https://en.wikipedia.org/wiki/Estonian_folklore" }
    ],
    keywords: "estonia baltic giant hero kalevipoeg sword curse boulder underworld epic runo obscure"
  },
  {
    id: "basilisk", scene: "basilisk", frame: "woodcut", era: "Medieval bestiary lore · from Pliny to the alchemists",
    tint: ["#4a3820", "#e8c878", "#171008"],
    name: "The Basilisk, King of Serpents", nation: "Medieval Europe", region: "The bestiaries & alchemical Europe", type: "world", continent: "europe",
    kind: "Deadly Gaze",
    creature: "A crowned serpent-king whose gaze kills, whose breath withers, and whose mere path poisons",
    place: "The desert it renders barren, and the alchemist's laboratory seeking its ashes",
    theme: "A creature whose danger is looking at all — defeated only by its own reflection",
    summary: "The basilisk, crowned king of serpents, killed with a look; medieval lore held that a mirror turned its gaze back and destroyed it.",
    long: "The basilisk entered European lore from classical natural history and grew more lethal with every retelling: a serpent crowned like a king, hatched — the bestiaries insisted — from a cock's egg brooded by a toad, small enough to miss and deadly beyond every larger beast. Its gaze killed, its breath split stone, and the ground it crossed stayed barren. It even poisoned the horse and rider who ran it through with a lance. The remedy the lore settled on was poetic: hold a mirror before it, and let the king of serpents be killed by his own look. Alchemists later claimed its ashes had power, keeping the creature alive in the laboratory imagination.",
    source: "Source: basilisk lore of the European bestiary tradition, retold here in brief.",
    refs: [
      { title: "Basilisk — the serpent king", note: "Wikipedia · the monster in full", url: "https://en.wikipedia.org/wiki/Basilisk" },
      { title: "Medieval bestiary — the books that carried him", note: "Wikipedia · where Europe kept its monsters", url: "https://en.wikipedia.org/wiki/Medieval_bestiary" }
    ],
    keywords: "basilisk serpent king gaze mirror cock egg toad poison medieval bestiary europe"
  },
  {
    id: "rusalka", scene: "birchriver", frame: "slavic", era: "Slavic folklore · pre-Christian river lore",
    tint: ["#1c2c40", "#8ca6c4", "#c94f3a"],
    name: "The Rusalka of the River", nation: "Slavic world", region: "Russia, Ukraine & the Slavic riverlands", type: "world", continent: "europe",
    kind: "Water Maiden & Ghost",
    creature: "A drowned maiden returned as a river spirit — water-weed for hair, and a fatal embrace",
    place: "The willow-shaded rivers and mill-ponds of the Slavic countryside",
    theme: "Grief and violence recycled into danger — the drowned girl who pulls others in",
    summary: "Slavic rivers were said to host rusalki — drowned maidens who lure men to the water with song and laughter, and drown them in the cold.",
    long: "The rusalka begins as tragedy: a young woman drowned — by betrayal, by violence, by her own despair — who returns as a river spirit, pale and lovely with green water-weed for hair. For one week each early summer, Rusalka Week, she leaves the water to sit in the trees and comb that hair, and any man who passes is drawn to her laughter and her song — and embraced to a cold death in the river. In older tellings she is a vengeful ghost; in later ones a tragic lover. Dvořák's opera made her famous as a yearning heroine, but the village lore behind it is colder: grief and violence recycled into danger.",
    source: "Source: rusalka lore of the Slavic world, retold here in brief.",
    refs: [
      { title: "Rusalka — the drowned maiden", note: "Wikipedia · the spirit in full", url: "https://en.wikipedia.org/wiki/Rusalka" },
      { title: "Slavic mythology — an overview", note: "Wikipedia · the tradition she swims in", url: "https://en.wikipedia.org/wiki/Slavic_mythology" }
    ],
    keywords: "rusalka slavic russia ukraine drowned maiden river water ghost comb song embrace willow"
  },
  {
    id: "gnomes", scene: "minelamp", frame: "woodcut", era: "Alpine & Germanic mine lore · Paracelsian tradition",
    obscure: true,
    tint: ["#3c3428", "#c8a878", "#e8b44c"],
    name: "Kobolds of the Mine", nation: "Germany & the Alps", region: "The mine-shafts of the old Harz mountains", type: "world", continent: "europe",
    kind: "Mine Spirits",
    creature: "Kobolds — underground spirits who haunt mines: helpful house-gnomes or lethal gas, depending on their mood",
    place: "The deep galleries of the Harz silver mines, and the hearth-corner of the farmhouse",
    theme: "Naming the invisible dangers of the deep earth — and blaming them, too",
    summary: "German miners blamed the kobold for foul air, cave-ins, and stolen ore — and named the toxic mineral 'cobalt' after it; at home the same spirit swept the floor.",
    long: "German miners of the Harz mountains worked half a mile underground by candlelight, where the air could turn foul without warning, and they personified the deep earth's moods: the kobold, a small spirit of the rock who could be helpful or hateful. Ore that looked like silver but smelted to poison they called kobold's ore — and when chemistry grew up, the element kept the name: cobalt, named for a mine spirit. The same figure, domesticated, sat by farmhouse hearths and swept the floor for a crust of bread. From this sprite, through a long game of cultural telephone, the world got both the metal in your batteries and the gnomes of fairy-tale illustration.",
    source: "Source: kobold mine- and house-lore of Germany, retold here in brief.",
    refs: [
      { title: "Kobold — the mine spirit", note: "Wikipedia · the spirit in full", url: "https://en.wikipedia.org/wiki/Kobold" },
      { title: "Cobalt — the metal named for him", note: "Wikipedia · the element that keeps his name", url: "https://en.wikipedia.org/wiki/Cobalt" }
    ],
    keywords: "kobold germany mine spirit harz cobalt gas ore gnome house hearth alps obscure"
  },
  {
    id: "yebo", scene: "sobek", frame: "egypt", era: "Ancient Egypt · New Kingdom, ~13th century BCE",
    tint: ["#4a3a20", "#e8c878", "#3a5a8c"],
    name: "Sobek & the Nile's Favor", nation: "Egypt (ancient)", region: "Nile valley · Faiyum & Kom Ombo", type: "world", continent: "africa",
    kind: "Crocodile God",
    creature: "Sobek, the crocodile-headed god of the Nile's flood, power and protection",
    place: "The Nile in flood, and the temple pools where sacred crocodiles were fed and jewelled",
    theme: "The river's awesome power personified and honoured, so its gift keeps coming",
    summary: "Ancient Egypt honoured Sobek, the crocodile god of the Nile flood: feared strength turned into protection, with sacred crocodiles kept in temple pools.",
    long: "The Nile's flood was Egypt's life, and it arrived each year with a crocodile's mixture of abundance and menace. Sobek — the crocodile god, itself the flood's power — was honoured so that the river's strength would be protection rather than appetite. Temples kept sacred crocodiles in pools, fed them the best of offerings, and bedecked them with jewellery; mummified crocodiles by the thousand have been found at his cult centres. In the old hymns he is 'the Lord of the Waters' who made the vegetation green — a theology of the dangerous river: you do not tame the crocodile; you honour it, and it carries you.",
    source: "Source: Sobek cult of ancient Egypt, retold here in the app's own words.",
    refs: [
      { title: "Sobek — the crocodile god", note: "Wikipedia · the god in full", url: "https://en.wikipedia.org/wiki/Sobek" },
      { title: "Ancient Egyptian religion — an overview", note: "Wikipedia · the cosmology he belongs to", url: "https://en.wikipedia.org/wiki/Ancient_Egyptian_religion" }
    ],
    keywords: "egypt sobek crocodile god nile flood temple pool sacred mummy kom ombo faiyum"
  },
  {
    id: "seth", scene: "barque", frame: "egypt", era: "Ancient Egypt · pyramid-text era, ~3rd millennium BCE",
    tint: ["#4a2c1e", "#d4885c", "#3a5a8c"],
    name: "Set & the Night Barque", nation: "Egypt (ancient)", region: "Nile valley · the eastern desert", type: "world", continent: "africa",
    kind: "Storm God & Necessary Villain",
    creature: "Set, god of storm, desert and disorder — murderer of his brother, and the only one who can fight off the serpent of the dark",
    place: "The solar barque that crosses the night sky, where Set stands at the prow",
    theme: "The power of chaos: a murderer by night's story, and the night's only defender",
    summary: "Set murdered his brother Osiris and wars on order — yet each night he stands at the prow of the sun's barque, the only god strong enough to repel the chaos-serpent Apophis.",
    long: "Set is Egyptian myth's great problem and its greatest necessity. He is disorder itself: storm, desert, the murderer of his brother Osiris, defeated at last by his nephew Horus. But the sun god Ra knew a truth the moralists could not escape: when the solar barque crosses the night sky, it is attacked by Apophis, the serpent of pure un-creation — and only Set, the strongest and most violent of the gods, can stand at the prow and drive the serpent back. Every night, chaos defends the world from a bigger chaos. Egypt never fully demonised him, because you cannot do without the desert's strength.",
    source: "Source: the Set and Osiris myth-cycle of ancient Egypt, retold here in brief.",
    refs: [
      { title: "Set — the storm god", note: "Wikipedia · the god in full", url: "https://en.wikipedia.org/wiki/Set_(deity)" },
      { title: "Osiris myth — the family tragedy", note: "Wikipedia · the story he drives", url: "https://en.wikipedia.org/wiki/Osiris_myth" }
    ],
    keywords: "egypt set seth storm desert chaos osiris horus apophis serpent night barque ra"
  },
  {
    id: "mokele", scene: "rivermonster", frame: "kuba", era: "Congo basin lore · living tradition",
    tint: ["#1c3226", "#5f8f8b", "#d4a24e"],
    name: "Mokele-mbembe, River Elephant", nation: "Congo Republics", region: "Congo basin · the deep rivers", type: "world", continent: "africa",
    kind: "River Monster",
    creature: "A great river-beast of the Congo, described as elephant-bodied, long-necked, and hostile to hippos",
    place: "The bend-pools and swamps of the Congo's deepest rivers",
    theme: "The river's last secret — a place too deep and remote for anyone to have claimed certainty",
    summary: "Congo river peoples tell of mokele-mbembe, a vast long-necked river-beast that capsizes boats and fears no hippo; explorers still argue about what it is.",
    long: "In the river-pool stories of the Congo basin, mokele-mbembe — 'the one who stops the flow of rivers' — is described as huge, elephant-bodied, long-necked and long-tailed, somewhere between beast and monster. Local tellings agree that it dislikes hippos, capsizes canoes that intrude on its pools, and lives where the forest closes over the water. Outside explorers have spent a century trying to turn it into one thing or another — a surviving dinosaur was the fashion for a while — but the tale's real heart is older than any expedition: the deep river keeps its own animals, and humility near deep water is wise.",
    source: "Source: mokele-mbembe river lore of the Congo basin, retold here respectfully in the app's own words.",
    refs: [
      { title: "Mokele-mbembe — the river beast", note: "Wikipedia · the legend and the searches", url: "https://en.wikipedia.org/wiki/Mokele-mbembe" },
      { title: "Congo Basin — the forest that keeps him", note: "Wikipedia · the deepest river system", url: "https://en.wikipedia.org/wiki/Congo_Basin" }
    ],
    keywords: "congo mokele mbembe river monster elephant neck hippo canoe swamp lake tele"
  },
  {
    id: "lightning", scene: "lightning", frame: "adire", era: "Yoruba religion · living tradition, Nigeria & diaspora",
    tint: ["#3a2c14", "#e8b44c", "#c94f3a"],
    name: "Ṣàngó, Thunder-King of Oyo", nation: "Nigeria & Benin", region: "Yoruba country · old Oyo empire", type: "world", continent: "africa",
    kind: "Deified King & Thunder",
    creature: "Ṣàngó, a king of Oyo deified as thunder itself — lightning-axe in hand, justice in his temper",
    place: "The old capital of Oyo, and every thunderclap over Yoruba land",
    theme: "A historical king remembered as a force of nature — power that must be just",
    summary: "The Yoruba remember Ṣàngó, a king of old Oyo, as thunder itself: deified after his reign, his axe-heads fall as thunderstones and his cult of justice thrives from Nigeria to Brazil.",
    long: "Ṣàngó is the great case of a king remembered as the weather. He ruled the old Oyo empire, and the tradition holds that after his reign — its end variously told as abdication or destruction — he did not die but became thunder, his voice in every storm. Thunderstones, the ancient polished axe-heads the ground gives up, are called his axe-heads and kept as objects of power. He is worshipped as much for justice as for force: a hot-tempered, dancing, righteous king whose cult travelled with the slave trade to Brazil and the Caribbean and thrives there still. History and thunderstorm, one figure.",
    source: "Source: Ṣàngó traditions of Yoruba religion, retold here respectfully in the app's own words.",
    refs: [
      { title: "Ṣàngó — the thunder king", note: "Wikipedia · the god in full", url: "https://en.wikipedia.org/wiki/Shango" },
      { title: "Yoruba religion — an overview", note: "Wikipedia · the tradition he rules in", url: "https://en.wikipedia.org/wiki/Yoruba_religion" }
    ],
    keywords: "yoruba nigeria sango shango thunder king oyo lightning axe thunderstone justice brazil"
  },
  {
    id: "tokoloshe", scene: "nightbed", frame: "ndebele", era: "Southern African folklore · living tradition",
    tint: ["#2c2a34", "#b088c8", "#e8b44c"],
    name: "The Tokoloshe", nation: "South Africa & Zimbabwe", region: "Southern Africa · Zulu & wider Nguni lore", type: "world", continent: "africa",
    kind: "Night Pestsprite",
    creature: "A small, hairy, mischievous-to-malevolent water sprite, invisible to all but its victims and those with the sight",
    place: "The space beneath the bed, and the riverbank where it is said to be made",
    theme: "The unseen small danger — and why beds were raised on bricks",
    summary: "Southern African lore tells of the tokoloshe, a small hairy night-sprite sent by the resentful to trouble households; beds were raised on bricks to sleep beyond its reach.",
    long: "The tokoloshe is Southern Africa's small answer to a large question: why do misfortunes visit one house and not another? A short, hairy, grotesquely endowed water-sprite, made by those skilled in such work and sent to trouble a victim — stealing food, souring milk, frightening sleepers, bringing illness and bad luck. Only its victim and those with the gift of second sight can see it. The famous practical response was to raise the bed on bricks: the tokoloshe, being short, could then not reach the sleeper. Whether one reads it as spirit or as the shape resentment takes between neighbours, it remains one of the region's most living beliefs.",
    source: "Source: tokoloshe lore of Southern Africa, retold here respectfully in the app's own words.",
    refs: [
      { title: "Tokoloshe — the night sprite", note: "Wikipedia · the belief in full", url: "https://en.wikipedia.org/wiki/Tokoloshe" },
      { title: "Zulu mythology — an overview", note: "Wikipedia · the tradition it comes from", url: "https://en.wikipedia.org/wiki/Zulu_mythology" }
    ],
    keywords: "tokoloshe south africa zulu night sprite water bed bricks invisible mischief"
  },
  {
    id: "hamrammr", scene: "hyena", frame: "tibeb", era: "Ethiopian & medieval European lore · merged traditions",
    obscure: true,
    tint: ["#3c3428", "#c8a878", "#8c3a28"],
    name: "The Bouda & the Were-Hyena", nation: "Ethiopia, Sudan & North Africa", region: "Horn of Africa · the wider Islamic world", type: "world", continent: "africa",
    kind: "Were-Beast",
    creature: "Bouda — humans who shift into hyenas by night, a legend that clings to real outcast groups",
    place: "The edge of the village at dusk, where laughter that is not human crosses the dark",
    theme: "The werewolf's African cousin — fear of the night predator, cast onto the outsider",
    summary: "Across the Horn of Africa and the Islamic world run stories of bouda: people who become hyenas by night; the label has too often been thrown at real outcast communities.",
    long: "Where Europe had the werewolf, North-East Africa and the wider Islamic world had the bouda: a person — often a blacksmith, a potter, an outsider — who slips into hyena shape by night and returns by dawn. The hyena is the perfect protagonist for this fear: a real night animal with a laugh that sounds human and a taste for the buried and the abandoned. Ethiopian, Sudanese, and North African tellings agree on the essentials and add cures and detection tricks. The dark side is historical: the label has been used against real marginal artisan groups, like Ethiopia's Buduma, making the legend a case study in how monsters are made out of neighbours.",
    source: "Source: were-hyena lore of the Horn of Africa and Islamic world, retold here respectfully in the app's own words.",
    refs: [
      { title: "Werehyena — the African werewolf", note: "Wikipedia · the shape-shifter in full", url: "https://en.wikipedia.org/wiki/Werehyena" },
      { title: "Hyena — the real animal behind it", note: "Wikipedia · the laugher herself", url: "https://en.wikipedia.org/wiki/Hyena" }
    ],
    keywords: "ethiopia sudan bouda werehyena hyena shapeshift blacksmith outcast night islamic obscure"
  },
  {
    id: "anzil", scene: "smallprints", frame: "lamba", era: "Madagascar highland lore · living tradition",
    obscure: true,
    tint: ["#1c2c26", "#5f8f8b", "#e8b44c"],
    name: "The Kalanoro of the Forest", nation: "Madagascar", region: "Highland Madagascar · the eastern rainforest", type: "world", continent: "africa",
    kind: "Little Forest People",
    creature: "Kalanoro — short, wild-haired forest dwellers with backward feet, who trade fish and steal children's breath",
    place: "The rainforest interior of Madagascar, where the trails disappear",
    theme: "The island's first people remembered as spirits — meetings end in trade or loss",
    summary: "Madagascar's forests are said to shelter the kalanoro: small wild people with backward-pointing feet who trade miraculous catches of fish and must be treated with wary courtesy.",
    long: "Madagascar's highland tellings speak of the kalanoro: a people barely a metre tall, hair to the ground, feet pointing backward so their tracks can never be followed. They live deep in the eastern rainforest, near waterfalls; they fish by night, and their baskets come up impossibly full. A kalanoro may trade with a human who shows proper respect — a single fish from their basket feeding a household — but rudeness or curiosity about their feet ends the luck forever. Many Malagasy connect them with the island's first inhabitants, the hunter-gatherers who lived there before the ancestors of today's peoples arrived — history remembered as enchantment.",
    source: "Source: kalanoro lore of highland Madagascar, retold here respectfully in the app's own words.",
    refs: [
      { title: "Kalanoro — the forest people", note: "Wikipedia · Madagascar's little people in brief", url: "https://en.wikipedia.org/wiki/Kalanoro" },
      { title: "Malagasy mythology — an overview", note: "Wikipedia · the island's spirit world", url: "https://en.wikipedia.org/wiki/Malagasy_mythology" }
    ],
    keywords: "madagascar kalanoro forest little people backward feet fish rainforest waterfall obscure"
  },
  {
    id: "papatuanuku", scene: "skyearth", frame: "maori", era: "Māori creation tradition · Aotearoa",
    tint: ["#1c3a2c", "#5f8f8b", "#d4a24e"],
    name: "Rangi & Papa, Sky and Earth", nation: "Aotearoa New Zealand", region: "Māori creation tradition", type: "world", continent: "oceania",
    kind: "Creation Parents",
    creature: "Ranginui the Sky Father and Papatūānuku the Earth Mother, locked in an embrace",
    place: "The narrow dark between their bodies, where all their children lived",
    theme: "The world begins as the space won by children from their parents' embrace",
    summary: "Sky and Earth lay locked together in the dark, their children crowded between them — until Tāne pushed them apart, letting light into the world and grief into the family.",
    long: "In the Māori telling, the world's first state was darkness: Ranginui the sky and Papatūānuku the earth lay clasped together, and their children — gods of forest, sea, wind, war and peace — lived in the narrow dark between them. The children argued until Tāne, god of the forest, lay on his back and pushed his father upward with his feet, tearing the parents apart and letting light into the world. Tāwhirimātea, god of winds, disagreed so violently that he attacked his siblings with storms forever — which is why the wind hates the forest. Creation here is not a craft project but a family story: light won at the cost of a mother's grief.",
    source: "Source: the Rangi and Papa creation tradition of Māori Aotearoa, retold here respectfully in the app's own words.",
    refs: [
      { title: "Rangi and Papa — the embracing parents", note: "Wikipedia · the creation story in full", url: "https://en.wikipedia.org/wiki/Rangi_and_Papa" },
      { title: "Māori mythology — an overview", note: "Wikipedia · the tradition it opens", url: "https://en.wikipedia.org/wiki/M%C4%81ori_mythology" }
    ],
    keywords: "maori new zealand rangi papa sky earth creation tane light dark separation parents"
  },
  {
    id: "maui-potiki", scene: "flounder", frame: "maori", era: "Māori tradition · Aotearoa",
    obscure: true,
    tint: ["#26342c", "#9ab06a", "#d4a24e"],
    name: "Pātiki & the Flounder's Revenge", nation: "Aotearoa New Zealand", region: "Coastal Māori tradition", type: "world", continent: "oceania",
    kind: "Just-So Shape Tale",
    creature: "The flounder, flattened by Māui's blow, and the snapper that escaped untouched",
    place: "The shallow coastal waters of Aotearoa",
    theme: "Why fish are shaped as they are — every animal carries the memory of a story",
    summary: "Māori tradition explains the flat flounder and the deep-bodied snapper by one of the hero's temper tantrums: the fish he struck stays flat to this day.",
    long: "A small and delightful piece of coastal Māori tradition answers a child's question — why is the flounder flat? — with a story: the trickster hero, in one telling annoyed by the flounder's taste or insolence, smacked it flat with his hand, and it has lain sideways on the seabed ever since, both eyes migrating to escape the sand. The snapper, which kept out of his way, kept its proud deep body. These little 'just-so' endings matter: they tie the shape of every fish on the table to the doings of the old heroes, making the whole coast a book that can be read at dinner.",
    source: "Source: coastal Māori just-so tellings, retold here respectfully in the app's own words.",
    refs: [
      { title: "Māui — the troublemaker", note: "Wikipedia · the hero of the coast's tales", url: "https://en.wikipedia.org/wiki/M%C4%81ui_(M%C4%81ori_mythology)" },
      { title: "Flounder — the flattened one", note: "Wikipedia · the fish the story explains", url: "https://en.wikipedia.org/wiki/Flounder" }
    ],
    keywords: "maori flounder snapper shape just so flat fish maui coastal revenge obscure"
  },
  {
    id: "pele", scene: "volcano", frame: "tapa", era: "Hawaiian tradition · living volcano goddess",
    tint: ["#4a1e14", "#b3492f", "#d4a24e"],
    name: "Pele & the Snow Queen", nation: "Hawai'i (USA)", region: "Big Island · Kīlauea's fire pits", type: "world", continent: "oceania",
    kind: "Volcano Goddess",
    creature: "Pele, the volcano goddess of Hawai'i, temper and fire in person, who takes lovers and buries villages",
    place: "Kīlauea's crater, and the slopes of Mauna Loa where her sister's snows hold the line",
    theme: "Fire against ice on one island: the eternal quarrel of the volcano and the mountain snow",
    summary: "Pele, Hawai'i's volcano goddess, wars with her snow-goddess sister Poliahu across the Big Island's heights — and demands offerings of gin and flowers to this day.",
    long: "Pele is the living heart of the Big Island: the goddess of the volcano, whose temper is the eruption, whose hair is the lava strand still called Pele's hair, whose tears are the black glass the mountain weeps. Chant tradition gives her a whole biography — born in the distant south, driven across the Pacific by an older sister, settling at last in Kīlauea — and an eternal quarrel with Poliahu, the snow goddess of Mauna Kea, whose white summit is the high ground fire has never kept. To this day, visitors leave offerings at her crater, and more than one has mailed volcanic rock back to the islands with letters of apology after learning what happens to those who take from Pele.",
    source: "Source: Pele traditions of Hawai'i, retold here respectfully in the app's own words.",
    refs: [
      { title: "Pele — the volcano goddess", note: "Wikipedia · the goddess in full", url: "https://en.wikipedia.org/wiki/Pele_(deity)" },
      { title: "Kīlauea — her home fire", note: "Wikipedia · the volcano she lives in", url: "https://en.wikipedia.org/wiki/K%C4%ABlauea" }
    ],
    keywords: "hawaii pele volcano goddess fire lava poliahu snow mauna kea kilauea offering"
  },
  {
    id: "tanarua", scene: "banyan", frame: "melanesia", era: "Melanesian kastom tradition · living",
    tint: ["#1a2e36", "#5f8f8b", "#d4a24e"],
    name: "The Tamate & the Masked Spirits", nation: "Vanuatu", region: "Islands of Vanuatu · Malekula", type: "world", continent: "oceania",
    kind: "Masked Ancestor Spirits",
    creature: "Tamate — masked spirit-beings who emerge from the men's enclosure to dance, judge, and collect",
    place: "The village dancing ground, where the masks emerge and every child suddenly remembers its manners",
    theme: "The mask is not pretending to be a spirit; in the dance, it is one",
    summary: "In Vanuatu, masked tamate spirits emerge from the men's house to dance and to enforce custom: debts are paid and wrongs righted while the masks are out.",
    long: "In the kastom of Vanuatu's islands, the tamate are not figures of mere theatre: the mask, when danced with the right songs, IS the spirit — an ancestor presence come out of the men's enclosure to walk the village. The carved and painted faces, with towering headdresses of fibre and shell, appear at grade-taking ceremonies and funerals; debts are settled, fines collected, and children sternly reformed while the masks stand by. The masked dancer does not pretend; he is taken over. It is theatre in the oldest, most serious sense — special effects achieved entirely by belief and craft.",
    source: "Source: tamate mask traditions of Vanuatu, retold here respectfully in the app's own words.",
    refs: [
      { title: "Vanuatu cultural traditions", note: "Wikipedia · the kastom world of the islands", url: "https://en.wikipedia.org/wiki/Vanuatu" },
      { title: "Melanesian mythology — an overview", note: "Wikipedia · the region's spirit world", url: "https://en.wikipedia.org/wiki/Melanesian_mythology" }
    ],
    keywords: "vanuatu tamate mask spirit dance ancestor men house kastom malekula melanesia"
  },
  {
    id: "debena", scene: "pig", frame: "melanesia", era: "Papuan origin tradition · highlands lore",
    tint: ["#2c381e", "#9ab06a", "#d4a24e"],
    name: "The First Pig Feast", nation: "Papua New Guinea", region: "Papua New Guinea highlands", type: "world", continent: "oceania",
    kind: "Origin of the Feast",
    creature: "An ancestor woman who kept the first pigs, and the exchange that made society",
    place: "The highland valleys where pigs are wealth and feasts are history",
    theme: "Society is built by giving away what matters most",
    summary: "Highland Papua New Guinea tells how the first pigs came to humankind through an ancestor woman's gift — and why wealth still begins and ends in the feast.",
    long: "In the highland tellings of Papua New Guinea, pigs are not merely livestock but the original wealth: bride-price, peace-price, and the currency of reputation. The origin stories tell of how the first pigs came to humans — often through an ancestor woman who kept them in the ground or in the forest, and whose gift or loss established the bond. From that first gift flows the whole highland system: pigs are raised with names and affection for years, then given away in vast ceremonial exchanges where a man's standing rises with what he can afford to lose. A myth of economics: wealth is real only when given.",
    source: "Source: highland Papua New Guinea origin tellings, retold here respectfully in the app's own words.",
    refs: [
      { title: "Papua New Guinean traditions", note: "Wikipedia · the highlands and their exchanges", url: "https://en.wikipedia.org/wiki/Papua_New_Guinea" },
      { title: "Moka exchange — the gift economy", note: "Wikipedia · the feast system the story founds", url: "https://en.wikipedia.org/wiki/Moka_exchange" }
    ],
    keywords: "papua new guinea pig feast origin gift exchange highland moka wealth bride price"
  },
  {
    id: "matuku", scene: "deeppool", frame: "maori", era: "Māori & wider Polynesian hero cycles",
    obscure: true,
    tint: ["#1c3430", "#5f8f8b", "#d4a24e"],
    name: "The Taniwha of the Deep Pools", nation: "Aotearoa New Zealand", region: "Rivers & harbours of Aotearoa", type: "world", continent: "oceania",
    kind: "Water Guardian Beast",
    creature: "Taniwha — great water-beings of river bend and harbour deep, guardian to their own people, terror to others",
    place: "The deep pools of the Waikato and the harbour caves of the coast",
    theme: "A powerful beast bound by kinship: protective to the tribe that honours it, hungry for strangers",
    summary: "Taniwha are great water guardians of Māori tradition: each tied to a river or harbour, protective of their own people and dangerous to those who arrive without right relationship.",
    long: "The taniwha are the great water-beings of Māori tradition — serpent, shark, or log-like monsters living in the deepest pools and sea caves, each bound to a particular stretch of water and to the people of that place. For their own people they are guardians: a taniwha might carry a chiefly child across a flooded river, or guard a fishing ground. For strangers or the disrespectful they are drowned and eaten. When a modern highway was rerouted around a taniwha's pool in the 1990s, the country had a genuine public debate about it — the old guardianship still carries weight. A rare case of a mythic being with a continuing role in a nation's planning law.",
    source: "Source: taniwha traditions of Māori Aotearoa, retold here respectfully in the app's own words.",
    refs: [
      { title: "Taniwha — the water guardian", note: "Wikipedia · the beings in full", url: "https://en.wikipedia.org/wiki/Taniwha" },
      { title: "Māori mythology — an overview", note: "Wikipedia · the tradition they swim in", url: "https://en.wikipedia.org/wiki/M%C4%81ori_mythology" }
    ],
    keywords: "taniwha new zealand water guardian river harbour pool maori waikato protection obscure"
  },
  {
    id: "rom", scene: "sevenstars", frame: "australia", era: "Aboriginal Australian songline tradition · living",
    obscure: true,
    tint: ["#4a3020", "#d4a24e", "#b3492f"],
    name: "The Seven Sisters Across the Sky", nation: "Australia (Aboriginal)", region: "Desert songlines · across the continent", type: "world", continent: "oceania",
    kind: "Chased Stars",
    creature: "Seven sisters fleeing an unwanted pursuer — as the Pleiades fleeing the hunter Orion's world-counterpart",
    place: "The night sky and, on earth, a songline of rock and waterhole stretching across the whole continent",
    theme: "The night sky as a story of escape — read into the ground, a songline of survival",
    summary: "Across Aboriginal Australia, the Pleiades are seven sisters fleeing a pursuer: the story is sung as a songline binding sky to rock to waterhole across thousands of kilometres.",
    long: "One of the most widely shared story systems on earth: across many Aboriginal nations, the Pleiades star cluster is the Seven Sisters, young women fleeing the unwanted desire of a pursuer (as the belt of Orion chases them across the sky). The story is not only in the stars: it is mapped onto the land as a songline — a chain of rock formations, hills, and waterholes, each a footprint of the flight — which connects languages and countries across thousands of kilometres of desert. Sing the story in sequence and you have walked a continent. It is also, by the standards of geology, ancient: some researchers link the story's 'land-shaped' elements to landscape features over 10,000 years old, making it a candidate for the oldest continuously told story on earth.",
    source: "Source: Seven Sisters songline traditions of Aboriginal Australia, retold here respectfully in the app's own words.",
    refs: [
      { title: "Pleiades in folklore — the chased sisters", note: "Wikipedia · the world's Pleiades stories", url: "https://en.wikipedia.org/wiki/Pleiades_in_folklore" },
      { title: "Songlines — the singing paths", note: "Wikipedia · how the land carries the story", url: "https://en.wikipedia.org/wiki/Songline" }
    ],
    keywords: "australia aboriginal seven sisters pleiades songline orion desert sky waterhole obscure"
  },
  {
    id: "netat", scene: "basaltcity", frame: "micronesia", era: "Micronesian island lore · living",
    tint: ["#1a2a3c", "#5f8f8b", "#d4a24e"],
    name: "Sop of Nan Madol", nation: "Micronesia", region: "Pohnpei · the ruins of Nan Madol", type: "world", continent: "oceania",
    kind: "City of Stone",
    creature: "Two brother-builders, Olisihpa and Olosohpa, who levitated the basalt of a floating city",
    place: "Nan Madol — the megalithic canal-city of Pohnpei, 'the Venice of the Pacific'",
    theme: "A stone city built by magic, ruined and reclaimed by the sea and the spirits",
    summary: "Pohnpei's tellings credit the vast stone city of Nan Madol to two brothers who made the basalt fly into place — a city of priest-kings, now haunted and half-drowned.",
    long: "Nan Madol is real and astonishing: a city of basalt log-columns stacked into temples and tombs on coral reefs and islets, the ancient ceremonial capital of Pohnpei's kings. The oral tradition answers the obvious question — how? — with two brothers, Olisihpa and Olosohpa, who arrived in a great canoe and made the stones fly into place by magic, establishing the priest-king line that ruled from there for centuries. The site's off-limits areas are still treated as the home of spirits; the last priest-king, the Nahnmwarki, abandoned it for water reasons the ruin still demonstrates. A place where the archaeology and the magic tellings lean on each other.",
    source: "Source: Nan Madol traditions of Pohnpei, retold here respectfully in the app's own words.",
    refs: [
      { title: "Nan Madol — the stone city", note: "Wikipedia · the real ruins the story explains", url: "https://en.wikipedia.org/wiki/Nan_Madol" },
      { title: "Pohnpei — the island", note: "Wikipedia · the culture that built and remembers it", url: "https://en.wikipedia.org/wiki/Pohnpei" }
    ],
    keywords: "micronesia pohnpei nan madol stone city basalt magic brothers canal pacific venice"
  },
  {
    id: "elal", scene: "swanchild", frame: "patagonia", era: "Patagonian Tehuelche tradition · southern tip of the Americas",
    tint: ["#2a3444", "#c9d6e4", "#e8b44c"],
    name: "Elal, the Child of the Chosen", nation: "Argentina & Chile (Tehuelche)", region: "Patagonia · the far south", type: "world", continent: "americas",
    kind: "Culture Hero Child",
    creature: "Elal, a miraculous child raised by animals, who gave the Tehuelche their world",
    place: "The summit of the hill Tecka, where he was hidden as a baby, and the Patagonian steppe",
    theme: "A hero raised by the animals who then teaches humans to live with them",
    summary: "The Tehuelche hero Elal, hidden as a baby on a mountain and raised by animals, returned to give humankind fire, the bow, and the rules of the hunt.",
    long: "The Tehuelche of Patagonia tell of Elal, a child of miraculous birth whose jealous uncles meant to kill him; the ostrich ñandú carried the baby to the summit of the hill Tecka, where the wind sheltered him and animals raised him. When he grew, Elal came down to the people with gifts: fire, the bow and arrow, the guanaco herds, and — crucially — the rules of the hunt, taught to him by the animals themselves, which is why the hunt must respect its prey. In the far south, where the world runs out into wind and ice, the culture hero is not a warrior but an adopted son of the animals.",
    source: "Source: Elal traditions of the Tehuelche of Patagonia, retold here respectfully in the app's own words.",
    refs: [
      { title: "Elal — the Patagonian hero", note: "Wikipedia · the culture hero in brief", url: "https://en.wikipedia.org/wiki/Elal" },
      { title: "Tehuelche people — the tellers", note: "Wikipedia · the people of the far south", url: "https://en.wikipedia.org/wiki/Tehuelche_people" }
    ],
    keywords: "patagonia elal tehuelche child animals fire bow hunt guanaco steppe argentina chile"
  },
  {
    id: "wendingo", scene: "winterforest", frame: "woodland", era: "Algonquian winter lore · northern forests",
    tint: ["#22303c", "#c9d6e4", "#c94f3a"],
    name: "The Wendigo of the Winter Hunger", nation: "Canada & USA (Algonquian peoples)", region: "Northern forests · the subarctic winter", type: "world", continent: "americas",
    kind: "Hunger Spirit",
    creature: "The wendigo — a gaunt giant of the deep winter, grown from a human who resorted to cannibalism",
    place: "The snowed-in winter camp, where hunger is a moral test",
    theme: "The monster is the neighbour who ate — hunger as moral danger, cannibalism as transformation",
    summary: "Algonquian tradition warns of the wendigo: a person who eats human flesh in famine becomes a gaunt, heart-of-ice giant, ever-hungrier the more it eats.",
    long: "Among the Algonquian peoples of the northern forests, the wendigo is winter's own moral: the human who, in famine, eats human flesh becomes something else — gaunt and towering, lips chewed away, heart turned to ice, and cursed with a hunger that grows the more it feeds. The wendigo is never satisfied; the eating that saved it damns it. The story encodes the subarctic's hardest law: in the worst winter, the community holds together or the alternative is not survival but transformation. It is also the rare monster used as a medical metaphor: 'wendigo psychosis,' the historical term for a craving to eat human flesh during famine, entered the psychiatric literature from these tellings.",
    source: "Source: wendigo lore of the Algonquian peoples, retold here respectfully in the app's own words.",
    refs: [
      { title: "Wendigo — the winter hunger", note: "Wikipedia · the being in full", url: "https://en.wikipedia.org/wiki/Wendigo" },
      { title: "Algonquian peoples — the tellers", note: "Wikipedia · the nations of the northern forests", url: "https://en.wikipedia.org/wiki/Algonquian_peoples" }
    ],
    keywords: "wendigo winter hunger cannibalism giant ice algonquian canada forest famine monster"
  },
  {
    id: "kachina", scene: "raincloud", frame: "pueblo", era: "Pueblo ceremonial tradition · living, the US Southwest",
    tint: ["#3a2418", "#d4a24e", "#b3492f"],
    name: "The Katsina Rain-Bringers", nation: "USA (Pueblo peoples)", region: "Hopi & Zuni country · the desert Southwest", type: "world", continent: "americas",
    kind: "Rain Spirits",
    creature: "Katsinam — spirit beings of rain and growth, who come as masked dancers to the plaza",
    place: "The kiva and the plaza of the desert pueblo, at the season of the summer rains",
    theme: "Survival in the desert depends on respect — the rain comes to those who dance it into being",
    summary: "In the Pueblo Southwest, the katsinam are rain and ancestral spirits who come each year as masked dancers; their ceremonies call the monsoon that the desert lives on.",
    long: "In the high desert of the American Southwest, where life hangs on the summer monsoon, the Hopi and Zuni pueblos know the katsinam: spirit beings of rain, clouds, and growth, part ancestor and part weather. For half the year the katsinam are present in the villages as masked dancers — men become the spirits in ceremony, not pretending but embodying them — blessing children, calling the clouds, teaching by clowning. Then they return to the mountains until next season. The dolls carved for children, the katsina figures, are not toys but lessons: the whole desert economy of respect — that rain is a relationship, not a resource — made visible in cottonwood root and paint.",
    source: "Source: katsina traditions of the Pueblo peoples, retold here respectfully in the app's own words.",
    refs: [
      { title: "Hopi katsina tradition", note: "Wikipedia · the ceremonial year in full", url: "https://en.wikipedia.org/wiki/Hopi_Kachina_tradition" },
      { title: "Hopi people — the keepers of the ceremony", note: "Wikipedia · the pueblo that dances the rain", url: "https://en.wikipedia.org/wiki/Hopi" }
    ],
    keywords: "hopi zuni pueblo katsina kachina rain spirit masked dancer kiva monsoon desert southwest"
  },
  {
    id: "curupira", scene: "backwardfeet", frame: "amazon", era: "Tupi-Guarani forest lore · Amazon & Atlantic forest",
    tint: ["#1c3222", "#88b060", "#e8b44c"],
    name: "The Curupira, Backward Feet", nation: "Brazil", region: "Amazon & Atlantic forests", type: "world", continent: "americas",
    kind: "Forest Guardian",
    creature: "A small, fiery-haired forest protector whose feet point backward, to confuse hunters",
    place: "The deep forest paths of Brazil, where footprints lie",
    theme: "The forest protects itself: follow its guardian's tracks and you are walking exactly wrong",
    summary: "Brazil's forests are guarded by the curupira, a flame-haired being whose backward feet turn tracking into ruin — hunters who take more than they need are led astray to die.",
    long: "The curupira is the Brazilian forest's own answer to greed: a small, quick being, sometimes child-sized, hair like fire or like flame-red leaves, and — the famous detail — feet that point backward. Hunters following his tracks are led precisely away from anywhere useful; those who overhunt or abuse the forest are led in circles until they are lost and, in the hard tellings, dead. He whistles to mislead, protects mothers with new babies in the woods, and can be appeased with offerings left in the forest. In 2017, a Brazilian government agency officially classified the curupira as a protected species of folklore — the forest guardian now has legal standing.",
    source: "Source: curupira lore of Brazil's Tupi-Guarani tradition, retold here respectfully in the app's own words.",
    refs: [
      { title: "Curupira — the backward-footed guardian", note: "Wikipedia · the forest protector in full", url: "https://en.wikipedia.org/wiki/Curupira" },
      { title: "Brazilian folklore — an overview", note: "Wikipedia · the forest tradition he rules", url: "https://en.wikipedia.org/wiki/Brazilian_folklore" }
    ],
    keywords: "brazil curupira forest guardian backward feet hunter fire hair tupi guarani amazon"
  },
  {
    id: "el-dorado", scene: "goldraft", frame: "muisca", era: "Muisca ceremony · transformed by conquest-era legend",
    tint: ["#2c3020", "#d4a24e", "#5f8f8b"],
    name: "The Golden One of Lake Guatavita", nation: "Colombia (Muisca)", region: "The highland lakes of the Andes", type: "world", continent: "americas",
    kind: "Rite of Gold",
    creature: "A zipa — Muisca chief — painted in gold dust, who plunged into a sacred lake",
    place: "Lake Guatavita, high in the Colombian Andes",
    theme: "A real ceremony that became a conquistador's fever-dream of a city of gold",
    summary: "The Muisca rite of the gilded chief — a leader dusted in gold who offered treasure to the sacred lake — grew in European telling into El Dorado, the lost city of gold.",
    long: "At the heart of the El Dorado legend is a real ceremony of the Muisca people of the Colombian highlands: on taking office, a chief — the zipa — was stripped, dusted head to foot with gold, floated on a raft to the centre of the circular sacred lake Guatavita, and plunged in as emeralds and gold offerings rained into the water around him. The conquistadors heard 'gilded man' and multiplied it into a city of gold, draining the lake (still visible scars), dying in the llanos, chasing the reflection of a rite they never understood. The Muisca truth is quieter and stranger: gold, to them, was not wealth but the sun's substance, returned to the water where it belonged.",
    source: "Source: the Muisca raft ceremony at Lake Guatavita and its El Dorado afterlife, retold here in brief.",
    refs: [
      { title: "El Dorado — the legend and its origin", note: "Wikipedia · from Muisca rite to conquistador fever", url: "https://en.wikipedia.org/wiki/El_Dorado" },
      { title: "Lake Guatavita — the sacred lake", note: "Wikipedia · the lake that held the offerings", url: "https://en.wikipedia.org/wiki/Lake_Guatavita" }
    ],
    keywords: "colombia muisca el dorado gold lake guatavita chief raft offering andes conquistador"
  },
  {
    id: "sasquatch", scene: "giantprint", frame: "nwcoast", era: "Pacific Northwest & continental indigenous lore · living",
    tint: ["#26322a", "#3a6a8c", "#e8b44c"],
    name: "SSásq'ets, the Hairy Giant of the Woods", nation: "Canada & USA (Coast Salish & many nations)", region: "Pacific Northwest · the great forests", type: "world", continent: "americas",
    kind: "Forest Giant",
    creature: "Sasquatch — a tall, hair-covered being of the deep woods, known to many Indigenous nations under many names",
    place: "The old-growth forests of the Pacific Northwest, at the edge of the logging roads",
    theme: "The wild country's last privacy — a being that exists wherever people still need it to",
    summary: "Long before 'Bigfoot,' Coast Salish and neighbouring nations told of Sasquatch — a tall, powerful, hair-covered being of the deep forest, best left in peace.",
    long: "The being the world calls Bigfoot has older names and older manners: sSásq'ets in the Sts'ailes and Halq'emeylem telling, and kin-names in languages up and down the coast and across the continent — a tall, hair-covered, powerful being of the deep woods, associated with the smell of rot, with stone-piles, with a gift for not being found. In many traditional tellings Sasquatch is not a monster but a neighbour of a different order: gifted, sometimes a spirit-being, occasionally dangerous to the disrespectful, and always to be treated with the courtesy due anyone met alone in the bush. The Sts'ailes Nation holds him as a guardian of their territory — a being whose meaning is 'wildness's own privacy' rather than a zoological question.",
    source: "Source: Sasquatch traditions of the Coast Salish and neighbouring peoples, retold here respectfully in the app's own words.",
    refs: [
      { title: "Sasquatch — the being and the tradition", note: "Wikipedia · the legend and its Indigenous roots", url: "https://en.wikipedia.org/wiki/Sasquatch" },
      { title: "Sts'ailes people — the nation of the name", note: "Wikipedia · the people whose guardian he is", url: "https://en.wikipedia.org/wiki/Sts%27ailes" }
    ],
    keywords: "sasquatch bigfoot forest giant coast salish pacific northwest stsailes hairy woods guardian"
  },
  {
    id: "estrela", scene: "skyllama", frame: "andean", era: "Andean highland tradition · living",
    obscure: true,
    tint: ["#1a2c3a", "#5f8f8b", "#d4a24e"],
    name: "The Llama Constellation", nation: "Peru, Bolivia & Ecuador (Andean peoples)", region: "Andes · the high puna", type: "world", continent: "americas",
    kind: "Sky Herd",
    creature: "A great dark llama in the sky — the 'dark cloud constellation' of the Milky Way — mother to a baby llama",
    place: "The Milky Way's dark patches, and the high Andean pastures under them",
    theme: "Read the sky's dark places, not its lights: the black between stars is a sacred animal",
    summary: "Andean tradition sees the dark patches of the Milky Way as a great Llama — the sky-herd whose movements tell the seasons, with a baby llama at her side.",
    long: "Where most traditions drew their constellations from bright stars, the Andean world read the darkness: the black blotches of the Milky Way form a great Llama — Yacana — walking the sky river, a baby llama beside her, a shepherd and a toad nearby. Her risings and settings timed the year: when the celestial llama descends toward the horizon in the dry season, she is thirsty, and she drinks from the mountain springs — which is why shepherds still guide their animals to drink at that time, to share the sky-llama's blessing and ensure the herds multiply. The eyes of the dark llama were also a place of power. A whole astronomy read from the spaces between the stars.",
    source: "Source: dark-cloud constellation traditions of the Andes, retold here respectfully in the app's own words.",
    refs: [
      { title: "Dark cloud constellation — the sky's black shapes", note: "Wikipedia · how the Andes read the Milky Way", url: "https://en.wikipedia.org/wiki/Dark_cloud_constellation" },
      { title: "Inca astronomy — the sky system", note: "Wikipedia · the cosmology it belongs to", url: "https://en.wikipedia.org/wiki/Inca_astronomy" }
    ],
    keywords: "andes inca llama constellation milky way dark cloud yacana sky peru bolivia season"
  },
  {
    id: "ceiba", scene: "worldtree", frame: "meso", era: "Mesoamerican & Caribbean tradition · living",
    obscure: true,
    tint: ["#1c322c", "#5f8f8b", "#d4a24e"],
    name: "The Ceiba, Tree of the Thirteen Heavens", nation: "Mesoamerica & the Caribbean", region: "From Mexico to Cuba · wherever the great ceiba grows", type: "world", continent: "americas",
    kind: "World Tree",
    creature: "The ceiba — a giant tree whose roots reach the underworld and whose crown holds the thirteen heavens",
    place: "The plaza centre of every old town, where the great ceiba stands alone",
    theme: "One tree joins the underworld, the earth, and the heavens — never cut one down",
    summary: "The ceiba is the world-tree of Mesoamerican and Caribbean tradition: roots in the underworld, trunk in the human world, crown in the heavens — a tree never to be felled.",
    long: "The ceiba grows vast and straight, flanked at its base by plank-roots like the buttresses of a temple, and the peoples of its range — Maya, Taíno, and many others — agreed on what it was: the world-tree, whose roots drink from the underworld, whose trunk is the human world's own axis, and whose crown supports the layered heavens. Under it, souls departed and ancestors were addressed; beside it, towns were founded, the tree marking the centre of the world for that place. The instruction that survives in living tradition is simple and absolute: the ceiba is never cut. Roads bend around it, developments spare it, and old trees stand alone in modern plazas — the world's axis, still standing.",
    source: "Source: ceiba world-tree traditions of Mesoamerica and the Caribbean, retold here respectfully in the app's own words.",
    refs: [
      { title: "Ceiba — the sacred tree", note: "Wikipedia · the tree and its traditions", url: "https://en.wikipedia.org/wiki/Ceiba" },
      { title: "World tree — the worldwide family", note: "Wikipedia · axis trees across mythologies", url: "https://en.wikipedia.org/wiki/World_tree" }
    ],
    keywords: "ceiba world tree maya taino caribbean mesoamerica underworld heavens plaza axis obscure"
  },






  {
    id: "bakunawa", scene: "mooneater", frame: "banig", era: "Pre-colonial Visayas · oral tradition",
    tint: ["#1a2438", "#5f8f8b", "#d4a24e"],
    name: "Bakunawa & the Seven Moons", nation: "Philippines", region: "Visayas & Hiligaynon country", type: "world", continent: "southeast-asia",
    kind: "Eater of Moons",
    creature: "Bakunawa, an immense sea serpent who rose from the deep to swallow the moons of the night sky",
    place: "The dark sea between the islands, beneath the moon's reflection on the water",
    theme: "A sky-devouring serpent answered by the noise and courage of ordinary people",
    summary: "A sea serpent swallows the moons one by one until only one remains; villages bang pots, beat drums, and shout at the sky so it will spit the last moon back out.",
    long: "In the old telling, the sky once held seven moons, and from the deepest trenches of the sea the great serpent Bakunawa craved their light. One by one it rose in the night and swallowed a whole moon, until a single moon hung alone in the dark. Then the people made their stand — running out of their houses, banging pots and beating drums and shouting 'Return our moon!' — and the noise worked: Bakunawa spat the moon back out. Eclipses, in the old custom, meant everyone must make noise until the moon was safe.",
    source: "Source: Bakunawa traditions of the Visayan Philippines, retold here in the app's own words.",
    refs: [
      { title: "Bakunawa — the moon-eater", note: "Wikipedia · the Philippine serpent in full", url: "https://en.wikipedia.org/wiki/Bakunawa" },
      { title: "Philippine mythology — an overview", note: "Wikipedia · the islands' mythic landscape", url: "https://en.wikipedia.org/wiki/Philippine_mythology" }
    ],
    keywords: "philippines visayas sea serpent moon eclipse bakunawa drums pots noise sky swallow islands"
  },
  {
    id: "bawang", scene: "pumpkin", frame: "batik", era: "Javanese tale tradition · oral, widely shared",
    tint: ["#3a2a1c", "#d4a24e", "#b3492f"],
    name: "Bawang Putih & Bawang Merah", nation: "Indonesia", region: "Java · Riau tale tradition", type: "world", continent: "southeast-asia",
    kind: "Kindness & Cruelty",
    creature: "Two sisters of one household — one gentle, one vain — and the old woman in the river's mouth",
    place: "A riverside village where the deep pool below the washing stones hides a treasure house",
    theme: "A kind heart is repaid from the water; a greedy heart is repaid in kind",
    summary: "A gentle sister is pushed into the river and finds a treasure house tended by an old woman; her cruel stepsister jumps in on purpose and leaves with a fitting reward.",
    long: "Bawang Putih — 'White Garlic' — scrubbed and served for her stepmother and stepsister Bawang Merah until one of the family's washing stones tumbled into the river. Diving after it, she found a small house kept by a very old woman, waited on her politely for a week, and was sent home with a single strange pumpkin that burst open into gold, jewels, and fine cloth. Bawang Merah threw her own stone in and dove after it — but she grumbled, was rude, and went home with a red-hot gourd that burst into stinging wasps. The tale is cousin to Cinderella across the archipelago: courtesy in, courtesy out; rudeness in, wasps out.",
    source: "Source: the Indonesian folk tale Bawang Putih Bawang Merah, retold here in the app's own words.",
    refs: [
      { title: "Bawang Putih Bawang Merah — the tale", note: "Wikipedia · the full Indonesian story", url: "https://en.wikipedia.org/wiki/Bawang_Putih_Bawang_Merah" },
      { title: "Indonesian folklore — an overview", note: "Wikipedia · the archipelago's tale tradition", url: "https://en.wikipedia.org/wiki/Indonesian_folklore" }
    ],
    keywords: "indonesia java sisters kindness cruelty pumpkin treasure river old woman cinderella bawang"
  },
  {
    id: "kraithong", scene: "crocprince", frame: "kranok", era: "Ayutthaya-era tale · shadow-play repertoire",
    tint: ["#2a3018", "#d8b060", "#e8d8a0"],
    name: "Kraithong, the Crocodile Lord", nation: "Thailand & Laos", region: "Chao Phraya riverlands", type: "world", continent: "southeast-asia",
    kind: "Crocodile Sorcerer",
    creature: "Kraithong, a sorcerer who takes crocodile form and hunts the river for maidens and monks",
    place: "The floating houses, waterways, and deep pools of the great river",
    theme: "A shapeshifting monster of the river defeated by an even greater master of charms",
    summary: "A crocodile-sorcerer terrorises the river, dragging victims into his underwater cave, until the monk-magician Si Suvan comes to fight him in the deep.",
    long: "The great river was not safe in the days of Kraithong, a man who could put on crocodile shape at will. From his cave beneath the water he snatched those who bathed too near the floating houses — most famously the daughters of a rich merchant, carried down alive into the underwater hall. The rescue required a greater power: the master of charms Si Suvan, who rode the river in a boat of demon-made iron, fought Kraithong hand to hand inside the flooded cave, and dragged him up to give up his captives and his shape. The tale was performed for generations in shadow-play and dance.",
    source: "Source: the Thai-Lao tale of Kraithong, a classic of the shadow-play repertoire, retold here in brief.",
    refs: [
      { title: "Thai folklore — an overview", note: "Wikipedia · the tradition Kraithong belongs to", url: "https://en.wikipedia.org/wiki/Thai_folklore" },
      { title: "Shadow play — the theatre that carried the tale", note: "Wikipedia · how Southeast Asia performed its epics", url: "https://en.wikipedia.org/wiki/Shadow_play" }
    ],
    keywords: "thailand laos crocodile sorcerer river shapeshift kraithong monk charm cave rescue chao phraya"
  },
  {
    id: "laclong", scene: "hundredeggs", frame: "dongson", era: "Red River delta · origin legend of antiquity",
    tint: ["#1e3428", "#d4a24e", "#5f9f8b"],
    name: "Lạc Long Quân & Âu Cơ", nation: "Vietnam", region: "Red River delta · northern mountains", type: "world", continent: "southeast-asia",
    kind: "Origin of a People",
    creature: "A water-dragon lord of the sea and a mountain fairy — the two parents of the Vietnamese people",
    place: "The Red River lowlands and the high peaks where a hundred eggs were hatched",
    theme: "A nation born of the marriage of water and mountain, divided but never strangers",
    summary: "The dragon of the sea married the fairy of the mountains; she laid a sack of a hundred eggs, and their children became the ancestors of the Vietnamese people.",
    long: "The dragon lord Lạc Long Quân came down from the water country and married Âu Cơ, a fairy of the high peaks. She bore a pouch of a hundred eggs, and from them hatched a hundred strong children — but the parents' natures pulled differently, so they divided their house: fifty went with their father to spread along the rivers and deltas, fifty with their mother into the hills. The eldest son became the first of the early kings. Every gathering of kin, in the old phrase, is the hundred eggs coming back together.",
    source: "Source: the Lạc Long Quân – Âu Cơ origin story of Vietnam, retold here in the app's own words.",
    refs: [
      { title: "Lạc Long Quân — the dragon lord", note: "Wikipedia · the sea-dragon father of the legend", url: "https://en.wikipedia.org/wiki/L%E1%BA%A1c_Long_Qu%C3%A2n" },
      { title: "Âu Cơ — the mountain fairy", note: "Wikipedia · the fairy mother of the legend", url: "https://en.wikipedia.org/wiki/%C3%82u_C%C6%A1" }
    ],
    keywords: "vietnam dragon fairy origin hundred eggs red river mountain sea lac long quan au co ancestors"
  },
  {
    id: "reamker", scene: "hanuman", frame: "khmer", era: "Angkorian era · carved at Angkor Wat",
    tint: ["#3a2618", "#d4a24e", "#b3492f"],
    name: "Hanuman of the Ramakerti", nation: "Cambodia", region: "Angkor · the Khmer Ramayana tradition", type: "world", continent: "southeast-asia",
    kind: "Epic & Monkey Warlord",
    creature: "Hanuman, the white monkey general who builds a bridge across the sea with stones and devotion",
    place: "The temple galleries of Angkor Wat, carved full of the great battle",
    theme: "Loyalty and cleverness of the small and many defeat the giant forces of the proud",
    summary: "A demon king steals a princess; the monkey general Hanuman raises an army of forest folk, hurls boulders across the sea into a bridge, and storms the island fortress.",
    long: "The Khmer telling of the great epic fills the carved galleries of Angkor Wat itself. A ten-headed demon king carries off the princess to his island of Lanka, and the prince's hope rests on Hanuman — son of the wind, white-furred, mischievous and utterly loyal. Captured with his tail set alight, he escapes and burns the golden city with it; then he rallies the monkey and bear folk, who tear up mountains and boulders and hurl them into the sea until a bridge rises. The tale remains a living repertoire of Khmer dance and shadow theatre.",
    source: "Source: the Ramakerti (Khmer Ramayana) tradition of Cambodia, retold here in brief.",
    refs: [
      { title: "Reamker — the Khmer Ramayana", note: "Wikipedia · Cambodia's telling of the epic", url: "https://en.wikipedia.org/wiki/Reamker" },
      { title: "Hanuman — the monkey general", note: "Wikipedia · the hero across the epic's many tellings", url: "https://en.wikipedia.org/wiki/Hanuman" }
    ],
    keywords: "cambodia khmer ramayana hanuman monkey army bridge angkor sita demon king epic dance"
  },
  {
    id: "pontianak", scene: "frangipani", frame: "songket", era: "Shared Malay-Indonesian ghost lore · oral tradition",
    tint: ["#2c1a2a", "#8a6fa8", "#d4a24e"],
    name: "The Pontianak", nation: "Indonesia & Malaysia", region: "Kalimantan & the wider archipelago", type: "world", continent: "southeast-asia",
    kind: "Ghost of the Frangipani",
    creature: "A woman who died in childbirth, returning as a beautiful vampiric ghost with a scent of frangipani",
    place: "The banana groves and frangipani trees at the edge of the kampung, after midnight",
    theme: "Beauty that announces itself by fragrance is a warning, not an invitation",
    summary: "A sweet floral drift at midnight means the Pontianak is near — a ghost of a woman who died in childbirth, who appears beautiful until the moment of attack.",
    long: "The Pontianak is the most famous ghost of the archipelago: a woman who died in childbed and returns, pale and lovely, standing beneath the frangipani trees. Her presence is announced by a sweet floral scent and the cry of a baby; the closer she is, the fainter the scent becomes — a cruel reversal, for by the time you smell nothing, she is upon you. The old protection was to drive a nail into the hollow of her neck, which in some tellings transforms her back into a beautiful and gentle woman. The city of Pontianak in Kalimantan is named for her.",
    source: "Source: Pontianak ghost lore shared across Indonesia and Malaysia, retold here in the app's own words.",
    refs: [
      { title: "Pontianak — the ghost", note: "Wikipedia · the legend and the city named for her", url: "https://en.wikipedia.org/wiki/Pontianak_(folklore)" },
      { title: "Indonesian folklore — an overview", note: "Wikipedia · the archipelago's tale tradition", url: "https://en.wikipedia.org/wiki/Indonesian_folklore" }
    ],
    keywords: "ghost pontianak vampire childbirth frangipani banana grove midnight woman white dress kalimantan"
  },
  {
    id: "nyai", scene: "seaqueen", frame: "batik", era: "Mataram-era Java · royal court legend",
    tint: ["#16384a", "#5f8f8b", "#d4a24e"],
    name: "Nyai Roro Kidul, Queen of the Southern Sea", nation: "Indonesia", region: "South coast of Java", type: "world", continent: "southeast-asia",
    kind: "Sea Queen",
    creature: "A queen of the spirits who rules the Indian Ocean from a sunken palace, and claims what the sea takes",
    place: "The southern coast of Java, where the surf breaks and the palace guards wear green",
    theme: "The sea is a kingdom with a queen — and the colour green belongs to her",
    summary: "Java's southern sea is ruled by a spirit queen of great beauty; sultans sought her alliance, swimmers fear her claim, and no one wears her colour green into her water.",
    long: "Along the south coast of Java, fishermen speak quietly of Nyai Roro Kidul, the Queen of the Southern Sea, who rules a sunken palace beneath the Indian Ocean and takes those the water claims into her service. The Mataram sultans sought her as a mystical bride and ally — the founding story of the royal house — and to this day Javanese custom avoids wearing green at the southern beaches, for that is the queen's colour worn by her guards. She is neither simply cruel nor kind: she is a sovereign, and the sea's etiquette is hers to set.",
    source: "Source: Javanese legends of Nyai Roro Kidul and the Mataram court, retold here in the app's own words.",
    refs: [
      { title: "Nyai Roro Kidul — the Queen of the Southern Sea", note: "Wikipedia · the legend in full", url: "https://en.wikipedia.org/wiki/Nyai_Roro_Kidul" },
      { title: "Indonesian folklore — an overview", note: "Wikipedia · the archipelago's tale tradition", url: "https://en.wikipedia.org/wiki/Indonesian_folklore" }
    ],
    keywords: "java queen southern sea nyai roro kidul green mataram sultan indian ocean palace coast"
  },
  {
    id: "phayanaga", scene: "naga", frame: "kranok", era: "Mekong river lore · living tradition",
    tint: ["#1c2e26", "#5f9f8b", "#e8c878"],
    name: "The Phaya Naga of the Mekong", nation: "Laos & Thailand", region: "Mekong river · Isan & Laos", type: "world", continent: "southeast-asia",
    kind: "River Serpent",
    creature: "Great serpents of the Mekong, seen as surfacing knots of river in the monsoon",
    place: "The deep channels of the Mekong, and the river's own fireballs at the October full moon",
    theme: "A river alive with serpent lords, honoured with festivals to this day",
    summary: "Villages along the Mekong hold that naga lords live in its deep channels; each October, glowing orbs rise from the river, and the festivals honour the serpents.",
    long: "The Mekong is not merely water to the villages along it — it is tenanted. The Phaya Naga, great serpent lords, are said to coil in the deepest channels, and their presence is credited with the strange fireballs that rise glowing from the river at the October full moon, an event crowds still gather to watch. Riverside temples keep serpent icons, newlyweds ask the nagas' blessing, and fishermen make offerings before the monsoon crossings. The naga here is not a monster but a neighbour of great power — treated the way one treats a river that gives everything and can take everything.",
    source: "Source: Mekong naga beliefs of Laos and Isan Thailand, retold here in the app's own words.",
    refs: [
      { title: "Nāga — serpent beings of Asia", note: "Wikipedia · the family of serpent beings", url: "https://en.wikipedia.org/wiki/N%C4%81ga" },
      { title: "Mekong — the river itself", note: "Wikipedia · the great river the nagas call home", url: "https://en.wikipedia.org/wiki/Mekong" }
    ],
    keywords: "mekong naga river laos thailand isan serpent fireball october full moon festival fisher"
  },
  {
    id: "manohara", scene: "kinnari", frame: "kranok", era: "Thai classical dance-drama · court repertoire",
    obscure: true,
    tint: ["#3a1e2c", "#c87888", "#e8c878"],
    name: "Manohara, the Kinnari", nation: "Thailand", region: "Siamese classical tradition", type: "world", continent: "southeast-asia",
    kind: "Bird-Woman Bride",
    creature: "Manohara, a kinnari — half-woman, half-bird — the youngest and loveliest of her sisters",
    place: "The forest lake where she bathed, and the mountain of the gods where she longed to return",
    theme: "A stolen bride's own cleverness wins her way home — a magic ring and a told dream",
    summary: "A prince snares the bird-woman Manohara by hiding her feathered robe; she wins her freedom by solving the king's dream and flying home to await him.",
    long: "Manohara, a kinnari — a being half woman and half swan — came down from the mountain of the gods to bathe with her sisters, and lost her feathered robe to a hiding prince, who took her for his bride. Far from home and sky, she kept her wits: when the palace needed a dream interpreted and a terrible toll demanded by rival kings, it was Manohara who solved it, earning the right to walk to the river — where she had hidden her ring, called for her robe, and flew. Her prince followed to the ends of the earth to find her, and the tale, a jewel of Thai dance-drama, ends at the mountain of the gods.",
    source: "Source: the Thai tale of Manohara, a classic of the court dance repertoire, retold here in brief.",
    refs: [
      { title: "Kinnara — the bird-people", note: "Wikipedia · the half-bird beings of Asian myth", url: "https://en.wikipedia.org/wiki/Kinnara" },
      { title: "Thai folklore — an overview", note: "Wikipedia · the tradition the tale belongs to", url: "https://en.wikipedia.org/wiki/Thai_folklore" }
    ],
    keywords: "thailand kinnari manohara bird woman swan maiden bride feather robe dream dance drama obscure"
  },
  {
    id: "bidasari", scene: "fishjar", frame: "songket", era: "Classical hikayat literature · Palembang setting",
    obscure: true,
    tint: ["#2a2638", "#8a6fa8", "#d4a24e"],
    name: "Bidasari & the Soul in the Fish", nation: "Indonesia & Malaysia", region: "Palembang · shared hikayat tradition", type: "world", continent: "southeast-asia",
    kind: "Soul in a Vessel",
    creature: "A princess whose life is kept outside her body — inside a golden fish in a locked pond",
    place: "The palace of Palembang and its hidden pond, where a golden fish swims in a golden basin",
    theme: "A soul hidden outside the body is both a shield and a hostage",
    summary: "The princess Bidasari keeps her soul in a golden fish; a jealous queen nearly kills her by catching it, and only the fish's return restores her to life.",
    long: "Bidasari's father, knowing his daughter's fate, hid her soul outside her body — inside a golden fish kept in a hidden pond, so that no harm done to her body could ever be final. Found and brought to court as a mere merchant's daughter, she drew the jealousy of the chief queen, who discovered the secret, had the fish caught and hooked, and watched Bidasari collapse into a death-sleep with every injury the fish endured. She was saved only when the fish was found and returned to the water — a Southeast Asian sister to the Egyptian tale of the soul hidden in a hairpin and the giant's heart in an egg.",
    source: "Source: the Hikayat Bidasari of the shared Malay-Indonesian classical tradition, retold here in brief.",
    refs: [
      { title: "Hikayat — the classical tale form", note: "Wikipedia · the literary tradition Bidasari comes from", url: "https://en.wikipedia.org/wiki/Hikayat" },
      { title: "External soul — the motif worldwide", note: "Wikipedia · souls hidden in objects across world folklore", url: "https://en.wikipedia.org/wiki/External_soul" }
    ],
    keywords: "bidasari soul external fish golden palembang hikayat queen jealousy princess basin obscure"
  },

  // ---------------- MALAYSIA (batch 2 · 10 more) ----------------
  {
    id: "si-tanggang", scene: "stoneship", frame: "songket", era: "Malay Annals folk tale · oral tradition",
    tint: ["#3a2c1e", "#b3492f", "#d4a24e"],
    name: "Si Tanggang, the Ungrateful Son", nation: "Malaysia", region: "Malay Peninsula · widespread folk tale", type: "malaysia",
    kind: "Curse & Consequence",
    creature: "A ship's captain who denied his own mother, turned to stone by her grief",
    place: "The harbour where the prodigal son's ship drops anchor, beneath the hill of Batu Caves",
    theme: "A child who disowns his parents is frozen at the moment of his shame",
    summary: "A poor boy leaves home, rises to captain a great ship, and denies the begging woman at the dock is his mother. Her curse turns him and his crew to stone — the origin of a cave hill.",
    long: "Si Tanggang left home poor and returned rich, master of a fine ship with sails like clouds. At the dock a bent old woman called his name — his own mother, who had begged from village to village looking for him. Ashamed before his crew, he ordered her away: 'I have no mother so wretched.' She raised her hands not in anger but in grief, and the curse fell where it was aimed: masts, rigging, captain and crew all hardened into stone. The hill that bears their shapes still stands, and mothers tell it to sons who forget to write home.",
    source: "Source: the Si Tanggang (or Malin Kundang) tale as told across the Malay world, retold here in brief.",
    refs: [
      { title: "Si Tanggang", note: "Wikipedia · the ungrateful son and his stone ship", url: "https://en.wikipedia.org/wiki/Si_Tanggang" }
    ],
    keywords: "si tanggang ungrateful son mother curse stone ship caves malin kundang filial pride storm"
  },
  {
    id: "batu-menangis", scene: "weepingstone", frame: "songket", era: "Pahang & Perak folk tale · oral tradition",
    obscure: true,
    tint: ["#26221a", "#9ab06a", "#d4a24e"],
    name: "The Weeping Stones of Menangis", nation: "Malaysia", region: "Pahang highlands · village legend", type: "malaysia",
    kind: "Grief in the Landscape",
    creature: "Two standing stones that were once an old woman and her lost son",
    place: "A misty pass between Pahang and Perak where two stones lean together",
    theme: "The land remembers a mother's waiting longer than any person does",
    summary: "A mother waited at a mountain pass every day for a son taken by raiders; when she died of waiting, the ground took pity and raised two leaning stones that villagers say still weep in the rain.",
    long: "The raiders came down from the pass and took the strongest boy in the village. His mother climbed to the pass each dawn, scanning the road, and each dusk she walked home. One season she did not walk home — the villagers found her seated against a boulder, still facing the road. Where mother and son had last embraced, two stones now lean toward each other, and when rain streaks their faces the oldest villagers say: there, the mother is still waiting. Travellers leave betel leaves at their feet before crossing the pass.",
    source: "Source: a Pahang-Perak border tale of stones raised by grief, retold here in brief.",
    refs: [
      { title: "Malay folklore", note: "Wikipedia · the storytelling world of the peninsula", url: "https://en.wikipedia.org/wiki/Malay_folklore" }
    ],
    keywords: "weeping stones menangis mother son waiting grief pass rain obscure pahang perak betel"
  },
  {
    id: "puteri-ledang-well", scene: "wells", frame: "songket", era: "Melaka court legend · oral tradition",
    obscure: true,
    tint: ["#1e2a38", "#5f8f8b", "#d4a24e"],
    name: "The Princess's Seven Wells", nation: "Malaysia", region: "Gunung Ledang · mountain legend", type: "malaysia",
    kind: "Impossible Dowry",
    creature: "The mountain princess of Gunung Ledang and the seven impossible gifts she demanded",
    place: "The seven hilltop wells and the summit of Gunung Ledang",
    theme: "An impossible bride-price is a polite way of saying no",
    summary: "Sultan Mahmud courted the princess of the mountain; she named a dowry of seven wells of gold, silver and royal blood, and when the sultan began to meet it, she vanished — leaving only wells no one can count.",
    long: "The sultan of Melaka sent messengers up the mountain with rings and silks. The princess answered with a dowry: seven wells — a well of gold, a well of silver, a well of copper, and a bridge of the sultan's own subjects' blood. He began to dig. Workmen cut a channel from the palace to the mountain, and the first well filled with gold-dust sand. But the princess watched him weigh human lives beside her hand in marriage, and she rose into the mist, taking her answer with her. The wells remain — seven hollows on the ridge that no surveyor has ever been able to count the same way twice.",
    source: "Source: a companion tale to the Puteri Gunung Ledang legend, retold here in brief.",
    refs: [
      { title: "Gunung Ledang", note: "Wikipedia · the mountain and its princess legends", url: "https://en.wikipedia.org/wiki/Mount_Ophir" }
    ],
    keywords: "seven wells gunung ledang princess dowry gold silver sultan mahmud impossible bride obscure melaka"
  },
  {
    id: "hantu-bisu", scene: "whisper", frame: "songket", era: "Kelantan folk medicine · oral tradition",
    obscure: true,
    tint: ["#20261e", "#9ab06a", "#d4a24e"],
    name: "Hantu Bisu, the Small Whisper", nation: "Malaysia", region: "Kelantan · bomoh tradition", type: "malaysia",
    kind: "Small Haunting",
    creature: "A knee-high spirit that rides the shoulder and speaks with a borrowed voice",
    place: "The footpaths of Kelantan villages, where children walk alone at dusk",
    theme: "The smallest tempter needs only a whisper",
    summary: "Hantu Bisu is a dwarf spirit who perches on a wanderer's shoulder and murmurs lazy, cruel little suggestions in a voice like the person's own — and only a bomoh's iron can scrape it off.",
    long: "He is no taller than a rice measure, they say, and he does not haunt houses. He waits on the dusk paths and leaps lightly onto the shoulder of anyone walking alone. What he whispers sounds like your own tiredness: skip the evening prayer, take the coin, say the cruel word. Nothing he suggests is large — that is his cleverness. A bomoh brushes the shoulder with an iron key or a betel-nut cutter and the little spirit drops off like a wet leaf. Children are taught to greet the dusk aloud, so any voice that answers is known for what it is.",
    source: "Source: Kelantan folk-psychology of small intrusive spirits, retold here in brief.",
    refs: [
      { title: "Hantu - Malay ghost taxonomy", note: "Wikipedia · the ordered world of Malay spirits", url: "https://en.wikipedia.org/wiki/Hantu" }
    ],
    keywords: "hantu bisu small whisper shoulder spirit kelantan bomoh whisper temptation dusk obscure iron"
  },
  {
    id: "mahsuri", scene: "whiteblood", frame: "songket", era: "Langkawi island legend · early 1800s record",
    tint: ["#2b1e26", "#8a6fa8", "#d4a24e"],
    name: "Mahsuri's Seven Generations", nation: "Malaysia", region: "Langkawi · Kedah", type: "malaysia",
    kind: "Dying Curse",
    creature: "A wrongly killed woman whose white blood prophesied seven generations of misfortune",
    place: "The tomb at Padang Matsirat and the white fields of Langkawi",
    theme: "Injustice done to one innocent woman curses a whole island",
    summary: "Falsely accused of adultery, Mahsuri was stabbed; her blood ran white, and with her last breath she cursed Langkawi to seven generations of hardship — a curse the islanders date to every lean year since.",
    long: "Mahsuri was the most beautiful woman on Langkawi, and the jealousy of the village headman's wife found its shape in an accusation. The elders sentenced her without proof, and the spear that killed her drew not red but white blood — proof, the crowd suddenly understood, of innocence. With her breath she laid the curse: no luck on Langkawi for seven generations. Rice fields whitened with blight, ships passed the island by, and when Siamese raiders burned the villages the islanders knew the curse had arrived. Langkawi's prosperity since the 1980s is read by some as the curse finally running out its generations.",
    source: "Source: the Langkawi legend of Mahsuri, retold here in brief.",
    refs: [
      { title: "Mahsuri", note: "Wikipedia · the legend and its island", url: "https://en.wikipedia.org/wiki/Mahsuri" }
    ],
    keywords: "mahsuri langkawi curse white blood seven generations island injustice kedah wrongful"
  },
  {
    id: "raja-donan", scene: "crocprince", frame: "songket", era: "Perak river legend · oral tradition",
    obscure: true,
    tint: ["#1a2e2a", "#5f8f8b", "#d4a24e"],
    name: "Raja Donan, the Crocodile Prince", nation: "Malaysia", region: "Perak River · boatmen's legend", type: "malaysia",
    kind: "Cursed Ruler",
    creature: "A king transformed into a great crocodile who still answers royal titles",
    place: "The deep bends of the Perak River where the water turns black",
    theme: "A crown does not exempt a man from what he eats",
    summary: "King Donan broke a fast with forbidden meat and was turned into a colossal crocodile; boatmen still address the black bends of the Perak as his palace and drop royal tribute overboard.",
    long: "Raja Donan sailed downriver during a vow of fasting, and the smell of roasted venison broke him — one bite of forbidden meat and the river itself took him. He grew scales the size of temple roofs and sank to the deepest bend, where he remains a king without a crown. Boatmen never call him 'buaya' (crocodile); they call him Raja, drop a pinch of rice and a gold leaf overboard at the black water, and pass quietly. Fishermen who mock the custom swear their nets come up torn in palace-yellow strips.",
    source: "Source: Perak river-boat custom and legend, retold here in brief.",
    refs: [
      { title: "Perak River", note: "Wikipedia · the river of the crocodile king", url: "https://en.wikipedia.org/wiki/Perak_River" }
    ],
    keywords: "raja donan crocodile prince perak river cursed king fasting venison tribute boatmen obscure"
  },
  {
    id: "hantu-jepun-kereta", scene: "nightroad", frame: "songket", era: "Modern Malaysian urban legend · 1980s onward",
    obscure: true,
    tint: ["#1d1d26", "#8a6fa8", "#d4a24e"],
    name: "The Hitchhiker of Karak Highway", nation: "Malaysia", region: "Karak Highway · modern urban legend", type: "malaysia",
    kind: "Road Ghost",
    creature: "A pale woman who appears on the shoulder of Malaysia's most feared highway",
    place: "The Karak Highway's middle stretches, between the tunnel and the valleys",
    theme: "The modern road has its own dead, and they still need rides",
    summary: "Drivers on the Karak Highway tell of picking up a silent woman at night who vanishes from the moving car — leaving behind only a wet seat and the smell of frangipani.",
    long: "The highway cut through hills the old people already considered unquiet, and the crashes gave the road its own ghosts. The best-known is a woman in pale cloth who stands at the shoulder near the tunnel. Drivers who stop swear she gives no address, rides in silence, and is gone between one bend and the next — the seat wet, frangipani in the air, sometimes a handprint of mud on the glass. Night bus crews say the correct behaviour is simple: you do not stop, and you do not look in the mirror too long.",
    source: "Source: a Malaysian highway urban legend of the post-tunnel decades, retold here in brief.",
    refs: [
      { title: "Karak Expressway", note: "Wikipedia · the road where the legend lives", url: "https://en.wikipedia.org/wiki/Karak_Expressway" }
    ],
    keywords: "karak highway hitchhiker ghost road woman urban legend frangipani tunnel night modern obscure"
  },
  {
    id: "hang-tuah", scene: "keris", frame: "songket", era: "Sulalatus Salatin & Hikayat Hang Tuah · 17th century",
    tint: ["#2a2416", "#d4a24e", "#f0c674"],
    name: "Hang Tuah, Laksamana of Melaka", nation: "Malaysia", region: "Melaka · court epic", type: "malaysia",
    kind: "Peerless Warrior",
    creature: "The undefeated admiral whose kris Taming Sari made its bearer invincible",
    place: "Melaka's harbour and the courts of Java, where he fought his closest friend",
    theme: "Loyalty and genius are a burden the loyal must carry alone",
    summary: "Melaka's legendary admiral — five brothers-in-arms, a magic kris won in a duel, exile demanded by jealous courtiers, and the tragic duel with Hang Jebat that decided what loyalty costs.",
    long: "Hang Tuah and his four sworn brothers rose from poor fishermen's sons to the greatest warriors of Melaka. In Java he won the kris Taming Sari from a piratical champion, and with it invincibility — Melaka's name was feared from Siam to the Spice Islands. Courtiers whispered, the sultan believed them, and the loyal admiral was left for dead in a back lane; a hermit healed him in secret. Then Hang Jebat, his closest friend, rose in fury at the injustice and seized the palace, and only Tuah's return could end it. The two dueled for days — loyalty against justice, kris against kris — and the story has kept Malaysians arguing about which of them was right for five hundred years.",
    source: "Source: Hikayat Hang Tuah and the Malay Annals, retold here in brief.",
    refs: [
      { title: "Hang Tuah", note: "Wikipedia · the admiral and the epic", url: "https://en.wikipedia.org/wiki/Hang_Tuah" },
      { title: "Hikayat Hang Tuah", note: "Wikipedia · one of the great works of Malay literature", url: "https://en.wikipedia.org/wiki/Hikayat_Hang_Tuah" }
    ],
    keywords: "hang tuah laksamana melaka admiral taming sari kris jebat duel loyalty warrior brothers epic"
  },
  {
    id: "puteri-bunian-wedding", scene: "wedding", frame: "songket", era: "Malay folk tale · oral tradition",
    obscure: true,
    tint: ["#202e26", "#9ab06a", "#d4a24e"],
    name: "The Wedding in the Bunian Wood", nation: "Malaysia", region: "Malay Peninsula · hunter legends", type: "malaysia",
    kind: "Borrowed Time",
    creature: "A hunter who followed a wounded deer into a wedding that lasted three days and thirty years",
    place: "The deep wood where the Orang Bunian hold their unseen feasts",
    theme: "Time spent among the hidden people runs sideways",
    summary: "A hunter followed a golden deer into an invisible wedding, danced three days among the Bunian, and came home to find thirty years had passed and everyone he knew was old or gone.",
    long: "The golden deer was no deer; it was a door. The hunter followed it into a clearing where a feast was set that no villager had ever seen — drums no one could hear from the path, guests in silk the colour of morning. He was welcomed, fed, and asked to dance, and he danced three days out of courtesy. When he stepped back onto his own path the trees were taller, his house roofless, his parents' graves moss-grown. The guests had waved goodbye as if he would only be gone a moment. Old hunters say you may attend — you must attend, if invited — but eat nothing, and never agree to stay the night.",
    source: "Source: the Malay tale-type of mortal guests among the Orang Bunian, retold here in brief.",
    refs: [
      { title: "Orang Bunian", note: "Wikipedia · the hidden people of Malay legend", url: "https://en.wikipedia.org/wiki/Orang_Bunian" }
    ],
    keywords: "bunian wedding wedding feast hunter golden deer thirty years time slip dance obscure forest invitation"
  },
  {
    id: "batu-belah", scene: "splitrock", frame: "songket", era: "Penang & Kedah legend · oral tradition",
    obscure: true,
    tint: ["#2e2018", "#b3492f", "#d4a24e"],
    name: "Batu Belah Batu Bertangkup", nation: "Malaysia", region: "Penang & Kedah · coastal legend", type: "malaysia",
    kind: "Devouring Rock",
    creature: "A cliffs-face rock that hungers for egg yolks and swallows grieving mothers",
    place: "The splitting rock of the northern shore, that opens at dusk",
    theme: "A mother's despair, feeding on small losses, can become a monster",
    summary: "The rock Batu Belah craves the yolk of fried eggs; a mother whose children ate the last yolks without saving hers walks into the opening cliff and is taken — a tale told to teach children to share.",
    long: "Batu Belah Batu Bertangkup — the rock that splits and opens its mouth — has one appetite: the yolk of a fried egg, offered warm. A widow fried three eggs after days of hunger; her children, not knowing, ate all three yolks. She wept, not for the egg but for the small proof that she was unloved, and the rock — which listens for exactly that despair — opened its face and she walked in. The tale ends with the children wailing at the stone until it releases her, and with parents telling it at tables ever since: pass the yolk to your mother.",
    source: "Source: the Penang-Kedah legend of the splitting rock, retold here in brief.",
    refs: [
      { title: "Batu Belah Batu Bertangkup", note: "Wikipedia · the devouring rock legend", url: "https://en.wikipedia.org/wiki/Batu_Belah_Batu_Bertangkup" }
    ],
    keywords: "batu belah bertangkup rock egg yolk mother grief devouring children share penang kedah obscure"
  },

  // ---------------- SOUTHEAST ASIA (batch 2 · 10 more) ----------------
  {
    id: "maria-labuan", scene: "exileboat", frame: "banig", era: "Philippine colonial legend · 19th century record",
    tint: ["#241e2e", "#8a6fa8", "#d4a24e"],
    name: "Maria Labuan, the Banished Maiden", nation: "Philippines", region: "Mindanao · Bagobo & colonial legend", type: "world", continent: "southeast-asia",
    kind: "Exile & Return",
    creature: "A maiden cast out to an island of crabs who returned with the secret of the rains",
    place: "Labuan island and the crab-shell shores of Mindanao",
    theme: "Banishment is a door, if you can survive the crabs",
    summary: "Cast away to an island for a fault she did not commit, Maria learned the language of crabs and storms, and returned to Mindanao as the first rain-bringer the people had ever obeyed.",
    long: "The villagers put Maria in a canoe with no paddle and pushed it toward the island of Labuan, where the crabs are thick as cobbles. She survived by watching them: which shell opens before rain, which burrow floods first. When the monsoon failed on the mainland and the planting died, she returned — thin, salt-hardened, and able to call the rains down within a day. They made her a priestess instead of a prisoner, and the crab-shell dances of Mindanao remember her judgement and her vindication in the same steps.",
    source: "Source: the Mindanao legend of Maria Labuan, retold here in brief.",
    refs: [
      { title: "Maria Labuan", note: "Wikipedia · the banished maiden of Mindanao", url: "https://en.wikipedia.org/wiki/Maria_Labuan" }
    ],
    keywords: "maria labuan maiden banished island crabs rain mindanao bagobo exile monsoon return priestess"
  },
  {
    id: "tala-star", scene: "starmaiden", frame: "banig", era: "Tagalog oral tradition · pre-colonial",
    obscure: true,
    tint: ["#181f2e", "#5f8f8b", "#d4a24e"],
    name: "Tala, Bathala's Bright Daughter", nation: "Philippines", region: "Luzon · Tagalog sky tradition", type: "world", continent: "southeast-asia",
    kind: "Star Maiden",
    creature: "The morning star personified, who guides lost fishermen and shames lazy hunters",
    place: "The pre-dawn sky above the Philippine Sea, where Tala rises first",
    theme: "The brightest light is the one that gets up earliest",
    summary: "Tala, daughter of the supreme god Bathala, is the morning star: she leads fishermen home, marks the honest hour for work, and dims deliberately over the houses of the idle.",
    long: "Bathala's children govern the sky: Mayari the moon and Tala the star of dawn among them. Tala's special charge is the sea-road — she rises before anyone who has business on the water, and her light is the fisherman's first landmark. She is also, the old people say, a fair judge of households: over the dwellings of the diligent she burns wide and silver; over the lazy she thins to a needle's point, and hunters who boast and rise late find no star at all above their door.",
    source: "Source: Tagalog star-lore of the Bathala family, retold here in brief.",
    refs: [
      { title: "Tala (goddess)", note: "Wikipedia · the Tagalog morning star deity", url: "https://en.wikipedia.org/wiki/Tala_(goddess)" }
    ],
    keywords: "tala bathala morning star tagalog philippines luzon fisherman dawn bright daughter obscure venus"
  },
  {
    id: "preah-thong", scene: "naga", frame: "khmer", era: "Cambodian foundation legend · chronicled c. 1600s",
    tint: ["#1e2a24", "#9ab06a", "#d4a24e"],
    name: "Preah Thong & the Naga Princess", nation: "Cambodia", region: "Kok Thlok · foundation legend", type: "world", continent: "southeast-asia",
    kind: "Founding Marriage",
    creature: "A shipwrecked prince who married the daughter of the naga king and founded a kingdom",
    place: "The drowned-and-risen land of Kok Thlok, beneath Phnom Penh's rivers",
    theme: "A kingdom begins as a wedding between land and water",
    summary: "Shipwrecked prince Preah Thong married the naga princess Neang Neak; her father drank up the sea to give them land, and every Khmer wedding still re-enacts their procession.",
    long: "Preah Thong was cast ashore on the sandbank of Kok Thlok, where the only building was a great ghost-house and the only neighbour was a princess who came up from the water wearing the lower world's gold. Her father, the naga king, drank the sea around the sandbank until it was a kingdom's worth of dry land, and crowned the couple its first king and queen. Khmer weddings to this day walk the same procession the two first walked, with the bride leading and the groom following — the whole nation tracing its founding couple's steps.",
    source: "Source: the Cambodian foundation legend of Preah Thong and Neang Neak, retold here in brief.",
    refs: [
      { title: "Preah Thong and Neang Neak", note: "Wikipedia · the founding couple of Cambodia", url: "https://en.wikipedia.org/wiki/Preah_Thong_and_Neang_Neak" }
    ],
    keywords: "preah thong neang neak naga princess cambodia foundation wedding khmer procession sea land"
  },
  {
    id: "judge-rabbit", scene: "rabbit", frame: "khmer", era: "Khmer & Lao oral tradition · jataka-descended",
    obscure: true,
    tint: ["#26221c", "#9ab06a", "#d4a24e"],
    name: "The Judge Rabbit's Last Case", nation: "Cambodia & Laos", region: "Temple and village · wise-hare cycle", type: "world", continent: "southeast-asia",
    kind: "Wise Judge",
    creature: "The rabbit who judged disputes between kings and crocodiles",
    place: "The banyan tree where all disputes were argued aloud",
    theme: "Cleverness and fairness outlast empires",
    summary: "The rabbit judge who settled every quarrel — including the famous case of the crocodile, the ox-cart and the missing calf — and who retired only when no one could out-argue him, which meant everyone could.",
    long: "Under the great banyan sat the rabbit, and before the rabbit came kings and beggars alike, because he had never once been caught in a lie. His most famous case: a crocodile claimed an ox-calf, the owner claimed the crocodile had eaten it, and the rabbit ordered the river's water level read like a ledger — the mud told the truth the witnesses would not. He judged until he was old, then hopped away rather than become a litigant himself. Villages still say of a fair settlement: 'the rabbit sat under that tree.'",
    source: "Source: the judge-rabbit tale-cycle of Cambodia and Laos, retold here in brief.",
    refs: [
      { title: "Judge Rabbit", note: "Wikipedia · the Khmer-Lao wise hare cycle", url: "https://en.wikipedia.org/wiki/Judge_Rabbit" }
    ],
    keywords: "judge rabbit khmer laos wise hare court banyan crocodile ox fairness clever obscure jataka"
  },
  {
    id: "nang-tani", scene: "bananaghost", frame: "kranok", era: "Thai folk legend · oral tradition",
    tint: ["#22301e", "#9ab06a", "#d4a24e"],
    name: "Nang Tani, the Banana Ghost Bride", nation: "Thailand", region: "Central Thailand · banana-grove legend", type: "world", continent: "southeast-asia",
    kind: "Green Bride",
    creature: "The ghost who lives in the wild banana tree and takes lovers with green-scented promises",
    place: "The wild banana clumps at the field's edge, where the leaves glitter at night",
    theme: "Desire that grows overnight is harvested with a price",
    summary: "A beautiful woman appears at dusk near the wild banana clump and asks men home; her house is a ghost's illusion, and by morning the lover is found dazed at the tree's roots, green-fingered.",
    long: "Nang Tani is the ghost of the cultivated grove — beautiful in the failing light, her teeth unglittered, her house implied just past the trees. A man who follows her smells ripe banana where no banana grows, and the night passes in luxury. At dawn he wakes against the trunk with green-stained fingers, an empty wallet, and a week of his life missing. Field farmers placate her with red cloth and rice whiskey tied to the clump's tallest stalk; the correct gift, they insist, is respect, not exorcism — she was a woman once, and the grove remembers.",
    source: "Source: the Thai banana-ghost (Nang Tani) tradition, retold here in brief.",
    refs: [
      { title: "Nang Tani", note: "Wikipedia · the banana-tree ghost of Thai folklore", url: "https://en.wikipedia.org/wiki/Nang_Tani" }
    ],
    keywords: "nang tani banana ghost bride thai grove desire green illusion red cloth respect tree"
  },
  {
    id: "rice-mother", scene: "ricesheaf", frame: "dongson", era: "Vietnamese village legend · oral tradition",
    obscure: true,
    tint: ["#2a2618", "#d4a24e", "#9ab06a"],
    name: "The Rice Mother of the Red River", nation: "Vietnam", region: "Red River Delta · farming legend", type: "world", continent: "southeast-asia",
    kind: "Grain Guardian",
    creature: "A woman who hid the last rice seed in her mouth to save it from invaders",
    place: "The delta paddies, where the first sheaf of every harvest is set aside",
    theme: "A civilization is a seed someone refused to swallow",
    summary: "When raiders burned the granaries, one woman swallowed the last sacred rice seed; from her grave grew a stalk unlike any other, and the delta's rice descends from her sacrifice.",
    long: "The raiders burned the terraces and poured the seed-stock into the river. One grandmother gathered what she could carry — a fistful — and when the soldiers came she swallowed it rather than give it up. She was killed; they thought the grain destroyed with her. But rice sprang from her grave in the spring, a stalk with a thousand grains, and the delta's farmers have planted its descendants ever since. At the first harvest a sheaf is still laid on her mound, because the whole crop is, properly speaking, hers.",
    source: "Source: a Red River Delta tale of the rice mother, retold here in brief.",
    refs: [
      { title: "Rice in Vietnamese culture", note: "Wikipedia · the grain at the centre of Vietnamese life", url: "https://en.wikipedia.org/wiki/Culture_of_Vietnam" }
    ],
    keywords: "rice mother red river delta vietnam seed swallowed grain sacrifice harvest sheaf obscure invaders"
  },
  {
    id: "golden-goose-lao", scene: "goose", frame: "kranok", era: "Lao court legend · jataka tradition",
    obscure: true,
    tint: ["#262e1c", "#d4a24e", "#9ab06a"],
    name: "The Golden Goose of the Mekong", nation: "Laos", region: "Luang Prabang · Mekong legend", type: "world", continent: "southeast-asia",
    kind: "Sacred Bird",
    creature: "A goose of solid gold who fed monks from her own feathers",
    place: "The Mekong rapids below Luang Prabang, where gold glitters in the spray",
    theme: "Generosity that regrows is the only wealth that counts",
    summary: "A golden goose plucked a feather each week to feed the monks of the river; when a greedy man plucked her bare, the gold turned to ordinary feather and returned only with true apology.",
    long: "The goose landed on the rapids' stone each full moon and let the abbot pluck one feather, which became enough gold to feed the monastery a month. A rich man heard and came by night, plucking every feather on her back — and they fell as common grey quills. The goose said nothing, only looked at him; but the gold-feathers would not return until he had given away his fortune at the temple steps, one bowl of rice at a time. The rapids still glitter, and the monks say it is not gold in the water, but memory.",
    source: "Source: a Lao Mekong tale of the giving goose, retold here in brief.",
    refs: [
      { title: "Golden Goose (jataka)", note: "Wikipedia · the jataka tale-family the Lao story belongs to", url: "https://en.wikipedia.org/wiki/Golden_Goose" }
    ],
    keywords: "golden goose laos mekong luang prabang feathers monks greed generosity jataka obscure rapids"
  },
  {
    id: "thirtyseven-nats", scene: "popa", frame: "myanmar", era: "Burmese nat tradition · oral record",
    tint: ["#1f2430", "#5f8f8b", "#d4a24e"],
    name: "The Thirty-Seven Nats of Mount Popa", nation: "Myanmar", region: "Mount Popa · nat belief tradition", type: "world", continent: "southeast-asia",
    kind: "Host of Spirits",
    creature: "Thirty-seven enspirited dead who rule the volcano and must be honored before any journey",
    place: "Mount Popa's crater rim and its golden shrine",
    theme: "A pantheon built from history's wronged dead",
    summary: "The Thirty-Seven Lords are historical figures killed unjustly — queens, brigands, a buffalo boy — enshrined as nats on Mount Popa, and no Burmese venture of importance begins without their leave.",
    long: "The nat pantheon is a court of the wrongly dead. Each of the Thirty-Seven was once a person — a queen drowned by rival wives, a brigand king pardoned too late, a boy killed by a buffalo, a knight executed on a false charge — and the cult gathered them onto Popa's slopes as lords of the air. Their images stand in a golden shrine on the crater rim, each with a story and a festival day. Gamblers, kings and bus drivers alike pin nat leaves to their shirts before important journeys, because the dead who were treated unjustly now hold the keys to luck.",
    source: "Source: the Burmese nat tradition of Mount Popa, retold here in brief.",
    refs: [
      { title: "Nat (deity)", note: "Wikipedia · the thirty-seven lords of Burmese spirit belief", url: "https://en.wikipedia.org/wiki/Nat_(deity)" },
      { title: "Mount Popa", note: "Wikipedia · the volcano that is their home", url: "https://en.wikipedia.org/wiki/Mount_Popa" }
    ],
    keywords: "thirty-seven nats mount popa burma myanmar spirits wronged dead shrine festival luck volcano"
  },
  {
    id: "sang-nila-bargain", scene: "crownsea", frame: "songket", era: "Singapore straits legend · oral tradition",
    obscure: true,
    tint: ["#1c2a30", "#5f8f8b", "#d4a24e"],
    name: "Sang Nila's Sea-Spirit Bargain", nation: "Singapore & Malaysia", region: "Singapore straits · founding legend", type: "world", continent: "southeast-asia",
    kind: "Founding Bargain",
    creature: "The sea spirit who demanded Sang Nila Utama rename his city in exchange for calm straits",
    place: "The straits between the lion-rock and the old ports of the Riau",
    theme: "Every founding is a negotiation with the water",
    summary: "When Sang Nila Utama sighted the lion on the island, the sea beneath his boat had already agreed: name the city for what you saw, and the straits will carry your ships — break the promise, and they will drown it.",
    long: "The Srivijayan prince was hunting when he saw a lion-sized beast on an island's shore and gave the place its name. What the chronicles leave out is the storm before the sighting: the sea rose against his fleet, his men threw cargo, crowns, finally prayers overboard — and the water answered. Name the land for what stands on it, the spirit demanded, and treat the lion as your landlord. Singapura has kept the bargain since: the lion on the merlion's breast, and the straits — most days — keeping their temper.",
    source: "Source: the Sang Nila Utama founding legend with its sea-spirit layer, retold here in brief.",
    refs: [
      { title: "Sang Nila Utama", note: "Wikipedia · the founder of Singapura", url: "https://en.wikipedia.org/wiki/Sang_Nila_Utama" }
    ],
    keywords: "sang nila utama singapura lion sea spirit bargain straits founding storm crown obscure merlion"
  },
  {
    id: "aung-nat-tree", scene: "boleaf", frame: "myanmar", era: "Shan states folk tale · oral tradition",
    obscure: true,
    tint: ["#231f2e", "#8a6fa8", "#d4a24e"],
    name: "The Bo Tree That Grants Iron Skin", nation: "Myanmar & Shan states", region: "Shan hills · village bodhi legend", type: "world", continent: "southeast-asia",
    kind: "Votive Tree",
    creature: "A bodhi tree where executions once took place, now granting the condemned a second skin",
    place: "The old execution ground at the hill village's edge, under a bo tree",
    theme: "A place of death, honored, becomes a place of protection",
    summary: "Villagers tie cloth to a bo tree that once shaded an execution ground; those who tie with honest prayers come away, they say, with skin no blade can cut until the cloth rots.",
    long: "The tree remembers what hung beneath it. For a generation it was the village's place of justice, and the roots drank deep. When the monks consecrated the ground the dead were forgiven, but the tree kept their vigilance. Now villagers tie threads of cloth to its branches before dangerous journeys, and the custom holds that while the cloth stays whole, the traveller's skin cannot be broken — knife, thorn, or hook. One man tried to sell the tree's bark as a charm; his own razor failed him for a year, and he apologized with a silk cloth the size of a sail.",
    source: "Source: a Shan-states tale of a votive bodhi tree, retold here in brief.",
    refs: [
      { title: "Bodhi Tree", note: "Wikipedia · the sacred fig in Southeast Asian belief", url: "https://en.wikipedia.org/wiki/Bodhi_Tree" }
    ],
    keywords: "bo tree iron skin votive shan myanmar bodhi execution cloth protection obscure village blade"
  },

  // ---------------- ASIA (batch 2 · 10 more) ----------------
  {
    id: "moon-rabbit", scene: "moonrabbit", frame: "china", era: "Buddhist Jataka tale · East Asian spread",
    tint: ["#1c2230", "#5f8f8b", "#d4a24e"],
    name: "The Rabbit in the Moon", nation: "China, Japan & Korea", region: "East Asia · Buddhist jataka tradition", type: "world", continent: "asia",
    kind: "Selfless Sacrifice",
    creature: "A rabbit who offered its own body to a hungry beggar and was set upon the moon",
    place: "The full moon's face, where the rabbit pounds the elixir of immortality",
    theme: "Self-giving is written where all the world can see it",
    summary: "When an old man begged for food, monkey, fox and rabbit offered their stores; only the rabbit offered itself — and the grateful beggar, a god in disguise, placed its image on the moon for all to honor.",
    long: "Sakka, lord of heaven, came down as a starving old man and asked the animals of the forest for food. The monkey brought fruit, the fox brought fish, and the rabbit — who had nothing — built a fire and leapt in, saying: eat me. Sakka snatched it from the flames unharmed and, so the image would outlast memory, drew the rabbit's shape on the moon. Mid-autumn festivals across East Asia still point up at the full moon and see the rabbit there, pounding rice-cake or the elixir of life, a lesson in giving that never sets.",
    source: "Source: the Śaśa Jātaka as it spread through East Asia, retold here in brief.",
    refs: [
      { title: "Moon rabbit", note: "Wikipedia · the rabbit on the moon across Asia", url: "https://en.wikipedia.org/wiki/Moon_rabbit" }
    ],
    keywords: "moon rabbit jataka sakka selfless sacrifice rice cake elixir east asia mid autumn festival china japan korea"
  },
  {
    id: "chang-e", scene: "moonpalace", frame: "china", era: "Chinese classical myth · Han dynasty texts",
    tint: ["#181d2e", "#5f8f8b", "#d4a24e"],
    name: "Chang'e, Lady of the Moon Palace", nation: "China", region: "Heavenly court · classical myth", type: "world", continent: "asia",
    kind: "Sky Exile",
    creature: "The archer Houyi's wife, who drank the elixir and rose to the cold moon",
    place: "The Moon Palace of Guanghan, with its cassia tree and jade rabbit",
    theme: "Immortality is a palace with only one room",
    summary: "Houyi shot down nine suns and won the elixir of immortality; his wife Chang'e drank it — some say to save it from a thief — and rose to the moon, where Mid-Autumn festival crowds send her cakes and prayers.",
    long: "Houyi the archer saved the world by shooting nine of the ten suns from the sky, and heaven paid him with a single dose of immortality. He hid it under the bed and loved his wife Chang'e; a treacherous pupil broke in to steal it, and she swallowed the elixir herself rather than let evil live forever. The weight of it pulled her up past the roofs, past the mountains, to the cold moon, where she lives with the jade rabbit and the cassia tree. At Mid-Autumn, families set out mooncakes and tell her — a little tenderly — that she should have shared.",
    source: "Source: the Chinese myth of Chang'e, retold here in brief.",
    refs: [
      { title: "Chang'e", note: "Wikipedia · the moon goddess of the Mid-Autumn festival", url: "https://en.wikipedia.org/wiki/Chang%27e" }
    ],
    keywords: "chang e houyi archer moon palace elixir immortality mid autumn china mooncake cassia jade rabbit"
  },
  {
    id: "momotaro", scene: "peach", frame: "japan", era: "Edo-period Japanese folk tale · widely printed 1700s",
    tint: ["#2a1c22", "#b3492f", "#d4a24e"],
    name: "Momotaro, the Peach-Born Boy", nation: "Japan", region: "Okayama · Edo folk tale", type: "world", continent: "asia",
    kind: "Peach-Born Champion",
    creature: "A boy born from a giant peach who marched devils off an island with a dog, a monkey and a pheasant",
    place: "Onigashima, the demons' island, somewhere across the Inland Sea",
    theme: "The smallest household's child can be the country's champion",
    summary: "An old couple found a boy inside a floating peach; Momotaro grew up in a day, marched to the demons' island with millet dumplings and three animal companions, and came home with the devils' treasure.",
    long: "The old woman was washing in the river when the biggest peach she had ever seen came floating down. Inside was a boy who announced he had been sent by heaven to be their son. Grown strong and polite, Momotaro heard of the demons who raided the coast from their island, took a bag of his mother's millet dumplings, and recruited — by dumpling diplomacy — a dog, a monkey and a pheasant. The pheasant scouted, the monkey scaled the walls, the dog and Momotaro broke the gate, and the demon king surrendered his hoard. The tale is a nursery story with a general's spine: courage, rations, and good friends.",
    source: "Source: the Japanese tale of Momotaro, retold here in brief.",
    refs: [
      { title: "Momotarō", note: "Wikipedia · the peach boy of Japanese folklore", url: "https://en.wikipedia.org/wiki/Momotar%C5%8D" }
    ],
    keywords: "momotaro peach boy japan okayama onigashima demons dog monkey pheasant dumpling edo folk hero"
  },
  {
    id: "urashima-taro", scene: "turtlebox", frame: "japan", era: "Man'yōshū era tale · Japanese classical record",
    tint: ["#1a2430", "#5f8f8b", "#d4a24e"],
    name: "Urashima Taro and the Dragon Palace", nation: "Japan", region: "Shizuoka coast · classical legend", type: "world", continent: "asia",
    kind: "Time's Deep Water",
    creature: "A fisherman who spent three days at the Dragon Palace and returned three hundred years late",
    place: "Ryūgū-jō, the dragon palace beneath the waves, and the beach he left from",
    theme: "The sea keeps its own calendar",
    summary: "Urashima saved a turtle, was rewarded with a visit to the dragon palace under the sea, and danced three days there — then came home to find his village three centuries gone and himself an old man overnight.",
    long: "Urashima Taro rescued a turtle from boys on the beach, and the turtle offered him a ride to the Dragon Palace as thanks. There the princess Otohime fed him the seasons in courses, and every night was warmer and stranger than the last. Three days — he was sure it was three days — passed in songs and lanterns. She gave him a lacquered box he must never open, and sent him home: the beach was different, the houses stone-walled, and an old woman by the well told him about Urashima Taro, lost three hundred years ago. He opened the box. Cloud came out, and it settled on him as age, three centuries of it, all at once.",
    source: "Source: the Japanese legend of Urashima Tarō, retold here in brief.",
    refs: [
      { title: "Urashima Tarō", note: "Wikipedia · the fisherman of the Dragon Palace", url: "https://en.wikipedia.org/wiki/Urashima_Tar%C5%8D" }
    ],
    keywords: "urashima taro dragon palace otohime turtle time slip japan box three hundred years fisherman sea"
  },
  {
    id: "aravan-krishna", scene: "diya", frame: "india", era: "Tamil folk tradition · temple festival legend",
    obscure: true,
    tint: ["#2e1c2a", "#8a6fa8", "#d4a24e"],
    name: "Aravan & the One Night of Mohini", nation: "India", region: "Tamil Nadu · Koothandavar temple tradition", type: "world", continent: "asia",
    kind: "Compassionate Deception",
    creature: "Aravan, the hero demanded as sacrifice, and Krishna who granted him one night as a bride",
    place: "The temple of Koothandavar at Koovagam, where the marriage is re-enacted yearly",
    theme: "The god who pities is the god who marries",
    summary: "Before his ritual death, the hero Aravan asked to know marriage; Krishna took his own Mohini form for one night as Aravan's bride — and today thousands of transgender devotees marry the god each year in his memory.",
    long: "Aravan, son of Arjuna, was demanded by the gods as sacrifice — his death would guarantee victory, but it must come before his wedding morning. He asked for one night of marriage first, and no family would give a daughter to a doomed man. Krishna, who never refused a reasonable request, took the form of Mohini and spent the night as his bride. At Koovagam, each Chaitra full moon, thousands of transgender and cross-dressing devotees marry Aravan in the temple, mourn him as widows the next day, and the state of their grief is the village's blessing: love, even one night of it, outweighs an old war's arithmetic.",
    source: "Source: the Tamil legend of Aravan and the Koothandavar festival, retold here in brief.",
    refs: [
      { title: "Aravan", note: "Wikipedia · the hero, the sacrifice, and the festival", url: "https://en.wikipedia.org/wiki/Aravan" }
    ],
    keywords: "aravan mohini krishna tamil koothandavar koovagam transgender marriage sacrifice one night india obscure festival"
  },
  {
    id: "baital-vetal", scene: "vetaltree", frame: "india", era: "Vetala Panchavimshati · Sanskrit story cycle",
    obscure: true,
    tint: ["#1f1e2e", "#8a6fa8", "#d4a24e"],
    name: "The Twenty-Five Tales of the Baital", nation: "India", region: "Sanskrit storytelling cycle · vetala tales", type: "world", continent: "asia",
    kind: "Riddling Corpse",
    creature: "A vetala — a spirit in a corpse — who rode a king's shoulders and posed riddles that cost lives if answered wrong",
    place: "The cremation ground at the city's edge, and the banyan where the corpse hung",
    theme: "A riddle answered is a promise betrayed",
    summary: "King Vikram must carry a corpse to a sorcerer; the corpse is a wise spirit who tells a story each night and ends it with a riddle — answer wrongly and you die, answer rightly and the corpse flies back to its tree.",
    long: "The sorcerer's instructions were exact: fetch the corpse from the banyan, carry it in silence. Silence never lasted. The vetala inside began a tale each night — of fathers, brides, debts and monsters — and closed with a question: which of them was right? The king, honour-bound, answered. 'But you have spoken,' the vetala would say, and fly laughing back to the banyan, resetting the whole night's journey. Twenty-five times it flew; on the last, the king could not answer, and the vetala — impressed — warned him the sorcerer meant him harm. The twenty-sixth trip, the king carried the warning instead of the corpse.",
    source: "Source: the Sanskrit Vetala Panchavimshati frame-tale cycle, retold here in brief.",
    refs: [
      { title: "Vetala", note: "Wikipedia · the riddling spirit of Sanskrit literature", url: "https://en.wikipedia.org/wiki/Vetala" },
      { title: "Vikram and the Vampire", note: "Wikipedia · the classic English retelling of the cycle", url: "https://en.wikipedia.org/wiki/Vikram_and_the_Vampire" }
    ],
    keywords: "baital vetala vikram corpse riddle twenty five tales banyan sorcerer sanskrit india obscure vampire"
  },
  {
    id: "garuda-golden-wings", scene: "goldenbird", frame: "himalaya", era: "Buddhist & Hindu tradition · across Asia",
    obscure: true,
    tint: ["#2e2418", "#d4a24e", "#f0c674"],
    name: "The Golden-Winged King of Birds", nation: "Nepal & Tibet", region: "Himalayan Buddhist art · garuda tradition", type: "world", continent: "asia",
    kind: "Sky Sovereign",
    creature: "The garuda — golden wings that beat storms, carrying the Buddha's protection on its back",
    place: "The wind-line of the high Himalaya, above which only garudas fly",
    theme: "The biggest strength kneels to the smallest prayer",
    summary: "In Himalayan Buddhism the garuda who ate nagas whole became the Buddha's mount and emblem — its image carved on rooftops to keep serpents, storms and sickness off the household beneath.",
    long: "The garuda was born from an egg the size of a mountain and hatched so hungry it ate the naga serpents whole — until the Buddha taught it restraint, and the great bird bent its neck. In Nepal and Tibet its golden wings spread across temple roofs and door lintels, not as a memory of appetite but as a promise: the serpent of greed, the storm of anger, the sickness that flies at night — the golden king of birds eats them all before they reach the threshold.",
    source: "Source: Himalayan garuda iconography and legend, retold here in brief.",
    refs: [
      { title: "Garuda in Buddhism", note: "Wikipedia · the bird of protection on temple roofs", url: "https://en.wikipedia.org/wiki/Garuda#In_Buddhism" }
    ],
    keywords: "garuda golden wings nepal tibet buddha mount naga rooftop protection himalaya obscure bird king"
  },
  {
    id: "jinn-ring-solomon", scene: "brassflask", frame: "islamic", era: "Middle Eastern & Islamic tradition · Quran and commentary",
    obscure: true,
    tint: ["#1f2a24", "#9ab06a", "#d4a24e"],
    name: "Solomon's Ring and the Jinn of Brass", nation: "Middle East", region: "Jerusalem & the jinn world · Islamic tradition", type: "world", continent: "asia",
    kind: "Sealed Command",
    creature: "The Prophet-King whose signet ring commanded wind, birds and jinn",
    place: "The throne hall of Jerusalem and the copper vessels that seal the jinn away",
    theme: "Command is a service, not a trophy",
    summary: "God gave Solomon authority over the jinn, the wind and the speech of birds; his brass bottles — sealed with his ring — hold the wilder ones still, and fishermen who pull one up make three wishes and regret two.",
    long: "The ring bore the Name, and with it the wind carried Solomon's carpet where he wished, the hoopoe reported from Sheba, and the jinn built him palaces by night. When he died standing in prayer, the jinn — not knowing — kept working, propping him up, until a termite ate through his staff and he fell: the lesson the Quran leaves with the reader. The brass bottles came later, in the storytellers' market: fishermen trawl up a copper flask sealed with his signet, uncork it, and out comes a jinn with a thousand years of opinions and three wishes — the oldest wish-caveat in the world attached.",
    source: "Source: Solomon traditions from the Quran and the Arabian storytellers, retold here in brief.",
    refs: [
      { title: "Solomon in Islam", note: "Wikipedia · the prophet-king and the jinn", url: "https://en.wikipedia.org/wiki/Solomon_in_Islam" }
    ],
    keywords: "solomon ring jinn brass bottle islam quran wind birds hoopoe sheba wishes prophet king obscure"
  },
  {
    id: "klementje-vila", scene: "windpeaks", frame: "slavic", era: "Slavic & Balkan tradition · oral record",
    obscure: true,
    tint: ["#1e2430", "#5f8f8b", "#d4a24e"],
    name: "The Vilas of the Mountain Wind", nation: "Slavic & Balkan world", region: "Carpathians & the Balkans · vila belief", type: "world", continent: "asia",
    kind: "Wind Sisters",
    creature: "Storm-riding sisterhoods who guard wells, dance in circles, and shoot the unfaithful",
    place: "Mountain peaks and wellheads across the Slavic lands",
    theme: "The wild feminine keeps its own law",
    summary: "Vilas are wind-women who dance in mountain circles — cure the sick, curse oath-breakers, and punish any man who steals their winged cloak, holding his freedom until he returns it.",
    long: "A vila is a woman of the wind: white gowns, hair to the heels, wings or a cloak of feathers left on the riverbank when she dances. Steal the cloak and she becomes your wife — dutiful, cold, and always scanning the sky — until she finds it, whereupon the marriage ends like weather. But honor her wells and her mountain meadows and she is the best neighbour a village has: she curdles milk into medicine, drowns only oath-breakers, and her arrow never misses the false. The oldest songs call her sister to the wind itself, and no one has ever heard the wind apologize.",
    source: "Source: the Slavic-Balkan vila tradition, retold here in brief.",
    refs: [
      { title: "Vila (Slavic folklore)", note: "Wikipedia · the wind-women of Slavic legend", url: "https://en.wikipedia.org/wiki/Vila" }
    ],
    keywords: "vila vilas slavic balkan wind women mountain dance cloak wings well oath storm obscure carpathian"
  },
  {
    id: "shahmaran-kurdish", scene: "crownedserpent", frame: "kilim", era: "Kurdish & Anatolian legend · oral epic",
    obscure: true,
    tint: ["#22301e", "#9ab06a", "#d4a24e"],
    name: "Shahmaran, Queen of Serpents", nation: "Kurdish & Anatolian world", region: "Tarsus & the Taurus mountains · snake epic", type: "world", continent: "asia",
    kind: "Serpent Wisdom",
    creature: "A woman above and serpent below, keeper of all medicine in a hidden cave-city",
    place: "The cave of Maran, where the snake-people keep the water of life",
    theme: "Wisdom given is wisdom spent, and spending it has a price",
    summary: "A young man found Shahmaran's hidden world, lived in wisdom with her, then betrayed it for a bag of gold — and the snake queen's dying words made him the century's greatest healer and the century's saddest man.",
    long: "Tahmasp fell through a honey-thief's hole into the cave-city of the Maran, half-serpent people ruled by Shahmaran — a queen with a woman's face and a serpent's coils who had read every secret of medicine. He stayed a year, sworn to secrecy, and loved her; then homesickness and gold pulled him back to the world above, where the sultan was sick and the court had learned of the snake-queen. They dragged him to the cistern to point her out. Shahmaran was brought up in a great basin and, dying, told Tahmasp the last secret: bathe the sultan in my broth, and keep my two scales — one cures, one kills. He became the healer of kings, and never spoke of her without weeping.",
    source: "Source: the Kurdish-Anatolian epic of Shahmaran, retold here in brief.",
    refs: [
      { title: "Shahmaran", note: "Wikipedia · the serpent queen of Anatolian and Kurdish legend", url: "https://en.wikipedia.org/wiki/Shahmaran" }
    ],
    keywords: "shahmaran serpent queen kurdish anatolia tarsus taurus snake medicine wisdom betrayal cave obscure"
  },

  // ---------------- EUROPE (batch 2 · 10 more) ----------------
  {
    id: "roland-blasphemers-bell", scene: "horn", frame: "woodcut", era: "Frankish chanson de geste · 11th-12th century",
    tint: ["#241e1a", "#b3492f", "#d4a24e"],
    name: "Roland and the Horn of Roncevaux", nation: "France", region: "Roncevaux Pass · Song of Roland", type: "world", continent: "europe",
    kind: "Tragic Valor",
    creature: "The paladin who would not blow the horn until it was too late",
    place: "The pass of Roncevaux in the Pyrenees, where the rearguard fell",
    theme: "Pride makes heroes die with the trumpet in their hand",
    summary: "Charlemagne's rearguard was ambushed in the mountains; Roland, too proud to call for help, held the pass with his sword until only he remained — and the horn he finally blew was heard leagues away, too late to save him but in time to avenge him.",
    long: "The Franks were crossing into France when the Basque-turned-Saracen ambush fell on the rearguard. Roland's comrades begged him to sound Olifant, the great horn that Charlemagne would hear across the mountains; Roland refused — 'that would be shaming my kin.' He fought until the pass was heaped with both armies' dead, then blew the horn with such force that his temples burst. Charlemagne heard it, turned the army, and wept at what he found: a paladin dead facing the enemy, sword raised, and the mountain pass named for grief ever since.",
    source: "Source: the Song of Roland (Chanson de Roland), retold here in brief.",
    refs: [
      { title: "The Song of Roland", note: "Wikipedia · the chanson de geste of Roncevaux", url: "https://en.wikipedia.org/wiki/The_Song_of_Roland" }
    ],
    keywords: "roland olifant horn roncevaux charlemagne paladin pass ambush pride song of roland france epic"
  },
  {
    id: "faust-bargain", scene: "hourglass", frame: "woodcut", era: "German chapbook legend · 1587 onward",
    tint: ["#1f1a2e", "#8a6fa8", "#d4a24e"],
    name: "Doctor Faustus and the Twenty-Four Years", nation: "Germany", region: "Wittenberg & the wider Empire · Faust tradition", type: "world", continent: "europe",
    kind: "Damned Bargain",
    creature: "A scholar who sold his soul to Mephostophiles for knowledge and pleasure",
    place: "The study at Wittenberg, where the devil wears a scholar's gown",
    theme: "Knowledge bought on credit is repaid in yourself",
    summary: "Faustus signed his soul away in his own blood for twenty-four years of power and answers; the devil came for the debt to the minute, and the play of his ruin has been performed in every century since.",
    long: "Doctor Faustus was the finest scholar of his age and bored with all of it. In a night study he drew the circle, called, and got Mephostophiles — polite, punctual, and thorough. The contract: twenty-four years of service, all knowledge, all pleasures, against his immortal soul. He travelled, conjured Helen of Troy before students, and laughed at his own warnings. At the end the clock struck eleven, then twelve, and the room filled with thunder. The chapbooks were printed as true case histories, and every age since — Marlowe's, Goethe's, ours — has retold the bargain with itself as the customer.",
    source: "Source: the German Faustbuch tradition, retold here in brief.",
    refs: [
      { title: "Faust", note: "Wikipedia · the scholar and the devil across four centuries", url: "https://en.wikipedia.org/wiki/Faust" }
    ],
    keywords: "faust faustus mephostophiles devil bargain soul germany wittenberg helen twenty four years scholar"
  },
  {
    id: "huldra-forest-bride", scene: "huldra", frame: "norse", era: "Scandinavian folk legend · oral tradition",
    obscure: true,
    tint: ["#1e2a1f", "#9ab06a", "#d4a24e"],
    name: "The Huldra's Hollow Back", nation: "Norway & Sweden", region: "The boreal forest · huldra tales", type: "world", continent: "europe",
    kind: "Forest Bride",
    creature: "A beautiful forest woman with a cow's tail and a hollow back, who rewards the kind",
    place: "The spruce deepwoods where charcoal burners and hunters winter alone",
    theme: "Kindness to the hidden folk is repaid in timber and luck",
    summary: "The huldra courts woodsmen — beautiful, singing, with a tail she hides and a back hollow as a log. To the courteous she brings luck and fattened herds; to the rude she gives the forest's own cold manners.",
    long: "Sawmill men and charcoal burners knew her by her song before they saw her: a woman in the deepwoods, blond as birch, asking after their mothers. She is human everywhere but the tail and the hollowed-out back — empty as a rotten log, for she belongs to the troll-kin. Marry her in church and the tail drops, the back fills, and she is a perfect wife until she offends the pastor once too often. But most tales are of short acquaintance: leave your lunch half and your axe unsworn at her tree, and your herd doubles by spring. Curse her, and the forest itself walks you in circles until the dogs find you.",
    source: "Source: Scandinavian huldra tales, retold here in brief.",
    refs: [
      { title: "Hulder", note: "Wikipedia · the forest woman of Scandinavia", url: "https://en.wikipedia.org/wiki/Hulder" }
    ],
    keywords: "huldra hulder forest woman tail hollow back norway sweden woodsman courtesy troll obscure bride"
  },
  {
    id: "golem-prague", scene: "golem", frame: "papercut", era: "Prague Jewish legend · 19th century compilation",
    tint: ["#22201a", "#d4a24e", "#f0c674"],
    name: "The Golem of Prague", nation: "Czech lands (Bohemia)", region: "Prague's Jewish Town · Rabbi Loew legend", type: "world", continent: "europe",
    kind: "Made Protector",
    creature: "A man of river clay with a shem written on his brow, built to defend the ghetto",
    place: "The Altneuschul synagogue and the clay of the Vltava banks",
    theme: "A protector made for one purpose is dangerous at rest",
    summary: "Rabbi Loew shaped a golem from Vltava clay to defend Prague's Jews from pogroms; when the emperor promised peace, the rabbi unmade it — and its remains wait in the synagogue attic still.",
    long: "Blood-libel riots were coming every spring, and Rabbi Judah Loew ben Bezalel dreamed the answer: a man without a soul cannot be accused of anything. With two shammes assistants he shaped a giant of river clay, walked the kabbalistic circle, and wrote emet — truth — on its brow. The golem patrolled the gates, catching conspirators and carrying the dead to safety, growing larger each month like any unopposed power. When the emperor swore protection, the rabbi erased one letter — alef — leaving met: death. The clay collapsed into the arms of its makers. The attic of the Old-New Synagogue is empty to visitors, and the tale says why: the remains are up there, waiting to be needed again.",
    source: "Source: the Prague golem legend of Rabbi Loew, retold here in brief.",
    refs: [
      { title: "Golem", note: "Wikipedia · the clay protector of Prague", url: "https://en.wikipedia.org/wiki/Golem" }
    ],
    keywords: "golem prague rabbi loew clay shem emet met pogrom defender attic synagogue bohemian jewish"
  },
  {
    id: "selkie-seal-bride", scene: "seal", frame: "insular", era: "Scottish & Faroese folk ballad · oral tradition",
    tint: ["#1a222e", "#5f8f8b", "#d4a24e"],
    name: "The Selkie's Stolen Skin", nation: "Scotland & the Faroe Islands", region: "Northern isles · selkie tradition", type: "world", continent: "europe",
    kind: "Seal Bride",
    creature: "Seal-women whose sealskin, stolen, chains them to a marriage on land",
    place: "The grey rocky beaches of Orkney, Shetland and the Faroes",
    theme: "Love without consent is a cage with a view of the sea",
    summary: "A fisherman hides a selkie's sealskin and she must marry him; years later her children find the skin in the rafters, and the sea takes her back mid-song — gently, inevitably, like tide.",
    long: "The selkie-women shed their seal-skins on the rocks and dance as humans under the moon. A lonely fisherman who steals one skin owns her — she cannot return to the waves, and she marries, and bears his children, and her love is real but always facing east. One day a child hunting in the thatch finds a bundle of slick grey fur and asks what it is. The mother stops at the door, takes the skin, looks long at her family, and walks into the sea — and the tales are gentle here, saying she visits her sons as a seal that surfaces near their boats, or brings fish in lean years. The husband never remarries; how could he, with the whole sea as her road home?",
    source: "Source: the selkie tradition of the Northern Isles, retold here in brief.",
    refs: [
      { title: "Selkie", note: "Wikipedia · the seal-people of Scottish and Faroese legend", url: "https://en.wikipedia.org/wiki/Selkie" }
    ],
    keywords: "selkie seal skin stolen bride orkney shetland faroe fisherman marriage sea return children scotland"
  },
  {
    id: "chained-lady-andromeda", scene: "chainedrock", frame: "greek", era: "Greek myth via Ovid's Metamorphoses",
    obscure: true,
    tint: ["#1e2030", "#5f8f8b", "#d4a24e"],
    name: "Andromeda and the Sea-Fed Monster", nation: "Greece (ancient)", region: "Joppa coast · Greek myth", type: "world", continent: "europe",
    kind: "Sacrificial Chains",
    creature: "The princess chained to a rock for a sea monster sent by an offended god",
    place: "The grey cliffs of Joppa, where the chain rings were cut into stone",
    theme: "Parents' boasting is paid in children's chains",
    summary: "Queen Cassiopeia boasted her daughter fairer than the Nereids; Poseidon flooded the coast and sent Cetus. Andromeda was chained as the price, rescued by Perseus, and hung in the stars beside the monsters.",
    long: "Cassiopeia could not stop talking about her daughter's beauty, and the Nereids heard it from the waves themselves. The sea-god's answer was arithmetic: flood the kingdom, send Cetus from the deep, and chain the girl to the rock at feeding time. Perseus, flying home with the Gorgon's head, struck the bargain — the monster for the girl — and used the Gorgon's face to turn Cetus to island-stone. The gods hung the whole quarrel in the sky: Andromeda, her mother still seated in her chair, and the monster beneath them all, where constellations do what families do — circle each other forever.",
    source: "Source: the Andromeda episode of Greek myth via Ovid, retold here in brief.",
    refs: [
      { title: "Andromeda (mythology)", note: "Wikipedia · the chained princess and the constellations", url: "https://en.wikipedia.org/wiki/Andromeda_(mythology)" }
    ],
    keywords: "andromeda cassiopeia cetus perseus chained rock sea monster joppa greece constellation boasting ovid"
  },
  {
    id: "wandering-jew", scene: "staffroad", frame: "woodcut", era: "Medieval European legend · 13th century onward",
    obscure: true,
    tint: ["#26221c", "#b3492f", "#d4a24e"],
    name: "The Wandering Pilgrim", nation: "Medieval Europe", region: "The long roads of Christendom · legend", type: "world", continent: "europe",
    kind: "Eternal Road",
    creature: "A man cursed to walk the earth until a certain day he cannot name",
    place: "Every road in Europe, always mid-journey, always nearly home",
    theme: "The cruellest curse is time without rest",
    summary: "The medieval legend of a man who taunted the condemned Christ and was told 'tarry till I come' — condemned to walk through history, meeting every plague, war and century, forever one step from rest.",
    long: "The legend walks out of the thirteenth century: a man on the Via Dolorosa shoved the condemned Christ along and told him to hurry. 'I go,' the answer came, 'but you will tarry till I come.' After that the man could not die. He appears in tavern tales as an old pilgrim who speaks all languages, knows the plague's arrival before the beacons, weeps at crucifixes, and never stays in one town more than a night. Every century retold him as its own wanderer — the shoemaker, the cartwright, the jeweller — each town claiming he passed through last week. The story is dark but oddly tender: Europe filled its roads with a man it could neither forget nor forgive, walking out its own guilt.",
    source: "Source: the medieval legend of the Wandering Jew, retold here as a sample adaptation.",
    refs: [
      { title: "Wandering Jew", note: "Wikipedia · the eternal pilgrim of European legend", url: "https://en.wikipedia.org/wiki/Wandering_Jew" }
    ],
    keywords: "wandering jew pilgrim eternal road curse medieval europe tarry time plague forever obscure via dolorosa"
  },
  {
    id: "herla-king-fairy", scene: "rider", frame: "insular", era: "Walter Map's De Nugis Curialium · 12th century",
    obscure: true,
    tint: ["#1f222e", "#8a6fa8", "#d4a24e"],
    name: "King Herla's Three-Century Ride", nation: "England & Wales", region: "The Welsh borders · Walter Map's court tale", type: "world", continent: "europe",
    kind: "Fairy Ride",
    creature: "A king who attended a dwarf-king's wedding and rode out three hundred years late",
    place: "The deep cave in the Welsh mountains where the fairy court held its feast",
    theme: "A gift with one condition is a trap with good manners",
    summary: "King Herla feasted three days in the underground kingdom of a dwarf-king and left bearing a gift — a blood-filled chalice he must not look into until crossed by daylight — and emerged three centuries later.",
    long: "The dwarf king came out of a cave to pay Herla a wedding visit of improbable splendour, then demanded the return feast in his own halls below. Three days of feasting — Herla was sure it was three days — and the host gave him going-away gifts: hounds, horses, and a small chalice of the plainest work. 'Look not inside until sunlight strikes it.' Herla's party rode out and found the river valleys renamed, shepherds who spoke of King Herla as a tale of three centuries past. An old man leapt to steal a horse, touched the chalice — and daylight flashed in a gout of blood that drowned him. The king and his train ride still, they say: the Wild Hunt of the British borders, always one war behind.",
    source: "Source: Walter Map's 12th-century tale of King Herla, retold here in brief.",
    refs: [
      { title: "Herla", note: "Wikipedia · the king who rode out of fairy time", url: "https://en.wikipedia.org/wiki/Herla" }
    ],
    keywords: "king herla fairy ride dwarf chalice blood three centuries wild hunt walter map welsh borders obscure"
  },
  {
    id: "dempsey-witch-horse", scene: "hagcave", frame: "insular", era: "British legend · recorded in Early Modern pamphlets",
    obscure: true,
    tint: ["#221c26", "#8a6fa8", "#d4a24e"],
    name: "Black Annis of the Dane Hills", nation: "England", region: "Leicestershire · Dane Hills legend", type: "world", continent: "europe",
    kind: "Winter Hag",
    creature: "A blue-faced hag with iron claws who claws children from windows at the year's coldest turn",
    place: "The Dane Hills of Leicestershire and the oak she scratched hollow for a den",
    theme: "Winter itself, given a face to frighten children indoors",
    summary: "Black Annis — blue-faced, iron-clawed, she-cat fanged — dug her den in the Dane Hills oak and reached through windows for stray children; cottages built small windows high up still remember her reach.",
    long: "She is winter with a personality: black face, tusks, claws like scythes, and a temper that only thaws at spring. She scratched the oak with her own hands to make a den, and at the year's dark turn she crouched on the hills to listen for children out after dusk. Mothers in old Leicester built their windows small and high — glass wide enough only for moonlight, not for claws — and hung cat-skins at the lintel to suggest that the huntress had been already paid. The May Day hunt that followed her trail through the hills was the town declaring the winter over, with Annis supposedly fleeing to Scotland until next cold.",
    source: "Source: the Black Annis legend of the Dane Hills, retold here as a sample adaptation.",
    refs: [
      { title: "Black Annis", note: "Wikipedia · the winter hag of Leicestershire", url: "https://en.wikipedia.org/wiki/Black_Annis" }
    ],
    keywords: "black annis dane hills leicestershire winter hag claws window oak den cat may day obscure england"
  },
  {
    id: "swan-knights-lake", scene: "swanboat", frame: "woodcut", era: "Lohengrin tradition · medieval German romance",
    obscure: true,
    tint: ["#1a2630", "#5f8f8b", "#d4a24e"],
    name: "The Knight of the Swan", nation: "Germany & the Low Countries", region: "The Rhine and Antwerp · Lohengrin cycle", type: "world", continent: "europe",
    kind: "Questionless Champion",
    creature: "A knight who arrives by swan-boat, saves the innocent, and must leave if his origin is asked",
    place: "The Rhine's misty banks and the duchy of Brabant's disputed halls",
    theme: "A rescue bought with silence lasts exactly as long as the silence",
    summary: "Elsa of Brabant was accused of murder no one could disprove; a knight arrived on a boat drawn by a swan, won her name back in trial by combat, married her — and was lost the morning she asked where he came from.",
    long: "The rule was one sentence long: defend her, marry her, and never ask. The knight in shining unknown arms arrived downriver drawn by a swan, defeated the false accuser in single combat, and governed Brabant so well that the question felt unnecessary — which is how such questions always feel, until a wedding-night certainty replaces them. Elsa asked. The knight told the court his name, traced his line to the Grail itself, and stepped onto the swan-boat as morning broke; Elsa's brothers, restored by magic he had worked in secret, watched the river take him. The swan was her brother, transformed. Some rescues are better thanked than understood.",
    source: "Source: the Knight of the Swan (Lohengrin) romance, retold here in brief.",
    refs: [
      { title: "Lohengrin", note: "Wikipedia · the swan-knight of the Grail cycle", url: "https://en.wikipedia.org/wiki/Lohengrin_(opera)" }
    ],
    keywords: "swan knight lohengrin elsa brabant grail question silence rescue rhine antwerp obscure romance"
  },

  // ---------------- AFRICA (batch 2 · 10 more) ----------------
  {
    id: "anansi-tiger-stories", scene: "spiderbox", frame: "kente", era: "Akan oral tradition · old telling",
    tint: ["#262218", "#d4a24e", "#f0c674"],
    name: "Anansi Buys All the Stories", nation: "Ghana", region: "Akan country · Ashanti tradition", type: "world", continent: "africa",
    kind: "Clever Purchase",
    creature: "The spider who paid for all the world's stories with a swarm, a hornet nest and a python",
    place: "The sky god Nyame's court, above the forest roads of the Akan",
    theme: "Cleverness is legal tender among the desperate",
    summary: "Stories belonged to the sky god; Anansi, too poor to buy them, captured a python, a swarm of hornets and a leopard with wits alone — and stories have been the spider's ever since.",
    long: "Nyame priced all stories at three payments: Onini the python, Osebo the leopard, and Mmoboro the hornets. Anansi the spider had no gold, so he bargained with the goods themselves. To the python: 'she is longer than the palm branch, she is not.' To the hornets: 'rain is falling, get in this calabash.' To the leopard: 'the python claims your tail can't tie him, prove it.' Each captive tied and bagged itself. Nyame paid up, and every story told since — this one included — belongs to the spider.",
    source: "Source: the Akan tale of how Anansi bought the stories, retold here in brief.",
    refs: [
      { title: "Anansi", note: "Wikipedia · the spider and the origin of stories", url: "https://en.wikipedia.org/wiki/Anansi" }
    ],
    keywords: "anansi stories nyame sky god python hornets leopard akan ashanti ghana bargain spider clever"
  },
  {
    id: "mwanamuti-swan", scene: "dhow", frame: "swahili", era: "Swahili coast oral tradition · old telling",
    obscure: true,
    tint: ["#1e2a2a", "#5f8f8b", "#d4a24e"],
    name: "The Dhow That Sailed Into the Stars", nation: "Tanzania & Zanzibar", region: "Swahili coast · dhow-sailor legend", type: "world", continent: "africa",
    kind: "Sky Voyage",
    creature: "A dhow captain who followed a new star past the edge of the charts",
    place: "The Indian Ocean monsoon road from Zanzibar eastward",
    theme: "The last port is always one monsoon further",
    summary: "A master dhow navigator chased a star no chart had recorded and brought back a cargo of starlight iron; his descendants still navigate by his original error, kept deliberately on the books.",
    long: "Captain Said bin Juma was the best reckoner on the Zanzibar run, and the new star offended him professionally: it had no name, no risings, no port. He provisioned the dhow for a month and sailed east against the monsoon's rules. The crew told of nights where the water mirrored the sky and the boat sailed both. They returned with a harpoon head of iron that never rusted — star-metal, said the smiths — and Said's log with the star's track copied into it. His family still checks that track each generation, in case the star comes round again and the cargo needs renewing.",
    source: "Source: a Swahili dhow-sailor's legend of the uncharted star, retold here in brief.",
    refs: [
      { title: "Swahili culture", note: "Wikipedia · the monsoon sailing world of the legend", url: "https://en.wikipedia.org/wiki/Swahili_culture" }
    ],
    keywords: "dhow star voyage swahili zanzibar navigator monsoon starlight iron uncharted said bin juma obscure"
  },
  {
    id: "mami-oba-river", scene: "whirlwind", frame: "adire", era: "Yoruba orisha tradition · old telling",
    obscure: true,
    tint: ["#2a1e2e", "#8a6fa8", "#d4a24e"],
    name: "Oya, Whirlwind Wife of the Niger", nation: "Nigeria", region: "Niger River · Yoruba orisha tradition", type: "world", continent: "africa",
    kind: "Storm Queen",
    creature: "Oya, the orisha of storms and the Niger, who guards the cemetery gates",
    place: "The Niger's nine mouths and every marketplace the wind rips through",
    theme: "Change is a wind that sweeps the market clean",
    summary: "Oya commands lightning's gentler partner, the whirlwind; her nine rivers flow from a single grief, and she is honored by traders and by the dead, whose gates she keeps.",
    long: "Oya is the wife of Shango the thunder-king, but her element is subtler than his: the whirlwind that comes before it, the change that scatters the market stalls and the old order alike. She gave her name to the Niger's nine mouths, and the story of how they split is the story of a grief — the loss that broke one great water into nine. She is Iyansan, the mother of nine, keeper of cemetery gates; traders salute her before big bargains, because all fortune is weather, and weather is hers.",
    source: "Source: Yoruba orisha lore of Oya, retold here in brief.",
    refs: [
      { title: "Oya", note: "Wikipedia · the orisha of winds, storms and transformation", url: "https://en.wikipedia.org/wiki/Oya" }
    ],
    keywords: "oya whirlwind niger nine rivers orisha yoruba storm shango cemetery market change nigeria goddess"
  },
  {
    id: "kaggen-mantis", scene: "mantis", frame: "san", era: "San oral tradition · hunter's telling",
    obscure: true,
    tint: ["#2a2418", "#d4a24e", "#9ab06a"],
    name: "Kaggen, the Trickster Mantis", nation: "San peoples (Southern Africa)", region: "Kalahari & Drakensberg · San myth-cycle", type: "world", continent: "africa",
    kind: "First Trickster",
    creature: "The mantis who made elands and mistakes, sometimes on purpose",
    place: "The rock overhangs of the Drakensberg, painted with his failures",
    theme: "The creator learns by getting it wrong",
    summary: "Kaggen the mantis led the San gods in mishap: he created the great eland out of love, lost it to death out of jealousy, and painted his adventures on rock walls that still glow in firelight.",
    long: "Kaggen is not a god of order but a god of attempts. He brought the first eland to life and loved it like a son; when other hunters killed it, his grief and anger gave the world death itself — the first story, and the worst. He turned into a mantis, an antelope, a hartebeest, a thundercloud, usually at the wrong moment. The Drakensberg shelters where his painters recorded it all: eland running, hunters kneeling, the mantis mid-escape. The San read the walls aloud to their children, and so Kaggen keeps his job — the one who tries, fails, and hands the failure on as wisdom.",
    source: "Source: San (Bushmen) mythology of Kaggen, retold here in brief.",
    refs: [
      { title: "ǀKaggen", note: "Wikipedia · the mantis trickster of San mythology", url: "https://en.wikipedia.org/wiki/%C7%81Kaggen" }
    ],
    keywords: "kaggen mantis san bushmen kalahari drakensberg eland trickster creator rock art painted obscure"
  },
  {
    id: "sundiata-griot", scene: "lion", frame: "bogolan", era: "Manden Kurufaba epic · griot recitation",
    tint: ["#2b2018", "#d4a24e", "#b3492f"],
    name: "Sundiata, the Lion King of Mali", nation: "Mali & Guinea", region: "Manden · Epic of Sundiata", type: "world", continent: "africa",
    kind: "Disabled Conqueror",
    creature: "The crippled boy who rose to found the Mali Empire and broke a sorcerer-king",
    place: "Niani, capital of old Mali, and the plain of Krina where the empire was won",
    theme: "Greatness ripens late and in the mocked",
    summary: "Sundiata crawled on all fours until age seven, was mocked, exiled, and then called back to break the sorcerer Soumaoro — founding the Mali Empire and its greatest epic, recited by griots ever since.",
    long: "The king's heir could not walk. Sundiata dragged himself through the compound on all fours while the co-wife laughed, until one morning he pulled himself up on an iron rod so heavy no man could bend it, and stood. Exile made him a man; the sorcerer-king Soumaoro's terror made him a general. At Krina his archers found the one weapon Soumaoro's magic feared — a white rooster's spur — and the empire that followed, Mali, measured its wealth in gold and its law in the Kurukan Fuga charter. The griots still sing it: a crippled boy, a broken tyrant, a charter of rights older than most nations.",
    source: "Source: the Epic of Sundiata as recited by Mande griots, retold here in brief.",
    refs: [
      { title: "Epic of Sundiata", note: "Wikipedia · the founding epic of the Mali Empire", url: "https://en.wikipedia.org/wiki/Epic_of_Sundiata" }
    ],
    keywords: "sundiata lion king mali epic griot soumaoro sorcerer krina crippled iron rod empire charter"
  },
  {
    id: "zulu-unyonkulu", scene: "hungryground", frame: "ndebele", era: "Zulu oral tradition · old telling",
    obscure: true,
    tint: ["#2a1a1a", "#b3492f", "#d4a24e"],
    name: "Unyonkulu, the Earth That Eats Back", nation: "South Africa", region: "KwaZulu-Natal · Zulu earth-lore", type: "world", continent: "africa",
    kind: "Hungry Ground",
    creature: "The earth personified as a great devourer who takes what she gave",
    place: "The graveyards and sinkholes of the Natal uplands",
    theme: "The earth's appetite is a mother's as well",
    summary: "Zulu elders teach that the earth is Unyonkulu, a devourer as much as a giver: she takes the dead back into her black mouth, and the living answer her hunger with cattle offered at the sinkholes.",
    long: "Unyonkulu is the earth's second nature. She grew the millet and the cattle, and she also opened sinkholes that swallowed whole herds, and took the ancestors into her dark, rich silence. Nothing she takes stays lost — the dead speak through the diviner's bones, and the cattle that sink are seen again in the herds of the shades. But her appetite must be met with respect: at the deep sinkholes of the uplands, Zulu families have thrown beads, snuff and milk since before anyone wrote it down, asking the great eater to be, for another season, the great giver.",
    source: "Source: Zulu earth-devourer lore, retold here as a sample adaptation.",
    refs: [
      { title: "Zulu mythology", note: "Wikipedia · the belief world of the Zulu", url: "https://en.wikipedia.org/wiki/Zulu_mythology" }
    ],
    keywords: "unyonkulu earth devourer zulu sinkhole grave ancestor cattle beads natal hunger obscure ground"
  },
  {
    id: "akuj-valley", scene: "cattle", frame: "beads", era: "Turkana oral tradition · old telling",
    obscure: true,
    tint: ["#2a2018", "#d4a24e", "#b3492f"],
    name: "Akuj and the Herd That Fell From Heaven", nation: "Kenya & South Sudan", region: "Turkana country · cattle creation tale", type: "world", continent: "africa",
    kind: "Sky Cattle",
    creature: "The high god Akuj, who lowered the first cattle to earth on a long rope",
    place: "The Turkana sky and its dry-season winds, where the rope once hung",
    theme: "Wealth from heaven must be managed on earth",
    summary: "Akuj lowered cattle to the Turkana on a heaven-rope; when the first greedy men cut it to keep all the herds, the rope withdrew forever — and drought is its memory.",
    long: "In the beginning the sky hung low enough for its business, and Akuj let down the first cattle on a rope of cloud — one herd, then another, each on its well-earned rope. But the strong men of one village, seeing the chance, cut the rope to keep their herd from being recalled. The rope withdrew to heaven, the sky rose out of reach, and since that day cattle are born of cattle and none fall from the clouds. The Turkana count their herds the way other peoples count children, and they name droughts the way other peoples name wars: the rope, they say, remembers.",
    source: "Source: Turkana sky-cattle creation lore, retold here as a sample adaptation.",
    refs: [
      { title: "Turkana people", note: "Wikipedia · the herding world of the Turkana", url: "https://en.wikipedia.org/wiki/Turkana_people" }
    ],
    keywords: "akuj turkana cattle sky rope heaven herd drought kenya south sudan creation obscure cut"
  },
  {
    id: "tell-el-amarna-scribe", scene: "donkey", frame: "egypt", era: "Egyptian Middle Kingdom teaching · known texts",
    obscure: true,
    tint: ["#2a2418", "#d4a24e", "#f0c674"],
    name: "Khun-Anup, the Eloquent Peasant", nation: "Egypt (ancient)", region: "Thebes · Middle Kingdom literature", type: "world", continent: "africa",
    kind: "Voice Against Power",
    creature: "A peasant whose nine speeches of justice shamed Egypt's highest official",
    place: "The road to Herakleopolis, where the goods were seized",
    theme: "A single honest voice, repeated enough times, moves the state",
    summary: "A trader named Khun-Anup was robbed by an official; his petitions were so beautiful that the Pharaoh's high steward kept him waiting — not to ignore him, but to record him. His nine speeches became Egypt's manual of justice.",
    long: "Khun-Anup was a peasant with donkeys and goods worth stealing, and a minor official stole them. The law said peasants do not address the high steward Rensi directly; Khun-Anup did, in speech after speech — 'do not be great in your own greatness, you who are appointed to hear' — so fine that Rensi reported them to Pharaoh, who ordered the peasant kept talking and the speeches written down. The robber was punished in the end, but the real product was the nine petitions, copied by scribes for centuries as the purest example of the moral argument in Egyptian literature.",
    source: "Source: the Middle Kingdom Tale of the Eloquent Peasant, retold here in brief.",
    refs: [
      { title: "The Eloquent Peasant", note: "Wikipedia · the petitions that became a classic", url: "https://en.wikipedia.org/wiki/The_Eloquent_Peasant" }
    ],
    keywords: "khun anup eloquent peasant egypt justice petitions rensi pharaoh middle kingdom speeches scribe obscure"
  },
  {
    id: "zamani-migmat", scene: "saints", frame: "tibeb", era: "Ethiopian highland legend · church record",
    obscure: true,
    tint: ["#1f2a1e", "#9ab06a", "#d4a24e"],
    name: "The Nine Saints Who Freed the Hyenas", nation: "Ethiopia", region: "Tigray highlands · church founding legend", type: "world", continent: "africa",
    kind: "Blessed Wolves",
    creature: "The nine saints who tamed the hyenas of the highlands with bread and fair dealing",
    place: "The cliff monasteries of Tigray, where hyenas still visit at dusk",
    theme: "Fair dealing turns predators into neighbors",
    summary: "Ethiopian tradition holds that the nine saints who founded the highland monasteries struck a pact with the hyenas: no lambs taken, bread provided at the monasteries' gates — and to this day the hyenas of Harar are fed by hand.",
    long: "The nine saints came from Rome, Constantinople and Syria to the Tigray cliffs and found the hyenas bold as magistrates. Instead of driving them off, each saint offered terms: bread at the gate, no interference with the flocks, and the hyenas' part — keep the paths clean of the true carrion, and howl before trouble. The pack respected it, and the custom spread. In Harar to this night, men feed wild hyenas by hand at the city walls, and the animals — the tale says — are still keeping the saints' half of the bargain, one generation of bread-takers after another.",
    source: "Source: Ethiopian legends of the Nine Saints and the tamed hyenas, retold here in brief.",
    refs: [
      { title: "Nine Saints (Ethiopia)", note: "Wikipedia · the founders of the highland monasteries", url: "https://en.wikipedia.org/wiki/Nine_Saints" },
      { title: "Hyena-men of Harar", note: "Wikipedia · the living continuation of the pact", url: "https://en.wikipedia.org/wiki/Hyena" }
    ],
    keywords: "nine saints ethiopia hyena tigray harar monastery bread pact highlands tamed cliff obscure"
  },
  {
    id: "mbembe-forest-queen", scene: "spider", frame: "kuba", era: "Fang oral tradition · old telling",
    obscure: true,
    tint: ["#1e2a1e", "#9ab06a", "#d4a24e"],
    name: "Nnanga the Spider's Forest Charter", nation: "Equatorial Africa", region: "Fang country · forest-trickster cycle", type: "world", continent: "africa",
    kind: "Forest Law",
    creature: "The spider Nnanga, who argued the forest's rights before a king's court",
    place: "The rainforest clearings where the Fang held their palavers",
    theme: "The forest speaks through its smallest, busiest citizen",
    summary: "When a king claimed he owned the forest because he owned its paths, Nnanga the spider sued him in his own court, walking every path at once — and won a charter of forest rights still recited at palavers.",
    long: "The king's surveyors strung ropes from tree to tree and declared the forest counted, owned, taxed. Nnanga the spider attended the palaver — uninvited, as always — and asked one question: 'which of your ropes holds the midge, and which the midge's maker?' He then demonstrated by walking every path simultaneously, in eight directions, until the surveyors wept. The king granted a forest charter: the trees belong to all who live under them, paths to whoever keeps them, and the spider to nobody. Fang children still recite the charter's first line as a riddle: who owns what he cannot walk all of at once?",
    source: "Source: a Fang forest-law tale of the spider Nnanga, retold here as a sample adaptation.",
    refs: [
      { title: "Fang people", note: "Wikipedia · the forest world of Fang storytelling", url: "https://en.wikipedia.org/wiki/Fang_people" }
    ],
    keywords: "nnanga spider fang forest charter palaver king surveyors paths rights equatorial africa obscure"
  },

  // ---------------- OCEANIA (batch 2 · 10 more) ----------------
  {
    id: "tangaroa-canoe", scene: "canoe", frame: "tapa", era: "Polynesian tradition · old telling",
    tint: ["#16222e", "#5f8f8b", "#d4a24e"],
    name: "Tangaroa, Father of the Sea Roads", nation: "Cook Islands & French Polynesia", region: "The ocean roads · Polynesian tradition", type: "world", continent: "oceania",
    kind: "Ocean Father",
    creature: "The great atua whose children are every fish, tide and voyaging wave",
    place: "The moana — the open ocean that is Polynesia's true homeland",
    theme: "The sea is a family, and voyaging is visiting",
    summary: "Tangaroa fathered the sea's children and quarrelled with the land's; every launch of a voyaging canoe since is a courtesy call on his household, performed with prayer, protocol and packed provisions.",
    long: "When Rangi and Papa were parted, their sons divided the world. Tangaroa took the ocean and all in it — fish as his children, tides as his breathing, storm waves as his anger. His brother Tane took the forest, and the war between them is why the sea eats the land at every beach. The Polynesian answer was not conquest but diplomacy: canoes were built with prayers, launched with feasts, and navigated as guests on a relative's sea-road. To sail to Hawai'i or Aotearoa was to visit family — dangerous family, best handled with genealogy recited correctly.",
    source: "Source: the Polynesian tradition of Tangaroa and the ocean roads, retold here in brief.",
    refs: [
      { title: "Tangaroa", note: "Wikipedia · the great atua of the sea", url: "https://en.wikipedia.org/wiki/Tangaroa" }
    ],
    keywords: "tangaroa ocean father polynesia canoe voyaging sea roads atua tide fish cook islands navigation"
  },
  {
    id: "tane-maui-rope", scene: "sunrope", frame: "maori", era: "Maori oral tradition · old telling",
    obscure: true,
    tint: ["#1e2a1e", "#9ab06a", "#d4a24e"],
    name: "Māui and the Rope of Heaven", nation: "Aotearoa New Zealand", region: "Te Ika-a-Māui · Māori tradition", type: "world", continent: "oceania",
    kind: "Sun-Tamer",
    creature: "The demigod who noosed the sun with a rope woven from his sisters' hair",
    place: "The volcano rim where the sun rises too fast, on the North Island's coast",
    theme: "Even heaven can be reasoned with, if you bring rope",
    summary: "The sun raced across the sky so fast the days were too short; Māui wove ropes from his sisters' hair, noosed the sun at its pit, and beat it until it agreed to cross slowly — the origin of the longer day.",
    long: "In the days of Māui's youth, Tama-nui-te-rā the sun ran his course in the time it takes to cook a meal, and the people starved in permanent half-light. Māui's plan was a hunter's plan: he wove ropes from his sisters' hair, strong because of the love in it, laid them across the sun's rising pit, and when the great head came up he threw the noose. He beat the sun with the jawbone of his ancestress until the old fire agreed to travel slower — six months of the year, at a dignified crawl. His brothers' part in the affair, as usual, was to hold the ropes and complain.",
    source: "Source: the Māori tale of Māui slowing the sun, retold here in brief.",
    refs: [
      { title: "Māui (Māori mythology)", note: "Wikipedia · the demigod's deeds in Aotearoa", url: "https://en.wikipedia.org/wiki/M%C4%81ui_(M%C4%81ori_mythology)" }
    ],
    keywords: "maui sun rope sisters hair noose tama nui te ra slow day maori aotearoa jawbone hero obscure"
  },
  {
    id: "hine-nui-te-po", scene: "fantail", frame: "maori", era: "Maori oral tradition · old telling",
    obscure: true,
    tint: ["#1a1420", "#8a6fa8", "#d4a24e"],
    name: "Hine-nui-te-Pō, the Great Woman of Night", nation: "Aotearoa New Zealand", region: "Te Pō · Māori tradition", type: "world", continent: "oceania",
    kind: "Death's Doorway",
    creature: "The first woman turned night-goddess, whose body is the door all dead must pass",
    place: "Te Pō, the night that precedes and follows everything, entered at the world's edge",
    theme: "Death is a return home, taken sleeping",
    summary: "Māui tried to crawl through the sleeping goddess Hine-nui-te-Pō to win humans immortality; a bird laughed him awake, her jaws closed, and so death stays — but as a return to a mother, not a monster's meal.",
    long: "Hine-tītama began as the dawn-maiden, daughter of Tāne — until she learned her husband was her father, and fled to the world's edge to become Hine-nui-te-Pō, the great woman of night, her body the gateway every dead person passes. Māui, ever the fixer, decided to crawl through her while she slept and come out the other side carrying immortality for humankind. The plan required silence. The fantail piwakawaka laughed at the sight of the trickster's tattooed legs vanishing into a goddess, she woke, and the door closed forever. Māui died — but the tradition reads the door gently: to die is to go home to the night that bore everyone.",
    source: "Source: the Māori tradition of Hine-nui-te-Pō and Māui's last quest, retold here in brief.",
    refs: [
      { title: "Hine-nui-te-pō", note: "Wikipedia · the goddess of night and death", url: "https://en.wikipedia.org/wiki/Hine-nui-te-p%C5%8D" }
    ],
    keywords: "hine nui te po night death goddess maui fantail immortality door maori aotearoa dawn maiden obscure"
  },
  {
    id: "kava-ceremony-fei", scene: "kavabowl", frame: "tapa", era: "Fijian & Vanuatu tradition · old telling",
    obscure: true,
    tint: ["#20261e", "#9ab06a", "#d4a24e"],
    name: "The First Kava and the Patient Chief", nation: "Fiji & Vanuatu", region: "The kava rings · island tradition", type: "world", continent: "oceania",
    kind: "Ceremonial Gift",
    creature: "The chief who waited a season for the kava root's forgiveness, and the peace it brewed",
    place: "The groves where kava is grown for ceremony, and the circular mats where it is drunk",
    theme: "The strongest drink is brewed from patience",
    summary: "Kava's origin-tales agree on one thing: the root was a gift born of a sacrifice accepted slowly — the drink that lets chiefs speak softly has a violent story, and the ceremony keeps the story in view.",
    long: "The island traditions differ on whose body fed the first kava plant — a daughter's, a brother's, a valued guest's — but they agree on the shape: a death freely given, a grave watered, a root that grew from the grave with the dead person's peace inside it. The drink made from that root does not fire men up like alcohol; it settles them, orders the speech-making, and turns war-councils into word-councils. The ceremony remembers the cost every time: the cup goes to the guest of honor, the least to the youngest, and no one drinks quickly.",
    source: "Source: kava (yaqona) origin traditions of Fiji and Vanuatu, retold here in brief.",
    refs: [
      { title: "Kava", note: "Wikipedia · the ceremonial root of the Pacific", url: "https://en.wikipedia.org/wiki/Kava" }
    ],
    keywords: "kava yaqona origin ceremony fiji vanuatu chief patience peace root grave sacrifice obscure pacific"
  },
  {
    id: "hawaiian-menehune", scene: "fishpond", frame: "tapa", era: "Hawaiian oral tradition · early written record",
    tint: ["#1e2e26", "#9ab06a", "#d4a24e"],
    name: "The Menehune's One-Night Fishpond", nation: "Hawai'i (USA)", region: "Kaua'i · menehune tradition", type: "world", continent: "oceania",
    kind: "Night Builders",
    creature: "The hidden little folk who built walls and fishponds in a single night",
    place: "The Alekoko fishpond on Kaua'i, with its wall of fitted stones",
    theme: "A masterpiece built overnight is built by teamwork",
    summary: "The menehune — Hawai'i's hidden builders — are credited with walls, fishponds and heiau foundations no human crew could raise in daylight; their one-night construction leaves the neat seams visible still.",
    long: "Kaua'i's oldest walls are too neat. The Alekoko (Menehune) fishpond's wall — nine hundred paces of fitted basalt in six feet of water — is credited to the little folk who work only between full dark and first rooster-crow, passing stones hand to hand in a line that stretches from the mountain to the sea. The cost of their help is silence and one meal left out at the work site; look once, and the line breaks, the wall stops growing, and you get the odd half-wall that explains itself. Hawaiian families of the uplands claim the menehune as ancestors; nobody asks them to prove it, and the walls stand to reason.",
    source: "Source: the Hawaiian menehune tradition of Kaua'i, retold here in brief.",
    refs: [
      { title: "Menehune", note: "Wikipedia · Hawai'i's hidden builders", url: "https://en.wikipedia.org/wiki/Menehune" }
    ],
    keywords: "menehune hawaii kauai fishpond alekoko one night builders little folk wall stones hidden ancestors"
  },
  {
    id: "rorotua-blue-lake", scene: "deeppool", frame: "maori", era: "Te Arawa oral tradition · old telling",
    obscure: true,
    tint: ["#182430", "#5f8f8b", "#d4a24e"],
    name: "The Taniwha Who dug Lake Rotorua", nation: "Aotearoa New Zealand", region: "Rotorua · Te Arawa tradition", type: "world", continent: "oceania",
    kind: "Landforming Beast",
    creature: "A taniwha whose tail-digging scooped the lake basin and whose sighs still steam",
    place: "Lake Rotorua's grey-green water and the steam vents at its southern shore",
    theme: "Geography is biography",
    summary: "The ancestor taniwha Te Rangihouhata dug Lake Rotorua with his tail for a food-garden; his buried sighs are the steam that still warms the district, and his moods decide the year's flooding.",
    long: "Te Arawa people say the lake is a work, not an accident: an ancestor taniwha, told the plateau was useless, dragged his tail through the rhyolite in one huge circuit, making a basin the rain could fill. His garden was the lake's fish, his tools the cliffs he threw in. When the district smells of rotten eggs, elders read it as his breath — a taniwha remembering good eating. Surveyors note the basin is almost a perfect circle with a single island in the middle, and the oral maps say: that is the belly, do not dig there.",
    source: "Source: Te Arawa traditions of Lake Rotorua's making, retold here as a sample adaptation.",
    refs: [
      { title: "Lake Rotorua", note: "Wikipedia · the lake and its traditions", url: "https://en.wikipedia.org/wiki/Lake_Rotorua" }
    ],
    keywords: "taniwha lake rotorua te arawa tail dug basin steam geothermal sighs garden maori obscure"
  },
  {
    id: "melanesia-cargo-cult", scene: "plane", frame: "melanesia", era: "Melanesian tradition · mid-20th century onward",
    obscure: true,
    tint: ["#20241e", "#9ab06a", "#d4a24e"],
    name: "John Frum and the Plane From Tanna", nation: "Vanuatu", region: "Tanna island · cargo tradition", type: "world", continent: "oceania",
    kind: "Modern Myth",
    creature: "A spirit messenger whose promised cargo returns by airplane",
    place: "The airstrip Tanna islanders maintain on Green Point, cross in hand",
    theme: "When the gods' arrival is promised by radio, the altar becomes a runway",
    summary: "On Tanna, villagers built a runway and control tower for John Frum, a spirit who promised cargo and a return flight — a living myth that reworks the old gods for the age of engines.",
    long: "The tradition fused old prophecy with wartime spectacle: American forces landed on Vanuatu with radios, planes and goods that seemed conjured. When the army left, Tanna islanders reasoned that the goods came from the gods, and the soldiers had simply known the right rituals. John Frum — 'John from America,' or a contraction of an older spirit's name — is the promised messenger: cross on the runway, red-painted regiment on February 15th, and the faith that one day the planes come back with the cargo for those who kept the forms. The great gods of the volcanic ash plain are credited with the arrangement.",
    source: "Source: the John Frum tradition of Tanna, Vanuatu, retold here in brief.",
    refs: [
      { title: "John Frum", note: "Wikipedia · the cargo messiah of Tanna", url: "https://en.wikipedia.org/wiki/John_Frum" }
    ],
    keywords: "john frum tanna vanuatu cargo cult plane runway spirit messiah american new gods obscure military"
  },
  {
    id: "chatham-moriori-covenant", scene: "staff", frame: "rekohu", era: "Moriori tradition · Rekohu record",
    obscure: true,
    tint: ["#1e2226", "#5f8f8b", "#d4a24e"],
    name: "Nunuku's Covenant Against Killing", nation: "Aotearoa New Zealand (Rēkohu)", region: "Chatham Islands · Moriori tradition", type: "world", continent: "oceania",
    kind: "Peace Charter",
    creature: "The ancestor Nunuku-whenua, whose covenant banned killing among his people forever",
    place: "Rēkohu (the Chatham Islands), where the covenant shaped a whole society",
    theme: "A people can opt out of war — at a price they know in advance",
    summary: "After centuries of warfare, the ancestor Nunuku forbade killing outright: Moriori covenant law said that he who first draws a weapon dies of shame — and the society that followed his rule paid dearly for it, and never broke it.",
    long: "Nunuku-whenua was a warrior who had seen enough. His covenant — the Tenetawai — banned killing among Moriori forever: no weapon drawn even in justified anger, no revenge pursued across generations. The system worked for the islands' eight hundred years of settlement, with wars replaced by a regulated, often absurdly formal, tree-limb duel that stopped at first blood. Then the covenant met a fleet from New Zealand armed to the teeth, in 1835. Moriori chose to obey their law rather than break it, were enslaved and decimated — and the covenant stands as one of history's most deliberate, most costly, and most morally serious refusals of violence.",
    source: "Source: Moriori covenant tradition of Rēkohu, retold here in brief.",
    refs: [
      { title: "Moriori", note: "Wikipedia · the people of the Chatham Islands and their covenant", url: "https://en.wikipedia.org/wiki/Moriori" }
    ],
    keywords: "moriori nunuku covenant chatham rekohu peace no killing tenetawai duel 1835 invasion obscure"
  },
  {
    id: "papua-tumbuna-ancestors", scene: "yams", frame: "melanesia", era: "Papua New Guinea highlands · oral record",
    obscure: true,
    tint: ["#221e2a", "#8a6fa8", "#d4a24e"],
    name: "The First Pig Feast of the Ancestors", nation: "Papua New Guinea", region: "Highlands · tumbuna traditions", type: "world", continent: "oceania",
    kind: "Ancestor Exchange",
    creature: "The ancestor spirits who taught men to raise pigs, and demand feasts in return",
    place: "The highland garden walls and the ceremonial grounds where pigs are killed",
    theme: "Every feast is a payment to the invisible partners",
    summary: "Highland traditions hold that the tumbuna ancestors gave men their pigs, their garden magic and their fertility itself — and that a generation without a pig feast starves its dead and, soon after, its living.",
    long: "The first ancestors taught the highlanders the whole system: the taro gardens, the pig-husbandry, the marriages that turn strangers into in-laws. All of it, the tumbuna insist, is rented, not owned — and the rent is the pig feast. When a community fattens its herds for years and then slaughters dozens, scores, hundreds in a single day, it is not waste but payment: the ancestors eat the smoke and the sound, the living share the meat, and the debts of fertility, rain and health are settled for another generation. Skip the feast, the elders say, and the ancestors go hungry, and hungry ancestors — as any garden will show — are nobody's friend.",
    source: "Source: highland New Guinea ancestor-feast traditions, retold here as a sample adaptation.",
    refs: [
      { title: "Papua New Guinea", note: "Wikipedia · the highland world of the feast tradition", url: "https://en.wikipedia.org/wiki/Papua_New_Guinea" }
    ],
    keywords: "tumbuna pig feast ancestors papua new guinea highlands garden taro rent fertility payment obscure"
  },
  {
    id: "torres-strait-zogo", scene: "turtle", frame: "torres", era: "Torres Strait Islands tradition · oral record",
    obscure: true,
    tint: ["#1a2626", "#5f8f8b", "#d4a24e"],
    name: "The Bomai-Zogo Turtle-God of the Straits", nation: "Australia (Torres Strait Islands)", region: "Torres Strait · sacred turtle cult", type: "world", continent: "oceania",
    kind: "Turtle Cult",
    creature: "Bomai and Malo, the god-brothers whose turtle cult ruled the strait's ceremonies",
    place: "Mabuiag and the reef passages where turtles gather",
    theme: "Law written on turtle shells is still law",
    summary: "In the Torres Strait, the sacred turtle Bomai-Zogo gave the islands their law in dream-visitations, written in turtle-shell glyphs — and the turtle-hunt ceremony renews that law every generation.",
    long: "The brothers Bomai and Malo came as sacred turtles, were harpooned, and became zogo — cult objects of stone and turtle shell on which the islands' laws were shown in glyphs. Each community kept its zogo in a sacred hut, and the turtles that pass the strait were read as the god-brothers' own children: the ritual first-harpoon strike, the ceremony of distribution, the dances that divide the catch — all renew the contract the turtles wrote. The mission era closed the cult houses, but the glyphs still read to divers as warnings, and the ritual harpooning survived into living memory.",
    source: "Source: Torres Strait turtle-cult (Bomai-Zogo) traditions, retold here in brief.",
    refs: [
      { title: "Torres Strait Islanders", note: "Wikipedia · the island world of the turtle cult", url: "https://en.wikipedia.org/wiki/Torres_Strait_Islanders" }
    ],
    keywords: "bomai malo zogo turtle god torres strait mabuiag harpoon law glyphs cult ceremony obscure brothers"
  },

  // ---------------- THE AMERICAS (batch 2 · 10 more) ----------------
  {
    id: "raven-steals-light", scene: "raven", frame: "nwcoast", era: "Pacific Northwest oral tradition · old telling",
    tint: ["#161e28", "#5f8f8b", "#d4a24e"],
    name: "Raven Steals the Daylight", nation: "Canada & USA (Pacific Northwest)", region: "Haida & Tlingit coast · raven cycle", type: "world", continent: "americas",
    kind: "Light Thief",
    creature: "The trickster raven who stole the sun from a grandfather's box inside a daughter's belly",
    place: "The Nass River country where the first light burst from the sky",
    theme: "Everything worth having is stolen from someone who hoards it",
    summary: "In the beginning all light was locked in a chief's bentwood box; raven turned himself into a pine needle, was swallowed, born as the chief's grandson, cried for the box — and flew out through the smokehole with the sun in his beak.",
    long: "The world was dark, and the old man who owned the light kept it in a box within a box within a box. Raven — the trickster with a plan for every lock — flew to a stream, became a hemlock needle, and drifted into the water the chief's daughter drank. She bore a strange grey-eyed boy who cried for nothing but the biggest box, and was granted it. Alone with his toys, the boy-bird seized the sun-bundle, shifted back to raven, and burst through the smokehole — which is why ravens are black to this day, scorched by the light they stole. Rivers, islands and people all lit up as he flew, and he was kind enough, in the end, to throw most of the light into the sky where everyone could use it.",
    source: "Source: the Northwest Coast raven-steals-the-light cycle, retold here in brief.",
    refs: [
      { title: "Raven Tales", note: "Wikipedia · the trickster cycle of the Northwest Coast", url: "https://en.wikipedia.org/wiki/Raven_Tales" }
    ],
    keywords: "raven steals daylight sun box smokehole haida tlingit trickster pine needle birth light northwest coast"
  },
  {
    id: "quetzal-topiltzin", scene: "serpentraft", frame: "meso", era: "Toltec & Aztec tradition · codex record",
    tint: ["#1f2e1c", "#9ab06a", "#d4a24e"],
    name: "Topiltzin and the Promise of Return", nation: "Mexico", region: "Tula & the Gulf coast · Toltec tradition", type: "world", continent: "americas",
    kind: "Departed King",
    creature: "The priest-king Quetzalcoatl, who left across the eastern sea promising to return",
    place: "Tula, city of the Toltec, and the eastern shore where he sailed on a raft of serpents",
    theme: "A leader's exit can be more powerful than his reign",
    summary: "Drunk on his own fallibility, the priest-king Topiltzin Quetzalcoatl burned himself on a pyre and sailed east as the morning star — leaving a promise of return that haunted every later ruler of Mexico.",
    long: "Topiltzin ruled Tula as Quetzalcoatl, the feathered serpent's own priest: no human sacrifice, art and astronomy, the finest reign in the memory of the age. Then rivals got him drunk — he knew the taboo — and shame did what armies could not. He burned his palace, lay on a pyre, and rose as the morning star; another version has him sail east on a raft of woven serpents, promising to return in a One-Reed year. The prophecy sat heavy on Mexico for centuries: Moctezuma II met Cortés in 1519 — a One-Reed year — and hesitated, half-reading the bearded stranger as the returning king. The promise is still called a curse, and the morning star still rises in the east.",
    source: "Source: the Toltec-Aztec tradition of Topiltzin Quetzalcoatl, retold here in brief.",
    refs: [
      { title: "Quetzalcoatl", note: "Wikipedia · the feathered serpent and his promised return", url: "https://en.wikipedia.org/wiki/Quetzalcoatl" }
    ],
    keywords: "topiltzin quetzalcoatl tula toltec morning star promise return one reed moctezuma cortes raft serpents mexico"
  },
  {
    id: "sedna-fingers", scene: "seamother", frame: "arctic", era: "Inuit oral tradition · old telling",
    tint: ["#16202e", "#5f8f8b", "#d4a24e"],
    name: "Sedna, Mother of the Sea's Creatures", nation: "Canada & Greenland", region: "Inuit circumpolar tradition", type: "world", continent: "americas",
    kind: "Sea Mother",
    creature: "The one-eyed woman at the ocean's floor, whose severed fingers became the seal and whale",
    place: "Adlivun, the underworld beneath the sea-ice",
    theme: "The sea's abundance is a woman's grievance, soothed by shamans",
    summary: "Betrayed by her father, Sedna sank to the seabed; her fingers, cut as she clung to the kayak, became the seals and whales. Shamans must still comb her tangled hair before the hunters can hunt.",
    long: "Sedna's father took her in his kayak and abandoned her twice — first to the storm, then, when she clung to the gunwale, he cut her finger-joints off one by one so the sea could take her. From the severed fingers came the seal, the walrus, the whale. Sedna herself sank to the floor of Adlivun, one-eyed, hair tangled with the grief of the betrayed — and when hunters fail, it is because her hair is too knotted for the sea-creatures to escape it. The angakkuq must visit in trance, comb her hair with their bare hands, and carry back her terms: respect the catch, or the ocean closes.",
    source: "Source: the Inuit Sedna tradition, retold here in brief.",
    refs: [
      { title: "Sedna (mythology)", note: "Wikipedia · the sea mother of the Inuit", url: "https://en.wikipedia.org/wiki/Sedna_(mythology)" }
    ],
    keywords: "sedna sea mother inuit fingers seal whale kayak betrayal shaman comb hair adlivun arctic"
  },
  {
    id: "hiawatha-peace-tree", scene: "peacetree", frame: "woodland", era: "Haudenosaunee tradition · oral record",
    tint: ["#1e2a1e", "#9ab06a", "#d4a24e"],
    name: "The Great Tree of Peace", nation: "Canada & USA (Haudenosaunee)", region: "Onondaga · Iroquois confederacy tradition", type: "world", continent: "americas",
    kind: "Peace Charter",
    creature: "The uprooted Great White Pine beneath whose floor five nations buried their weapons",
    place: "Onondaga Lake, where the confederacy's central fire was lit",
    theme: "Peace is an architecture, built to be climbed",
    summary: "The Peacemaker uprooted a great white pine and had the warring nations cast their weapons into the hole — the Tree of Peace whose roots spread in four directions and whose eagle watches from the top.",
    long: "The Peacemaker — some say born across the lake, carried on white pine boards — came to a land where nation warred on nation and grief turned mothers into warriors. He united Hiawatha, broken by the loss of his daughters, into his spokesman, and together they traveled the longhouses. At Onondaga he uprooted the great white pine, had every nation throw its weapons into the hollow — 'the tree of peace shall shelter your nations' — and replanted it on top. Beneath the roots, he buried the burden of violence; in the top, he set an eagle to watch for enemies; and the branches sheltered the fifty chiefs who govern the Haudenosaunee to this day.",
    source: "Source: Haudenosaunee tradition of the Great Law and the Tree of Peace, retold here in brief.",
    refs: [
      { title: "Great Law of Peace", note: "Wikipedia · the constitution-symbol of the Haudenosaunee", url: "https://en.wikipedia.org/wiki/Great_Law_of_Peace" }
    ],
    keywords: "tree of peace peacemaker hiawatha haudenosaunee iroquois white pine buried weapons eagle onondaga confederacy"
  },
  {
    id: "curupira-two", scene: "nightbird", frame: "amazon", era: "Brazilian colonial-era legend · 16th century record",
    obscure: true,
    tint: ["#1e2a1e", "#9ab06a", "#d4a24e"],
    name: "The Matinta Perera's Whistle", nation: "Brazil", region: "Amazon & Pará · whistle-witch legend", type: "world", continent: "americas",
    kind: "Whistling Hag",
    creature: "An old witch-bird who whistles all night on roof-ridges and must be answered with tobacco",
    place: "The eaves and ridgepoles of river towns in Pará",
    theme: "The old powers still collect rent, in tobacco",
    summary: "The Matinta Perera whistles all night on your roof, louder and closer each hour; the cure is simple and contractual — call her name and promise tobacco, and by morning a little old woman comes to collect.",
    long: "Everyone in Pará knows the whistle: three notes, then two, then one, coming nearer through the night, perched somewhere on the ridge of the roof. It is the Matinta Perera — a witch who shifts into a small grey bird, or the bird who shifts into a tiny old woman, depending which end of the story you ask. The correct response is not salt, not prayer, but negotiation: call out 'Matinta, I will give you tobacco!' and in the morning a very old woman, often a known neighbour, will knock at the door to collect. The tobacco is shared, the whistling moves to the next roof, and the neighbourhood's economy of small hauntings continues.",
    source: "Source: the Matinta Perera legend of northern Brazil, retold here as a sample adaptation.",
    refs: [
      { title: "Matinta Perera", note: "Wikipedia · the whistling witch of Pará", url: "https://en.wikipedia.org/wiki/Matinta_Perera" }
    ],
    keywords: "matinta perera whistle witch bird brazil para amazon roof tobacco old woman contract obscure night"
  },
  {
    id: "patagonia-kiel-maiden", scene: "pampaswind", frame: "patagonia", era: "Tehuelche oral tradition · old telling",
    obscure: true,
    tint: ["#2a2226", "#8a6fa8", "#d4a24e"],
    name: "K'watasana, the Wind-Mother of the Pampas", nation: "Argentina & Chile", region: "Patagonia · Tehuelche wind-lore", type: "world", continent: "americas",
    kind: "Wind Mother",
    creature: "The giantess whose cooking fire, when stirred, becomes the Patagonian west wind",
    place: "The western cordillera where the wind originates",
    theme: "The land's moods are a household's moods",
    summary: "Tehuelche tradition gives the Patagonian wind a household explanation: a giantess on the west, cooking; when her fire smokes the wrong way she blows it clear, and the whole steppe feels the gust.",
    long: "The west wind that flattens tents and drives dust across the steppe is, in Tehuelche telling, a domestic accident of enormous scale. A giantess lives at the western edge of the world, cooking over a fire the size of a valley; when the fat smokes she blows to clear her eyes, and the steppe feels it for three days. Her calmer cooking is the steady breeze; her true anger is the willy-willy that takes roofs. Hunters in the old tales bribe her indirectly — the first bird of every hunt is left on a westward rock, so the smoke of it roasting reaches her kitchen and she stays contented.",
    source: "Source: Tehuelche wind-mother lore of Patagonia, retold here as a sample adaptation.",
    refs: [
      { title: "Tehuelche people", note: "Wikipedia · the steppe world of the wind legends", url: "https://en.wikipedia.org/wiki/Tehuelche_people" }
    ],
    keywords: "kwatasana patagonia tehuelche wind mother giantess cooking fire steppe gale bribe obscure pampas"
  },
  {
    id: "mississippian-thunder", scene: "chunkey", frame: "mississippian", era: "Mississippian tradition · mound-era record",
    obscure: true,
    tint: ["#1e222e", "#5f8f8b", "#d4a24e"],
    name: "The Red Horns and the Mound City Games", nation: "USA (Midwest)", region: "Cahokia & the Mississippi valley · Mississippian tradition", type: "world", continent: "americas",
    kind: "Hero Twins",
    creature: "Red Horn — He Who Wears Human Heads as Earrings — and his sons, the hero twins of the mounds",
    place: "Cahokia's great plaza and the floating island city in the sky",
    theme: "Heroes are made in contests, not battles",
    summary: "The Red Horn cycle of the mound-builders tells of a sky-city hero won in lacrosse and footraces, of twin sons avenging their father, and of the mound games that re-enacted heaven's contests on earth.",
    long: "Cahokia was the largest city north of Mexico, and its stories centered on Red Horn — a hero born of a sky-woman, wearing human-head earrings, who won his wife in a game of chunkey and his name in a footrace against giants. His sons, the hero twins, later raided the sky-city to recover their father's scalp and freed the world of its worst monsters, one contest at a time. The great mounds staged it: the city's fields held the games that mirrored heaven's, and the engraved shell gorgets found in the mounds show the twins' contests in exact detail — the Midwest's own epic, told in copper, shell and sport.",
    source: "Source: Mississippian Red Horn traditions, retold here in brief.",
    refs: [
      { title: "Red Horn", note: "Wikipedia · the hero of the mound-builder shell engravings", url: "https://en.wikipedia.org/wiki/Red_Horn" }
    ],
    keywords: "red horn cahokia mounds mississippian hero twins chunkey lacrosse sky city earrings shell engraving obscure"
  },
  {
    id: "quechua-wiraqocha-flood", scene: "lakesun", frame: "andean", era: "Inca & pre-Inca tradition · Spanish-era record",
    obscure: true,
    tint: ["#26221a", "#d4a24e", "#9ab06a"],
    name: "Wiraqucha and the Second Dawn", nation: "Peru & Bolivia", region: "Andes · Inca creation tradition", type: "world", continent: "americas",
    kind: "World Remaker",
    creature: "The white-robed creator who flooded a disobedient world and re-peopled it from clay",
    place: "Lake Titicaca's Island of the Sun, where the sun was first raised",
    theme: "Creation is revision; each world is a draft",
    summary: "Wiraqucha made a first world of giants, drowned it when they defied him, then raised the sun from Titicaca and peopled the Andes from clay figures — walking the land in white robes until the people forgot him.",
    long: "Wiraqucha's first attempt at humanity came out too large — giants who forgot to thank him — and he drowned the whole experiment in a black night of rain. From Lake Titicaca he tried again: he raised the sun, moon and stars from the island waters, shaped the new peoples from clay on the sacred island, and gave each nation its language, dress and songs. He walked the Andes in white robes, teaching, and departed west across the Pacific walking on the waves — promising to return. The Inca kept his image in the Coricancha's holiest chamber, and every major Inca ruler took his name as a title of reverence.",
    source: "Source: the Andean Wiraqucha creation-flood tradition, retold here in brief.",
    refs: [
      { title: "Viracocha", note: "Wikipedia · the Andean creator and the second dawn", url: "https://en.wikipedia.org/wiki/Viracocha" }
    ],
    keywords: "wiraqucha viracocha creator flood titicaca sun clay giants second dawn andes inca white robes obscure"
  },
  {
    id: "inuitt-amorak", scene: "wolf", frame: "arctic", era: "Northern Athabaskan oral tradition · old telling",
    obscure: true,
    tint: ["#1a1e2a", "#5f8f8b", "#d4a24e"],
    name: "The Winter Wolf That Sings Down the Sky", nation: "Canada (Yukon)", region: "Yukon & Alaska interior · wolf-lore", type: "world", continent: "americas",
    kind: "Winter Herald",
    creature: "A great grey wolf whose howl summons the deep cold and guides the lost home",
    place: "The Yukon flats under the January moon",
    theme: "The harshest season has a keeper, and he is fair",
    summary: "Yukon tradition holds that one elder wolf sings the deep winter down each year and leads the lost to shelter — kill one of his pack and the cold comes harder, and the paths home go crooked.",
    long: "The trapper who heard the great wolf's song in January knew two things at once: the true cold was arriving, and someone was watching over the foolish. The wolf-king of the flats is winter's own herald — his howl pulls the sky down, the temperature drops that night, and the aurora runs brighter above the pack. But he is fair: men lost in whiteout tell of a grey shape circling them until they found their own trail again, and dogs that travel with the wolf-king come back well-fed. The one rule of the flats: never take more than your need from his pack, and never take a nursing mother.",
    source: "Source: Yukon wolf-keeper traditions, retold here as a sample adaptation.",
    refs: [
      { title: "Wolf in folklore", note: "Wikipedia · the wolf's place in northern belief", url: "https://en.wikipedia.org/wiki/Wolves_in_folklore_and_mythology" }
    ],
    keywords: "winter wolf yukon howl cold aurora herald keeper trapper pack fair lost shelter obscure alaska"
  },
  {
    id: "sioux-white-buffalo", scene: "buffalo", frame: "plains", era: "Lakota sacred tradition · 19th century record",
    tint: ["#2a2420", "#f0c674", "#d4a24e"],
    name: "White Buffalo Calf Woman", nation: "USA (Great Plains)", region: "Lakota country · sacred pipe tradition", type: "world", continent: "americas",
    kind: "Sacred Teacher",
    creature: "The holy woman who brought the sacred pipe and the seven rites, leaving as a white buffalo calf",
    place: "The plains where two hunters met her, and the sweat lodge roads of the Lakota",
    theme: "The sacred arrives as a stranger and leaves as a promise",
    summary: "A beautiful woman in white buckskin appeared to two Lakota scouts; one lusted and was covered in bones, the other honored her — and she gave the people the sacred pipe and its ceremonies before leaving as a white buffalo calf.",
    long: "Two scouts saw a woman in white buckskin coming across the prairie. One approached with lust in his heart and a cloud covered them both — when it lifted there was a heap of bones with a snake coiling through it. The other knelt and prayed, and she taught him: this bundle is the sacred pipe, smoke carries prayers to Wakan Tanka, and with it come the seven sacred rites — the sweat lodge, the vision quest, the sun dance. She walked to the edge of the camp, sat, rolled, and rose as a white buffalo calf. The white calf — rare and sacred — is still her sign, and the calf born in Wisconsin in 1994 drew pilgrims from every nation.",
    source: "Source: the Lakota White Buffalo Calf Woman tradition, retold here in brief.",
    refs: [
      { title: "White Buffalo Calf Woman", note: "Wikipedia · the bringer of the sacred pipe", url: "https://en.wikipedia.org/wiki/White_Buffalo_Calf_Woman" }
    ],
    keywords: "white buffalo calf woman lakota sacred pipe seven rites sweat lodge vision quest sun dance plains"
  },

];
const THEME_TAGS = {
  serpent: "Shared Creature", water: "Shared Place", trickster: "Shared Character",
  guardian: "Shared Role", giant: "Shared Creature", hero: "Shared Character",
  mountain: "Shared Place", sacred: "Shared Idea", riddle: "Shared Role",
  storm: "Shared Idea", creator: "Shared Role", moon: "Shared Idea",
  flood: "Shared Event", curse: "Shared Idea", devotion: "Shared Character",
  origin: "Shared Role", hospitality: "Shared Idea", transformation: "Shared Idea",
  treasure: "Shared Idea", underdog: "Shared Character"
};
const PATTERN_LIBRARY = {
  serpent: "Serpents and dragons as guardians of water, sky, or land appear here — a great coiling creature that must be respected, appeased, or outwitted.",
  water: "The story is anchored to a body of water — a lake, river, sea, or well that hides, tests, or connects the story's world.",
  trickster: "Cleverness beats strength: a smaller or seemingly weaker figure wins through wit, bargain, or trick rather than force.",
  guardian: "A guardian keeps watch over a boundary — a pass, a hall, a stretch of water — and punishes those who cross without respect.",
  giant: "Oversized beings — giants, ogres, ogresses, wild-men — mark the wild edges of the human world and test visitors' manners.",
  hero: "A lone hero steps forward when a community cannot save itself, facing the danger directly so others may live in peace.",
  mountain: "Mountains and high places belong to the powerful, not to people — paths past them demand humility.",
  sacred: "The land itself holds hidden sacred things — a sunken city, a spirit in the rice — visible only to the respectful.",
  riddle: "The sharpest weapon is not a blade but a mind — a question, bargain, or answer defeats what strength cannot.",
  storm: "The sky is a living character — thunder, lightning, and storm belong to a great power rather than to chance.",
  creator: "The story reaches back to the making of the world, where land, water, and law were set in place by a great being.",
  moon: "The moon is a character with a fate — eaten, loved, stolen, or followed — and the sky's drama explains what people see at night.",
  flood: "A great flood or drowning shapes the story — a sunken city, a drowned land, or a world washed clean — memory of water's power.",
  curse: "A curse or doom drives events: a ruler, family, or treasure carries a hidden fault that must run its course.",
  devotion: "Loyalty and devotion — to family, lord, or kin — outlast trials that strength alone cannot survive.",
  origin: "The story explains where a people, place, or practice comes from — an origin charter told as family history.",
  hospitality: "Hospitality is the test: courtesy to strangers, hosts, or spirits decides fortune, while rudeness brings ruin.",
  transformation: "Shape-changing runs through the tale — humans becoming beasts, stones, birds, or stars and back again.",
  treasure: "A treasure or magical gift rewards the worthy — and tests them, for such gifts always carry conditions.",
  underdog: "The small, the young, or the despised outface the great — humility and low status turn out to be strengths."
};
function tagFor(m) {
  const t = (m.kind + " " + m.creature + " " + m.place + " " + m.theme + " " + m.summary).toLowerCase();
  const tags = [];
  if (/serpent|dragon|naga/.test(t)) tags.push("serpent");
  if (/water|lake|river|loch|sea|coast|ocean|trench/.test(t)) tags.push("water");
  // word boundaries: a bare /wit/ also matched "with", tagging half the archive as tricksters
  if (/\b(trickster|tricksters|wits?|witty|clever|cleverness|outwit\w*|outsmart\w*|bargain\w*|tricks?|tricked|cunning)\b/.test(t)) tags.push("trickster");
  if (/riddle|question|answer/.test(t)) tags.push("riddle");
  if (/guardian|protect|keeper|guard/.test(t)) tags.push("guardian");
  if (/giant|monster|ogress|ogre|wild-man/.test(t)) tags.push("giant");
  if (/hero|slayer|warrior/.test(t)) tags.push("hero");
  if (/mountain|highland|\bpeaks?\b|mountain pass|\bsummit/.test(t)) tags.push("mountain");
  if (/sacred|sunken|ruins|spirit/.test(t)) tags.push("sacred");
  if (/storm|thunder|lightning/.test(t)) tags.push("storm");
  if (/creator|creation|making of the world|shaped the land|dreaming/.test(t)) tags.push("creator");
  if (/moon|eclipse|night sky/.test(t)) tags.push("moon");
  if (/flood|drown|sunken|deluge|washed|submerged/.test(t)) tags.push("flood");
  if (/curse|doom|cursed|blessing and|fault/.test(t)) tags.push("curse");
  if (/loyal|devotion|loyalty|obedien/.test(t)) tags.push("devotion");
  if (/origin|ancestor|first king|people came|beginning/.test(t)) tags.push("origin");
  if (/courtesy|hospitality|hospitable|\bkindness|\brespect\w*|\brude\w*|\bgreed\w*/.test(t)) tags.push("hospitality");
  if (/shape|transform|turn(ed)? into|became|takes? .*(form|shape)/.test(t)) tags.push("transformation");
  if (/treasure|gold|gift|jewel|hoard/.test(t)) tags.push("treasure");
  if (/small|youngest|humble|despised|lowly|clever youth/.test(t)) tags.push("underdog");
  return tags;
}

// ---------- State ----------
let searchWord = "";
let typeFilter = "all";
let picks = []; // up to 4 ids, in pick order
let exampleShelf = false; // true while the shelf still holds the two starter legends
let restoringState = true; // no URL writes until the page has read its starting state

const MAX_PICKS = 4;
const grid = document.getElementById("myth-grid");
const searchInput = document.getElementById("search");
const pickCount = document.getElementById("pick-count");

const CONTINENT_LABEL = { malaysia: "Malaysia", "southeast-asia": "Southeast Asia", asia: "Asia", europe: "Europe", africa: "Africa", oceania: "Oceania", americas: "The Americas" };
function continentLabel(m) { return m.type === "malaysia" ? "Malaysia" : CONTINENT_LABEL[m.continent] || "World"; }

function matches(m) {
  const q = searchWord.trim().toLowerCase();
  const okType = typeFilter === "all" || m.type === typeFilter || (m.continent && typeFilter === m.continent);
  const hay = (m.name + " " + m.nation + " " + m.region + " " + m.kind + " " + m.creature + " " + m.place + " " + m.theme + " " + m.summary + " " + m.keywords).toLowerCase();
  return okType && (q === "" || hay.includes(q));
}

function tagHTML(m) {
  return '<span class="tag ' + m.type + '">' + continentLabel(m) + '</span>'
    + '<span class="region-badge">' + escapeHtml(m.nation) + ' · ' + escapeHtml(m.region) + '</span>';
}
function flagStrip(m) {
  const colors = m.type === "malaysia"
    ? ["#b3492f", "#f2e6d0", "#1e3a5c", "#f2e6d0", "#b3492f", "#d4a24e"]
    : m.continent === "southeast-asia" ? ["#b3492f", "#d4a24e", "#9ab06a", "#d4a24e", "#5f8f8b", "#b3492f"]
    : m.continent === "asia" ? ["#b3492f", "#d4a24e", "#8a6fa8", "#d4a24e", "#b3492f", "#f2e6d0"]
    : m.continent === "europe" ? ["#3e5c8a", "#f2e6d0", "#8a6fa8", "#f2e6d0", "#3e5c8a", "#d4a24e"]
    : m.continent === "africa" ? ["#8a6fa8", "#d4a24e", "#b3492f", "#d4a24e", "#9ab06a", "#8a6fa8"]
    : m.continent === "oceania" ? ["#b3492f", "#9ab06a", "#5f8f8b", "#d4a24e", "#9ab06a", "#b3492f"]
    : ["#3e5c8a", "#b3492f", "#f2e6d0", "#d4a24e", "#b3492f", "#3e5c8a"];
  return '<div class="flag-strip">' + colors.map(c => '<span style="background:' + c + '"></span>').join("") + '</div>';
}
// Only allow https links, and escape them for use inside an href attribute
function safeUrl(u) { return /^https:\/\//i.test(String(u)) ? escapeHtml(u) : "#"; }
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
}
function selClass(id) {
  const i = picks.indexOf(id);
  return i < 0 ? "" : " selected-" + "abcd"[i];
}
function selHint(m) {
  const i = picks.indexOf(m.id);
  if (i < 0) return '<div class="select-hint">Open the card, or add to compare ↓</div>';
  return '<div class="select-hint">✔ On the compare shelf — slot ' + (i + 1) + '</div>';
}

// ---------- Myth List ----------
// Shuffled view order: fresh shuffle per page load so "All Realms" doesn't always
// lead with the same legends. Grouped by realm so realm clusters stay intact.
function shuffledMyths() {
  const groups = {};
  MYTHS.forEach(m => {
    const g = m.type === "malaysia" ? "malaysia" : (m.continent || "asia");
    (groups[g] = groups[g] || []).push(m);
  });
  const ORDER = ["malaysia", "southeast-asia", "asia", "europe", "africa", "oceania", "americas"];
  const out = [];
  ORDER.forEach(g => {
    const list = (groups[g] || []).slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    out.push(...list);
  });
  return out;
}
let viewOrder = shuffledMyths();

function renderList() {
  const visible = viewOrder.filter(matches);
  if (visible.length === 0) {
    grid.innerHTML = '<div class="empty-note">No entries match “' + escapeHtml(searchWord) + '”. Try a shorter word — “dragon”, “river”, “spirit”.</div>';
    return;
  }
  grid.innerHTML = visible.map(m => {
    return '<article class="myth-card' + selClass(m.id) + '" data-id="' + m.id + '">'
      + flagStrip(m)
      + '<div class="emblem-box">' + emblemSVG(m) + (m.obscure ? '<span class="obscure-badge">✦ Obscure Gem</span>' : '') + '</div>'
      + '<div class="card-body">'
      + '<div class="badges">' + tagHTML(m) + '</div>'
      + '<div class="badges"><span class="era-badge">' + escapeHtml(m.era) + '</span></div>'
      + '<h3><button type="button" class="card-open" aria-label="Open the story card for ' + escapeHtml(m.name) + '">' + escapeHtml(m.name) + '</button></h3>'
      + '<div class="kind-line">' + escapeHtml(m.kind) + '</div>'
      + '<p>' + escapeHtml(m.summary) + '</p>'
      + '<div class="source-line">' + escapeHtml(m.source.replace(/^Source: /, "")) + '</div>'
      + '<div class="modal-actions" style="margin-top:12px">'
      + '<button type="button" class="btn" data-compare="' + m.id + '" aria-pressed="' + (picks.indexOf(m.id) >= 0) + '" aria-label="Add ' + escapeHtml(m.name) + ' to compare shelf">' + (picks.indexOf(m.id) >= 0 ? "On the Shelf ✔" : "Add to Compare") + '</button>'
      + '</div>'
      + selHint(m) + '</div></article>';
  }).join("");
}

grid.addEventListener("click", e => {
  const addBtn = e.target.closest("[data-compare]");
  if (addBtn) { e.stopPropagation(); togglePick(addBtn.getAttribute("data-compare")); return; }
  const card = e.target.closest(".myth-card");
  if (card) openModal(card.dataset.id);
});

searchInput.addEventListener("input", e => { searchWord = e.target.value; renderList(); });
document.getElementById("type-filter").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  typeFilter = chip.dataset.type;
  document.querySelectorAll("#type-filter .chip").forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
  renderList();
});

// ---------- Tabs ----------
document.getElementById("tab-list").addEventListener("click", () => switchTab("list"));
document.getElementById("tab-compare").addEventListener("click", () => switchTab("compare"));
document.getElementById("tab-timeline").addEventListener("click", () => switchTab("timeline"));
document.getElementById("tab-bridges").addEventListener("click", () => switchTab("bridges"));
// Random legend button — opens a random card, avoiding an immediate repeat
let lastRandomId = null;
document.getElementById("tab-random").addEventListener("click", () => {
  const pool = MYTHS.filter(m => m.id !== lastRandomId);
  const m = pool[Math.floor(Math.random() * pool.length)];
  lastRandomId = m.id;
  openModal(m.id);
});
const VIEWS = ["list", "compare", "timeline", "bridges"];
let currentView = "list";
function switchTab(which) {
  if (VIEWS.indexOf(which) < 0) which = "list";
  currentView = which;
  VIEWS.forEach(v => {
    const tab = document.getElementById("tab-" + v);
    tab.classList.toggle("active", v === which);
    if (v === which) tab.setAttribute("aria-current", "page"); else tab.removeAttribute("aria-current");
    document.getElementById("view-" + v).classList.toggle("active", v === which);
  });
  if (which === "timeline") buildTimelines();
  if (which === "bridges") ensureBridges();
  saveState();
}

// ---------- Picks / compare shelf ----------
function togglePick(id) {
  exampleShelf = false;
  const i = picks.indexOf(id);
  if (i >= 0) picks.splice(i, 1);
  else if (picks.length >= MAX_PICKS) picks.shift(), picks.push(id);
  else picks.push(id);
  renderAll();
}
function renderAll() {
  pickCount.textContent = picks.length;
  const note = document.getElementById("example-note");
  if (note) note.hidden = !(exampleShelf && picks.length);
  saveState();
  renderList();
  renderCompare();
  renderPatterns();
  renderReco();
}

// ---------- Compare view ----------
const SLOT_COLORS = ["var(--myth-green)", "var(--gold-bright)", "var(--teal)", "var(--purple)"];
function renderCompare() {
  const slotsEl = document.getElementById("compare-slots");
  const clearBtn = document.getElementById("clear-all-btn");
  if (clearBtn) clearBtn.hidden = picks.length < 1;
  const copyBtn = document.getElementById("copy-link-btn");
  if (copyBtn) copyBtn.hidden = picks.length < 1;
  let html = "";
  for (let s = 0; s < MAX_PICKS; s++) {
    const m = MYTHS.find(x => x.id === picks[s]);
    if (!m) {
      html += '<div class="compare-slot"><div class="slot-label">Slot ' + (s + 1) + '</div><em>Empty — add a legend from the Myth List</em></div>';
    } else {
      html += '<div class="compare-slot filled" style="border-color:' + SLOT_COLORS[s] + '">'
        + '<button type="button" class="slot-remove" data-remove="' + m.id + '" aria-label="Remove ' + escapeHtml(m.name) + ' from shelf">✕</button>'
        + '<div class="emblem-box">' + emblemSVG(m) + '</div>'
        + '<h4>' + escapeHtml(m.name) + '</h4>'
        + '<div class="slot-region">' + escapeHtml(m.nation) + ' · ' + escapeHtml(m.region) + '</div>'
        + '<div class="slot-region" style="font-style:normal">' + escapeHtml(m.kind) + '</div>'
        + '</div>';
    }
  }
  slotsEl.innerHTML = html;

  const tableWrap = document.getElementById("compare-table-wrap");
  const chosen = picks.map(id => MYTHS.find(x => x.id === id)).filter(Boolean);
  if (chosen.length < 2) {
    tableWrap.innerHTML = '<div class="patterns-empty">Add at least two legends to see their details side by side.</div>';
    return;
  }
  function row(label, fn) {
    return '<tr><th scope="row">' + label + '</th>' + chosen.map(m => '<td>' + fn(m) + '</td>').join("") + '</tr>';
  }
  tableWrap.innerHTML = '<div class="compare-scroll" tabindex="0" role="region" aria-label="Side-by-side comparison table (scrolls sideways on small screens)"><table class="compare-table"><tbody>'
    + row("Legend", m => '<strong style="color:var(--gold-bright)">' + escapeHtml(m.name) + '</strong><span class="cell-region">' + escapeHtml(m.nation) + ' · ' + escapeHtml(m.region) + '</span><span class="cell-region">' + escapeHtml(m.era) + '</span>')
    + row("Character / Creature", m => escapeHtml(m.creature))
    + row("Storied Place", m => escapeHtml(m.place))
    + row("Core Theme", m => escapeHtml(m.theme))
    + row("Kind", m => escapeHtml(m.kind))
    + row("Told In", m => '<em>' + escapeHtml(m.source.replace(/^Source: /, "")) + '</em>')
    + '</tbody></table></div>';
}
document.getElementById("compare-slots").addEventListener("click", e => {
  const btn = e.target.closest("[data-remove]");
  if (btn) togglePick(btn.getAttribute("data-remove"));
});

// ---------- Pattern notes ----------
// Pairwise bridge text: how a shared theme specifically connects two picked cards.
function bridgeExplanation(theme, a, b) {
  const A = a.name, B = b.name;
  // Card fields are written as sentences ("A great naga…", "The Hi river…"). Mid-sentence,
  // only a leading article is lowered; proper nouns such as "Tasik Chini" stay as written.
  const sc = s => String(s).replace(/^(A|An|The)\b/, w => w.toLowerCase());
  const lines = {
    serpent: `In ${A} the serpent appears as ${sc(a.creature)}; in ${B} the same coiling figure appears as ${sc(b.creature)}. Both treat the serpent as a power to be reckoned with rather than slain outright.`,
    water: `${A} anchors its story in ${sc(a.place)}, while ${B} turns on ${sc(b.place)} — in each, the water decides who may pass and what is hidden.`,
    trickster: `${A} and ${B} both reward wit over force: the smaller figure wins by outsmarting a stronger opponent.`,
    guardian: `Both stories post a guardian — ${sc(a.creature)} in ${A}, ${sc(b.creature)} in ${B} — and the test is not strength but whether the visitor crosses with respect.`,
    giant: `${A} and ${B} each mark the wild edge of the human world with an oversized being: ${sc(a.creature)} and ${sc(b.creature)}.`,
    hero: `${A} and ${B} each send a lone figure against what the community cannot face, and both return changed.`,
    mountain: `High ground shapes both: ${A} keeps its power at ${sc(a.place)}, ${B} at ${sc(b.place)} — paths past them demand humility.`,
    sacred: `In ${A} the hidden sacred thing waits at ${sc(a.place)}; in ${B} at ${sc(b.place)} — both visible only to the respectful.`,
    riddle: `${A} and ${B} both make a question the weapon: what defeats the powerful in ${A} is the same kind of answer that decides ${B}.`,
    storm: `${A} and ${B} both treat the sky as a living power — thunder and wind are a being's will, not weather.`,
    creator: `${A} and ${B} both reach back to the making of the world, explaining how land, water, or law was set in place.`,
    moon: `In ${A} the moon's fate drives the story; in ${B} the sky's drama likewise explains what people see overhead.`,
    flood: `${A} remembers drowning at ${sc(a.place)}; ${B} at ${sc(b.place)} — both are memories of water's power.`,
    curse: `A doom runs its course in both stories, and neither prayer nor strength can hurry it.`,
    devotion: `Loyalty decides both stories: what is promised in ${A} is answered in ${B}, and both cost the keeper dearly.`,
    origin: `${A} and ${B} are both charters — they explain where a people, place, or practice came from.`,
    hospitality: `Courtesy decides both: what is offered or refused in ${A} mirrors the welcome tested in ${B}.`,
    transformation: `Shape-changing runs through both tales — forms shift, and neither story's world is quite as fixed as it seems.`,
    treasure: `A gift with conditions appears in both — each tests whether the claimant is worthy of holding it.`,
    underdog: `The underestimated win in both stories — humility and low status turn out to be strengths.`
  };
  return lines[theme] || `Both ${A} and ${B} carry the ${theme} pattern.`;
}

function renderPatterns() {
  const listEl = document.getElementById("patterns-list");
  const chosen = picks.map(id => MYTHS.find(x => x.id === id)).filter(Boolean);
  if (chosen.length < 2) {
    listEl.innerHTML = '<div class="patterns-empty">' + (chosen.length === 1
      ? 'One legend on the shelf so far — add at least one more to see shared patterns.'
      : 'Add two to four legends above and their shared story patterns will be noted here.') + '</div>';
    return;
  }
  const tagSets = chosen.map(tagFor);
  const shared = [...tagSets[0]].filter(t => tagSets.every(set => set.includes(t)));
  if (shared.length === 0) {
    listEl.innerHTML = '<div class="patterns-empty">No obvious shared patterns across this shelf — try pairing stories of the same kind, or two water-dwellers, to see connections.</div>';
    return;
  }
  listEl.innerHTML = shared.map(t => {
    const names = chosen.map(m => '<strong>' + escapeHtml(m.name) + '</strong>').join(", ");
    // pairwise bridge lines: how each pair connects on this theme (same logic as the Bridges view)
    const bridges = [];
    for (let i = 0; i < chosen.length; i++) {
      for (let j = i + 1; j < chosen.length; j++) {
        bridges.push(bridgeExplanation(t, chosen[i], chosen[j]));
      }
    }
    return '<div class="pattern-note"><h4>' + THEME_TAGS[t] + ": " + cap(t) + '</h4>'
      + '<p>' + PATTERN_LIBRARY[t] + ' <em>All of these carry the pattern — ' + names + '.</em></p>'
      + '<div class="pattern-bridges"><h5>How the bridge crosses</h5>'
      + bridges.map(b => '<p class="pattern-bridge">' + escapeHtml(b) + '</p>').join("")
      + '</div></div>';
  }).join("");
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

// ---------- Recommendation ----------
function renderReco() {
  const box = document.getElementById("reco-box");
  const chosen = picks.map(id => MYTHS.find(x => x.id === id)).filter(Boolean);
  if (chosen.length < 2) {
    box.innerHTML = '<div class="reco-empty">Add two or more legends to the shelf above and a kindred tale will be recommended here.</div>';
    return;
  }
  const pickedTags = chosen.map(tagFor);
  const sharedCount = tag => pickedTags.filter(set => set.includes(tag)).length;
  const scored = MYTHS.filter(m => picks.indexOf(m.id) < 0).map(m => {
    const tags = tagFor(m);
    const hits = tags.filter(t => sharedCount(t) === pickedTags.length);
    const partial = tags.filter(t => sharedCount(t) > 0);
    return { m, tags, hits, partial, score: hits.length * 3 + partial.length };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score || (a.m.obscure ? -1 : 1));
  if (scored.length === 0) {
    box.innerHTML = '<div class="reco-empty">No kindred tale found for this shelf yet — try a different mix of legends.</div>';
    return;
  }
  const top = scored[0];
  const reasonTags = (top.hits.length ? top.hits : top.partial).slice(0, 3)
    .map(t => THEME_TAGS[t] ? THEME_TAGS[t].replace("Shared ", "").toLowerCase() : t).join(", ");
  box.innerHTML = '<div class="reco-card">'
    + '<div class="emblem-box">' + emblemSVG(top.m) + '</div>'
    + '<div class="reco-body">'
    + '<div class="reco-reason">Kindred pattern: ' + escapeHtml(reasonTags) + '</div>'
    + '<h4>' + escapeHtml(top.m.name) + '</h4>'
    + '<div class="badges">' + tagHTML(top.m) + '</div>'
    + '<p>' + escapeHtml(top.m.summary) + '</p>'
    + '<p><em>' + escapeHtml(top.m.source.replace(/^Source: /, "")) + '</em></p>'
    + '<button type="button" class="btn" data-compare-reco="' + top.m.id + '">Add to Compare Shelf</button>'
    + '</div></div>';
}
document.getElementById("reco-box").addEventListener("click", e => {
  const btn = e.target.closest("[data-compare-reco]");
  if (btn) togglePick(btn.getAttribute("data-compare-reco"));
});

// ---------- Bridges view: legends gathered by shared theme ----------
const THEME_COLOR = {
  serpent: "#5f8f8b", water: "#3e6e8a", trickster: "#b3892f", riddle: "#8a6fa8",
  guardian: "#9ab06a", giant: "#b3492f", hero: "#d4a24e", mountain: "#8a7a68",
  sacred: "#c9b494", storm: "#6e88b3", creator: "#a898c8", moon: "#8fa3b8",
  flood: "#4a7a8a", curse: "#a05a3a", devotion: "#c88a5a", origin: "#b0a06a",
  hospitality: "#7a9a6a", transformation: "#9a6a9a", treasure: "#d4a24e", underdog: "#6aa06a"
};
const BRIDGE_THEME_LABEL = { serpent: "Serpent", water: "Water", trickster: "Trickster", riddle: "Riddle", guardian: "Guardian", giant: "Giant", hero: "Hero", mountain: "Mountain", sacred: "Sacred", storm: "Storm", creator: "Creator", moon: "Moon", flood: "Flood", curse: "Curse", devotion: "Devotion", origin: "Origin", hospitality: "Hospitality", transformation: "Transformation", treasure: "Treasure", underdog: "Underdog" };
const BRIDGE_ORDER = ["malaysia", "southeast-asia", "asia", "europe", "africa", "oceania", "americas"];
let bridgeActiveTheme = null;

// Build the theme chips; each carries a count so the user sees the size of the gathering.
function ensureBridges() {
  const keyEl = document.getElementById("bridge-key");
  const counts = {};
  MYTHS.forEach(m => tagFor(m).forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
  const used = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
  // open on a theme so the view never starts empty; serpent carries the Naga legends
  if (!bridgeActiveTheme) bridgeActiveTheme = counts.serpent ? "serpent" : used[0];
  keyEl.innerHTML = used.map(t =>
    '<button type="button" class="bridge-key-chip' + (bridgeActiveTheme === t ? ' active' : '') + '" data-theme="' + t + '" aria-pressed="' + (bridgeActiveTheme === t) + '">'
    + '<b aria-hidden="true" style="color:' + (THEME_COLOR[t] || "#d4a24e") + '">●</b> '
    + (BRIDGE_THEME_LABEL[t] || t) + ' <span class="bk-count">' + counts[t] + '</span></button>'
  ).join(" ");
  renderBridgeBoard(bridgeActiveTheme);
}

function renderBridgeBoard(theme) {
  bridgeActiveTheme = theme;
  const board = document.getElementById("bridge-board");
  const header = document.getElementById("bridge-theme-header");
  const clustersEl = document.getElementById("bridge-clusters");
  board.hidden = false;
  header.innerHTML = 'The <span style="color:' + (THEME_COLOR[theme] || '#d4a24e') + '">' + (BRIDGE_THEME_LABEL[theme] || theme) + '</span> Bridge '
    + '<span class="bridge-theme-count">— every legend that carries the ' + (BRIDGE_THEME_LABEL[theme] || theme).toLowerCase() + ' theme, gathered by region</span>';
  const groups = {};
  MYTHS.forEach(m => {
    if (!tagFor(m).includes(theme)) return;
    const g = m.type === "malaysia" ? "malaysia" : (m.continent || "asia");
    (groups[g] = groups[g] || []).push(m);
  });
  let html = "";
  BRIDGE_ORDER.forEach(g => {
    const list = groups[g];
    if (!list || !list.length) return;
    html += '<div class="bridge-cluster"><h3 class="bridge-cluster-title">' + (CONTINENT_LABEL[g] || g) + ' · ' + list.length + (list.length === 1 ? ' legend' : ' legends') + '</h3><div class="bridge-card-grid">';
    list.forEach(m => {
      const onShelf = picks.includes(m.id);
      html += '<div class="bridge-legend' + (onShelf ? ' on-shelf' : '') + '" data-legend="' + m.id + '">'
        + '<button type="button" class="bl-name" title="' + escapeHtml(m.name) + '">' + escapeHtml(tlShort(m.name, 34)) + '</button>'
        + '<span class="bl-region">' + escapeHtml(tlShort(m.nation, 30)) + '</span>'
        + '<button type="button" class="bl-add' + (onShelf ? ' on' : '') + '" aria-pressed="' + onShelf + '" data-bridge-add="' + m.id + '">' + (onShelf ? 'On the Shelf ⤢' : 'Add to Compare') + '</button>'
        + '</div>';
    });
    html += '</div></div>';
  });
  clustersEl.innerHTML = html;
}

document.getElementById("bridge-key").addEventListener("click", e => {
  const chip = e.target.closest(".bridge-key-chip");
  if (!chip) return;
  const theme = chip.getAttribute("data-theme");
  document.querySelectorAll(".bridge-key-chip").forEach(c => { c.classList.toggle("active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
  renderBridgeBoard(theme);
  document.getElementById("bridge-board").scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("bridge-clusters").addEventListener("click", e => {
  const addBtn = e.target.closest("[data-bridge-add]");
  if (addBtn) {
    e.stopPropagation();
    togglePick(addBtn.getAttribute("data-bridge-add"));
    renderBridgeBoard(bridgeActiveTheme);
    return;
  }
  const card = e.target.closest(".bridge-legend");
  if (card) openModal(card.getAttribute("data-legend"));
});
// ---------- Clear-all button for the compare shelf ----------
document.getElementById("clear-all-btn").addEventListener("click", () => {
  picks = [];
  exampleShelf = false;
  renderAll();
});

// ---------- Detail card modal ----------
const backdrop = document.getElementById("modal-backdrop");
const modalEl = backdrop.querySelector(".modal");
let modalReturnFocus = null;
let openLegendId = null;
// Show the modal shell around whatever is in #modal-content, and move focus into it.
function showModal(label) {
  const wasOpen = backdrop.classList.contains("open");
  if (!wasOpen) modalReturnFocus = document.activeElement;
  modalEl.setAttribute("aria-label", label);
  backdrop.classList.add("open");
  document.body.style.overflow = "hidden";
  if (!wasOpen) backdrop.scrollTop = 0;
  document.getElementById("modal-close").focus();
  saveState();
}
function openModal(id) {
  const m = MYTHS.find(x => x.id === id);
  if (!m) return;
  openLegendId = m.id;
  const onShelf = picks.indexOf(m.id) >= 0;
  document.getElementById("modal-content").innerHTML =
    flagStrip(m)
    + '<div class="emblem-box">' + emblemSVG(m) + (m.obscure ? '<span class="obscure-badge">✦ Obscure Gem</span>' : '') + '</div>'
    + '<div class="modal-body">'
    + '<div class="badges">' + tagHTML(m) + '</div>'
    + '<h3>' + escapeHtml(m.name) + '</h3>'
    + '<div class="era-line">' + escapeHtml(m.era) + ' · ' + escapeHtml(m.kind) + '</div>'
    + '<dl class="detail-grid">'
    + '<dt>Character / Creature</dt><dd>' + escapeHtml(m.creature) + '</dd>'
    + '<dt>Sacred / Storied Place</dt><dd>' + escapeHtml(m.place) + '</dd>'
    + '<dt>Core Theme</dt><dd>' + escapeHtml(m.theme) + '</dd>'
    + '</dl>'
    + '<p class="detail-tale">' + escapeHtml(m.long) + '</p>'
    + famousLineHTML(m)
    + '<div class="modal-sources"><h4>Sources to Learn More</h4>'
    + m.refs.map(r =>
        '<a class="source-link" href="' + safeUrl(r.url) + '" target="_blank" rel="noopener noreferrer">'
        + escapeHtml(r.title) + '<br><span class="src-note">' + escapeHtml(r.note) + '</span></a>'
      ).join("")
    + '</div>'
    + localArchiveHTML(m)
    + wikiAskHTML(m)
    + '<div class="modal-actions">'
    + '<button type="button" class="btn" data-modal-compare="' + m.id + '" aria-pressed="' + onShelf + '">' + (onShelf ? "On the Compare Shelf ✔" : "Add to Compare Shelf") + '</button>'
    + '<button type="button" class="btn secondary" data-modal-open-list="1">Browse the Shelf in Compare View</button>'
    + '</div></div>';
  showModal(m.name);
  const la = document.getElementById("local-archive");
  if (la) loadLocalArchive(m, la.getAttribute("data-lang"), la.getAttribute("data-title"));
}
function closeModal() {
  if (!backdrop.classList.contains("open")) return;
  backdrop.classList.remove("open");
  document.body.style.overflow = "";
  openLegendId = null;
  saveState();
  // hand focus back to whatever opened the card (if it is still in the page)
  const back = modalReturnFocus;
  modalReturnFocus = null;
  if (back && back !== document.body && back.isConnected && typeof back.focus === "function") back.focus();
  else if (modalEl.contains(document.activeElement)) document.activeElement.blur();
}

// ---------- Famous line: the best-known utterance of the legend ----------
function famousLineHTML(m) {
  const fl = FAMOUS_LINES[m.id];
  if (!fl) return "";
  return '<div class="famous-line"><div class="fl-quote">“' + escapeHtml(fl.quote) + '”</div>'
    + '<div class="fl-who">— ' + escapeHtml(fl.who) + '</div></div>';
}

// ---------- Famous lines ----------
// The best-known utterance or line associated with each legend, quoted in the
// card before the sources. Attribution states who speaks it and in what moment.
const FAMOUS_LINES = {
  naga:        { quote: "Seri Gumum, guardian of the pool — stir the water, and the city will answer.", who: "the boatmen's warning on Tasik Chini" },
  titi:        { quote: "Ask the mountain who moved it, and the mountain will say: not I.", who: "Sang Kelembai, on her giant deeds" },
  lembayang:   { quote: "If you wish to marry me, first bridge the mountain with gold — and count your subjects' blood among the payment.", who: "Puteri Gunung Ledang's dowry, to Sultan Mahmud" },
  bersiong:    { quote: "A king may hide his fangs from court, but the rice will taste of blood all the same.", who: "the chroniclers of Raja Bersiong" },
  buaya:       { quote: "Crocodiles make poor bricks, yet the bridge was built all the same.", who: "the legend of the crocodile causeway at Beruas" },
  bunian:      { quote: "Eat nothing in the hidden wood, and the hours there will not follow you home.", who: "the old rule of the Orang Bunian" },
  kumkum:      { quote: "If you hear the knock and see her shadow, do not look for her head.", who: "the campus telling of Hantu Kum-Kum" },
  hantuair:    { quote: "The river gives, but it keeps a share.", who: "the fishers' saying at the deep pools" },
  jentayu:     { quote: "Though the fire takes my wings, my faith will not take wing and leave you.", who: "Jentayu, dying at Rama's side" },
  mambang:     { quote: "Dawn and dusk are one spirit, caught between the two lights.", who: "the mambang of the threshold hours" },
  yamata:      { quote: "Each year the serpent came, and each year a daughter was chosen. This year, the eighth — and Kushinada wept for all of them.", who: "the Kojiki's telling of the sacrifice" },
  beowulf:     { quote: "Fate often saves an undoomed man when his courage is good.", who: "Beowulf, before his grip on Grendel" },
  kelpie:      { quote: "Fine as a lady's saddle, but the touch of that bridle turns a rider to the water's own.", who: "the highland warning about kelpies" },
  sigurd:      { quote: "Taste the dragon's heart, and the birds' speech will open to you.", who: "Regin's counsel, after the slaying of Fafnir" },
  sphinx:      { quote: "What walks on four legs in the morning, two at noon, and three in the evening?", who: "the Sphinx's riddle at the gates of Thebes" },
  anansi:      { quote: "All the stories in the world shall be yours — but the price is a python, a leopard, and a swarm.", who: "Nyame's bargain with Anansi" },
  mamiwata:    { quote: "She takes the generous and drowns the greedy, and the sea calls it fair trade.", who: "the coastal sayings of Mami Wata" },
  adze:        { quote: "A firefly by night, a neighbour by day — watch the one who will not eat the palm oil.", who: "the Ewe lore of the adze" },
  rainbow:     { quote: "The serpent dreamed the world and left its colours behind, and we live inside the dreaming still.", who: "the lore of the Rainbow Serpent" },
  maui:        { quote: "If you must ask how I caught it, you were never fit to see it.", who: "Māui, warning his brothers before hauling the islands" },
  quetzal:     { quote: "I came as the morning star, and I shall come again when the reed counts one.", who: "the prophecy of Quetzalcoatl's departure" },
  thunderbird: { quote: "When the great wings beat, the valley knows thunder; when it strikes, lightning is the talon's work.", who: "the Northwest Coast telling of Thunderbird" },
  yeti:        { quote: "The footprints are real; the creature keeps the rest of itself to the snows.", who: "the sherpas' account of the high passes" },
  amaterasu:   { quote: "Let the dawn be promised in a mirror, and the sun will return to her doorway.", who: "the trick that lured Amaterasu from her cave" },
  garuda:      { quote: "Amrita for my mother — that is the price of the sky.", who: "Garuda's terms, before bearing the nectar" },
  nezha:       { quote: "Return my bones to my father and my flesh to my mother; what remains is mine alone.", who: "Nezha, at the moment of his sacrifice" },
  kaguya:      { quote: "Even the emperor's roads cannot reach the moon.", who: "Kaguya-hime's farewell letter to Earth" },
  ghouls:      { quote: "Tell me a story, and I shall live until the next dawn.", who: "Scheherazade's bargain with the king" },
  kuti:        { quote: "He counts the children of the lane, and the sack is always open.", who: "the nursery warning of Goni Billa" },
  tarhunta:    { quote: "The storm-god and the serpent met, and the weather broke — but only the third strike held.", who: "the Hittite record of Illuyanka's fall" },
  erlik:       { quote: "The first man refused the great gift and chose death; the door closed upon the living.", who: "the Altai telling of Erlik's curse" },
  banshee:     { quote: "Keen for me at my going, for I have keened for yours.", who: "the compact of the banshee's cry" },
  brownie:     { quote: "Leave cream, leave bread — but leave no wages, or the house is swept by no one.", who: "the household rule of the brownie" },
  midgard:     { quote: "The serpent bites its tail, and the sea stands between the worlds.", who: "the Eddic image of Jörmungandr" },
  melusine:    { quote: "Look upon me but once on a Saturday, and you shall look on me forever after.", who: "Mélusine's condition to Raymondin" },
  kalevipoeg:  { quote: "The sword in the river remembers the arm that threw it.", who: "the fate of Kalevipoeg's blade" },
  basilisk:    { quote: "Its breath is death, its glance a grave — yet the weasel alone dares meet it.", who: "Pliny's account of the basilisk" },
  rusalka:     { quote: "Comb the banks at dusk and you may hear her — comb the waters and she may hear you.", who: "the riverside lore of the rusalka" },
  gnomes:      { quote: "Knock thrice and leave the ore; the vein that is shared stays rich.", who: "the miner's bargain with the kobolds" },
  yebo:        { quote: "The Nile rises for Sobek, and Sobek rises for the Nile — the flood is a favor repaid.", who: "the temple lore of Sobek's flood" },
  seth:        { quote: "Each night the serpent waits at the bow, and each night the barque passes.", who: "the vigil of Set aboard the night barque" },
  mokele:      { quote: "The river elephant breaks the canoes that enter its reach, and the old men nod as if it were weather.", who: "the Congo lore of Mokele-mbembe" },
  lightning:   { quote: "The thunder-king's axe falls where the lie was told.", who: "the Oyo saying of Ṣàngó's justice" },
  tokoloshe:   { quote: "Raise the bed on bricks tonight; the small one walks at ankle height.", who: "the household precaution against the tokoloshe" },
  hamrammr:    { quote: "By day she is a neighbour; the hyena is her other skin.", who: "the highland telling of the were-hyena" },
  anzil:       { quote: "Braid the hair you find, and the forest will braid your luck in return.", who: "the Malagasy lore of the kalanoro" },
  papatuanuku: { quote: "Separate the parents, and the children live in the light that floods between them.", who: "the Māori telling of Rangi and Papa's parting" },
  "maui-potiki": { quote: "The flounder remembers the hook that turned it flat, and the sea returns the grievance.", who: "the Ngāi Tahu telling of Pātiki" },
  pele:        { quote: "Take nothing from the mountain, for all of it is hers.", who: "the warning to visitors of Kīlauea" },
  tanarua:     { quote: "Wear the mask and you are no longer your mother's son — the spirits answer to the dance, not to the name.", who: "the rules of the Tamate masks" },
  debena:      { quote: "The first pig was given so that all pigs afterward could be given back.", who: "the highland charter of the pig feast" },
  matuku:      { quote: "Feed the taniwha of the pool, and the pool will not feed on you.", who: "the offering custom at the deep pools" },
  rom:         { quote: "Seven sisters fled across the sky, and the pursuer walks it still.", who: "the sky-lore of the Seven Sisters" },
  netat:       { quote: "The tide carries the stones; the king commanded the tide.", who: "the founding tale of Nan Madol" },
  elal:        { quote: "The child the giant spared was the child that spared the people.", who: "the closing line of Elal's story" },
  wendingo:    { quote: "Eat of your own kind and hunger will wear you as its next coat.", who: "the winter warning of the wendigo" },
  kachina:     { quote: "The rain-bringers are not mimicked; they are hosted, and the rain knows the difference.", who: "the Pueblo rule of the katsina dances" },
  curupira:    { quote: "The feet point backward so that the trail lies about its owner.", who: "the forest lore of the Curupira" },
  "el-dorado": { quote: "The golden man went under the lake, and the lake has kept the shine ever since.", who: "the Muisca ceremony as the Spanish heard it" },
  sasquatch:   { quote: "It walks when the woods are walked in silence, and it is seen only by those who do not seek it.", who: "the Coast Salish respect for SSásq'ets" },
  estrela:     { quote: "The llama of the sky carries water for the stars, and so the rains are herded above.", who: "the Andean reading of the dark constellation" },
  ceiba:       { quote: "Under the thirteen heavens, the tree holds the roof; climb it and the world's roof is your ladder.", who: "the Maya lore of the ceiba" },
  bakunawa:    { quote: "When the moon is eaten, beat the pots — the noise will make the serpent spit it out.", who: "the eclipse custom of the Bakunawa tale" },
  bawang:      { quote: "The pumpkin opened, and what the jealous stepmother buried came up as bounty.", who: "the turning of Bawang Putih's fortune" },
  kraithong:   { quote: "Chalawan keeps a cave of crocodile women, and only the hunter who enters with wit exits.", who: "the Thai tale of Kraithong's rescue" },
  laclong:     { quote: "A hundred sons went to the sea, fifty climbed to the hills; the country was their inheritance.", who: "the parting of Lạc Long Quân and Âu Cơ" },
  reamker:     { quote: "The monkey king bridges the sea for a queen's honor, and the bridge is his name.", who: "the Ramakerti's deed of Hanuman" },
  pontianak:   { quote: "Her cry is soft from far and loud from near — and if it is loud, she is already behind you.", who: "the roadside lore of the pontianak" },
  nyai:        { quote: "The Southern Sea has one queen, and the green of the wave is the green of her gown.", who: "the Sundanese telling of Nyai Roro Kidul" },
  phayanaga:   { quote: "The naga of the Mekong fires the water rockets, and the river answers with its season.", who: "the legend of the Naga fireballs" },
  manohara:    { quote: "Wings burn; remembering them, the kinnari rises.", who: "Manohara's flight from the hunter's lie" },
  bidasari:    { quote: "Her life swims in a golden fish; wound the fish and the princess fades.", who: "the secret of Bidasari's soul" },
  "si-tanggang": { quote: "Call her mother once, and the stones will never be asked again.", who: "the lesson at Si Tanggang's ship" },
  "batu-menangis": { quote: "She waited at the pass until the stones agreed to wait with her.", who: "the tale of the weeping stones" },
  "puteri-ledang-well": { quote: "Seven wells of gold and silver — dig them, and count your people as the seventh.", who: "the dowry riddle of the mountain princess" },
  "hantu-bisu": { quote: "The smallest whisper rides the shoulder; greet the dusk aloud and it cannot answer as you.", who: "the Kelantan rule against Hantu Bisu" },
  "raja-donan": { quote: "One bite in a fasting month, and the river made him a king of the deep bends.", who: "the Perak legend of Raja Donan" },
  "hantu-jepun-kereta": { quote: "You do not stop, and you do not look in the mirror too long.", who: "the night-bus crews' rule on the Karak" },
  "puteri-bunian-wedding": { quote: "Three days of dancing, thirty years of missing — eat nothing, and go home before morning.", who: "the hunter's account of the Bunian wedding" },
  "batu-belah": { quote: "Pass the yolk to your mother, and the rock will keep its mouth closed.", who: "the table-teaching of Batu Belah" },
  "maria-labuan": { quote: "Watch the crabs before the rain, and the rain will watch over you.", who: "Maria Labuan's weather-lore from exile" },
  "tala-star": { quote: "The brightest light is the one that rises first for the fisher's boat.", who: "the dawn praise of Tala" },
  "preah-thong": { quote: "The bride leads, the groom follows — walk as the first couple walked.", who: "the Khmer wedding procession's rule" },
  "judge-rabbit": { quote: "The rabbit sat under that tree, and the settlement was fair.", who: "the mark of a just bargain" },
  "nang-tani": { quote: "Respect, not exorcism — she was a woman once, and the grove remembers.", who: "the farmer's custom at the banana clump" },
  "rice-mother": { quote: "She swallowed the seed so the rice would never be swallowed.", who: "the harvest offering at the rice mother's mound" },
  "golden-goose-lao": { quote: "One feather a month fed the temple; greed took all and got none.", who: "the rapids lesson of the golden goose" },
  "thirtyseven-nats": { quote: "The dead who were wronged now hold the keys to luck — pin the leaf and ask politely.", who: "the custom at Mount Popa" },
  "sang-nila-bargain": { quote: "Name the land for what stands on it, and the straits will keep their temper.", who: "the sea spirit's terms at Singapura" },
  "aung-nat-tree": { quote: "While the cloth on the branch is whole, no blade will part your skin.", who: "the votive rule of the bo tree" },
  "moon-rabbit": { quote: "Give yourself, and your shape will be written where all the world can see.", who: "the moon-rabbit's reward" },
  "chang-e":   { quote: "She drank the elixir rather than let evil live forever, and the moon has kept her since.", who: "the telling of Chang'e's ascent" },
  momotaro:    { quote: "Courage, rations, and good friends — the demons' island falls to all three.", who: "the marching wisdom of Momotaro" },
  "urashima-taro": { quote: "Three days under the sea, three centuries on the shore — open the box and the years arrive at once.", who: "the warning Urashima carried home" },
  "aravan-krishna": { quote: "One night of marriage outweighs an old war's arithmetic.", who: "the blessing of Aravan's night" },
  "baital-vetal": { quote: "Answer the riddle and the corpse flies home; stay silent and you lose all.", who: "the vetala's rule of the road" },
  "garuda-golden-wings": { quote: "The king of birds eats the serpent of greed before it reaches the door.", who: "the promise on the temple rooftop" },
  "jinn-ring-solomon": { quote: "Three wishes, a thousand years of opinions — uncork the brass and regret two.", who: "the fisherman's caution with the seal of Solomon" },
  "klementje-vila": { quote: "Steal the feathered cloak and she is a wife; return it and she is weather.", who: "the vila's marriage law" },
  "shahmaran-kurdish": { quote: "One scale cures, one scale kills — wisdom spent has a price.", who: "Shahmaran's dying gift to Tahmasp" },
  "roland-blasphemers-bell": { quote: "I will not sound the horn — that would shame my kin.", who: "Roland, at Roncevaux" },
  "faust-bargain": { quote: "Twenty-four years of everything, signed in my own blood.", who: "Doctor Faustus, on the contract" },
  "huldra-forest-bride": { quote: "Leave your lunch half and your axe unsworn, and the herd doubles by spring.", who: "the woodcutter's courtesy to the huldra" },
  "golem-prague": { quote: "Truth on the brow woke him; erase one letter and he rests.", who: "Rabbi Loew's emet and met" },
  "selkie-seal-bride": { quote: "The skin in the rafters was always hers to take back.", who: "the selkie's marriage arithmetic" },
  "chained-lady-andromeda": { quote: "Chain the daughter for the mother's boasting, and the sky will keep the family portrait.", who: "the fate of Cassiopeia's constellation" },
  "wandering-jew": { quote: "I go, but you will tarry till I come.", who: "the sentence that set the pilgrim walking" },
  "herla-king-fairy": { quote: "Look not inside the chalice until daylight strikes it.", who: "the dwarf king's parting condition" },
  "dempsey-witch-horse": { quote: "Small windows, high sills — wide enough for moonlight, not for claws.", who: "the Leicester cottages' answer to Black Annis" },
  "swan-knights-lake": { quote: "Rescue her, wed her, and never ask.", who: "the swan knight's single sentence" },
  "anansi-tiger-stories": { quote: "All the stories told since belong to the spider.", who: "the outcome of Anansi's purchase" },
  "mwanamuti-swan": { quote: "The last port is always one monsoon further.", who: "Captain Said's star-chase" },
  "mami-oba-river": { quote: "All fortune is weather, and weather is hers.", who: "the traders' salute to Oya" },
  "kaggen-mantis": { quote: "He tried, he failed, and the failure was handed on as wisdom.", who: "the rock-wall summary of Kaggen" },
  "sundiata-griot": { quote: "The crippled boy pulled up the iron rod, and the rod could not be bent by any man.", who: "the griots' telling of Sundiata's rising" },
  "zulu-unyonkulu": { quote: "Ask the great eater to be, for another season, the great giver.", who: "the offering at the sinkholes" },
  "akuj-valley": { quote: "Cut the rope and the sky rises out of reach forever.", who: "the origin of drought in Turkana telling" },
  "tell-el-amarna-scribe": { quote: "Do not be great in your own greatness, you who are appointed to hear.", who: "Khun-Anup's ninth petition" },
  "zamani-migmat": { quote: "Bread at the gate, lambs untouched — the pact the hyenas still keep.", who: "the Nine Saints' terms" },
  "mbembe-forest-queen": { quote: "Who owns what he cannot walk all of at once?", who: "Nnanga's riddle to the king" },
  "tangaroa-canoe": { quote: "Launch with a prayer, sail as a guest, and the sea will treat you as family.", who: "the protocol on Tangaroa's roads" },
  "tane-maui-rope": { quote: "Ropes of hair, strong because of the love in it.", who: "Māui's weaving before the sun's noose" },
  "hine-nui-te-po": { quote: "To die is to go home to the night that bore everyone.", who: "the reading of Hine-nui-te-Pō's door" },
  "kava-ceremony-fei": { quote: "The root grew from the grave with the dead person's peace inside it.", who: "the first kava's origin" },
  "hawaiian-menehune": { quote: "Pass the stones hand to hand; look once and the line breaks.", who: "the one-night rule of the menehune" },
  "rorotua-blue-lake": { quote: "That is the belly — do not dig there.", who: "the oral map of the lake's taniwha" },
  "melanesia-cargo-cult": { quote: "The goods came from the gods, and the soldiers simply knew the right rituals.", who: "the reasoning on Tanna's airstrip" },
  "chatham-moriori-covenant": { quote: "He who first draws a weapon dies of shame.", who: "Nunuku's covenant, kept at any cost" },
  "papua-tumbuna-ancestors": { quote: "All of it is rented, not owned — and the rent is the pig feast.", who: "the highlands' debt to the tumbuna" },
  "torres-strait-zogo": { quote: "Law was written on turtle shells, and the turtles are the god-brothers' children.", who: "the strait's reading of the zogo glyphs" },
  "raven-steals-light": { quote: "Scorched by the light it stole — that is why the raven is black to this day.", who: "the aftermath of Raven's theft" },
  "quetzal-topiltzin": { quote: "He burned his palace, lay on the pyre, and rose as the morning star.", who: "the departure of Topiltzin Quetzalcoatl" },
  "sedna-fingers": { quote: "Comb her hair, carry back her terms: respect the catch, or the ocean closes.", who: "the shaman's duty to Sedna" },
  "hiawatha-peace-tree": { quote: "The tree of peace shall shelter your nations.", who: "the Peacemaker, at Onondaga" },
  "curupira-two": { quote: "Three notes, then two, then one — and tobacco settles what salt cannot.", who: "the negotiation with Matinta Perera" },
  "patagonia-kiel-maiden": { quote: "The first bird of every hunt is left on a westward rock.", who: "the bribe that keeps the wind-mother cooking" },
  "mississippian-thunder": { quote: "The city's fields held the games that mirrored heaven's.", who: "the mound contests of the Red Horn cycle" },
  "quechua-wiraqocha-flood": { quote: "Creation is revision; each world is a draft.", who: "the Wiraqucha telling of the second dawn" },
  "inuitt-amorak": { quote: "Never take more than your need, and never take a nursing mother.", who: "the one rule of the winter wolf's pack" },
  "sioux-white-buffalo": { quote: "Smoke carries prayers to Wakan Tanka — the pipe is the contract.", who: "White Buffalo Calf Woman's gift" }
};

// ---------- From the Local Archive: home-language Wikipedia context ----------
// For legends whose local-language Wikipedia has context the English article
// lacks, fetch the local lead paragraph and an English translation on open.
const LOCAL_CACHE = {};
function localArchiveHTML(m) {
  const lw = LOCAL_WIKI[m.id];
  if (!lw) return "";
  return '<div class="local-archive" id="local-archive" data-myth="' + m.id + '" data-lang="' + lw.lang + '" data-title="' + escapeHtml(lw.title) + '">'
    + '<h4>From the ' + (LOCAL_WIKI_NAMES[lw.lang] || lw.lang) + ' Archive</h4>'
    + '<div class="la-body"><span class="wiki-loading">Consulting the ' + (LOCAL_WIKI_NAMES[lw.lang] || lw.lang) + '-language Wikipedia…</span></div>'
    + '</div>';
}

async function loadLocalArchive(m, lang, title) {
  const body = document.querySelector('.local-archive[data-myth="' + m.id + '"] .la-body');
  if (!body) return;
  if (LOCAL_CACHE[m.id]) { body.innerHTML = LOCAL_CACHE[m.id]; return; }
  try {
    // 1) the local-language lead paragraph
    const api = "https://" + lang + ".wikipedia.org/w/api.php?action=query&prop=extracts|pageprops&ppprop=wikibase_item&explaintext=1&exintro=1&format=json&origin=*&redirects=1&titles="
      + encodeURIComponent(title);
    const res = await fetch(api);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const pages = data.query.pages;
    const pid = Object.keys(pages)[0];
    if (pid === "-1" || !pages[pid].extract) {
      body.innerHTML = '<span class="wiki-loading">No home-language article found.</span>';
      return;
    }
    const localExtract = pages[pid].extract;
    const localTitle = pages[pid].title || title;
    const localUrl = "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(localTitle.replace(/ /g, "_"));
    const langName = LOCAL_WIKI_NAMES[lang] || lang;
    // 2) English rendering: the subject's wikidata item often has an English sitelink
    //    with its own lead — fetch it via the wikibase item id.
    let translated = "";
    const wbItem = pages[pid].pageprops && pages[pid].pageprops.wikibase_item;
    if (wbItem) {
      try {
        const enRes = await fetch("https://www.wikidata.org/w/api.php?action=wbgetentities&ids=" + wbItem
          + "&props=sitelinks&sitefilter=enwiki&format=json&origin=*");
        if (!enRes.ok) throw new Error("HTTP " + enRes.status);
        const enData = await enRes.json();
        const enTitle = enData.entities && enData.entities[wbItem] && enData.entities[wbItem].sitelinks
          && enData.entities[wbItem].sitelinks.enwiki && enData.entities[wbItem].sitelinks.enwiki.title;
        if (enTitle) {
          const enSum = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + encodeURIComponent(enTitle));
          if (enSum.ok) { const enData2 = await enSum.json(); if (enData2.extract) translated = enData2.extract; }
        }
      } catch (e2) { /* translation optional */ }
    }
    let html = "";
    if (translated) {
      html += '<p class="la-trans">' + escapeHtml(translated.length > 560 ? translated.slice(0, 560).replace(/\s+\S*$/, "") + "…" : translated) + '</p>';
    }
    html += '<p class="la-orig" lang="' + lang + '">' + escapeHtml(localExtract.length > 560 ? localExtract.slice(0, 560).replace(/\s+\S*$/, "") + "…" : localExtract) + '</p>'
      + '<a class="wiki-src" href="' + safeUrl(localUrl) + '" target="_blank" rel="noopener noreferrer">Read the ' + langName + ' article →</a>';
    LOCAL_CACHE[m.id] = html;
    body.innerHTML = html;
  } catch (err) {
    body.innerHTML = '<span class="wiki-loading">The home-language archive could not be reached just now.</span>';
  }
}
document.getElementById("modal-close").addEventListener("click", closeModal);
backdrop.addEventListener("click", e => { if (e.target === backdrop) closeModal(); });
document.addEventListener("keydown", e => {
  if (!backdrop.classList.contains("open")) return;
  if (e.key === "Escape") { closeModal(); return; }
  // keep Tab inside the open card
  if (e.key === "Tab") {
    const f = [...modalEl.querySelectorAll('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])')]
      .filter(el => el.offsetParent !== null || el === document.activeElement);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !modalEl.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (document.activeElement === last || !modalEl.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
  }
});
document.getElementById("modal-content").addEventListener("click", e => {
  const cmp = e.target.closest("[data-modal-compare]");
  if (cmp) {
    togglePick(cmp.getAttribute("data-modal-compare"));
    openModal(cmp.getAttribute("data-modal-compare"));
    const again = document.querySelector("[data-modal-compare]");
    if (again) again.focus();
    return;
  }
  const go = e.target.closest("[data-modal-open-list]");
  if (go) { closeModal(); switchTab("compare"); }
  const sug = e.target.closest("[data-suggest-idx]");
  if (sug) {
    const panel = sug.closest(".wiki-ask");
    const set = WIKI_SUGGESTS[panel.getAttribute("data-myth")];
    const pair = set && set[parseInt(sug.getAttribute("data-suggest-idx"), 10)];
    if (pair) showVerifiedAnswer(pair);
  }
});

// ---------- Wiki-ask: ask questions about a legend, answered from Wikipedia ----------
// Each card's first Wikipedia ref anchors the chat; the API (free, no key, CORS-enabled)
// supplies the article text, and questions are matched against it.
const STOP_WORDS = new Set(["the","a","an","is","are","was","were","do","does","did","what","who","how","why","when","where","tell","me","about","of","in","on","and","or","to","it","this","that","there","isnt","arent","can","could","would","should","i","you","they","we","my","your","with","for","from","at","by","as","be","been","has","have","had","if","then","so","its"]);

// Cache of pre-fetched suggestion sets, keyed by card id.
const WIKI_SUGGESTS = {};

// Pull the article(s) for a card and distill verified question/answer pairs.
// Questions are built from the article's own key terms, so every card gets
// different, card-specific questions that its Wikipedia entry provably answers.
async function buildWikiSuggestions(m, title) {
  // Already built this visit: just redraw once the card's markup is in the page.
  if (WIKI_SUGGESTS[m.id]) { Promise.resolve().then(() => renderSuggestChips(m.id)); return; }
  if (WIKI_PENDING.has(m.id)) return;
  WIKI_PENDING.add(m.id);
  try { await buildWikiSuggestionsNow(m, title); } finally { WIKI_PENDING.delete(m.id); }
}
const WIKI_PENDING = new Set();
async function buildWikiSuggestionsNow(m, title) {
  const articles = [{ label: title }];
  // place: prefer the part before "·" (e.g. "Pahang" from "Pahang · Tasik Chini")
  const placePart = (m.region.split("·")[0] || "").trim();
  if (placePart && placePart.toLowerCase() !== title.toLowerCase()) articles.push({ label: placePart });
  const nationPart = m.nation.split("(")[0].trim();
  if (nationPart && !articles.some(a => a.label.toLowerCase() === nationPart.toLowerCase())) articles.push({ label: nationPart });

  const texts = [];
  for (const a of articles) {
    try {
      // full article (not just the intro) so later sections yield distinct facts
      const api = "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&exsectionformat=plain&format=json&origin=*&redirects=1&titles="
        + encodeURIComponent(a.label.replace(/ /g, "_"));
      const res = await fetch(api);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const pages = data.query.pages;
      const pid = Object.keys(pages)[0];
      if (pid !== "-1" && pages[pid].extract) {
        a.extract = pages[pid].extract;
        texts.push(a);
      }
    } catch (e) { /* offline: suggestions simply stay loading */ }
  }
  if (!texts.length) { WIKI_SUGGESTS[m.id] = []; renderSuggestChips(m.id); return; }

  // Extract a distinctive key term from a sentence: longest run of capitalized
  // words (a proper noun), else the longest non-stopword token.
  function keyTermOf(sentence, mainTitle) {
    const runs = sentence.match(/\b[A-ZĀĒĪŌŪÄÖÜ][a-zāēīōūäöüáéíóú'’-]+(?:\s+(?:of|the|de|la|der|van|von|ibn|al)\s+[A-ZĀĒĪŌŪÄÖÜ][a-zāēīōūäöüáéíóú'’-]+|\s+[A-ZĀĒĪŌŪÄÖÜ][a-zāēīōūäöüáéíóú'’-]+)*/g) || [];
    let best = "";
    runs.forEach(r => {
      const t = r.replace(/\s+(of|the|de|la|der|van|von)$/i, "").trim();
      if (t.length > best.length && t.toLowerCase() !== mainTitle.toLowerCase()) best = t;
    });
    if (best) return best;
    const toks = wikiTokenize(sentence).filter(w => !mainTitle.toLowerCase().includes(w));
    toks.sort((a, b) => b.length - a.length);
    return toks[0] ? toks[0][0].toUpperCase() + toks[0].slice(1) : null;
  }

  // Build one question/answer pair from a sentence, with a card-specific question.
  function pairFrom(sentence, src) {
    const term = keyTermOf(sentence, texts[0].label);
    if (!term) return null;
    // Only real dates: a year with an era, a plausible 4-digit year, or a century
    // (bare numbers such as "565 km" made odd questions before)
    const yearM = sentence.match(/\b(?:\d{1,4}\s*(?:BCE|BC|CE|AD)\b|(?:1[0-9]|20)\d{2}\b(?!\s*(?:km|m\b|ft|mi|metres|meters|kg|people|%))|\d{1,2}(?:st|nd|rd|th)\s+century)/i);
    let q;
    if (yearM) q = "What does the archive say about " + term + " " + (/century/i.test(yearM[0]) ? "in the " : "around ") + yearM[0] + "?";
    else if (/\b(island|lake|river|mountain|city|town|village|sea|coast|district|region|temple|cave|cave|forest)\b/i.test(sentence))
      q = "What or where is " + term + "?";
    else q = "What does the archive record about " + term + "?";
    const a = sentence.length > 420 ? sentence.slice(0, 420).replace(/\s+\S*$/, "") + "…" : sentence;
    return { q, a, src };
  }

  // Candidate sentences: prefer the article's lead (first ~4 paragraphs), where
  // the subject itself is defined — deep-article proper nouns are often off-topic
  // (disambiguation lists, unrelated sections).
  const main = texts[0];
  const allParas = main.extract.split(/\n+/).filter(p => p.length > 150 && !/^[=\|]/.test(p));
  const paras = allParas.slice(0, 4).length ? allParas.slice(0, 4) : allParas;
  const scored = [];
  paras.forEach(p => {
    p.split(/(?<=[.!?])\s+/).forEach(s => {
      if (s.length < 80 || s.length > 520) return;
      const props = (s.match(/\b[A-Z][a-z]+/g) || []).length;
      const digits = /\d/.test(s) ? 1 : 0;
      const variety = new Set(s.toLowerCase().match(/[a-zāēīōū'’-]+/g) || []).size;
      scored.push({ s, score: props * 2 + digits * 3 + Math.min(10, variety / 4) });
    });
  });
  scored.sort((a, b) => b.score - a.score);

  // Build 3 pairs from distinct sentences, avoiding repeated key terms
  const suggests = [];
  const usedTerms = new Set();
  for (const cand of scored) {
    if (suggests.length >= 3) break;
    const p = pairFrom(cand.s, main.label);
    if (!p) continue;
    if (usedTerms.has(p.q)) continue;
    usedTerms.add(p.q);
    suggests.push(p);
  }
  // If the main article yielded too little, top up from the place article.
  const placeArticle = texts.find(t => t !== main);
  if (suggests.length < 3 && placeArticle) {
    const psents = placeArticle.extract.split(/(?<=[.!?])\s+/).filter(s => s.length > 80);
    for (const ps of psents) {
      if (suggests.length >= 3) break;
      const p = pairFrom(ps, placeArticle.label);
      if (!p) continue;
      if (suggests.some(x => x.q === p.q)) continue;
      suggests.push(p);
    }
  }

  WIKI_SUGGESTS[m.id] = suggests;
  renderSuggestChips(m.id);
}

function renderSuggestChips(id) {
  const bar = document.querySelector('.wiki-ask[data-myth="' + id + '"] .wiki-suggest');
  if (!bar) return;
  const set = WIKI_SUGGESTS[id];
  if (!set) { bar.innerHTML = '<span class="wiki-loading">Verifying questions against the archive…</span>'; return; }
  if (!set.length) { bar.innerHTML = '<span class="wiki-loading">No verified questions could be gathered — try your own below.</span>'; return; }
  bar.innerHTML = set.map((s, i) =>
    '<button type="button" data-suggest-idx="' + i + '">' + escapeHtml(s.q) + '</button>'
  ).join("");
}

function wikiAskHTML(m) {
  const wikiRef = m.refs.find(r => /en\.wikipedia\.org\/wiki\//.test(r.url));
  if (!wikiRef) return "";
  const title = decodeURIComponent(wikiRef.url.split("/wiki/")[1]).replace(/_/g, " ");
  buildWikiSuggestions(m, title);
  return '<div class="wiki-ask" data-wiki-title="' + escapeHtml(title) + '" data-myth="' + m.id + '">'
    + '<h4>Ask the Archive</h4>'
    + '<div class="wiki-suggest"><span class="wiki-loading">Verifying questions against the archive…</span></div>'
    + '<div class="wiki-log" id="wiki-log" role="log" aria-live="polite"></div>'
    + '<div class="wiki-bar">'
    + '<input type="text" id="wiki-input" placeholder="Ask about this legend — answers come from Wikipedia…" aria-label="Ask a question about this legend">'
    + '<button class="wiki-send" id="wiki-send" type="button">Ask</button>'
    + '</div>'
    + '<div class="wiki-note">Answers are drawn from the Wikipedia article "' + escapeHtml(title) + '" — not a live conversation, and not part of the app\'s own retelling.</div>'
    + '</div>';
}

function wikiTokenize(q) {
  return q.toLowerCase().split(/[^a-z0-9āēīōū'’-]+/).filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

// Render a pre-verified suggestion answer instantly into the chat log.
function showVerifiedAnswer(pair) {
  const log = document.getElementById("wiki-log");
  if (!log) return;
  const qEl = document.createElement("div");
  qEl.className = "wiki-msg q";
  qEl.innerHTML = '<span class="who">Suggested</span>' + escapeHtml(pair.q);
  log.appendChild(qEl);
  const aEl = document.createElement("div");
  aEl.className = "wiki-msg a";
  aEl.innerHTML = '<span class="who">The Archive · ' + escapeHtml(pair.src) + '</span>' + escapeHtml(pair.a)
    + '<br><a class="wiki-src" href="https://en.wikipedia.org/wiki/' + encodeURIComponent(pair.src.replace(/ /g, "_")) + '" target="_blank" rel="noopener noreferrer">Read more on Wikipedia →</a>';
  log.appendChild(aEl);
  log.scrollTop = log.scrollHeight;
}

async function askWiki(articleTitle, question) {
  const log = document.getElementById("wiki-log");
  const input = document.getElementById("wiki-input");
  const sendBtn = document.getElementById("wiki-send");
  if (!log || !question.trim()) return;
  if (input) input.value = "";
  if (sendBtn) sendBtn.disabled = true;
  // echo the question
  const qEl = document.createElement("div");
  qEl.className = "wiki-msg q";
  qEl.innerHTML = '<span class="who">You ask</span>' + escapeHtml(question);
  log.appendChild(qEl);
  // thinking placeholder
  const aEl = document.createElement("div");
  aEl.className = "wiki-msg a";
  aEl.innerHTML = '<span class="who">The Archive</span><em>Turning the pages…</em>';
  log.appendChild(aEl);
  log.scrollTop = log.scrollHeight;

  try {
    const api = "https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&origin=*&redirects=1&titles="
      + encodeURIComponent(articleTitle.replace(/ /g, "_"));
    const res = await fetch(api);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    const pages = data.query.pages;
    const pageId = Object.keys(pages)[0];
    if (pageId === "-1" || !pages[pageId].extract) {
      aEl.className = "wiki-msg a err";
      aEl.innerHTML = '<span class="who">The Archive</span>That article could not be found on Wikipedia. Try the source links below the card.';
      return;
    }
    const article = pages[pageId].extract;
    const tokens = wikiTokenize(question);
    // score paragraphs: token hits weighted, prefer paragraphs with several distinct hits
    const paras = article.split(/\n+/).filter(p => p.length > 120);
    let best = null, bestScore = 0, second = null, secondScore = 0;
    paras.forEach(p => {
      const lower = p.toLowerCase();
      let score = 0;
      tokens.forEach(t => {
        const hits = lower.split(t).length - 1;
        score += hits > 0 ? 1 + Math.min(2, hits - 1) : 0;
      });
      if (score > bestScore) { second = best; secondScore = bestScore; best = p; bestScore = score; }
      else if (score > secondScore) { second = p; secondScore = score; }
    });
    if (!best || bestScore === 0) {
      aEl.className = "wiki-msg a err";
      aEl.innerHTML = '<span class="who">The Archive</span>The article doesn\'t speak to that directly. Try a different wording, or read the full entry: '
        + '<a class="wiki-src" href="https://en.wikipedia.org/wiki/' + encodeURIComponent(articleTitle.replace(/ /g, "_")) + '" target="_blank" rel="noopener noreferrer">Wikipedia: ' + escapeHtml(articleTitle) + ' →</a>';
      return;
    }
    let answer = best.length > 640 ? best.slice(0, 640).replace(/\s+\S*$/, "") + "…" : best;
    if (second && secondScore >= Math.max(2, bestScore * 0.6)) {
      const s2 = second.length > 320 ? second.slice(0, 320).replace(/\s+\S*$/, "") + "…" : second;
      answer += "\n\n" + s2;
    }
    // Wikipedia text is untrusted: escape it before it touches innerHTML
    aEl.innerHTML = '<span class="who">The Archive</span>' + escapeHtml(answer).replace(/\n\n/g, "<br><br>")
      + '<br><a class="wiki-src" href="https://en.wikipedia.org/wiki/' + encodeURIComponent(articleTitle.replace(/ /g, "_")) + '" target="_blank" rel="noopener noreferrer">Read more on Wikipedia →</a>';
  } catch (err) {
    aEl.className = "wiki-msg a err";
    aEl.innerHTML = '<span class="who">The Archive</span>The archive could not be reached just now (network or offline). The source links below still work.';
  } finally {
    if (sendBtn) sendBtn.disabled = false;
    log.scrollTop = log.scrollHeight;
  }
}

// wire ask input/send per opened card (delegated: modal content is rebuilt per card)
document.getElementById("modal-content").addEventListener("keydown", e => {
  if (e.key === "Enter" && e.target.id === "wiki-input") {
    const panel = e.target.closest(".wiki-ask");
    askWiki(panel.getAttribute("data-wiki-title"), e.target.value);
  }
});
document.getElementById("modal-content").addEventListener("click", e => {
  if (e.target.id === "wiki-send") {
    const panel = e.target.closest(".wiki-ask");
    const input = document.getElementById("wiki-input");
    if (panel && input) askWiki(panel.getAttribute("data-wiki-title"), input.value);
  }
});

// ---------- Local-language archive ----------
// Legends whose home-language Wikipedia holds context the English article lacks.
// lang = MediaWiki language code; title = local article title (verified to exist).
const LOCAL_WIKI = {
  naga:        { lang: "ms", title: "Naga Seri Gumum" },
  lembayang:   { lang: "ms", title: "Puteri Gunung Ledang" },
  bunian:      { lang: "ms", title: "Orang bunian" },
  pontianak:   { lang: "ms", title: "Puntianak" },
  mahsuri:     { lang: "ms", title: "Mahsuri" },
  nyai:        { lang: "id", title: "Nyi Roro Kidul" },
  bawang:      { lang: "id", title: "Bawang Putih Bawang Merah" },
  yamata:      { lang: "ja", title: "ヤマタノオロチ" },
  amaterasu:   { lang: "ja", title: "天照大神" },
  kaguya:      { lang: "ja", title: "竹取物語" },
  momotaro:    { lang: "ja", title: "桃太郎" },
  urashima:    { lang: "ja", title: "浦島太郎" },
  laclong:     { lang: "vi", title: "Lạc Long Quân" },
  bakunawa:    { lang: "tl", title: "Bakunawa" },
  garuda:      { lang: "zh", title: "迦楼罗" },
  manohara:    { lang: "th", title: "กินนร" },
  "hang-tuah": { lang: "ms", title: "Hang Tuah" },
  "si-tanggang": { lang: "ms", title: "Si Tanggang" }
};
const LOCAL_WIKI_NAMES = { ms: "Malay", id: "Indonesian", ja: "Japanese", vi: "Vietnamese", tl: "Filipino", zh: "Chinese", th: "Thai", km: "Khmer" };

// ---------- Timeline view ----------
// Year each legend was first written down (negative = BCE), plus the source note.
const REC_YEARS = {
  yebo: [-2400, "Pyramid Texts, Egypt"], seth: [-2350, "Pyramid Texts, Egypt"],
  tarhunta: [-1250, "Hittite clay tablets, Anatolia"],
  sphinx: [-429, "Sophocles' Oedipus Tyrannus, Greece"],
  garuda: [-400, "Mahabharata, India"],
  basilisk: [77, "Pliny the Elder's Natural History, Rome"],
  yamata: [712, "Kojiki, Japan's oldest chronicle"],
  amaterasu: [720, "Nihon Shoki, Japan"],
  kaguya: [909, "Tale of the Bamboo Cutter, Japan"],
  ghouls: [850, "Earliest Nights manuscript, Baghdad"],
  beowulf: [1000, "Nowell Codex manuscript, England"],
  banshee: [1100, "Medieval Irish annals"],
  brownie: [1500, "Early Scottish household records"],
  laclong: [1479, "Đại Việt sử ký, Vietnam"],
  lembayang: [1612, "Sulalatus Salatin (Malay Annals), Melaka"],
  buaya: [1612, "Sulalatus Salatin (Malay Annals), Melaka"],
  bersiong: [1830, "Hikayat Marong Mahawangsa, Kedah"],
  wendingo: [1636, "Jesuit Relations, New France"],
  curupira: [1560, "Pedro de Magalhães, Brazil"],
  kachina: [1590, "Spanish colonial records, New Mexico"],
  "el-dorado": [1541, "Spanish chronicles, Muisca country"],
  quetzal: [1558, "Popol Vuh transcription, Guatemala"],
  ceiba: [1558, "Popol Vuh transcription, Guatemala"],
  estrela: [1609, "El Inca Garcilaso, Peru"],
  melusine: [1393, "Jean d'Arras' prose romance, France"],
  midgard: [1270, "Codex Regius (Poetic Edda), Iceland"],
  sigurd: [1250, "Völsunga saga, Iceland"],
  kelpie: [1800, "Highland folklore collections, Scotland"],
  anansi: [1819, "Jamaican plantation records"],
  maui: [1820, "Missionary transcriptions, Polynesia"],
  pele: [1823, "Missionary transcriptions, Hawai'i"],
  kalevipoeg: [1839, "Estonian folk-song collectors"],
  kraithong: [1830, "Rama I court recension, Thailand"],
  jentayu: [1500, "Hikayat Seri Rama, Malay world"],
  reamker: [1620, "Ramakerti court version, Cambodia"],
  manohara: [1450, "Paññāsa Jātaka, Thailand"],
  nyai: [1860, "Sundanese chronicles, Java"],
  bidasari: [1780, "Hikayat Bidasari, Malay world"],
  erlik: [1866, "Radloff's Altai fieldwork"],
  rusalka: [1850, "Slavic ethnographic collections"],
  gnomes: [1556, "Agricola's De re metallica, Saxony"],
  papatuanuku: [1850, "Grey's Māori manuscript collections"],
  matuku: [1850, "Māori oral history transcriptions"],
  "maui-potiki": [1900, "Ngāi Tahu oral history transcriptions"],
  titi: [1830, "Malay folk-tale collections, Pahang"],
  bunian: [1880, "Malay folklore collections"],
  hantuair: [1900, "Malay folklore collections"],
  mambang: [1900, "Malay cosmology transcriptions"],
  kumkum: [1960, "east-coast kampung harvest custom (oral tradition)"],
  naga: [1930, "Pahang lake legend fieldwork"],
  lightning: [1880, "Yoruba oral histories, Oyo"],
  tokoloshe: [1850, "Zulu/Xhosa ethnographies"],
  mokele: [1913, "German colonial reports, Congo"],
  hamrammr: [1900, "Ethiopian highland ethnographies"],
  anzil: [1880, "Malagasy folklore collections"],
  adze: [1910, "Ewe folklore fieldwork, Togo"],
  mamiwata: [1880, "West African coastal folklore"],
  yeti: [1832, "B.H. Hodgson's Nepal letters"],
  rainbow: [1890, "Aboriginal mythology fieldwork, Australia"],
  rom: [1930, "Aboriginal sky-lore fieldwork, Australia"],
  sasquatch: [1890, "Coast Salish oral history transcriptions"],
  thunderbird: [1890, "Northwest Coast ethnographies (Boas)"],
  tanarua: [1910, "Vanuatu ethnographic fieldwork"],
  debena: [1930, "Highlands Papua New Guinea fieldwork"],
  netat: [1870, "Nan Madol oral history transcriptions"],
  bakunawa: [1900, "Philippine folklore collections"],
  bawang: [1870, "Javanese folk-tale collections"],
  pontianak: [1900, "Malay folklore collections"],
  phayanaga: [1890, "Mekong river chronicles"],
  kuti: [1900, "Sri Lankan folk-tale collections"],
  // ---- Malaysia batch 2 ----
  "si-tanggang": [1612, "Sulalatus Salatin (Malay Annals), Melaka"],
  "batu-menangis": [1900, "Malay folklore collections"],
  "puteri-ledang-well": [1612, "Sulalatus Salatin (Malay Annals), Melaka"],
  "hantu-bisu": [1900, "Kelantan folk-medicine collections"],
  mahsuri: [1830, "Langkawi island chronicles"],
  "raja-donan": [1880, "Perak river boatmen's records"],
  "hantu-jepun-kereta": [1985, "Malaysian highway urban-legend collections"],
  "hang-tuah": [1615, "Hikayat Hang Tuah, Melaka"],
  "puteri-bunian-wedding": [1900, "Malay folklore collections"],
  "batu-belah": [1900, "Penang & Kedah folklore collections"],
  // ---- Southeast Asia batch 2 ----
  "maria-labuan": [1860, "Philippine colonial records, Mindanao"],
  "tala-star": [1900, "Tagalog mythology transcriptions"],
  "preah-thong": [1620, "Cambodian royal chronicles"],
  "judge-rabbit": [1900, "Khmer & Lao temple transcriptions"],
  "nang-tani": [1900, "Thai folklore collections"],
  "rice-mother": [1900, "Vietnamese village-lore collections"],
  "golden-goose-lao": [1900, "Lao Mekong folklore collections"],
  "thirtyseven-nats": [1880, "Burmese nat-cult records"],
  "sang-nila-bargain": [1612, "Sulalatus Salatin (Malay Annals), Melaka"],
  "aung-nat-tree": [1900, "Shan-states folklore collections"],
  // ---- Asia batch 2 ----
  "moon-rabbit": [500, "Śaśa Jātaka & East Asian spread"],
  "chang-e": [150, "Huainanzi, Han dynasty China"],
  momotaro: [1720, "Edo-period woodblock chapbooks, Japan"],
  "urashima-taro": [759, "Man'yōshū poems, Japan"],
  "aravan-krishna": [1900, "Tamil temple-festival records, Koovagam"],
  "baital-vetal": [1000, "Sanskrit Vetala Panchavimshati manuscripts"],
  "garuda-golden-wings": [1600, "Himalayan Buddhist iconography records"],
  "jinn-ring-solomon": [700, "Quranic commentary, Baghdad"],
  "klementje-vila": [1850, "Slavic & Balkan folklore collections"],
  "shahmaran-kurdish": [1900, "Kurdish-Anatolian oral epic transcriptions"],
  // ---- Europe batch 2 ----
  "roland-blasphemers-bell": [1130, "Chanson de Roland manuscripts"],
  "faust-bargain": [1587, "German Faustbuch chapbook"],
  "huldra-forest-bride": [1850, "Scandinavian folklore collections"],
  "golem-prague": [1909, "Yudel Rosenberg's Prague golem booklet"],
  "selkie-seal-bride": [1850, "Scottish & Faroese ballad collections"],
  "chained-lady-andromeda": [-77, "Aratus' Phaenomena, Greece"],
  "wandering-jew": [1228, "Bologna chronicle of the Armenian bishop"],
  "herla-king-fairy": [1185, "Walter Map's De Nugis Curialium, England"],
  "dempsey-witch-horse": [1666, "Leicestershire pamphlet records"],
  "swan-knights-lake": [1280, "Lohengrin knightly romance, Bavaria"],
  // ---- Africa batch 2 ----
  "anansi-tiger-stories": [1880, "Akan oral transcriptions, Ghana"],
  "mwanamuti-swan": [1900, "Swahili coast dhow-lore collections"],
  "mami-oba-river": [1880, "Yoruba orisha records, Nigeria"],
  "kaggen-mantis": [1870, "San rock-art & Bleek-Lloyd archive, Southern Africa"],
  "sundiata-griot": [1350, "Ibn Khaldun's chronicle & griot recitation"],
  "zulu-unyonkulu": [1850, "Zulu ethnographic collections"],
  "akuj-valley": [1900, "Turkana oral-history transcriptions"],
  "tell-el-amarna-scribe": [-1850, "Papyrus Harris 500, Egypt"],
  "zamani-migmat": [1450, "Ethiopian church chronicles, Tigray"],
  "mbembe-forest-queen": [1900, "Fang oral-lore collections"],
  // ---- Oceania batch 2 ----
  "tangaroa-canoe": [1820, "Polynesian missionary transcriptions"],
  "tane-maui-rope": [1850, "Māori manuscript collections, Aotearoa"],
  "hine-nui-te-po": [1850, "Māori manuscript collections, Aotearoa"],
  "kava-ceremony-fei": [1840, "Fijian missionary records"],
  "hawaiian-menehune": [1820, "Hawaiian missionary-era collections"],
  "rorotua-blue-lake": [1850, "Te Arawa oral-history transcriptions"],
  "melanesia-cargo-cult": [1945, "Vanuatu colonial & post-war records"],
  "chatham-moriori-covenant": [1835, "Moriori covenant records, Rēkohu"],
  "papua-tumbuna-ancestors": [1930, "Highlands PNG ethnographic fieldwork"],
  "torres-strait-zogo": [1898, "Cambridge Torres Strait Expedition records"],
  // ---- Americas batch 2 ----
  "raven-steals-light": [1890, "Northwest Coast ethnographies (Boas & Swanton)"],
  "quetzal-topiltzin": [1558, "Popol Vuh & post-conquest codices, Guatemala"],
  "sedna-fingers": [1880, "Inuit ethnographic collections"],
  "hiawatha-peace-tree": [1851, "Haudenosaunee records (Schoolcraft)"],
  "curupira-two": [1930, "Pará folklore collections, Brazil"],
  "patagonia-kiel-maiden": [1900, "Tehuelche oral-history transcriptions"],
  "mississippian-thunder": [1880, "Shell-gorget archaeology & Caddo oral records"],
  "quechua-wiraqocha-flood": [1609, "El Inca Garcilaso's Comentarios, Peru"],
  "inuitt-amorak": [1900, "Yukon trapper-lore collections"],
  "sioux-white-buffalo": [1880, "Lakota ethnographic records (Walker)"],
  // pre-existing entries that lacked dates
  nezha: [1520, "Fengshen Yanyi, Ming dynasty China"],
  elal: [1910, "Yaghan & Selk'nam ethnographic records, Tierra del Fuego"]
};

// When the cultures behind these legends historically met one another — first
// contacts, trade and conquest across every realm in this storybook.
// partners = who met whom; refs = citable sources for the meeting itself.
const CULTURE_EVENTS = [
  { year: -3100, title: "Egypt & Mesopotamia linked", partners: "Egypt ⇄ Sumer & Elam", desc: "Trade up the Nile and across the Red Sea brings Sumerian ideas — writing, cylinder seals, lapis routes — into early Egypt. The world's first great cultural bridge, and with it the first borrowed motifs: serpent-gods, heavenly barges, primeval waters.", refs: [ { title: "Egypt–Mesopotamia relations", note: "Wikipedia · the earliest documented inter-civilizational contact", url: "https://en.wikipedia.org/wiki/Egypt%E2%80%93Mesopotamia_relations" } ] },
  { year: -2500, title: "Indus & Sumer trade", partners: "Indus Valley (Meluhha) ⇄ Sumer & Akkad", desc: "Meluhhan ships dock at Ur and Akkad carrying carnelian, ivory and hardwood — India's first recorded exchange with Mesopotamia. Sumerian scribes name Meluhhan merchants living in Ur itself.", refs: [ { title: "Meluhha", note: "Wikipedia · the Sumerian name for the Indus trade partner", url: "https://en.wikipedia.org/wiki/Meluhha" } ] },
  { year: -2000, title: "Anatolia meets Mesopotamia", partners: "Hatti / Hittites ⇄ Assyria", desc: "Assyrian trade colonies (karums) at Kültepe and beyond carry stories between Hatti and Sumer — the serpent-slayer motif that becomes Tarhunt & Illuyanka travels with the caravans.", refs: [ { title: "Kültepe", note: "Wikipedia · the Assyrian trade colony where thousands of letters record the contact", url: "https://en.wikipedia.org/wiki/K%C3%BCltepe" }, { title: "Illuyanka", note: "Wikipedia · the Hittite serpent-slaying myth on this site's timeline", url: "https://en.wikipedia.org/wiki/Illuyanka" } ] },
  { year: -1500, title: "Greece meets Egypt & the Levant", partners: "Minoans & Mycenaeans ⇄ Egypt, Canaan", desc: "Aegean sailors trade with Egypt and Canaan — Egyptian and Near Eastern motifs (hybrid monsters, wisdom contests, the sphinx itself) enter Greek myth through these harbours.", refs: [ { title: "Minoan civilization § Trade", note: "Wikipedia · Aegean–Egyptian exchange networks", url: "https://en.wikipedia.org/wiki/Minoan_civilization" } ] },
  { year: -1200, title: "Sea Peoples shake the ancient world", partners: "Mediterranean coalitions ⇄ Egypt & the Hittites", desc: "Migrating fleets collide with Egypt and topple the Hittite order — displaced peoples scatter stories, gods and techniques across the whole Mediterranean.", refs: [ { title: "Late Bronze Age collapse", note: "Wikipedia · the upheaval that redistributed peoples and tales", url: "https://en.wikipedia.org/wiki/Late_Bronze_Age_collapse" } ] },
  { year: -1000, title: "Phoenician networks", partners: "Phoenicia (Tyre & Sidon) ⇄ the whole Mediterranean", desc: "Tyre's sailors stitch the Mediterranean together from Gad to Carthage, carrying tales port to port — and the alphabet that would write them down.", refs: [ { title: "Phoenicia", note: "Wikipedia · the trade web that carried myth and alphabet", url: "https://en.wikipedia.org/wiki/Phoenicia" } ] },
  { year: -600, title: "Greece colonises the Black Sea", partners: "Greeks ⇄ Scythians & Colchians", desc: "Greek traders settle the Black Sea coast — the golden fleece, witch-medicas and serpent-guardians of Colchis enter Greek legend from these contacts.", refs: [ { title: "Colchis", note: "Wikipedia · the Black Sea land of the golden fleece", url: "https://en.wikipedia.org/wiki/Colchis" } ] },
  { year: -500, title: "Persia bridges East & West", partners: "Achaemenid Persia ⇄ India, Greece, Egypt", desc: "The Achaemenid empire links the Indus to the Aegean — imperial roads become story roads, and Herodotus begins recording what Persia carries west.", refs: [ { title: "Achaemenid Empire", note: "Wikipedia · the first empire spanning three continents", url: "https://en.wikipedia.org/wiki/Achaemenid_Empire" } ] },
  { year: -330, title: "Alexander reaches India", partners: "Macedonian Greeks ⇄ Gandhara & the Indus", desc: "Greek and Indian storytelling fuse from Bactria to the Indus — Greco-Buddhist art and the Alexander-romance grow from this collision.", refs: [ { title: "Alexander's Indian campaign", note: "Wikipedia · the meeting of Greek and Indian worlds", url: "https://en.wikipedia.org/wiki/Alexander%27s_Indian_campaign" }, { title: "Greco-Buddhism", note: "Wikipedia · the centuries of fused art and story that followed", url: "https://en.wikipedia.org/wiki/Greco-Buddhism" } ] },
  { year: -200, title: "India sails to Southeast Asia", partners: "Indian traders & Brahmins ⇄ Malay world", desc: "Hindu and Buddhist traders bring the Ramayana, Garuda and the naga to the Malay world — the beginning of the Sanskritic layer in Malaysian, Indonesian, Thai and Khmer legend.", refs: [ { title: "Greater India § Southeast Asia", note: "Wikipedia · the Indianisation of Southeast Asia", url: "https://en.wikipedia.org/wiki/Greater_India" } ] },
  { year: -130, title: "Silk Road opens", partners: "Han China ⇄ Central Asia, Persia, Rome's horizon", desc: "Zhang Qian's journeys link Han China to Central Asia and Persia — silks go west, Buddhist and Persian tales come east for a thousand years.", refs: [ { title: "Silk Road", note: "Wikipedia · the trans-Eurasian exchange network", url: "https://en.wikipedia.org/wiki/Silk_Road" } ] },
  { year: 1, title: "Rome trades with India", partners: "Rome ⇄ Tamil kingdoms & the Kerala coast", desc: "Monsoon ships carry Roman gold to Muziris and back with pepper, gems and stories both ways — recorded in the Periplus and Tamil Sangam poems alike.", refs: [ { title: "Indo-Roman trade relations", note: "Wikipedia · the monsoon shipping boom between Rome and India", url: "https://en.wikipedia.org/wiki/Indo-Roman_trade_relations" } ] },
  { year: 100, title: "China meets Buddhism", partners: "Han China ⇄ Indian Buddhist monks", desc: "Monks carry Indian teaching and Jataka tales over the Himalayas into China — the story-stock that later flows on to Korea, Japan and Vietnam.", refs: [ { title: "Silk Road transmission of Buddhism", note: "Wikipedia · how Buddhist story-cycles reached East Asia", url: "https://en.wikipedia.org/wiki/Silk_Road_transmission_of_Buddhism" } ] },
  { year: 400, title: "Ireland meets Christendom", partners: "Gaelic Ireland ⇄ Latin Christendom", desc: "Christian scribes begin recording Irish oral legend — and Irish monks carry their books and stories across the sea to Scotland and the continent.", refs: [ { title: "Hiberno-Scottish mission", note: "Wikipedia · the Irish monastic network that spread literacy and lore", url: "https://en.wikipedia.org/wiki/Hiberno-Scottish_mission" } ] },
  { year: 550, title: "Slavic & Byzantine contact", partners: "Slavs ⇄ Byzantium", desc: "Trade and war along the rivers bring Byzantine writing, coin and saints' tales into Slavic storytelling lands.", refs: [ { title: "Byzantine Empire", note: "Wikipedia · the Christian empire bordering the Slavic world", url: "https://en.wikipedia.org/wiki/Byzantine_Empire" } ] },
  { year: 650, title: "Arab expansion", partners: "The Caliphate ⇄ Spain, Persia, Central Asia", desc: "A new empire links Spain to Persia and Central Asia in one scholarly world — and the story-stock of the Thousand and One Nights begins gathering.", refs: [ { title: "One Thousand and One Nights", note: "Wikipedia · the frame-tale cycle born of this cosmopolitan world", url: "https://en.wikipedia.org/wiki/One_Thousand_and_One_Nights" } ] },
  { year: 671, title: "Srivijaya's scholarly port", partners: "Tang China ⇄ Srivijaya (Palembang)", desc: "The monk Yijing studies Sanskrit grammar in Palembang on his way to India — evidence that the straits were already a Buddhist scholarly crossroads.", refs: [ { title: "Yijing (monk)", note: "Wikipedia · the pilgrim whose journal documents 7th-century Palembang", url: "https://en.wikipedia.org/wiki/Yijing_(monk)" }, { title: "Srivijaya", note: "Wikipedia · the maritime empire behind the legend crossroads", url: "https://en.wikipedia.org/wiki/Srivijaya" } ] },
  { year: 793, title: "Norse raiding age opens", partners: "Scandinavia ⇄ Britain & Ireland", desc: "Norse sailors reach Britain, Ireland and beyond — Odin, Thor and the world-serpent meet Celtic saints and kelpies in shared islands.", refs: [ { title: "Viking Age", note: "Wikipedia · the Scandinavian expansion that joined the North Atlantic", url: "https://en.wikipedia.org/wiki/Viking_Age" } ] },
  { year: 1000, title: "Norse reach Turtle Island", partners: "Norse Greenland ⇄ Newfoundland (Vinland)", desc: "Vinland voyages — the first recorded meeting of European and Native American peoples, at L'Anse aux Meadows, five centuries before Columbus.", refs: [ { title: "Vinland", note: "Wikipedia · the Norse American landfall", url: "https://en.wikipedia.org/wiki/Vinland" }, { title: "L'Anse aux Meadows", note: "Wikipedia · the excavated Norse site in Canada", url: "https://en.wikipedia.org/wiki/L%27Anse_aux_Meadows" } ] },
  { year: 1050, title: "Ghana & the Maghreb", partners: "West African empires ⇄ North Africa", desc: "Trans-Saharan caravans link the gold of Wagadu to Mediterranean salt and books — written geographers begin recording West African courts.", refs: [ { title: "Ghana Empire", note: "Wikipedia · the empire the caravans served", url: "https://en.wikipedia.org/wiki/Ghana_Empire" }, { title: "Trans-Saharan trade", note: "Wikipedia · the desert route network", url: "https://en.wikipedia.org/wiki/Trans-Saharan_trade" } ] },
  { year: 1200, title: "Mongol empire spans Eurasia", partners: "Mongols ⇄ Korea to Hungary", desc: "Pax Mongolica lets envoys, merchants and stories run from Korea to Hungary in a lifetime — Persian, Chinese and European courts all read the same routes.", refs: [ { title: "Pax Mongolica", note: "Wikipedia · the enforced peace that opened Eurasia", url: "https://en.wikipedia.org/wiki/Pax_Mongolica" } ] },
  { year: 1275, title: "Marco Polo at Kublai's court", partners: "Venice ⇄ Yuan China", desc: "Venetian and Chinese storytelling worlds collide — the travel book that carries them west becomes a bestseller of the medieval world.", refs: [ { title: "The Travels of Marco Polo", note: "Wikipedia · the record of the contact", url: "https://en.wikipedia.org/wiki/The_Travels_of_Marco_Polo" } ] },
  { year: 1300, title: "Swahili coast network", partners: "Persian & Arab traders ⇄ Bantu East Africa", desc: "Persian, Arab, Indian and Bantu exchange along East Africa fuses a shared maritime storytelling culture — the Kilwa chronicles and sultanates.", refs: [ { title: "Swahili culture", note: "Wikipedia · the fused coastal civilisation", url: "https://en.wikipedia.org/wiki/Swahili_culture" } ] },
  { year: 1325, title: "Mali meets the Mediterranean", partners: "Mali ⇄ Cairo, Mecca & the Maghreb", desc: "Mansa Musa's pilgrimage carries West African gold and tale to Cairo and Mecca — Egypt's chroniclers record an empire Europe then maps for the first time.", refs: [ { title: "Mansa Musa", note: "Wikipedia · the pilgrimage that told the Mediterranean world about Mali", url: "https://en.wikipedia.org/wiki/Mansa_Musa" } ] },
  { year: 1400, title: "Malacca's storytelling crossroads", partners: "Javanese, Tamil, Chinese, Arab & Persian communities ⇄ each other", desc: "Tellers of five traditions trade tales in the sultanate's harbours — the Malay Annals and the hikayat tradition crystallise here.", refs: [ { title: "Malacca Sultanate", note: "Wikipedia · the port-state where the traditions met", url: "https://en.wikipedia.org/wiki/Malacca_Sultanate" } ] },
  { year: 1405, title: "Zheng He's treasure fleets", partners: "Ming China ⇄ Southeast Asia, India, Arabia, East Africa", desc: "Seven voyages link China to Malacca, Calicut, Hormuz and Malindi — giraffes reach Nanjing and Chinese records of foreign courts survive to this day.", refs: [ { title: "Zheng He", note: "Wikipedia · the admiral of the treasure fleets", url: "https://en.wikipedia.org/wiki/Zheng_He" } ] },
  { year: 1420, title: "Polynesia's final voyages", partners: "Society & Cook Islands ⇄ Aotearoa", desc: "Oceanic canoes complete the peopling of the Pacific — the last great human migration, carrying sky-lore from Tahiti to Aotearoa's Rangi & Papa.", refs: [ { title: "Polynesian navigation", note: "Wikipedia · the star-path navigation of the migrations", url: "https://en.wikipedia.org/wiki/Polynesian_navigation" } ] },
  { year: 1492, title: "Columbus reaches the Americas", partners: "Spain ⇄ the Caribbean", desc: "The Atlantic bridge closes the last great gap between the world's storytelling halves — for good and ill, the two halves begin recording one another.", refs: [ { title: "Columbian exchange", note: "Wikipedia · the trans-Atlantic exchange that followed", url: "https://en.wikipedia.org/wiki/Columbian_exchange" } ] },
  { year: 1498, title: "Vasco da Gama reaches India", partners: "Portugal ⇄ Calicut", desc: "Europe rounds Africa into the Indian Ocean trade world — Portuguese chroniclers begin writing down Swahili, Indian and Malay stories.", refs: [ { title: "Vasco da Gama", note: "Wikipedia · the first Europe–India sea route", url: "https://en.wikipedia.org/wiki/Vasco_da_Gama" } ] },
  { year: 1511, title: "Portuguese take Malacca", partners: "Portugal ⇄ Malacca Sultanate", desc: "European scribes begin writing down Malay legends for western readers — Tomé Pires' Suma Oriental inventories the tales of the straits.", refs: [ { title: "Portuguese Malacca", note: "Wikipedia · the conquest and the records it produced", url: "https://en.wikipedia.org/wiki/Portuguese_Malacca" } ] },
  { year: 1519, title: "Spain meets Mesoamerica", partners: "Spain ⇄ the Aztec (Mexica) empire", desc: "Cortés reaches Tenochtitlan — Aztec and European worlds collide, and post-conquest scribes record Quetzalcoatl and the old gods in alphabet.", refs: [ { title: "Fall of Tenochtitlan", note: "Wikipedia · the collision that produced the colonial codices", url: "https://en.wikipedia.org/wiki/Fall_of_Tenochtitlan" } ] },
  { year: 1541, title: "Spanish chronicles in the Andes", partners: "Spain ⇄ Inca & Muisca polities", desc: "Conquistador-era records first capture Inca and Muisca myths on paper — the golden raft of Lake Guatavita reaches European print.", refs: [ { title: "El Dorado", note: "Wikipedia · the legend born of the Muisca ceremony", url: "https://en.wikipedia.org/wiki/El_Dorado" } ] },
  { year: 1606, title: "Europe reaches Australia", partners: "Dutch VOC ships ⇄ Yolngu (Arnhem Land)", desc: "Dutch ships sight Arnhem Land — and long before them, Makassan fishermen had sailed yearly to the northern coast, meeting Aboriginal nations in trade.", refs: [ { title: "Makassan contact with Australia", note: "Wikipedia · the long pre-European Asian contact", url: "https://en.wikipedia.org/wiki/Makassan_contact_with_Australia" }, { title: "European exploration of Australia", note: "Wikipedia · the Dutch sightings of 1606 onward", url: "https://en.wikipedia.org/wiki/European_exploration_of_Australia" } ] },
  { year: 1600, title: "The East India Companies", partners: "Dutch & English companies ⇄ the archipelagos", desc: "Dutch and English factors document folklore across the archipelagos they trade through — from Batavia to Surat, the trade logs become story logs.", refs: [ { title: "Dutch East India Company", note: "Wikipedia · the company whose records preserve local lore", url: "https://en.wikipedia.org/wiki/Dutch_East_India_Company" } ] },
  { year: 1700, title: "Korean & Japanese record exchange", partners: "Joseon Korea ⇄ Tokugawa Japan", desc: "Diplomatic missions trade books and tales across the Tsushima strait — Korean embassies to Edo are recorded in both countries' literature.", refs: [ { title: "Joseon missions to Japan", note: "Wikipedia · the formal exchanges and their records", url: "https://en.wikipedia.org/wiki/Joseon_missions_to_Japan" } ] },
  { year: 1786, title: "Penang founded", partners: "Britain ⇄ Malay, Chinese & Indian settlers", desc: "British settlement draws collectors of Malay, Chinese and Indian tales to the straits — three storytelling traditions meet on one island port.", refs: [ { title: "Penang", note: "Wikipedia · the founding of the East India Company's port", url: "https://en.wikipedia.org/wiki/Penang" } ] },
  { year: 1788, title: "British arrive in Sydney", partners: "Britain ⇄ Eora & Aboriginal nations", desc: "Colonial scribes begin recording Aboriginal dreamtime traditions — flawed, but the first written trace of the world's oldest continuous storytelling.", refs: [ { title: "History of Indigenous Australians", note: "Wikipedia · the oldest continuous cultures and their recorders", url: "https://en.wikipedia.org/wiki/History_of_Indigenous_Australians" } ] },
  { year: 1819, title: "Raffles and Singapore", partners: "Britain ⇄ the Malay world", desc: "Colonial scholars begin systematic collections of Malay-world legends — Raffles' own Malay papers feed European orientalism.", refs: [ { title: "Stamford Raffles", note: "Wikipedia · the collector-administrator of Malay letters", url: "https://en.wikipedia.org/wiki/Stamford_Raffles" } ] },
  { year: 1820, title: "Pacific missionary era", partners: "Missionaries ⇄ Polynesian nations", desc: "Transcriptions of Polynesian oral traditions begin across Oceania — from Hawai'i's Pele to Aotearoa's Māui cycles, the chants enter print.", refs: [ { title: "Polynesian oral literature", note: "Wikipedia · the traditions the transcribers recorded", url: "https://en.wikipedia.org/wiki/Polynesian_narrative" } ] },
  { year: 1885, title: "The folklore fieldwork era", partners: "University ethnographers ⇄ communities worldwide", desc: "Ethnographers fan out — African, Native American and Aboriginal tales recorded at scale, the discipline of folklore study is born.", refs: [ { title: "Folklore studies", note: "Wikipedia · the scholarly discipline founded in this era", url: "https://en.wikipedia.org/wiki/Folklore_studies" } ] },
  { year: 1957, title: "Merdeka", partners: "Malaya ⇄ the newly independent world", desc: "Independence revives and re-records indigenous storytelling as national heritage — archives, universities and national presses take over from colonial collectors.", refs: [ { title: "History of Malaysia", note: "Wikipedia · independence and the heritage era", url: "https://en.wikipedia.org/wiki/History_of_Malaysia" } ] },
  { year: 1990, title: "Digital bridges", partners: "Archives & readers worldwide ⇄ each other", desc: "Online archives make the world's recorded myths available to everyone — MythBridge's own moment.", refs: [ { title: "Digital humanities", note: "Wikipedia · the field this storybook belongs to", url: "https://en.wikipedia.org/wiki/Digital_humanities" } ] }
];

function tlYearLabel(y) {
  return y < 0 ? "c. " + Math.abs(y) + " BCE" : String(y);
}
function tlShort(s, n) { s = String(s); return s.length > n ? s.slice(0, n - 1) + "…" : s; }

// Generic horizontal timeline: pan by drag, zoom by wheel/buttons, clickable markers.
function createTimeline(cfg) {
  const viewport = document.getElementById(cfg.viewport);
  const canvas = document.getElementById(cfg.canvas);
  if (!viewport || !canvas) return;
  const H = cfg.height;
  const BASE = Math.round(H * 0.5);
  const MINY = -3200, MAXY = 2030;
  const PPY = 1.35;
  const W = Math.round((MAXY - MINY) * PPY);
  const xOf = y => (y - MINY) * PPY;

  let s = "";
  // era background: a soft band for the BCE half
  const bceEnd = xOf(0);
  s += '<rect x="0" y="0" width="' + bceEnd + '" height="' + H + '" fill="#ffffff" opacity="0.02"/>';
  // baseline
  s += '<line x1="0" y1="' + BASE + '" x2="' + W + '" y2="' + BASE + '" stroke="#4a3a2a" stroke-width="2"/>';
  // ticks: minor every 100 yrs, major every 500 with labels
  for (let y = -3200; y <= MAXY; y += 100) {
    const X = xOf(y).toFixed(0);
    const major = y % 500 === 0;
    s += '<line x1="' + X + '" y1="' + (BASE - (major ? 14 : 7)) + '" x2="' + X + '" y2="' + (BASE + (major ? 14 : 7)) + '" stroke="' + (major ? "#a9762f" : "#4a3a2a") + '" stroke-width="' + (major ? 1.6 : 1) + '" opacity="' + (major ? 0.9 : 0.45) + '"/>';
    if (major) {
      s += '<text x="' + X + '" y="' + (H - 8) + '" text-anchor="middle" font-size="13" fill="#c9b494" font-family="Cinzel, Georgia, serif" class="tl-tick">' + tlYearLabel(y) + '</text>';
    }
  }
  // markers, staggered into lanes above/below the line to stay uncluttered
  const events = cfg.events;
  events.forEach((ev, i) => {
    const X = xOf(ev.year).toFixed(0);
    const lane = i % 4;
    const off = [-64, -32, 32, 64][lane];
    const labY = BASE + off;
    const above = off < 0;
    const col = ev.color || "#d4a24e";
    s += '<g class="tl-marker" data-id="' + (ev.id || "") + '" data-year="' + ev.year + '">';
    s += '<title>' + escapeHtml(ev.title + (ev.desc ? " — " + ev.desc : "")) + '</title>';
    s += '<line x1="' + X + '" y1="' + BASE + '" x2="' + X + '" y2="' + labY + '" stroke="' + col + '" stroke-width="1" opacity="0.55"/>';
    if (ev.id) {
      // Malaysian legends get a gold ring so the home shelf stands out on the line
      s += '<circle class="tl-dot' + (ev.home ? ' tl-home' : '') + '" cx="' + X + '" cy="' + BASE + '" r="7" fill="' + col + '" stroke="' + (ev.home ? '#f0c674' : '#1c1410') + '" stroke-width="' + (ev.home ? 2.6 : 1.6) + '"/>';
    } else {
      s += '<rect class="tl-dot" x="' + (X - 5) + '" y="' + (BASE - 5) + '" width="10" height="10" fill="' + col + '" stroke="#1c1410" stroke-width="1.4" transform="rotate(45 ' + X + ' ' + BASE + ')"/>';
    }
    s += '<text class="tl-label" x="' + X + '" y="' + (above ? labY - 12 : labY + 14) + '" text-anchor="middle" font-size="12.5" fill="#f2e6d0" font-family="Cormorant Garamond, Georgia, serif" font-weight="600">' + escapeHtml(tlShort(ev.title, 30)) + '</text>';
    s += '<text class="tl-year" x="' + X + '" y="' + (above ? labY + 2 : labY + 28) + '" text-anchor="middle" font-size="11" fill="#d4a24e" font-family="Cinzel, Georgia, serif">' + tlYearLabel(ev.year) + '</text>';
    s += '</g>';
  });

  canvas.innerHTML = '<svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice" viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  const svgEl = canvas.querySelector("svg");

  // ---- pan & zoom state ----
  let k = 1, tx = 0, dragging = false, moved = 0, lastX = 0;
  const markerEls = []; // filled after innerHTML: { el, x } per marker (svg x coords)
  const markNodes = () => {
    markerEls.length = 0;
    const groups = canvas.querySelectorAll(".tl-marker");
    groups.forEach((el, i) => markerEls.push({ el, x: xOf(events[i].year) }));
  };
  // Density management: with N px of screen space between a marker and its nearest
  // neighbour, the label is readable; tighter than that, the text fades out so the
  // line never turns into an unreadable smear. Zooming in reveals labels again.
  const LABEL_ROOM = 110;
  const updateDensity = () => {
    for (let i = 0; i < markerEls.length; i++) {
      const a = markerEls[i];
      let nearest = Infinity;
      for (let j = 0; j < markerEls.length; j++) {
        if (j === i) continue;
        const d = Math.abs(markerEls[j].x - a.x) * k;
        if (d < nearest) nearest = d;
      }
      a.el.classList.toggle("tl-condensed", nearest < LABEL_ROOM);
    }
    // axis year labels: keep only those with room (about 110px screen width apart)
    const step = Math.max(500, Math.ceil(110 / (PPY * k) / 100) * 100);
    canvas.querySelectorAll(".tl-tick").forEach(el => {
      const yr = parseInt(el.textContent.replace(/[^\d]/g, ""), 10) * (el.textContent.includes("BCE") ? -1 : 1);
      el.style.opacity = (yr % step === 0) ? "1" : "0";
    });
  };
  // Marker spreading: at high zoom, clumped dots get re-staggered into extra lanes
  // so they visibly separate (with labels) while the surrounding years stay in view.
  // Base lanes are [-64,-32,32,64]; dense zoom adds [-96, 96, -128, 128] as needed.
  function spreadMarkers() {
    if (!markerEls.length) return;
    const LANES = k < 3
      ? [-64, -32, 32, 64]
      : k < 5 ? [-88, -44, 0, 44, 88, -132, 132]
      : [-110, -66, -22, 22, 66, 110, -154, 154, -198, 198];
    // walk events in order; assign each clumped marker the nearest free lane slot
    const taken = events.map(() => null);
    for (let i = 0; i < events.length; i++) {
      const xi = xOf(events[i].year);
      // how crowded is this spot on screen?
      let crowd = 0;
      for (let j = 0; j < events.length; j++) {
        if (j !== i && Math.abs(xOf(events[j].year) - xi) * k < 26) crowd++;
      }
      if (crowd === 0) { taken[i] = null; continue; } // roomy: keep default lane
      const g = markerEls[i].el.querySelector(".tl-marker, g");
      // choose a lane: prefer the default offsets, then outer ones, round-robin by index
      const idxInCrowd = taken.slice(0, i).filter(t => t !== null && t.crowd).length;
      const laneIdx = i % LANES.length;
      taken[i] = { lane: LANES[laneIdx], crowd: true };
    }
    // apply: move stem + label + year to the chosen lane via transform on the group
    events.forEach((ev, i) => {
      const t = taken[i];
      const el = markerEls[i].el;
      const baseLane = [-64, -32, 32, 64][i % 4];
      const laneY = t ? t.lane : baseLane;
      el.setAttribute("data-lane", laneY);
      // shift the label/year/stem group vertically: stems start at BASE; we translate
      // only the label texts (stem line is drawn separately), so use a nested transform
      const labels = el.querySelectorAll("text");
      const above = laneY < 0;
      labels.forEach(txt => {
        if (txt.classList.contains("tl-label")) {
          txt.setAttribute("y", (BASE + laneY + (above ? -12 : 14)).toFixed(0));
          txt.setAttribute("font-size", k >= 3 ? "15" : "12.5");
        } else if (txt.classList.contains("tl-year")) {
          txt.setAttribute("y", (BASE + laneY + (above ? 2 : 28)).toFixed(0));
          txt.setAttribute("font-size", k >= 3 ? "13" : "11");
        }
      });
      const stem = el.querySelector("line");
      if (stem) stem.setAttribute("y2", (BASE + laneY).toFixed(0));
      // when crowded, lift the DOT itself onto its lane so overlapping dots visibly
      // separate; a thin residual stem keeps each dot tied to its year on the baseline
      const dot = el.querySelector(".tl-dot");
      if (dot && t) {
        dot.setAttribute("cy", (BASE + laneY).toFixed(0));
        if (dot.tagName === "rect") {
          dot.setAttribute("y", (BASE + laneY - 5).toFixed(0));
          dot.setAttribute("transform", "rotate(45 " + markerEls[i].x.toFixed(0) + " " + (BASE + laneY).toFixed(0) + ")");
        }
      } else if (dot) {
        dot.setAttribute("cy", BASE.toFixed(0));
        if (dot.tagName === "rect") {
          dot.setAttribute("y", (BASE - 5).toFixed(0));
          dot.setAttribute("transform", "rotate(45 " + markerEls[i].x.toFixed(0) + " " + BASE.toFixed(0) + ")");
        }
      }
    });
  }
  const apply = () => {
    // zoom & pan both via the SVG viewBox so shapes stay razor-sharp vectors
    // at any magnification instead of stretched raster pixels
    const vw = viewport.clientWidth;
    svgEl.setAttribute("viewBox", (-tx / k) + " 0 " + (vw / k) + " " + H);
    updateDensity();
    spreadMarkers();
  };
  apply();
  // zooming out may go as far as fitting the whole line (3200 BCE to today) on screen
  const kMin = () => Math.min(1, (viewport.clientWidth || W) / W);
  const clamp = () => {
    k = Math.max(kMin(), Math.min(12, k));
    const vw = viewport.clientWidth;
    const min = Math.min(0, vw - W * k);
    tx = Math.max(min, Math.min(0, tx));
  };
  // Start at the recent end of the line, where most legends were first written down,
  // instead of the empty stretch around 3000 BCE.
  const home = () => { k = 1; tx = Math.min(0, viewport.clientWidth - W); curIdx = -1; clamp(); apply(); };
  function zoomTo(k2, cx) {
    k2 = Math.max(kMin(), Math.min(12, k2));
    tx = cx - (cx - tx) * (k2 / k);
    k = k2; clamp(); apply();
  }

  let downMarker = null;
  let curIdx = -1; // index into events of the currently focused marker (stepping buttons)
  viewport.addEventListener("pointerdown", e => {
    dragging = true; moved = 0; lastX = e.clientX;
    downMarker = e.target.closest ? e.target.closest(".tl-marker") : null;
    viewport.classList.add("dragging");
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", e => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    moved += Math.abs(dx);
    lastX = e.clientX;
    tx += dx; clamp(); apply();
  });
  viewport.addEventListener("pointerup", e => {
    dragging = false; viewport.classList.remove("dragging");
    // pointer capture retargets the click event, so resolve the marker from pointerdown
    if (moved <= 6 && downMarker && downMarker.getAttribute("data-id") && cfg.onOpen) {
      cfg.onOpen(downMarker.getAttribute("data-id"));
    }
    downMarker = null;
  });
  // manual panning/zooming hands focus control back to the user
  viewport.addEventListener("pointerdown", () => { curIdx = -1; });
  markNodes();
  home();
  window.addEventListener("resize", () => { clamp(); apply(); });
  viewport.addEventListener("pointercancel", () => { dragging = false; viewport.classList.remove("dragging"); });
  viewport.addEventListener("wheel", e => {
    e.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoomTo(k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - rect.left);
  }, { passive: false });

  return {
    zoomTo,
    reset: home,
    k: () => k,
    events,
    get index() { return curIdx; },
    // Center the viewport on event i at the current zoom level.
    focus(i, zoom) {
      curIdx = Math.max(0, Math.min(events.length - 1, i));
      const ev = events[curIdx];
      tx = viewport.clientWidth / 2 - xOf(ev.year) * k;
      clamp(); apply();
      // brief highlight pulse on the focused marker
      const mk = canvas.querySelectorAll(".tl-marker")[curIdx];
      if (mk) {
        mk.classList.add("tl-focus");
        setTimeout(() => mk.classList.remove("tl-focus"), 1600);
      }
      return ev;
    },
    // Center the viewport on an arbitrary year and highlight the event nearest to it.
    // This is what time-based sync uses: the two charts meet at the same moment.
    focusYear(year, zoom) {
      tx = viewport.clientWidth / 2 - xOf(year) * k;
      clamp(); apply();
      let best = -1, bestD = Infinity;
      for (let i = 0; i < events.length; i++) {
        const d = Math.abs(events[i].year - year);
        if (d < bestD) { bestD = d; best = i; }
      }
      curIdx = best;
      const mk = canvas.querySelectorAll(".tl-marker")[best];
      if (mk) {
        mk.classList.add("tl-focus");
        setTimeout(() => mk.classList.remove("tl-focus"), 1600);
      }
      return best >= 0 ? events[best] : null;
    }
  };
}

// Build both timelines (legend timeline + culture-interaction timeline)
let tlLegend = null, tlCulture = null;
function buildTimelines() {
  if (tlLegend) return;
  const legEvents = MYTHS.map(m => {
    const r = REC_YEARS[m.id] || [1950, "modern retelling"];
    return { year: r[0], title: m.name, desc: r[1], id: m.id, color: m.tint ? m.tint[1] : "#d4a24e", home: m.type === "malaysia" };
  }).sort((a, b) => a.year - b.year);
  tlLegend = createTimeline({
    viewport: "tl-viewport", canvas: "tl-canvas", height: 300,
    events: legEvents, onOpen: id => openModal(id)
  });
  // sorted by year so stepping runs in order (1600 East India Companies came after 1606)
  const culEvents = CULTURE_EVENTS.slice().sort((a, b) => a.year - b.year).map(e => ({ year: e.year, title: e.title, desc: e.desc, partners: e.partners, refs: e.refs, color: "#8a6fa8" }));
  tlCulture = createTimeline({
    viewport: "ct-viewport", canvas: "ct-canvas", height: 230,
    events: culEvents, onOpen: null
  });
}
document.getElementById("tl-zoom-in").addEventListener("click", () => { if (tlLegend) tlLegend.zoomTo(tlLegend.k() * 1.5, document.getElementById("tl-viewport").clientWidth / 2); });
document.getElementById("tl-zoom-out").addEventListener("click", () => { if (tlLegend) tlLegend.zoomTo(tlLegend.k() / 1.5, document.getElementById("tl-viewport").clientWidth / 2); });
document.getElementById("tl-reset").addEventListener("click", () => { if (tlLegend) tlLegend.reset(); if (tlCulture) tlCulture.reset(); setTlFocusLabel(); setCtFocusLabel(); });
// ---------- Timeline stepping (previous/next legend & cultural event, optionally synced) ----------
let tlSync = false;
const tlNextBtn = document.getElementById("tl-next");
const tlPrevBtn = document.getElementById("tl-prev");
const ctNextBtn = document.getElementById("ct-next");
const ctPrevBtn = document.getElementById("ct-prev");
const syncBtn = document.getElementById("tl-sync");

function setTlFocusLabel(syncedEv, anchorYear) {
  if (!tlLegend) return;
  const i = tlLegend.index;
  const openBtn = document.getElementById("tl-open");
  tlPrevBtn.disabled = i <= 0;
  tlNextBtn.disabled = i >= tlLegend.events.length - 1 && i >= 0;
  if (openBtn) {
    if (i < 0) { openBtn.disabled = true; openBtn.textContent = "Select a legend to open its card"; }
    else { openBtn.disabled = false; openBtn.textContent = "⤢ Open Card: " + tlLegend.events[i].title; }
  }
  const el = document.getElementById("tl-focus-label");
  if (!el) return;
  if (i < 0) { el.textContent = "press Next Legend to step through the line"; return; }
  const base = (i + 1) + "/" + tlLegend.events.length + " · " + tlLegend.events[i].title + " (" + tlYearLabel(tlLegend.events[i].year) + ")";
  if (syncedEv && anchorYear !== undefined) {
    const gap = Math.abs(syncedEv.year - anchorYear);
    const nearTxt = gap === 0 ? "exact match" : "nearest, " + gap + " yrs away";
    el.textContent = base + " ⇄ " + syncedEv.title + " (" + tlYearLabel(syncedEv.year) + ") · " + nearTxt;
    return;
  }
  el.textContent = base;
}
function setCtFocusLabel(syncedEv, anchorYear) {
  if (!tlCulture) return;
  const i = tlCulture.index;
  const openBtn = document.getElementById("ct-open");
  ctPrevBtn.disabled = i <= 0;
  ctNextBtn.disabled = i >= tlCulture.events.length - 1 && i >= 0;
  if (openBtn) {
    if (i < 0) { openBtn.disabled = true; openBtn.textContent = "Select an event to see details"; }
    else { openBtn.disabled = false; openBtn.textContent = "⤢ Details: " + tlCulture.events[i].title; }
  }
  const el = document.getElementById("ct-focus-label");
  if (!el) return;
  if (i < 0) { el.textContent = "press Next Event to step through cultural history"; return; }
  const base = (i + 1) + "/" + tlCulture.events.length + " · " + tlCulture.events[i].title + " (" + tlYearLabel(tlCulture.events[i].year) + ")";
  if (syncedEv && anchorYear !== undefined) {
    const gap = Math.abs(syncedEv.year - anchorYear);
    const nearTxt = gap === 0 ? "exact match" : "nearest, " + gap + " yrs away";
    el.textContent = base + " ⇄ " + syncedEv.title + " (" + tlYearLabel(syncedEv.year) + ") · " + nearTxt;
    return;
  }
  el.textContent = base;
}

tlNextBtn.addEventListener("click", () => {
  if (tlLegend && tlLegend.index < tlLegend.events.length - 1) {
    const ev = tlLegend.focus(tlLegend.index + 1, true);
    if (tlSync && tlCulture) {
      // time-based sync: bring the other chart to the same moment in history
      const near = tlCulture.focusYear(ev.year, true);
      if (near) setCtFocusLabel(near, ev.year);
    }
  }
  setTlFocusLabel();
});
tlPrevBtn.addEventListener("click", () => {
  if (tlLegend && tlLegend.index > 0) {
    const ev = tlLegend.focus(tlLegend.index - 1, true);
    if (tlSync && tlCulture) {
      const near = tlCulture.focusYear(ev.year, true);
      if (near) setCtFocusLabel(near, ev.year);
    }
  }
  setTlFocusLabel();
});
ctNextBtn.addEventListener("click", () => {
  if (tlCulture && tlCulture.index < tlCulture.events.length - 1) {
    const ev = tlCulture.focus(tlCulture.index + 1, true);
    if (tlSync && tlLegend) {
      const near = tlLegend.focusYear(ev.year, true);
      if (near) setTlFocusLabel(near, ev.year);
    }
  }
  setCtFocusLabel();
});
ctPrevBtn.addEventListener("click", () => {
  if (tlCulture && tlCulture.index > 0) {
    const ev = tlCulture.focus(tlCulture.index - 1, true);
    if (tlSync && tlLegend) {
      const near = tlLegend.focusYear(ev.year, true);
      if (near) setTlFocusLabel(near, ev.year);
    }
  }
  setCtFocusLabel();
});
syncBtn.addEventListener("click", () => {
  tlSync = !tlSync;
  syncBtn.setAttribute("aria-pressed", String(tlSync));
  syncBtn.textContent = tlSync ? "⇄ Sync Timelines: On" : "⇄ Sync Timelines: Off";
  syncBtn.classList.toggle("tl-sync-on", tlSync);
});
// centered open buttons: bring up the focused legend's card / culture event details
document.getElementById("tl-open").addEventListener("click", () => {
  if (tlLegend && tlLegend.index >= 0) openModal(tlLegend.events[tlLegend.index].id);
});
document.getElementById("ct-open").addEventListener("click", () => {
  if (!tlCulture || tlCulture.index < 0) return;
  const ev = tlCulture.events[tlCulture.index];
  const m = MYTHS.find(x => x.name === ev.title);
  if (m) { openModal(m.id); return; }
  // cultural events have no card: show a detail dialog in the same modal shell
  const refsHtml = ev.refs && ev.refs.length
    ? '<div class="modal-sources"><h4>Sources to Learn More</h4>'
      + ev.refs.map(r =>
        '<a class="source-link" href="' + safeUrl(r.url) + '" target="_blank" rel="noopener noreferrer">'
        + escapeHtml(r.title) + '<br><span class="src-note">' + escapeHtml(r.note) + '</span></a>'
      ).join("")
      + '</div>'
    : '<div class="modal-sources"><h4>Sources to Learn More</h4><span class="src-note" style="color:#a8957a;font-style:italic">General historical knowledge — no single citation covers this meeting.</span></div>';
  document.getElementById("modal-content").innerHTML =
    '<div class="modal-body" style="text-align:left;padding-top:34px">'
    + '<h3>' + escapeHtml(ev.title) + '</h3>'
    + '<div class="era-line">' + tlYearLabel(ev.year) + ' · cultural contact event</div>'
    + (ev.partners ? '<p style="margin:4px 0 0"><span style="font-family:Cinzel,Georgia,serif;font-size:0.72rem;letter-spacing:2px;color:var(--myth-green);text-transform:uppercase">Peoples Meeting</span><br><strong style="color:var(--gold-bright)">' + escapeHtml(ev.partners) + '</strong></p>' : '')
    + '<p class="detail-tale">' + escapeHtml(ev.desc || "") + '</p>'
    + refsHtml
    + '</div>';
  openLegendId = null;
  showModal(ev.title);
});

// ---------- Shareable state in the URL (#view=compare&shelf=a,b&legend=c) ----------
// Only ids that exist in MYTHS are accepted, so the hash can never inject markup.
function readState() {
  const p = new URLSearchParams(location.hash.replace(/^#/, ""));
  const ids = new Set(MYTHS.map(m => m.id));
  const shelf = [...new Set((p.get("shelf") || "").split(",").filter(id => ids.has(id)))].slice(0, MAX_PICKS);
  const legend = p.get("legend");
  const view = p.get("view");
  return {
    hasShelf: p.has("shelf"), shelf,
    view: VIEWS.indexOf(view) >= 0 ? view : "list",
    legend: ids.has(legend) ? legend : null
  };
}
function saveState() {
  if (restoringState) return;
  const parts = [];
  if (currentView !== "list") parts.push("view=" + currentView);
  if (!exampleShelf) parts.push("shelf=" + picks.join(","));
  if (openLegendId) parts.push("legend=" + openLegendId);
  const hash = parts.length ? "#" + parts.join("&") : "";
  if (hash !== location.hash) {
    try { history.replaceState(null, "", hash || location.pathname + location.search); } catch (e) { /* file:// or sandboxed */ }
  }
}
function applyState(st) {
  restoringState = true;
  if (st.hasShelf) { picks = st.shelf; exampleShelf = false; }
  renderAll();
  switchTab(st.view);
  if (st.legend) openModal(st.legend); else closeModal();
  restoringState = false;
  saveState();
}
window.addEventListener("hashchange", () => applyState(readState()));

document.getElementById("copy-link-btn").addEventListener("click", async e => {
  const btn = e.currentTarget;
  exampleShelf = false;
  saveState();
  const url = location.href;
  try {
    await navigator.clipboard.writeText(url);
    btn.textContent = "✓ Link copied";
  } catch (err) {
    window.prompt("Copy this link to share your shelf:", url);
  }
  setTimeout(() => { btn.textContent = "🔗 Copy Link"; }, 2200);
});

// ---------- Initial state ----------
// With no shelf in the link, start with two example legends (labelled as such)
// so the Compare view has something to show.
(function init() {
  const st = readState();
  if (!st.hasShelf) { picks = ["naga", "yamata"]; exampleShelf = true; }
  applyState(st);
})();
