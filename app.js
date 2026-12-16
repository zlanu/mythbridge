// ============================================================
// Emblem illustrations — inline SVG scenes. Each legend's art
// uses a border style and palette drawn from its era & place.
// ============================================================
function stars(op, color) {
  op = op || 0.7;
  color = color || "#f0c674";
  let s = "";
  const pts = [[12,14],[30,8],[52,18],[74,10],[96,16],[118,8],[140,14],[22,40],[148,38],[100,36],[60,34],[136,60],[16,62]];
  pts.forEach((p, i) => { s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 === 0 ? 1.6 : 1) + '" fill="' + color + '" opacity="' + op + '"/>'; });
  return s;
}
// Decorative border strips, each style native to an era/place.
function frame(style, c1, c2) {
  const b = [];
  if (style === "batik") { // songket/batik dots — Malay world
    for (let x = 6; x < 160; x += 14) { b.push('<circle cx="' + x + '" cy="5" r="3" fill="' + c2 + '"/><circle cx="' + (x + 7) + '" cy="10" r="2" fill="' + c1 + '"/>'); }
    for (let x = 6; x < 160; x += 14) { b.push('<circle cx="' + x + '" cy="125" r="3" fill="' + c2 + '"/><circle cx="' + (x + 7) + '" cy="120" r="2" fill="' + c1 + '"/>'); }
  } else if (style === "meander") { // greek key
    for (let x = 4; x < 160; x += 20) { b.push('<path d="M' + x + ' 3 h12 v8 h-8 v-4 h4" stroke="' + c2 + '" stroke-width="1.6" fill="none"/><path d="M' + x + ' 127 h12 v-8 h-8 v4 h4" stroke="' + c2 + '" stroke-width="1.6" fill="none"/>'); }
  } else if (style === "knot") { // celtic/norse interlace hint
    for (let x = 6; x < 160; x += 26) { b.push('<path d="M' + x + ' 10 q6 -8 12 0 q-6 8 -12 0 M' + x + ' 120 q6 8 12 0 q-6 -8 -12 0" stroke="' + c2 + '" stroke-width="1.8" fill="none"/>'); }
  } else if (style === "greca") { // mesoamerican step-fret
    for (let x = 4; x < 160; x += 22) { b.push('<path d="M' + x + ' 10 v-6 h8 v6 h-4 v-3" stroke="' + c2 + '" stroke-width="2" fill="none"/><path d="M' + x + ' 120 v6 h8 v-6 h-4 v3" stroke="' + c2 + '" stroke-width="2" fill="none"/>'); }
  } else if (style === "hiero") { // egyptian glyph strip
    for (let x = 8; x < 160; x += 18) { b.push('<rect x="' + x + '" y="3" width="4" height="9" fill="' + c2 + '" opacity="0.85"/><circle cx="' + (x + 10) + '" cy="8" r="3.4" fill="' + c1 + '"/><rect x="' + x + '" y="118" width="4" height="9" fill="' + c2 + '" opacity="0.85"/><circle cx="' + (x + 10) + '" cy="122" r="3.4" fill="' + c1 + '"/>'); }
  } else if (style === "lotus") { // buddhist lotus petal strip
    for (let x = 6; x < 160; x += 16) { b.push('<path d="M' + x + ' 12 q4 -9 8 0 q-4 -4 -8 0" fill="' + c2 + '"/><path d="M' + x + ' 118 q4 9 8 0 q-4 4 -8 0" fill="' + c2 + '"/>'); }
  } else if (style === "wave") { // east asian seigaiha waves
    for (let x = 4; x < 160; x += 20) { b.push('<path d="M' + x + ' 10 a8 8 0 0 1 16 0 M' + (x + 4) + ' 10 a4 4 0 0 1 8 0" stroke="' + c2 + '" stroke-width="1.5" fill="none"/><path d="M' + x + ' 120 a8 8 0 0 0 16 0 M' + (x + 4) + ' 120 a4 4 0 0 0 8 0" stroke="' + c2 + '" stroke-width="1.5" fill="none"/>'); }
  } else if (style === "tapa") { // polynesian tapa zigzag
    for (let x = 4; x < 160; x += 16) { b.push('<path d="M' + x + ' 4 l6 8 l6 -8" stroke="' + c2 + '" stroke-width="2" fill="none"/><path d="M' + x + ' 126 l6 -8 l6 8" stroke="' + c2 + '" stroke-width="2" fill="none"/>'); }
  } else if (style === "kawung") { // javanese kawung
    for (let x = 8; x < 160; x += 24) { b.push('<ellipse cx="' + x + '" cy="7" rx="6" ry="4" fill="none" stroke="' + c2 + '" stroke-width="1.6"/><ellipse cx="' + (x + 12) + '" cy="7" rx="6" ry="4" fill="none" stroke="' + c1 + '" stroke-width="1.2"/><ellipse cx="' + x + '" cy="123" rx="6" ry="4" fill="none" stroke="' + c2 + '" stroke-width="1.6"/><ellipse cx="' + (x + 12) + '" cy="123" rx="6" ry="4" fill="none" stroke="' + c1 + '" stroke-width="1.2"/>'); }
  } else if (style === "temple") { // khmer colonnade
    for (let x = 6; x < 160; x += 18) { b.push('<rect x="' + x + '" y="3" width="6" height="10" fill="' + c2 + '" opacity="0.8"/><rect x="' + x + '" y="117" width="6" height="10" fill="' + c2 + '" opacity="0.8"/>'); }
  } else if (style === "sumie") { // japanese ink-brush strokes
    for (let x = 8; x < 160; x += 26) { b.push('<path d="M' + x + ' 8 q4 5 1 12" stroke="' + c2 + '" stroke-width="2.2" fill="none"/><path d="M' + x + ' 118 q4 5 1 12" stroke="' + c2 + '" stroke-width="2.2" fill="none"/>'); }
    b.push('<circle cx="150" cy="10" r="3.2" fill="' + c1 + '" opacity="0.9"/><circle cx="10" cy="120" r="3.2" fill="' + c1 + '" opacity="0.9"/>');
  } else if (style === "adinkra") { // akan stamped motifs
    for (let x = 10; x < 160; x += 28) {
      b.push('<circle cx="' + x + '" cy="8" r="5" fill="none" stroke="' + c2 + '" stroke-width="1.6"/><circle cx="' + x + '" cy="8" r="1.8" fill="' + c1 + '"/>');
      b.push('<path d="M' + (x - 5) + ' 121 l5 -6 l5 6 l-5 6 z" fill="none" stroke="' + c2 + '" stroke-width="1.4"/>');
    }
  } else if (style === "formline") { // northwest coast formline ovoids
    for (let x = 8; x < 160; x += 30) {
      b.push('<ellipse cx="' + x + '" cy="8" rx="10" ry="5" fill="none" stroke="' + c2 + '" stroke-width="1.8"/>');
      b.push('<ellipse cx="' + (x + 15) + '" cy="122" rx="10" ry="5" fill="none" stroke="' + c2 + '" stroke-width="1.8"/>');
      b.push('<path d="M' + (x + 24) + ' 8 h20 M' + (x + 9) + ' 122 h20" stroke="' + c1 + '" stroke-width="1.4"/>');
    }
  } else { // "engraving": classic double-rule vignette frame
    b.push('<rect x="2" y="2" width="156" height="126" fill="none" stroke="' + c2 + '" stroke-width="1.4"/>');
    b.push('<rect x="6" y="6" width="148" height="118" fill="none" stroke="' + c1 + '" stroke-width="0.8" opacity="0.7"/>');
  }
  return b.join("");
}
function emblemSVG(m) {
  const uid = "g" + Math.random().toString(36).slice(2, 8);
  const tint = m.tint;
  // ---- culture-specific backdrop texture (behind the night sky wash) ----
  function backdrop(style, c1, c2) {
    const t = [];
    if (style === "batik") {
      // isen batik flowing dots + parang diagonal
      for (let y = 14; y < 130; y += 22) for (let x = 8; x < 160; x += 20) {
        t.push('<circle cx="' + (x + (y % 44 === 14 ? 10 : 0)) + '" cy="' + y + '" r="1.6" fill="' + c2 + '" opacity="0.14"/>');
        t.push('<path d="M' + x + ' ' + (y + 8) + ' q5 -6 10 0" stroke="' + c1 + '" stroke-width="0.8" fill="none" opacity="0.12"/>');
      }
    } else if (style === "meander") {
      // black-figure pottery: terracotta horizontal bands + fine key rows
      t.push('<rect x="0" y="18" width="160" height="2" fill="' + c2 + '" opacity="0.25"/>');
      t.push('<rect x="0" y="110" width="160" height="2" fill="' + c2 + '" opacity="0.25"/>');
      for (let x = 2; x < 160; x += 16) { t.push('<path d="M' + x + ' 24 h8 v4 h-4" stroke="' + c2 + '" stroke-width="0.8" fill="none" opacity="0.2"/><path d="M' + x + ' 104 h8 v-4 h-4" stroke="' + c2 + '" stroke-width="0.8" fill="none" opacity="0.2"/>'); }
    } else if (style === "hiero") {
      // papyrus fibre bands
      for (let y = 16; y < 130; y += 14) { t.push('<rect x="0" y="' + y + '" width="160" height="1" fill="' + c2 + '" opacity="0.16"/>'); }
      for (let y = 22; y < 130; y += 28) { for (let x = 6; x < 160; x += 26) { t.push('<path d="M' + x + ' ' + y + ' h14" stroke="' + c1 + '" stroke-width="0.7" opacity="0.15" stroke-dasharray="3 3"/>'); } }
    } else if (style === "wave") {
      // ukiyo-e seigaiha field
      for (let y = 12; y < 130; y += 18) for (let x = 2; x < 160; x += 20) {
        t.push('<path d="M' + x + ' ' + y + ' a8 8 0 0 1 16 0 M' + (x + 4) + ' ' + y + ' a4 4 0 0 1 8 0" stroke="' + c2 + '" stroke-width="0.9" fill="none" opacity="0.15"/>');
      }
    } else if (style === "knot") {
      // illuminated manuscript interlace + vellum wash
      t.push('<rect x="0" y="0" width="160" height="130" fill="' + c2 + '" opacity="0.06"/>');
      for (let y = 12; y < 130; y += 24) for (let x = 4; x < 160; x += 26) {
        t.push('<path d="M' + x + ' ' + y + ' q7 -9 14 0 q-7 9 -14 0" stroke="' + c2 + '" stroke-width="0.9" fill="none" opacity="0.16"/>');
      }
    } else if (style === "greca") {
      // codex red field with step-fret watermark
      t.push('<rect x="0" y="0" width="160" height="130" fill="' + c1 + '" opacity="0.10"/>');
      for (let y = 10; y < 130; y += 26) for (let x = 4; x < 160; x += 24) {
        t.push('<path d="M' + x + ' ' + y + ' v7 h7 v-4 h-3" stroke="' + c2 + '" stroke-width="0.9" fill="none" opacity="0.18"/>');
      }
    } else if (style === "kawung") {
      // kawung field + javanese parang rows
      for (let y = 12; y < 130; y += 22) for (let x = 6; x < 160; x += 24) {
        t.push('<ellipse cx="' + x + '" cy="' + y + '" rx="7" ry="5" fill="none" stroke="' + c2 + '" stroke-width="0.8" opacity="0.15"/>');
        t.push('<circle cx="' + (x + 12) + '" cy="' + y + '" r="1.2" fill="' + c1 + '" opacity="0.15"/>');
      }
    } else if (style === "lotus") {
      // temple mural wash + lotus bud rows
      for (let y = 14; y < 130; y += 20) for (let x = 4; x < 160; x += 18) {
        t.push('<path d="M' + x + ' ' + y + ' q4 -8 8 0 q-4 -3 -8 0" fill="' + c2 + '" opacity="0.12"/>');
      }
    } else if (style === "tapa") {
      // tapa bark texture: bands + chevrons
      for (let y = 10; y < 130; y += 18) { t.push('<rect x="0" y="' + y + '" width="160" height="1.2" fill="' + c2 + '" opacity="0.14"/>'); }
      for (let y = 18; y < 130; y += 18) for (let x = 4; x < 160; x += 18) {
        t.push('<path d="M' + x + ' ' + y + ' l5 6 l5 -6" stroke="' + c1 + '" stroke-width="0.9" fill="none" opacity="0.15"/>');
      }
    } else if (style === "adinkra") {
      // stamped adinkra-like motifs grid
      for (let y = 16; y < 130; y += 26) for (let x = 8; x < 160; x += 28) {
        t.push('<circle cx="' + x + '" cy="' + y + '" r="5" fill="none" stroke="' + c2 + '" stroke-width="0.9" opacity="0.16"/>');
        t.push('<path d="M' + (x - 5) + ' ' + y + ' h10 M' + x + ' ' + (y - 5) + ' v10" stroke="' + c2 + '" stroke-width="0.7" opacity="0.16"/>');
      }
    } else if (style === "formline") {
      // formline ovoids and U-shapes
      for (let y = 14; y < 130; y += 30) for (let x = 8; x < 160; x += 34) {
        t.push('<ellipse cx="' + x + '" cy="' + y + '" rx="9" ry="6" fill="none" stroke="' + c2 + '" stroke-width="1.1" opacity="0.17"/>');
        t.push('<path d="M' + (x + 14) + ' ' + (y + 4) + ' q5 -8 10 0" stroke="' + c1 + '" stroke-width="1" fill="none" opacity="0.17"/>');
      }
    } else if (style === "sumie") {
      // sumi-e ink washes, vertical bamboo hint
      for (let x = 10; x < 160; x += 34) {
        t.push('<path d="M' + x + ' 10 q-6 55 4 112" stroke="' + c2 + '" stroke-width="2.4" fill="none" opacity="0.10"/>');
        t.push('<path d="M' + x + ' 40 q10 4 16 12 M' + (x + 2) + ' 74 q-10 4 -16 10" stroke="' + c2 + '" stroke-width="1.2" fill="none" opacity="0.12"/>');
      }
      t.push('<rect x="0" y="0" width="160" height="130" fill="' + c1 + '" opacity="0.05"/>');
    } else if (style === "sandstone") {
      // khmer sandstone: carved blocks
      for (let y = 8; y < 130; y += 20) { t.push('<rect x="0" y="' + y + '" width="160" height="0.8" fill="' + c2 + '" opacity="0.22"/>'); }
      for (let y = 8; y < 130; y += 40) for (let x = 0; x < 160; x += 22) {
        t.push('<rect x="' + x + '" y="' + y + '" width="1" height="40" fill="' + c2 + '" opacity="0.18"/>');
      }
    } else if (style === "engraving") {
      // copperplate hatching fields
      for (let y = 8; y < 130; y += 5) { t.push('<path d="M0 ' + y + ' Q80 ' + (y - 3) + ' 160 ' + y + '" stroke="' + c2 + '" stroke-width="0.4" opacity="0.10" fill="none"/>'); }
      for (let x = 8; x < 160; x += 8) { t.push('<path d="M' + x + ' 8 L' + (x + 10) + ' 122" stroke="' + c1 + '" stroke-width="0.35" opacity="0.09"/>'); }
    }
    return t.join("");
  }
  const uid2 = uid + "b";
  const sky = '<defs><radialGradient id="' + uid + '" cx="50%" cy="18%" r="95%">'
    + '<stop offset="0%" stop-color="' + tint[0] + '" stop-opacity="0.6"/>'
    + '<stop offset="100%" stop-color="#12100b"/></radialGradient></defs>'
    + '<rect width="160" height="130" fill="url(#' + uid + ')"/>'
    + backdrop(m.frame, tint[1], tint[2] || "#d4a24e")
    + stars(m.type === "malaysia" ? 0.75 : 0.5, tint[2] || "#f0c674")
    + frame(m.frame, tint[1], tint[2] || "#d4a24e");
  const ink = "#171008", gold = "#f0c674";
  const art = {
    ogress:
      '<ellipse cx="80" cy="118" rx="62" ry="26" fill="' + tint[1] + '" opacity="0.35"/>' +
      '<circle cx="80" cy="62" r="30" fill="' + ink + '"/>' +
      '<path d="M56 40 L48 20 L64 34 Z M104 40 L112 20 L96 34 Z" fill="' + ink + '"/>' +
      '<path d="M66 60 L74 68 L82 60 L90 68 L98 60" stroke="' + gold + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="70" cy="56" r="4" fill="' + gold + '"/><circle cx="90" cy="56" r="4" fill="' + gold + '"/>',
    harvest:
      '<path d="M40 120 Q60 70 55 35 M55 35 L48 48 M55 35 L62 48 M60 120 Q80 80 84 40 M84 40 L78 52 M84 40 L90 52" stroke="' + tint[1] + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="110" cy="45" r="16" fill="' + gold + '" opacity="0.85"/>' +
      '<circle cx="105" cy="42" r="5" fill="#14100a"/><circle cx="115" cy="42" r="5" fill="#14100a"/>' +
      '<path d="M104 52 Q110 58 116 52" stroke="#14100a" stroke-width="2.5" fill="none"/>',
    serpent:
      '<path d="M14 108 Q40 60 62 92 Q84 124 106 82 Q122 52 142 66" stroke="' + ink + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
      '<circle cx="144" cy="64" r="11" fill="' + ink + '"/>' +
      '<path d="M152 58 L164 50 M152 66 L164 70" stroke="' + gold + '" stroke-width="2.5"/>' +
      '<circle cx="146" cy="60" r="3" fill="' + gold + '"/>' +
      '<circle cx="30" cy="26" r="10" fill="' + gold + '" opacity="0.35"/>',
    crocodile:
      '<path d="M18 96 Q60 74 100 88 Q128 96 146 90 L146 104 Q100 116 56 108 Q30 104 18 96 Z" fill="' + ink + '"/>' +
      '<path d="M112 88 L146 78 L144 88 L120 92 Z" fill="' + ink + '"/>' +
      '<path d="M118 92 L152 92 L146 100 L118 98 Z" fill="' + ink + '"/>' +
      '<path d="M122 88 L126 84 M130 88 L134 84 M138 87 L142 83" stroke="' + tint[1] + '" stroke-width="2"/>' +
      '<circle cx="118" cy="86" r="2.5" fill="' + gold + '"/>' +
      '<path d="M0 118 Q40 108 80 118 Q120 128 160 118 L160 130 L0 130 Z" fill="' + tint[1] + '" opacity="0.4"/>',
    princess:
      '<path d="M20 118 L70 40 L120 118 Z" fill="' + ink + '"/>' +
      '<path d="M90 118 L125 62 L160 118 Z" fill="' + ink + '" opacity="0.8"/>' +
      '<circle cx="52" cy="30" r="14" fill="' + gold + '"/>' +
      '<path d="M46 22 L52 12 L58 22 L52 18 Z" fill="' + gold + '"/>' +
      '<path d="M26 118 Q45 96 62 118" stroke="' + tint[1] + '" stroke-width="3" fill="none" opacity="0.8"/>',
    fangs:
      '<circle cx="80" cy="66" r="34" fill="' + ink + '"/>' +
      '<path d="M52 52 Q80 36 108 52 L104 42 Q80 30 56 42 Z" fill="' + ink + '"/>' +
      '<path d="M64 80 L70 104 L76 80 M84 80 L90 104 L96 80" stroke="' + gold + '" stroke-width="4" fill="' + gold + '" stroke-linejoin="round"/>' +
      '<circle cx="68" cy="60" r="4" fill="' + tint[1] + '"/><circle cx="92" cy="60" r="4" fill="' + tint[1] + '"/>' +
      '<path d="M120 30 L128 44 M140 26 L142 42 M150 34 L146 48" stroke="' + gold + '" stroke-width="2" opacity="0.7"/>',
    hiddenfolk:
      '<path d="M10 118 Q50 88 90 118 Q125 138 160 112 L160 130 L0 130 Z" fill="' + tint[1] + '" opacity="0.4"/>' +
      '<path d="M30 118 L44 78 L58 118 Z M96 118 L110 70 L124 118 Z" fill="' + ink + '"/>' +
      '<circle cx="44" cy="70" r="9" fill="' + ink + '"/><circle cx="110" cy="62" r="9" fill="' + ink + '"/>' +
      '<circle cx="41" cy="68" r="2.5" fill="' + gold + '"/><circle cx="107" cy="60" r="2.5" fill="' + gold + '"/>' +
      '<circle cx="80" cy="28" r="12" fill="' + gold + '" opacity="0.35"/>',
    hero:
      '<path d="M80 20 L86 92 L80 104 L74 92 Z" fill="' + gold + '"/>' +
      '<path d="M62 92 L98 92 L84 104 L76 104 Z" fill="' + ink + '"/>' +
      '<rect x="76" y="104" width="8" height="22" rx="3" fill="' + ink + '"/>' +
      '<path d="M40 110 Q60 96 80 112 Q100 126 122 112" stroke="' + tint[1] + '" stroke-width="4" fill="none" opacity="0.7"/>' +
      '<path d="M118 34 Q132 30 138 42 Q126 44 118 34" fill="' + ink + '"/>' +
      '<circle cx="36" cy="30" r="3" fill="' + gold + '"/><circle cx="128" cy="88" r="3" fill="' + gold + '"/>',
    horse:
      '<ellipse cx="80" cy="92" rx="40" ry="22" fill="' + ink + '"/>' +
      '<path d="M112 84 Q126 62 122 40 L132 48 Q138 66 126 88 Z" fill="' + ink + '"/>' +
      '<path d="M118 40 Q120 26 134 28 Q140 34 132 44 Z" fill="' + ink + '"/>' +
      '<path d="M116 46 Q106 40 100 48" stroke="' + tint[1] + '" stroke-width="4" fill="none"/>' +
      '<path d="M50 112 L50 122 M70 114 L70 124 M96 114 L96 124 M112 110 L112 122" stroke="' + ink + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M120 34 L128 20 M126 36 L136 26" stroke="' + tint[1] + '" stroke-width="2.5"/>' +
      '<circle cx="128" cy="30" r="2.5" fill="' + gold + '"/>' +
      '<path d="M0 122 L160 122 L160 130 L0 130 Z" fill="' + tint[1] + '" opacity="0.35"/>',
    spider:
      '<circle cx="80" cy="70" r="16" fill="' + ink + '"/>' +
      '<circle cx="80" cy="46" r="9" fill="' + ink + '"/>' +
      '<path d="M66 62 Q40 50 30 30 M66 70 Q36 66 20 56 M66 78 Q38 84 24 98 M72 84 Q62 104 48 114' +
      ' M94 62 Q120 50 130 30 M94 70 Q124 66 140 56 M94 78 Q122 84 136 98 M88 84 Q98 104 112 114"' +
      ' stroke="' + ink + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
      '<circle cx="80" cy="42" r="2.5" fill="' + gold + '"/><circle cx="86" cy="42" r="2.5" fill="' + gold + '"/>' +
      '<path d="M14 22 Q24 12 34 22 M126 22 Q136 12 146 22" stroke="' + tint[1] + '" stroke-width="2.5" fill="none"/>',
    rainbow:
      '<path d="M14 118 A66 66 0 0 1 146 118" stroke="' + tint[1] + '" stroke-width="8" fill="none" opacity="0.85"/>' +
      '<path d="M26 118 A54 54 0 0 1 134 118" stroke="' + gold + '" stroke-width="7" fill="none" opacity="0.8"/>' +
      '<path d="M38 118 A42 42 0 0 1 122 118" stroke="' + (tint[2] || "#b3492f") + '" stroke-width="6" fill="none" opacity="0.8"/>' +
      '<path d="M14 118 Q80 96 146 118 L160 130 L0 130 Z" fill="' + ink + '"/>' +
      '<circle cx="80" cy="26" r="9" fill="' + gold + '" opacity="0.9"/>',
    feather:
      '<path d="M14 96 Q44 44 80 72 Q118 100 144 52" stroke="' + ink + '" stroke-width="12" fill="none" stroke-linecap="round"/>' +
      '<circle cx="146" cy="50" r="10" fill="' + ink + '"/><circle cx="148" cy="46" r="2.5" fill="' + gold + '"/>' +
      '<path d="M40 52 L34 34 M58 44 L54 26 M96 46 L102 30 M116 60 L126 48" stroke="' + tint[1] + '" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M20 118 L140 118 L120 130 L40 130 Z" fill="' + (tint[2] || "#5f8f8b") + '" opacity="0.5"/>',
    sphinx:
      '<path d="M50 118 L86 42 L122 118 Z" fill="' + ink + '"/>' +
      '<path d="M70 66 L86 30 L102 66" fill="' + tint[1] + '" opacity="0.85"/>' +
      '<rect x="16" y="98" width="34" height="20" rx="4" fill="' + ink + '"/>' +
      '<circle cx="24" cy="94" r="8" fill="' + ink + '"/>' +
      '<circle cx="30" cy="30" r="10" fill="' + gold + '" opacity="0.5"/>' +
      '<path d="M130 26 L134 14 M138 30 L146 22" stroke="' + gold + '" stroke-width="2" opacity="0.6"/>',
    thunderbird:
      '<path d="M80 60 Q60 30 20 36 Q50 52 64 70 Z" fill="' + ink + '"/>' +
      '<path d="M80 60 Q100 30 140 36 Q110 52 96 70 Z" fill="' + ink + '"/>' +
      '<ellipse cx="80" cy="74" rx="14" ry="20" fill="' + ink + '"/>' +
      '<path d="M72 44 Q80 34 88 44 L80 50 Z" fill="' + ink + '"/>' +
      '<path d="M84 46 L94 48 L84 52 Z" fill="' + gold + '"/>' +
      '<path d="M40 96 L52 108 M60 92 L66 108 M100 92 L94 108 M120 96 L108 108" stroke="' + tint[1] + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M10 20 L18 34 M26 14 L32 30" stroke="' + (tint[2] || "#8fa6c4") + '" stroke-width="3" stroke-linecap="round"/>',
    yeti:
      '<ellipse cx="80" cy="82" rx="34" ry="40" fill="' + ink + '"/>' +
      '<circle cx="80" cy="42" r="20" fill="' + ink + '"/>' +
      '<circle cx="73" cy="40" r="3" fill="' + tint[1] + '"/><circle cx="87" cy="40" r="3" fill="' + tint[1] + '"/>' +
      '<path d="M46 122 Q60 108 80 118 Q100 128 114 122 L160 130 L0 130 Z" fill="' + tint[1] + '" opacity="0.5"/>' +
      '<path d="M28 60 L38 74 M132 60 L122 74" stroke="' + ink + '" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M18 26 Q30 14 42 26 M118 26 Q130 14 142 26" stroke="' + gold + '" stroke-width="2" opacity="0.5" fill="none"/>',
    spirits:
      '<path d="M46 100 Q38 76 50 58 Q60 44 54 28" stroke="' + tint[1] + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"/>' +
      '<path d="M78 104 Q72 74 84 50 Q94 34 88 18" stroke="' + tint[1] + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.7"/>' +
      '<path d="M110 100 Q106 80 116 62" stroke="' + tint[1] + '" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.6"/>' +
      '<circle cx="50" cy="24" r="7" fill="' + gold + '" opacity="0.9"/><circle cx="86" cy="14" r="6" fill="' + gold + '" opacity="0.8"/><circle cx="117" cy="58" r="5" fill="' + gold + '" opacity="0.7"/>' +
      '<path d="M20 122 Q80 108 140 122" stroke="' + ink + '" stroke-width="8" fill="none" opacity="0.6"/>',
    monkey:
      '<circle cx="80" cy="52" r="20" fill="' + ink + '"/>' +
      '<circle cx="64" cy="44" r="7" fill="' + tint[1] + '" opacity="0.9"/><circle cx="96" cy="44" r="7" fill="' + tint[1] + '" opacity="0.9"/>' +
      '<circle cx="74" cy="50" r="3" fill="' + gold + '"/><circle cx="86" cy="50" r="3" fill="' + gold + '"/>' +
      '<path d="M74 60 Q80 66 86 60" stroke="' + gold + '" stroke-width="2.5" fill="none"/>' +
      '<ellipse cx="80" cy="94" rx="26" ry="22" fill="' + ink + '"/>' +
      '<path d="M56 88 Q34 76 28 54 M104 88 Q126 76 132 54" stroke="' + ink + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M62 114 Q48 120 40 112 M98 114 Q112 120 120 112" stroke="' + ink + '" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<path d="M112 24 Q128 34 118 48" stroke="' + tint[1] + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="40" cy="26" r="3" fill="' + gold + '"/><circle cx="128" cy="86" r="3" fill="' + gold + '"/>',
    moon:
      '<circle cx="80" cy="58" r="34" fill="' + gold + '" opacity="0.9"/>' +
      '<circle cx="96" cy="50" r="30" fill="url(#' + uid + ')"/>' +
      '<path d="M30 100 Q60 88 90 100 Q120 112 150 100" stroke="' + tint[1] + '" stroke-width="6" fill="none" opacity="0.7"/>' +
      '<path d="M20 74 L30 66 M36 84 L44 78" stroke="' + tint[1] + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M52 40 L58 32 M64 44 L70 36" stroke="' + ink + '" stroke-width="3" stroke-linecap="round"/>',
    pumpkin:
      '<ellipse cx="80" cy="86" rx="34" ry="26" fill="' + tint[1] + '"/>' +
      '<path d="M62 62 Q60 86 62 110 M80 58 L80 112 M98 62 Q100 86 98 110" stroke="' + ink + '" stroke-width="3" fill="none"/>' +
      '<rect x="76" y="46" width="8" height="14" rx="3" fill="' + ink + '"/>' +
      '<path d="M50 30 L60 44 M110 30 L100 44" stroke="' + gold + '" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M14 116 L146 116" stroke="' + tint[2] + '" stroke-width="4" opacity="0.6"/>',
    drums:
      '<rect x="52" y="70" width="56" height="34" rx="8" fill="' + ink + '"/>' +
      '<ellipse cx="80" cy="70" rx="28" ry="9" fill="' + tint[1] + '"/>' +
      '<path d="M60 104 L60 118 M100 104 L100 118" stroke="' + ink + '" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M30 40 Q40 30 50 40 M110 40 Q120 30 130 40" stroke="' + gold + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="80" cy="34" r="10" fill="' + gold + '" opacity="0.8"/>' +
      '<path d="M20 116 L140 116" stroke="' + tint[2] + '" stroke-width="4" opacity="0.6"/>',
    egg:
      '<ellipse cx="80" cy="80" rx="26" ry="34" fill="' + tint[1] + '"/>' +
      '<path d="M60 66 Q80 56 100 66 M58 84 Q80 74 102 84 M60 100 Q80 92 100 100" stroke="' + ink + '" stroke-width="2.5" fill="none"/>' +
      '<path d="M50 34 Q60 22 70 34 M92 30 Q100 20 108 32" stroke="' + gold + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="80" cy="26" r="8" fill="' + gold + '" opacity="0.85"/>' +
      '<path d="M20 120 Q80 110 140 120" stroke="' + tint[2] + '" stroke-width="4" opacity="0.6"/>',
    rabbit:
      '<ellipse cx="80" cy="88" rx="30" ry="24" fill="' + tint[1] + '"/>' +
      '<circle cx="104" cy="62" r="16" fill="' + tint[1] + '"/>' +
      '<ellipse cx="96" cy="40" rx="5" ry="16" fill="' + tint[1] + '" transform="rotate(-18 96 40)"/>' +
      '<ellipse cx="112" cy="42" rx="5" ry="16" fill="' + tint[1] + '" transform="rotate(14 112 42)"/>' +
      '<circle cx="110" cy="58" r="2.2" fill="' + ink + '"/>' +
      '<circle cx="92" cy="78" r="14" fill="' + gold + '" opacity="0.85"/>' +
      '<path d="M86 74 Q92 70 98 74 M86 82 Q92 78 98 82" stroke="' + ink + '" stroke-width="1.6" fill="none"/>' +
      '<circle cx="60" cy="110" r="6" fill="' + tint[1] + '"/><circle cx="72" cy="112" r="6" fill="' + tint[1] + '"/>' +
      '<circle cx="96" cy="112" r="6" fill="' + tint[1] + '"/><circle cx="108" cy="110" r="6" fill="' + tint[1] + '"/>' +
      '<path d="M20 34 Q40 22 60 30 M100 22 Q120 14 138 26" stroke="' + gold + '" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.7"/>' +
      '<path d="M20 122 L140 122" stroke="' + tint[2] + '" stroke-width="4" opacity="0.6"/>'
  };
  return '<svg viewBox="0 0 160 130" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of ' + m.name + '">' + sky + (art[m.scene] || art.serpent) + '</svg>';
}

// ============================================================
// Sample data — 10 legends per realm, at least 2 obscure gems
// each. All retellings are the app's own words; links point to
// public reference pages for further reading.
// ============================================================
const MYTHS = [
  // ---------------- MALAYSIA (10) ----------------
  {
    id: "naga", scene: "serpent", frame: "batik", era: "Pahang lake legend · oral tradition",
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
    id: "titi", scene: "ogress", frame: "batik", era: "Pahang highland folk tale · oral tradition",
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
    id: "lembayang", scene: "princess", frame: "batik", era: "Melaka sultanate era · 15th-century setting",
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
    id: "bersiong", scene: "fangs", frame: "batik", era: "Old Kedah kingdom · early historical setting",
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
    id: "buaya", scene: "crocodile", frame: "batik", era: "Johor river country · oral tradition",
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
    id: "bunian", scene: "hiddenfolk", frame: "batik", era: "Peninsular forest belief · living tradition",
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
    id: "kumkum", scene: "spirits", frame: "batik", era: "East-coast kampung customs · oral tradition",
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
    id: "hantuair", scene: "spirits", frame: "batik", era: "Riverine Malay belief · oral tradition",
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
    id: "jentayu", scene: "thunderbird", frame: "batik", era: "Hikayat tradition · classical Malay literature",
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
    id: "mambang", scene: "moon", frame: "batik", era: "Kampung omen belief · oral tradition",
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
    id: "yamata", scene: "serpent", frame: "wave", era: "Recorded 8th century · Kojiki, Japan's oldest book",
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
    id: "beowulf", scene: "hero", frame: "knot", era: "Old English epic · earliest English poem, ~8th–11th c. manuscript",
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
    id: "kelpie", scene: "horse", frame: "knot", era: "Scottish Highland oral tradition · centuries old",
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
    id: "sigurd", scene: "hero", frame: "knot", era: "Medieval Norse saga · 13th-century Völsunga saga",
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
    id: "sphinx", scene: "sphinx", frame: "meander", era: "Classical Greece · Theban cycle of tragedy",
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
    id: "anansi", scene: "spider", frame: "adinkra", era: "West African tale cycle · carried across the Atlantic",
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
    id: "mamiwata", scene: "spirits", frame: "adinkra", era: "West & Central African water-spirit cult · living tradition",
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
    id: "adze", scene: "spirits", frame: "adinkra", era: "Ewe vampire-lore · oral tradition",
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
    id: "rainbow", scene: "rainbow", frame: "tapa", era: "Australian Aboriginal Dreaming · tens of thousands of years old",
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
    id: "maui", scene: "hero", frame: "tapa", era: "Polynesian voyaging tradition · carried across the Pacific",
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
    id: "quetzal", scene: "feather", frame: "greca", era: "Mesoamerican antiquity · Teotihuacan to the Aztecs",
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
    id: "thunderbird", scene: "thunderbird", frame: "formline", era: "Pacific Northwest · winter ceremonial tradition",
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
    id: "yeti", scene: "yeti", frame: "hiero", era: "Himalayan mountain lore · living tradition",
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
    id: "amaterasu", scene: "moon", frame: "wave", era: "Shinto myth · recorded in the Kojiki, 8th century",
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
    id: "garuda", scene: "thunderbird", frame: "lotus", era: "Hindu & Buddhist tradition · shared across Asia",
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
    id: "nezha", scene: "hero", frame: "sumie", era: "Ming-era novel tradition · Investiture of the Gods",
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
    id: "kaguya", scene: "moon", frame: "wave", era: "Heian-era tale · 10th century, oldest Japanese science fiction",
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
    id: "ghouls", scene: "fangs", frame: "kawung", era: "Arabian Nights & earlier Persian lore",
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
    id: "kuti", scene: "ogress", frame: "lotus", era: "Sri Lankan & South Indian oral lore",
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
    id: "tarhunta", scene: "thunderbird", frame: "hiero", era: "Hittite empire · Bronze Age Anatolia, ~2nd millennium BCE",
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
    id: "erlik", scene: "spirits", frame: "knot", era: "Turkic & Mongolian cosmology · steppe tradition",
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
    id: "banshee", scene: "spirits", frame: "knot", era: "Irish & Scottish Gaelic tradition · centuries old",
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
    id: "brownie", scene: "hiddenfolk", frame: "knot", era: "Scottish & English household lore · pre-industrial",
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
    id: "midgard", scene: "serpent", frame: "knot", era: "Norse mythology · Poetic & Prose Edda, 13th century",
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
    id: "melusine", scene: "serpent", frame: "knot", era: "Medieval French romance · 14th century",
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
    id: "kalevipoeg", scene: "hero", frame: "knot", era: "Estonian epic · compiled 19th c. from oral runo song",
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
    id: "basilisk", scene: "fangs", frame: "engraving", era: "Medieval bestiary lore · from Pliny to the alchemists",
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
    id: "rusalka", scene: "spirits", frame: "engraving", era: "Slavic folklore · pre-Christian river lore",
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
    id: "gnomes", scene: "hiddenfolk", frame: "engraving", era: "Alpine & Germanic mine lore · Paracelsian tradition",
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
    id: "yebo", scene: "crocodile", frame: "hiero", era: "Ancient Egypt · New Kingdom, ~13th century BCE",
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
    id: "seth", scene: "thunderbird", frame: "hiero", era: "Ancient Egypt · pyramid-text era, ~3rd millennium BCE",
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
    id: "mokele", scene: "serpent", frame: "engraving", era: "Congo basin lore · living tradition",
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
    id: "lightning", scene: "thunderbird", frame: "adinkra", era: "Yoruba religion · living tradition, Nigeria & diaspora",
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
    id: "tokoloshe", scene: "hiddenfolk", frame: "adinkra", era: "Southern African folklore · living tradition",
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
    id: "hamrammr", scene: "yeti", frame: "adinkra", era: "Ethiopian & medieval European lore · merged traditions",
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
    id: "anzil", scene: "hiddenfolk", frame: "tapa", era: "Madagascar highland lore · living tradition",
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
    id: "papatuanuku", scene: "spirits", frame: "tapa", era: "Māori creation tradition · Aotearoa",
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
    id: "maui-potiki", scene: "hiddenfolk", frame: "tapa", era: "Māori tradition · Aotearoa",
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
    id: "pele", scene: "princess", frame: "tapa", era: "Hawaiian tradition · living volcano goddess",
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
    id: "tanarua", scene: "spirits", frame: "tapa", era: "Melanesian kastom tradition · living",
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
    id: "debena", scene: "harvest", frame: "tapa", era: "Papuan origin tradition · highlands lore",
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
    id: "matuku", scene: "crocodile", frame: "tapa", era: "Māori & wider Polynesian hero cycles",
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
    id: "rom", scene: "moon", frame: "tapa", era: "Aboriginal Australian songline tradition · living",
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
    id: "netat", scene: "sphinx", frame: "tapa", era: "Micronesian island lore · living",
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
    id: "elal", scene: "hero", frame: "engraving", era: "Patagonian Tehuelche tradition · southern tip of the Americas",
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
    id: "wendingo", scene: "yeti", frame: "formline", era: "Algonquian winter lore · northern forests",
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
    id: "kachina", scene: "drums", frame: "greca", era: "Pueblo ceremonial tradition · living, the US Southwest",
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
    id: "curupira", scene: "hiddenfolk", frame: "engraving", era: "Tupi-Guarani forest lore · Amazon & Atlantic forest",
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
    id: "el-dorado", scene: "moon", frame: "greca", era: "Muisca ceremony · transformed by conquest-era legend",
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
    id: "sasquatch", scene: "yeti", frame: "formline", era: "Pacific Northwest & continental indigenous lore · living",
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
    id: "estrela", scene: "moon", frame: "greca", era: "Andean highland tradition · living",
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
    id: "ceiba", scene: "spirits", frame: "greca", era: "Mesoamerican & Caribbean tradition · living",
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
    id: "bakunawa", scene: "serpent", frame: "wave", era: "Pre-colonial Visayas · oral tradition",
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
    id: "bawang", scene: "pumpkin", frame: "kawung", era: "Javanese tale tradition · oral, widely shared",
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
    id: "kraithong", scene: "crocodile", frame: "lotus", era: "Ayutthaya-era tale · shadow-play repertoire",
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
    id: "laclong", scene: "egg", frame: "lotus", era: "Red River delta · origin legend of antiquity",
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
    id: "reamker", scene: "monkey", frame: "temple", era: "Angkorian era · carved at Angkor Wat",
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
    id: "pontianak", scene: "fangs", frame: "kawung", era: "Shared Malay-Indonesian ghost lore · oral tradition",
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
    id: "nyai", scene: "princess", frame: "kawung", era: "Mataram-era Java · royal court legend",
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
    id: "phayanaga", scene: "serpent", frame: "lotus", era: "Mekong river lore · living tradition",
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
    id: "manohara", scene: "princess", frame: "lotus", era: "Thai classical dance-drama · court repertoire",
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
    id: "bidasari", scene: "moon", frame: "kawung", era: "Classical hikayat literature · Palembang setting",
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
    id: "si-tanggang", scene: "hero", frame: "batik", era: "Malay Annals folk tale · oral tradition",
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
    id: "batu-menangis", scene: "ogress", frame: "batik", era: "Pahang & Perak folk tale · oral tradition",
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
    id: "puteri-ledang-well", scene: "princess", frame: "kawung", era: "Melaka court legend · oral tradition",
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
    id: "hantu-bisu", scene: "hiddenfolk", frame: "batik", era: "Kelantan folk medicine · oral tradition",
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
    id: "mahsuri", scene: "princess", frame: "batik", era: "Langkawi island legend · early 1800s record",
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
    id: "raja-donan", scene: "crocodile", frame: "kawung", era: "Perak river legend · oral tradition",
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
    id: "hantu-jepun-kereta", scene: "spirits", frame: "batik", era: "Modern Malaysian urban legend · 1980s onward",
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
    id: "hang-tuah", scene: "hero", frame: "kawung", era: "Sulalatus Salatin & Hikayat Hang Tuah · 17th century",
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
    id: "puteri-bunian-wedding", scene: "princess", frame: "batik", era: "Malay folk tale · oral tradition",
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
    id: "batu-belah", scene: "ogress", frame: "batik", era: "Penang & Kedah legend · oral tradition",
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
    id: "maria-labuan", scene: "princess", frame: "tapa", era: "Philippine colonial legend · 19th century record",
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
    id: "tala-star", scene: "spirits", frame: "tapa", era: "Tagalog oral tradition · pre-colonial",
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
    id: "preah-thong", scene: "princess", frame: "temple", era: "Cambodian foundation legend · chronicled c. 1600s",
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
    id: "judge-rabbit", scene: "monkey", frame: "temple", era: "Khmer & Lao oral tradition · jataka-descended",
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
    id: "nang-tani", scene: "princess", frame: "lotus", era: "Thai folk legend · oral tradition",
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
    id: "rice-mother", scene: "harvest", frame: "lotus", era: "Vietnamese village legend · oral tradition",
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
    id: "golden-goose-lao", scene: "feather", frame: "lotus", era: "Lao court legend · jataka tradition",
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
    id: "thirtyseven-nats", scene: "spirits", frame: "wave", era: "Burmese nat tradition · oral record",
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
    id: "sang-nila-bargain", scene: "serpent", frame: "batik", era: "Singapore straits legend · oral tradition",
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
    id: "aung-nat-tree", scene: "harvest", frame: "lotus", era: "Shan states folk tale · oral tradition",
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
    id: "moon-rabbit", scene: "rabbit", frame: "sumie", era: "Buddhist Jataka tale · East Asian spread",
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
    id: "chang-e", scene: "moon", frame: "sumie", era: "Chinese classical myth · Han dynasty texts",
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
    id: "momotaro", scene: "hero", frame: "sumie", era: "Edo-period Japanese folk tale · widely printed 1700s",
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
    id: "urashima-taro", scene: "horse", frame: "sumie", era: "Man'yōshū era tale · Japanese classical record",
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
    id: "aravan-krishna", scene: "princess", frame: "lotus", era: "Tamil folk tradition · temple festival legend",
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
    id: "baital-vetal", scene: "spirits", frame: "lotus", era: "Vetala Panchavimshati · Sanskrit story cycle",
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
    id: "garuda-golden-wings", scene: "feather", frame: "wave", era: "Buddhist & Hindu tradition · across Asia",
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
    id: "jinn-ring-solomon", scene: "spirits", frame: "hiero", era: "Middle Eastern & Islamic tradition · Quran and commentary",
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
    id: "klementje-vila", scene: "hiddenfolk", frame: "knot", era: "Slavic & Balkan tradition · oral record",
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
    id: "shahmaran-kurdish", scene: "serpent", frame: "hiero", era: "Kurdish & Anatolian legend · oral epic",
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
    id: "roland-blasphemers-bell", scene: "hero", frame: "engraving", era: "Frankish chanson de geste · 11th-12th century",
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
    id: "faust-bargain", scene: "sphinx", frame: "engraving", era: "German chapbook legend · 1587 onward",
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
    id: "huldra-forest-bride", scene: "princess", frame: "knot", era: "Scandinavian folk legend · oral tradition",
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
    id: "golem-prague", scene: "sphinx", frame: "engraving", era: "Prague Jewish legend · 19th century compilation",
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
    id: "selkie-seal-bride", scene: "horse", frame: "knot", era: "Scottish & Faroese folk ballad · oral tradition",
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
    id: "chained-lady-andromeda", scene: "princess", frame: "meander", era: "Greek myth via Ovid's Metamorphoses",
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
    id: "wandering-jew", scene: "hero", frame: "engraving", era: "Medieval European legend · 13th century onward",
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
    id: "herla-king-fairy", scene: "horse", frame: "knot", era: "Walter Map's De Nugis Curialium · 12th century",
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
    id: "dempsey-witch-horse", scene: "ogress", frame: "knot", era: "British legend · recorded in Early Modern pamphlets",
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
    id: "swan-knights-lake", scene: "feather", frame: "knot", era: "Lohengrin tradition · medieval German romance",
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
    id: "anansi-tiger-stories", scene: "spider", frame: "adinkra", era: "Akan oral tradition · old telling",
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
    id: "mwanamuti-swan", scene: "moon", frame: "adinkra", era: "Swahili coast oral tradition · old telling",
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
    id: "mami-oba-river", scene: "spirits", frame: "adinkra", era: "Yoruba orisha tradition · old telling",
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
    id: "kaggen-mantis", scene: "monkey", frame: "adinkra", era: "San oral tradition · hunter's telling",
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
    id: "sundiata-griot", scene: "hero", frame: "adinkra", era: "Manden Kurufaba epic · griot recitation",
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
    id: "zulu-unyonkulu", scene: "ogress", frame: "adinkra", era: "Zulu oral tradition · old telling",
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
    id: "akuj-valley", scene: "harvest", frame: "adinkra", era: "Turkana oral tradition · old telling",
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
    id: "tell-el-amarna-scribe", scene: "sphinx", frame: "hiero", era: "Egyptian Middle Kingdom teaching · known texts",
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
    id: "zamani-migmat", scene: "harvest", frame: "hiero", era: "Ethiopian highland legend · church record",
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
    id: "mbembe-forest-queen", scene: "spider", frame: "adinkra", era: "Fang oral tradition · old telling",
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
    id: "tangaroa-canoe", scene: "serpent", frame: "tapa", era: "Polynesian tradition · old telling",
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
    id: "tane-maui-rope", scene: "hero", frame: "tapa", era: "Maori oral tradition · old telling",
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
    id: "hine-nui-te-po", scene: "moon", frame: "tapa", era: "Maori oral tradition · old telling",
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
    id: "kava-ceremony-fei", scene: "harvest", frame: "tapa", era: "Fijian & Vanuatu tradition · old telling",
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
    id: "hawaiian-menehune", scene: "hiddenfolk", frame: "tapa", era: "Hawaiian oral tradition · early written record",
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
    id: "rorotua-blue-lake", scene: "serpent", frame: "tapa", era: "Te Arawa oral tradition · old telling",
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
    id: "melanesia-cargo-cult", scene: "spirits", frame: "tapa", era: "Melanesian tradition · mid-20th century onward",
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
    id: "chatham-moriori-covenant", scene: "harvest", frame: "tapa", era: "Moriori tradition · Rekohu record",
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
    id: "papua-tumbuna-ancestors", scene: "spirits", frame: "tapa", era: "Papua New Guinea highlands · oral record",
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
    id: "torres-strait-zogo", scene: "spirits", frame: "tapa", era: "Torres Strait Islands tradition · oral record",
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
    id: "raven-steals-light", scene: "feather", frame: "formline", era: "Pacific Northwest oral tradition · old telling",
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
    id: "quetzal-topiltzin", scene: "feather", frame: "greca", era: "Toltec & Aztec tradition · codex record",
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
    id: "sedna-fingers", scene: "princess", frame: "formline", era: "Inuit oral tradition · old telling",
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
    id: "hiawatha-peace-tree", scene: "harvest", frame: "formline", era: "Haudenosaunee tradition · oral record",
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
    id: "curupira-two", scene: "spirits", frame: "engraving", era: "Brazilian colonial-era legend · 16th century record",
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
    id: "patagonia-kiel-maiden", scene: "ogress", frame: "engraving", era: "Tehuelche oral tradition · old telling",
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
    id: "mississippian-thunder", scene: "thunderbird", frame: "formline", era: "Mississippian tradition · mound-era record",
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
    id: "quechua-wiraqocha-flood", scene: "harvest", frame: "greca", era: "Inca & pre-Inca tradition · Spanish-era record",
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
    id: "inuitt-amorak", scene: "yeti", frame: "formline", era: "Northern Athabaskan oral tradition · old telling",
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
    id: "sioux-white-buffalo", scene: "horse", frame: "formline", era: "Lakota sacred tradition · 19th century record",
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
