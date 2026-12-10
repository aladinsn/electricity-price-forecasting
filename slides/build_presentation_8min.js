/**
 * Build the 8-minute AnSeqDa final presentation (9 slides) using pptxgenjs
 * strictly following skills/pptx/SKILL.md:
 *   - Low text density tailored for a live 8-minute talk (narrative in speaker notes)
 *   - Typography floor respected: titles 36pt (44pt cover), body 14-16pt, captions >=10pt
 *   - Structured deck: theme, layouts, placeholders, sections, native chart, applyTheme()
 *   - Generous whitespace (>=0.6" margins, >=0.3" gaps), varied layouts, no accent bars
 *
 * Run from repository root:
 *   NODE_PATH=$(npm root -g) node slides/build_presentation_8min.js
 *
 * Writes: slides/presentation_8min.pptx
 */

const path = require("path");
const pptxgen = require("pptxgenjs");
const { applyTheme } = require("../skills/pptx/scripts/apply_theme.js");

const ROOT = path.resolve(__dirname, "..");
const FIG = path.join(ROOT, "figures");
const OUT = path.join(ROOT, "slides", "presentation_8min.pptx");

// ---------------------------------------------------------------------------
// 1. Theme (Energy & Grid Precision palette; safe-list Cambria + Calibri)
// ---------------------------------------------------------------------------
const THEME = {
  name: "AnSeqDa Energy Grid",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "13222E",      // Deep Grid Slate (dark bg & primary dark text)
    lt1: "FFFFFF",      // Pure White (content bg & text on dark)
    dk2: "253B4E",      // Steel Slate (secondary headers & dark cards)
    lt2: "EEF3F7",      // Cool Mist (light cards & zebra table rows)
    accent1: "0F8B8D",  // Renewable Teal (primary accent, foundation)
    accent2: "E59500",  // Solar Amber (sharp highlight accent)
    accent3: "1E5F8A",  // Grid Blue (classical SARIMA/SARIMAX)
    accent4: "2EA873",  // Wind Emerald (best model / positive gain)
    accent5: "E05245",  // Alert Crimson (failure case / extreme errors)
    accent6: "5E7182",  // Muted Slate (captions, footers, baselines)
    hlink: "0F8B8D",
    folHlink: "253B4E",
  },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE"; // 13.333" x 7.5"
pres.theme = {
  headFontFace: THEME.headFontFace,
  bodyFontFace: THEME.bodyFontFace,
};
pres.title = "Day-Ahead Electricity Price Forecasting (DE-LU)";
pres.subject = "AnSeqDa Course Project — MSc HES-SO Lausanne";
pres.author = "Aladin & Léon";
pres.company = "MSc HES-SO Lausanne";

const C = pres.SchemeColor;
const W = 13.333;
const H = 7.5;
const M = 0.6;
const CW = W - 2 * M; // 12.133"

const cardShadow = () => ({
  type: "outer",
  color: THEME.colors.dk1,
  blur: 6,
  offset: 2,
  angle: 90,
  opacity: 0.08,
});

function addBadge(slide, x, y, w, h, label, fillColor, textColor, name, fontSize = 11) {
  slide.addShape(pres.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.5,
    fill: { color: fillColor },
    line: { type: "none" },
    objectName: name ? `${name}_bg` : undefined,
  });
  slide.addText(label, {
    x,
    y,
    w,
    h,
    fontSize,
    bold: true,
    color: textColor,
    align: "center",
    valign: "middle",
    margin: 0,
    isTextBox: true,
    objectName: name ? `${name}_txt` : undefined,
  });
}

function addCircleBadge(slide, x, y, size, label, fillColor, textColor, name) {
  slide.addShape(pres.ShapeType.ellipse, {
    x,
    y,
    w: size,
    h: size,
    fill: { color: fillColor },
    line: { type: "none" },
    objectName: name ? `${name}_circle` : undefined,
  });
  slide.addText(label, {
    x,
    y,
    w: size,
    h: size,
    fontSize: 13,
    bold: true,
    color: textColor,
    align: "center",
    valign: "middle",
    margin: 0,
    isTextBox: true,
    objectName: name ? `${name}_lbl` : undefined,
  });
}

// ---------------------------------------------------------------------------
// 2. Slide Layouts (36pt titles on content/closing, 44pt on cover)
// ---------------------------------------------------------------------------
pres.defineSlideMaster({
  title: "TITLE_DARK",
  background: { color: C.text1 },
  objects: [
    {
      placeholder: {
        options: {
          name: "kicker",
          type: "body",
          x: M,
          y: 1.05,
          w: 7.6,
          h: 0.35,
          fontSize: 12,
          bold: true,
          charSpacing: 1.5,
          color: C.accent2,
          align: "left",
          valign: "middle",
          margin: 0,
        },
        text: "SECTION",
      },
    },
    {
      placeholder: {
        options: {
          name: "title",
          type: "title",
          x: M,
          y: 1.55,
          w: 7.9,
          h: 1.9,
          fontSize: 44,
          bold: true,
          color: C.background1,
          align: "left",
          valign: "top",
          margin: 0,
        },
        text: "Presentation Title",
      },
    },
    {
      placeholder: {
        options: {
          name: "subtitle",
          type: "body",
          x: M,
          y: 3.65,
          w: 7.6,
          h: 0.9,
          fontSize: 20,
          color: C.background2,
          align: "left",
          valign: "top",
          margin: 0,
        },
        text: "Subtitle",
      },
    },
    {
      placeholder: {
        options: {
          name: "meta",
          type: "body",
          x: M,
          y: 5.95,
          w: 7.6,
          h: 0.85,
          fontSize: 15,
          color: C.background2,
          align: "left",
          valign: "bottom",
          margin: 0,
        },
        text: "Authors",
      },
    },
  ],
});

pres.defineSlideMaster({
  title: "CONTENT_LIGHT",
  background: { color: C.background1 },
  margin: [0.3, M, 0.55, M],
  objects: [
    {
      placeholder: {
        options: {
          name: "kicker",
          type: "body",
          x: M,
          y: 0.26,
          w: 8.5,
          h: 0.28,
          fontSize: 11,
          bold: true,
          charSpacing: 1.2,
          color: C.accent1,
          align: "left",
          valign: "middle",
          margin: 0,
        },
        text: "SECTION",
      },
    },
    {
      placeholder: {
        options: {
          name: "title",
          type: "title",
          x: M,
          y: 0.54,
          w: CW,
          h: 0.72,
          fontSize: 36,
          bold: true,
          color: C.text1,
          align: "left",
          valign: "middle",
          margin: 0,
        },
        text: "Slide Title",
      },
    },
    {
      text: {
        text: "Day-Ahead Electricity Price Forecasting (DE-LU)  ·  Aladin & Léon  ·  AnSeqDa",
        options: {
          x: M,
          y: 7.05,
          w: 9.5,
          h: 0.28,
          fontSize: 10,
          color: C.accent6,
          valign: "middle",
          margin: 0,
          isTextBox: true,
        },
      },
    },
  ],
  slideNumber: {
    x: W - M - 1.1,
    y: 7.05,
    w: 1.1,
    h: 0.28,
    fontSize: 10,
    color: C.accent6,
    align: "right",
    valign: "middle",
  },
});

pres.defineSlideMaster({
  title: "CLOSING_DARK",
  background: { color: C.text1 },
  objects: [
    {
      placeholder: {
        options: {
          name: "kicker",
          type: "body",
          x: M,
          y: 0.26,
          w: 8.5,
          h: 0.28,
          fontSize: 11,
          bold: true,
          charSpacing: 1.2,
          color: C.accent2,
          align: "left",
          valign: "middle",
          margin: 0,
        },
        text: "CONCLUSION",
      },
    },
    {
      placeholder: {
        options: {
          name: "title",
          type: "title",
          x: M,
          y: 0.54,
          w: CW,
          h: 0.72,
          fontSize: 36,
          bold: true,
          color: C.background1,
          align: "left",
          valign: "middle",
          margin: 0,
        },
        text: "Closing Title",
      },
    },
    {
      text: {
        text: "Day-Ahead Electricity Price Forecasting (DE-LU)  ·  Aladin & Léon  ·  AnSeqDa",
        options: {
          x: M,
          y: 7.05,
          w: 9.5,
          h: 0.28,
          fontSize: 10,
          color: C.accent6,
          valign: "middle",
          margin: 0,
          isTextBox: true,
        },
      },
    },
  ],
  slideNumber: {
    x: W - M - 1.1,
    y: 7.05,
    w: 1.1,
    h: 0.28,
    fontSize: 10,
    color: C.accent6,
    align: "right",
    valign: "middle",
  },
});

// ===========================================================================
// SECTION 1: Introduction (Slides 1–2)
// ===========================================================================
pres.addSection({ title: "Introduction" });

// ---------------------------------------------------------------------------
// SLIDE 1 — Title (~0:30)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "TITLE_DARK", sectionTitle: "Introduction" });
  s.addText("ANSEQDA  ·  MSc HES-SO LAUSANNE", { placeholder: "kicker" });
  s.addText("Day-Ahead Electricity\nPrice Forecasting", { placeholder: "title" });
  s.addText("Covariates & zero-shot foundation models on DE-LU", { placeholder: "subtitle" });
  s.addText(
    [
      { text: "Aladin & Léon", options: { bold: true, color: C.background1, breakLine: true } },
      { text: "Germany–Luxembourg Market  ·  Apr – Nov 2026", options: { color: C.accent6 } },
    ],
    { placeholder: "meta" }
  );

  // Right visual: 3 clean KPI cards (minimal text)
  const cards = [
    { val: "DE-LU", lbl: "Wind & solar market", accent: C.accent4 },
    { val: "24 h", lbl: "Daily horizon on D−1", accent: C.accent2 },
    { val: "8 Models", lbl: "183 test days", accent: C.background1 },
  ];
  cards.forEach((item, i) => {
    const cy = 1.4 + i * 1.72;
    s.addShape(pres.ShapeType.roundRect, {
      x: 9.15,
      y: cy,
      w: 3.58,
      h: 1.38,
      rectRadius: 0.1,
      fill: { color: C.text2 },
      line: { type: "none" },
      objectName: `title_card_${i}`,
    });
    s.addText(item.val, {
      x: 9.42,
      y: cy + 0.18,
      w: 3.05,
      h: 0.62,
      fontSize: 32,
      bold: true,
      color: item.accent,
      margin: 0,
      isTextBox: true,
    });
    s.addText(item.lbl, {
      x: 9.42,
      y: cy + 0.86,
      w: 3.05,
      h: 0.34,
      fontSize: 15,
      color: C.background2,
      margin: 0,
      isTextBox: true,
    });
  });

  s.addNotes(
    "~0:30. Welcome everyone. In our AnSeqDa project, we forecast tomorrow's 24 hourly electricity prices in the Germany-Luxembourg day-ahead market. We ask two questions: how much do day-ahead weather and load forecasts improve predictions, and do zero-shot foundation models beat classical statistical models from the course?"
  );
}

// ---------------------------------------------------------------------------
// SLIDE 2 — Contexte (~1:00)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Introduction" });
  s.addText("CONTEXT", { placeholder: "kicker" });
  s.addText("Day-Ahead Market & Why Forecasts Matter", { placeholder: "title" });

  // Left top: Minimal 3-step auction timeline
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 1.55,
    w: 5.85,
    h: 2.25,
    rectRadius: 0.08,
    fill: { color: C.background2 },
    line: { type: "none" },
    objectName: "ctx_timeline_card",
  });
  s.addText("Daily Auction (D−1 → Day D)", {
    x: M + 0.25,
    y: 1.72,
    w: 5.35,
    h: 0.38,
    fontSize: 19,
    bold: true,
    color: C.text1,
    margin: 0,
    isTextBox: true,
  });

  s.addShape(pres.ShapeType.line, {
    x: M + 0.96,
    y: 2.48,
    w: 3.72,
    h: 0,
    line: { color: C.accent6, width: 1.5 },
    objectName: "ctx_timeline_line",
  });
  const tSteps = [
    { x: M + 0.18, t: "Morning", desc: "TSO forecasts", col: C.text2, num: "1" },
    { x: M + 2.04, t: "12:00", desc: "Gate closure", col: C.accent2, num: "2" },
    { x: M + 3.9, t: "~13:00", desc: "24 prices set", col: C.accent1, num: "3" },
  ];
  tSteps.forEach((st, idx) => {
    addCircleBadge(s, st.x + 0.6, 2.28, 0.4, st.num, st.col, C.background1, `tstep_${idx}`);
    s.addText(st.t, {
      x: st.x,
      y: 2.8,
      w: 1.68,
      h: 0.3,
      fontSize: 15,
      bold: true,
      color: C.text1,
      align: "center",
      margin: 0,
      isTextBox: true,
    });
    s.addText(st.desc, {
      x: st.x,
      y: 3.14,
      w: 1.68,
      h: 0.34,
      fontSize: 14,
      color: C.accent6,
      align: "center",
      margin: 0,
      isTextBox: true,
    });
  });

  // Left bottom: Crisp real-world scenario (mise en situation)
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 4.15,
    w: 5.85,
    h: 2.6,
    rectRadius: 0.08,
    fill: { color: C.background1 },
    line: { color: C.background2, width: 1.5 },
    shadow: cardShadow(),
    objectName: "ctx_scenario_card",
  });
  s.addText("Real-World Stakes (DE-LU)", {
    x: M + 0.25,
    y: 4.34,
    w: 5.35,
    h: 0.38,
    fontSize: 19,
    bold: true,
    color: C.text1,
    margin: 0,
    isTextBox: true,
  });

  const stakes = [
    { tag: "Batteries", text: "Charge at negative prices, sell at peak", col: C.accent1 },
    { tag: "Industry", text: "Shift flexible loads before 12:00", col: C.accent3 },
    { tag: "Volatility", text: "−500 to +936 €/MWh (~5% negative h)", col: C.accent5 },
  ];
  stakes.forEach((st, i) => {
    const sy = 4.92 + i * 0.58;
    addBadge(s, M + 0.25, sy, 1.25, 0.36, st.tag, st.col, C.background1, `stake_b_${i}`, 11.5);
    s.addText(st.text, {
      x: M + 1.66,
      y: sy,
      w: 3.95,
      h: 0.36,
      fontSize: 14.5,
      color: C.text1,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    });
  });

  // Right: Merit-Order Supply Curve visual
  const RX = 6.82;
  const RW = W - M - RX;
  s.addShape(pres.ShapeType.roundRect, {
    x: RX,
    y: 1.55,
    w: RW,
    h: 5.2,
    rectRadius: 0.08,
    fill: { color: C.background2 },
    line: { type: "none" },
    objectName: "merit_order_panel",
  });
  s.addText("Merit Order Sets the Price", {
    x: RX + 0.28,
    y: 1.72,
    w: RW - 0.56,
    h: 0.38,
    fontSize: 19,
    bold: true,
    color: C.text1,
    margin: 0,
    isTextBox: true,
  });

  const ox = RX + 0.85;
  const baseY = 5.95;
  const plotW = 4.75;
  const topY = 2.85;

  const stack = [
    { lbl: "Wind +\nSolar", w: 1.35, h: 0.16, col: C.accent4, lblShift: 0.28 },
    { lbl: "Nuclear", w: 0.9, h: 0.6, col: C.accent6, lblShift: 0.0 },
    { lbl: "Coal", w: 0.8, h: 1.25, col: C.text2, lblShift: 0.0 },
    { lbl: "Gas", w: 1.1, h: 2.15, col: C.accent2, lblShift: -0.22 },
    { lbl: "Oil", w: 0.45, h: 2.75, col: C.accent5, lblShift: 0.0 },
  ];
  let cx = ox;
  stack.forEach((bar, i) => {
    s.addShape(pres.ShapeType.rect, {
      x: cx,
      y: baseY - bar.h,
      w: bar.w,
      h: bar.h,
      fill: { color: bar.col },
      line: { color: C.background1, width: 1 },
      objectName: `mo_bar_${i}`,
    });
    s.addText(bar.lbl, {
      x: cx - 0.05 + bar.lblShift,
      y: baseY - bar.h - 0.52,
      w: bar.w + 0.1,
      h: 0.48,
      fontSize: 11.5,
      bold: true,
      color: C.text1,
      align: "center",
      valign: "bottom",
      margin: 0,
      isTextBox: true,
    });
    cx += bar.w;
  });

  // Axes
  s.addShape(pres.ShapeType.line, { x: ox, y: baseY, w: plotW, h: 0, line: { color: C.text1, width: 1.5 } });
  s.addShape(pres.ShapeType.line, { x: ox, y: topY, w: 0, h: baseY - topY, line: { color: C.text1, width: 1.5 } });
  s.addText("€/MWh", {
    x: RX + 0.08,
    y: topY - 0.06,
    w: 0.68,
    h: 0.28,
    fontSize: 10.5,
    color: C.accent6,
    align: "right",
    margin: 0,
    isTextBox: true,
  });
  s.addText("Capacity (GW)  →", {
    x: ox + 3.25,
    y: baseY + 0.34,
    w: 1.5,
    h: 0.26,
    fontSize: 10.5,
    color: C.accent6,
    align: "right",
    margin: 0,
    isTextBox: true,
  });

  const scenarios = [
    { dx: 0.34, hitH: 0.16, boxX: ox + 0.0, title: "Sunny, windy", sub: "≤ 0 €/MWh", priceLbl: "≤ 0", col: C.accent4 },
    { dx: 3.78, hitH: 2.15, boxX: ox + 2.58, title: "Calm evening", sub: "Gas sets price", priceLbl: "High", col: C.accent5 },
  ];
  scenarios.forEach((sc, idx) => {
    const lx = ox + sc.dx;
    const py = baseY - sc.hitH;
    s.addShape(pres.ShapeType.line, {
      x: lx,
      y: 3.05,
      w: 0,
      h: baseY - 3.05,
      line: { color: sc.col, width: 2, dashType: "dash" },
    });
    s.addShape(pres.ShapeType.line, {
      x: ox,
      y: py,
      w: sc.dx,
      h: 0,
      line: { color: C.text1, width: 1.2, dashType: "dot" },
    });
    s.addShape(pres.ShapeType.ellipse, {
      x: lx - 0.08,
      y: py - 0.08,
      w: 0.16,
      h: 0.16,
      fill: { color: sc.col },
      line: { color: C.background1, width: 1 },
    });
    s.addText(
      [
        { text: sc.title, options: { bold: true, color: sc.col, breakLine: true } },
        { text: sc.sub, options: { color: C.text2 } },
      ],
      {
        x: sc.boxX,
        y: 2.32,
        w: 1.95,
        h: 0.62,
        fontSize: 13,
        align: "center",
        margin: 0,
        isTextBox: true,
      }
    );
    s.addText("demand", {
      x: lx - 0.45,
      y: baseY + 0.05,
      w: 0.9,
      h: 0.24,
      fontSize: 10.5,
      italic: true,
      color: sc.col,
      align: "center",
      margin: 0,
      isTextBox: true,
    });
    s.addText(sc.priceLbl, {
      x: RX + 0.16,
      y: py - 0.14,
      w: 0.62,
      h: 0.28,
      fontSize: 11,
      bold: true,
      color: sc.col,
      align: "right",
      margin: 0,
      isTextBox: true,
    });
  });

  s.addNotes(
    "~1:00. What is the day-ahead market? Every day before 12:00 Berlin time, producers and buyers submit bids for tomorrow's 24 hours; around 13:00 the auction clears one hourly price per bidding zone. Why do reliable forecasts matter? Imagine operating a grid-scale battery or an industrial plant in Germany-Luxembourg: you want to charge or run power-hungry processes during negative midday solar hours and sell or curtail during evening peaks. Because prices follow the merit order — near-zero marginal cost wind and solar vs expensive gas plants — DE-LU prices swing from -500 to +936 EUR/MWh, with ~5% negative hours."
  );
}

// ===========================================================================
// SECTION 2: Methodology (Slides 3–6)
// ===========================================================================
pres.addSection({ title: "Methodology" });

// ---------------------------------------------------------------------------
// SLIDE 3 — Models (~1:00)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Methodology" });
  s.addText("MODELS", { placeholder: "kicker" });
  s.addText("Eight Models Across Three Families", { placeholder: "title" });

  const gap = 0.36;
  const cw = (CW - 2 * gap) / 3; // 3.804"
  const cardY = 1.62;
  const cardH = 4.25;

  const families = [
    {
      num: "1",
      tag: "BASELINES",
      title: "Naive Benchmarks",
      col: C.accent6,
      rows: [
        { pill: "D−1", desc: "Yesterday, same hour" },
        { pill: "D−7", desc: "Last week, same hour" },
      ],
      note: "rMAE ref.: D−7 (Mon/wknd), else D−1",
    },
    {
      num: "2",
      tag: "CLASSICAL (COURSE)",
      title: "SARIMA & SARIMAX",
      col: C.accent3,
      rows: [
        { pill: "SARIMA", desc: "(1,0,1)(1,1,1)₂₄ · 8-wk refit" },
        { pill: "SARIMAX", desc: "Same orders + 4 covariates" },
      ],
      note: "Orders frozen on pre-test data only",
    },
    {
      num: "3",
      tag: "FOUNDATION (ZERO-SHOT)",
      title: "TimesFM 3 & Timestral",
      col: C.accent1,
      rows: [
        { pill: "TimesFM", desc: "Google · 331M · prices only" },
        { pill: "TimesFM + cov", desc: "Same + 4 covariates" },
        { pill: "Timestral", desc: "Mistral · 209M · prices only" },
        { pill: "Timestral + cov", desc: "Same + 4 covariates" },
      ],
      note: "2,048 h context · no training · quantiles",
    },
  ];

  families.forEach((fam, idx) => {
    const x = M + idx * (cw + gap);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: cardY,
      w: cw,
      h: cardH,
      rectRadius: 0.08,
      fill: { color: C.background2 },
      line: { type: "none" },
      objectName: `model_card_${idx}`,
    });
    addCircleBadge(s, x + 0.24, cardY + 0.24, 0.38, fam.num, fam.col, C.background1, `fam_b_${idx}`);
    s.addText(fam.tag, {
      x: x + 0.72,
      y: cardY + 0.28,
      w: cw - 0.92,
      h: 0.3,
      fontSize: 11,
      bold: true,
      charSpacing: 1,
      color: fam.col,
      margin: 0,
      isTextBox: true,
    });
    s.addText(fam.title, {
      x: x + 0.24,
      y: cardY + 0.76,
      w: cw - 0.48,
      h: 0.42,
      fontSize: 20,
      bold: true,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });

    const rowStep = fam.rows.length > 2 ? 0.58 : 0.85;
    const rowStart = fam.rows.length > 2 ? cardY + 1.36 : cardY + 1.5;
    fam.rows.forEach((r, rIdx) => {
      const ry = rowStart + rIdx * rowStep;
      const pw = r.pill.length > 10 ? 1.48 : 1.02;
      addBadge(s, x + 0.24, ry, pw, 0.34, r.pill, C.background1, fam.col, `mp_${idx}_${rIdx}`, 11.5);
      s.addText(r.desc, {
        x: x + 0.34 + pw,
        y: ry - 0.04,
        w: cw - pw - 0.56,
        h: 0.44,
        fontSize: 14,
        color: C.text2,
        valign: "middle",
        margin: 0,
        isTextBox: true,
      });
    });

    s.addText(fam.note, {
      x: x + 0.24,
      y: cardY + cardH - 0.48,
      w: cw - 0.48,
      h: 0.32,
      fontSize: 12.5,
      italic: true,
      color: C.accent6,
      margin: 0,
      isTextBox: true,
    });
  });

  // Clean 1-line 2x2 summary bar
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 6.18,
    w: CW,
    h: 0.58,
    rectRadius: 0.08,
    fill: { color: C.text1 },
    line: { type: "none" },
    objectName: "design_bar",
  });
  s.addText(
    [
      { text: "Controlled 2 × 2 design:  ", options: { bold: true, color: C.accent2 } },
      {
        text: "same 4 covariates across every family  ·  default parameters  ·  zero tuning on test",
        options: { color: C.background1 },
      },
    ],
    {
      x: M + 0.28,
      y: 6.18,
      w: CW - 0.56,
      h: 0.58,
      fontSize: 15,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    }
  );

  s.addNotes(
    "~1:00. We evaluate 8 models across 3 families. First, naive baselines: D-1 (yesterday) and D-7 (last week), plus the epftoolbox reference naive used as the rMAE denominator. Second, course models: SARIMA(1,0,1)(1,1,1)_24 chosen strictly on pre-test data via ACF/PACF and Ljung-Box, refit every Monday on an 8-week rolling window, and SARIMAX adding our 4 exogenous covariates linearly. Third, two zero-shot foundation models: Google's TimesFM 3 (331M) and Mistral's Timestral-209M, each run univariate and with the exact same 4 covariates, using 2,048 hours of context and no fine-tuning."
  );
}

// ---------------------------------------------------------------------------
// SLIDE 4 — Covariate Features (~0:50)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Methodology" });
  s.addText("COVARIATE FEATURES", { placeholder: "kicker" });
  s.addText("Four Known-Future Covariates (ENTSO-E)", { placeholder: "title" });

  // Top figure: price_vs_covariates.png (ratio = 3.333 -> w=11.6, h=3.48)
  s.addImage({
    path: path.join(FIG, "price_vs_covariates.png"),
    x: (W - 11.6) / 2,
    y: 1.44,
    w: 11.6,
    h: 3.48,
    altText: "Scatter plots of DE-LU price vs load, wind and solar day-ahead forecasts",
    objectName: "fig_price_vs_cov",
  });

  // 4 airy feature cards (title + correlation badge + 3-word subtitle)
  const fGap = 0.28;
  const fw = (CW - 3 * fGap) / 4; // 2.823"
  const fy = 5.14;
  const fh = 1.02;
  const features = [
    { name: "load_fc", stat: "r = +0.29", desc: "Day-ahead demand [GW]", col: C.accent3 },
    { name: "wind_fc", stat: "r = −0.37", desc: "Onshore + offshore [GW]", col: C.accent1 },
    { name: "solar_fc", stat: "r = −0.43", desc: "Midday solar [GW]", col: C.accent2 },
    { name: "non_working_day", stat: "0 / 1", desc: "Weekends & holidays", col: C.text2 },
  ];

  features.forEach((f, i) => {
    const x = M + i * (fw + fGap);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: fy,
      w: fw,
      h: fh,
      rectRadius: 0.08,
      fill: { color: C.background2 },
      line: { type: "none" },
      objectName: `feat_card_${i}`,
    });
    s.addText(f.name, {
      x: x + 0.16,
      y: fy + 0.14,
      w: fw - 1.12,
      h: 0.32,
      fontSize: 14.5,
      bold: true,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });
    addBadge(s, x + fw - 0.96, fy + 0.14, 0.82, 0.28, f.stat, f.col, C.background1, `feat_stat_${i}`, 10.5);
    s.addText(f.desc, {
      x: x + 0.16,
      y: fy + 0.56,
      w: fw - 0.32,
      h: 0.32,
      fontSize: 14,
      color: C.text2,
      margin: 0,
      isTextBox: true,
    });
  });

  // Bottom 1-line anti-leakage rule
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 6.34,
    w: CW,
    h: 0.48,
    rectRadius: 0.06,
    fill: { color: C.text1 },
    line: { type: "none" },
    objectName: "leakage_bar",
  });
  s.addText(
    [
      { text: "Zero leakage:  ", options: { bold: true, color: C.accent2 } },
      {
        text: "day-ahead forecasts only — never actual values, even in historical context.",
        options: { color: C.background1 },
      },
    ],
    {
      x: M + 0.24,
      y: 6.34,
      w: CW - 0.48,
      h: 0.48,
      fontSize: 14,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    }
  );

  s.addNotes(
    "~0:50. Every '+ cov.' model gets the exact same 4 covariates from ENTSO-E: day-ahead forecasts of load, combined onshore + offshore wind, and solar in GW, plus a binary non-working-day flag for weekends and German holidays. The scatter plots show clear physical effects: load pushes prices up, wind and solar push them down, and extreme spikes only happen when renewables are low. Critically, we NEVER use actual load or generation — even in the past context window — so past and future inputs have the exact same forecast nature."
  );
}

// ---------------------------------------------------------------------------
// SLIDE 5 — Foundation Models (~1:00)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Methodology" });
  s.addText("FOUNDATION MODELS", { placeholder: "kicker" });
  s.addText("Time Series Foundation Models in a Nutshell", { placeholder: "title" });

  // 3-stage crisp horizontal pipeline
  const fy = 1.62;
  const bw = 3.55;
  const aw = 0.74;
  const bh = 1.7;
  const flow = [
    {
      step: "1",
      head: "Pre-Trained Once",
      body: "Millions of real & synthetic series",
      bg: C.text2,
      fg: C.background1,
      badgeBg: C.accent2,
      badgeFg: C.text1,
    },
    {
      step: "2",
      head: "Zero-Shot Context",
      body: "2,048 h prices + 4 covariates",
      bg: C.background2,
      fg: C.text1,
      badgeBg: C.accent3,
      badgeFg: C.background1,
    },
    {
      step: "3",
      head: "24 h Forecast",
      body: "Median + 10%–90% quantiles",
      bg: C.accent1,
      fg: C.background1,
      badgeBg: C.background1,
      badgeFg: C.accent1,
    },
  ];

  flow.forEach((st, i) => {
    const x = M + i * (bw + aw);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: fy,
      w: bw,
      h: bh,
      rectRadius: 0.08,
      fill: { color: st.bg },
      line: { type: "none" },
      objectName: `fm_step_${i}`,
    });
    addCircleBadge(s, x + 0.24, fy + 0.24, 0.38, st.step, st.badgeBg, st.badgeFg, `fm_num_${i}`);
    s.addText(st.head, {
      x: x + 0.74,
      y: fy + 0.24,
      w: bw - 0.94,
      h: 0.38,
      fontSize: 18,
      bold: true,
      color: st.fg,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    });
    s.addText(st.body, {
      x: x + 0.24,
      y: fy + 0.88,
      w: bw - 0.48,
      h: 0.56,
      fontSize: 15.5,
      color: st.fg,
      margin: 0,
      isTextBox: true,
    });
    if (i < 2) {
      s.addShape(pres.ShapeType.rightArrow, {
        x: x + bw + 0.14,
        y: fy + 0.66,
        w: aw - 0.28,
        h: 0.38,
        fill: { color: C.accent6 },
        line: { type: "none" },
      });
    }
  });

  // Clean 1-line analogy callout
  s.addText("Like an LLM for numbers — reads our context instead of fitting parameters like SARIMA.", {
    x: M,
    y: 3.68,
    w: CW,
    h: 0.48,
    fontSize: 17,
    italic: true,
    bold: true,
    color: C.accent1,
    align: "center",
    valign: "middle",
    margin: 0,
    isTextBox: true,
    objectName: "fm_analogy",
  });

  // Bottom 2 spacious model cards (clean key-value specs, zero bullet walls!)
  const mGap = 0.4;
  const mw = (CW - mGap) / 2;
  const my = 4.48;
  const mh = 2.25;

  const fms = [
    {
      name: "TimesFM 3",
      org: "Google · 331M · Aug 2026",
      col: C.accent2,
      line1: "Public, Wikipedia, Trends & synthetic pre-training",
      line2: "Known-future covariates  ·  Deciles 0.1 – 0.9  ·  ~155 ms/day",
    },
    {
      name: "Timestral-209M",
      org: "Mistral · 209M · Oct 2026",
      col: C.accent4,
      line1: "Largest of 4 sizes (5M–209M)  ·  Synthetic + real mix",
      line2: "21 quantiles  ·  ~90 ms/day  ·  Disabled 0-clipping (neg. prices)",
    },
  ];

  fms.forEach((fm, i) => {
    const x = M + i * (mw + mGap);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: my,
      w: mw,
      h: mh,
      rectRadius: 0.08,
      fill: { color: C.background1 },
      line: { color: C.background2, width: 1.5 },
      shadow: cardShadow(),
      objectName: `fm_card_${i}`,
    });
    s.addText(fm.name, {
      x: x + 0.28,
      y: my + 0.22,
      w: 2.4,
      h: 0.4,
      fontSize: 21,
      bold: true,
      color: fm.col,
      margin: 0,
      isTextBox: true,
    });
    addBadge(s, x + mw - 2.65, my + 0.26, 2.38, 0.32, fm.org, C.background2, C.text2, `fm_org_${i}`, 11);
    s.addText(fm.line1, {
      x: x + 0.28,
      y: my + 0.88,
      w: mw - 0.56,
      h: 0.45,
      fontSize: 15,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });
    s.addText(fm.line2, {
      x: x + 0.28,
      y: my + 1.44,
      w: mw - 0.56,
      h: 0.55,
      fontSize: 14.5,
      color: C.accent6,
      margin: 0,
      isTextBox: true,
    });
  });

  s.addNotes(
    "~1:00. Because foundation models aren't in the lectures, here is the intuition. Just as an LLM predicts the next tokens from a prompt, a time series foundation model is pre-trained once on millions of real and synthetic series across domains, and then forecasts tomorrow's 24 prices zero-shot from a 2,048-hour context window — no weight updates, unlike SARIMA which estimates parameters on our 8 weeks. We test Google's TimesFM 3 (331M) and Mistral's Timestral-209M. Crucial detail: we turned off Timestral's default non-negative clipping so negative electricity prices remain possible."
  );
}

// ---------------------------------------------------------------------------
// SLIDE 6 — Evaluation Protocol (~0:50)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Methodology" });
  s.addText("EVALUATION", { placeholder: "kicker" });
  s.addText("Rolling-Origin Evaluation Protocol", { placeholder: "title" });

  // Left top: Clean rolling-origin diagram (no caption clutter)
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 1.55,
    w: 5.9,
    h: 2.95,
    rectRadius: 0.08,
    fill: { color: C.background2 },
    line: { type: "none" },
    objectName: "eval_rolling_box",
  });
  s.addText("Rolling Origin (1-Day Step)", {
    x: M + 0.24,
    y: 1.72,
    w: 5.4,
    h: 0.36,
    fontSize: 18,
    bold: true,
    color: C.text1,
    margin: 0,
    isTextBox: true,
  });

  const histLabels = [
    "History ≤ D−1",
    "History ≤ D",
    "History ≤ D+1",
    "History ≤ D+2",
  ];
  for (let k = 0; k < 4; k++) {
    const ry = 2.24 + k * 0.52;
    const rx = M + 0.24 + k * 0.42;
    s.addShape(pres.ShapeType.roundRect, {
      x: rx,
      y: ry,
      w: 3.05,
      h: 0.36,
      rectRadius: 0.08,
      fill: { color: C.text2 },
      line: { type: "none" },
    });
    s.addText(histLabels[k], {
      x: rx + 0.14,
      y: ry,
      w: 2.8,
      h: 0.36,
      fontSize: 13.5,
      color: C.background1,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    });
    s.addShape(pres.ShapeType.roundRect, {
      x: rx + 3.13,
      y: ry,
      w: 1.0,
      h: 0.36,
      rectRadius: 0.08,
      fill: { color: C.accent2 },
      line: { type: "none" },
    });
    s.addText(k === 0 ? "24h D" : `24h D+${k}`, {
      x: rx + 3.13,
      y: ry,
      w: 1.0,
      h: 0.36,
      fontSize: 13,
      bold: true,
      color: C.text1,
      align: "center",
      valign: "middle",
      margin: 0,
      isTextBox: true,
    });
  }

  // Left bottom: 2 crisp period stat cards
  const pCards = [
    { val: "183 days", lbl: "Main Test (4,392 h)", sub: "Apr – Sep 2026", col: C.accent3 },
    { val: "24 days", lbl: "Control (576 h)", sub: "Oct – Nov · Post-release", col: C.accent1 },
  ];
  pCards.forEach((pc, idx) => {
    const px = M + idx * 3.05;
    s.addShape(pres.ShapeType.roundRect, {
      x: px,
      y: 4.82,
      w: 2.85,
      h: 1.92,
      rectRadius: 0.08,
      fill: { color: C.background1 },
      line: { color: C.background2, width: 1.5 },
      shadow: cardShadow(),
      objectName: `period_card_${idx}`,
    });
    s.addText(pc.val, {
      x: px + 0.22,
      y: 5.0,
      w: 2.4,
      h: 0.62,
      fontSize: 32,
      bold: true,
      color: pc.col,
      margin: 0,
      isTextBox: true,
    });
    s.addText(pc.lbl, {
      x: px + 0.22,
      y: 5.7,
      w: 2.4,
      h: 0.34,
      fontSize: 15,
      bold: true,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });
    s.addText(pc.sub, {
      x: px + 0.22,
      y: 6.1,
      w: 2.4,
      h: 0.32,
      fontSize: 14,
      color: C.accent6,
      margin: 0,
      isTextBox: true,
    });
  });

  // Right: Crisp 3-row metrics table (aligned with Rolling Origin box on left)
  const RX = 6.85;
  const RW = W - M - RX; // 5.88"

  const mRows = [
    [
      { text: "Metric", options: { bold: true, color: C.background1, fill: { color: C.text1 } } },
      { text: "Role", options: { bold: true, color: C.background1, fill: { color: C.text1 } } },
    ],
    [
      { text: "MAE", options: { bold: true, color: C.accent1, fill: { color: C.background2 } } },
      { text: "Primary error [€/MWh]", options: { color: C.text1, fill: { color: C.background2 } } },
    ],
    [
      { text: "rMAE", options: { bold: true, color: C.text1, fill: { color: C.background1 } } },
      { text: "Ratio vs ref. naive (< 1 better)", options: { color: C.text2, fill: { color: C.background1 } } },
    ],
    [
      { text: "RMSE", options: { bold: true, color: C.text1, fill: { color: C.background2 } } },
      { text: "Penalizes extreme spikes", options: { color: C.text2, fill: { color: C.background2 } } },
    ],
  ];

  s.addTable(mRows, {
    x: RX,
    y: 1.55,
    w: RW,
    colW: [1.55, RW - 1.55],
    rowH: [0.58, 0.79, 0.79, 0.79],
    fontSize: 15.5,
    valign: "middle",
    border: { type: "solid", color: C.background2, pt: 0.75 },
    objectName: "eval_metrics_table",
  });

  // Contamination check card (aligned with bottom period cards on left)
  s.addShape(pres.ShapeType.roundRect, {
    x: RX,
    y: 4.82,
    w: RW,
    h: 1.92,
    rectRadius: 0.08,
    fill: { color: C.background2 },
    line: { type: "none" },
    objectName: "contamination_note",
  });
  addBadge(s, RX + 0.24, 5.06, 2.25, 0.34, "CONTAMINATION CHECK", C.accent1, C.background1, "contam_b", 11);
  s.addText("Post-release control period vs SARIMAX", {
    x: RX + 0.24,
    y: 5.56,
    w: RW - 0.48,
    h: 0.36,
    fontSize: 16,
    bold: true,
    color: C.text1,
    margin: 0,
    isTextBox: true,
  });
  s.addText("No contamination signal on either foundation model.", {
    x: RX + 0.24,
    y: 5.98,
    w: RW - 0.48,
    h: 0.42,
    fontSize: 15,
    color: C.text2,
    margin: 0,
    isTextBox: true,
  });

  s.addNotes(
    "~0:50. All 8 models share one strict rolling-origin loop: each day D, the model sees history up to D-1 plus known covariates for D, and predicts all 24 hours out-of-sample. Pre-test data (2023 to March 2026) is only used for exploration and SARIMA order selection. We evaluate on the exact same 183 test days (4,392 hours) using MAE as primary metric, rMAE relative to the reference naive, and RMSE to highlight extreme errors. Because both foundation models were released during or right after the main test, we also check a 24-day post-release control period against SARIMAX — and observe no contamination signal."
  );
}

// ===========================================================================
// SECTION 3: Results & Analysis (Slides 7–9)
// ===========================================================================
pres.addSection({ title: "Results & Analysis" });

// ---------------------------------------------------------------------------
// SLIDE 7 — Results: Horizontal MAE Bar Chart + Covariate Gain (~1:15)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Results & Analysis" });
  s.addText("MAIN TEST RESULTS  ·  183 DAYS (4,392 H)", { placeholder: "kicker" });
  s.addText("Results: −40% Error With Covariates", { placeholder: "title" });

  // Main left visual: Large native horizontal bar chart of MAE (EUR/MWh)
  // Order in bar chart: index 0 renders at bottom, index 7 at top.
  const chartX = M;
  const chartY = 1.48;
  const chartW = 8.35;
  const chartH = 4.92;

  s.addChart(
    pres.ChartType.bar,
    [
      {
        name: "MAE (€/MWh)",
        labels: [
          "Timestral + cov.",
          "TimesFM 3 + cov.",
          "SARIMAX",
          "Timestral",
          "TimesFM 3",
          "SARIMA",
          "Naive D−1",
          "Naive D−7",
        ],
        values: [13.0, 14.4, 17.9, 22.8, 24.3, 29.4, 33.0, 41.7],
      },
    ],
    {
      x: chartX,
      y: chartY,
      w: chartW,
      h: chartH,
      barDir: "bar",
      barGapWidthPct: 38,
      showTitle: true,
      title: "Main Test MAE (€/MWh) — lower is better",
      titleFontFace: "+mj-lt",
      titleFontSize: 15,
      titleColor: C.text1,
      showLegend: false,
      chartColors: [
        THEME.colors.accent1, // Timestral + cov.
        THEME.colors.accent2, // TimesFM 3 + cov.
        THEME.colors.accent3, // SARIMAX
        THEME.colors.dk2,     // Timestral
        THEME.colors.dk2,     // TimesFM 3
        THEME.colors.dk2,     // SARIMA
        THEME.colors.accent6, // Naive D-1
        THEME.colors.accent6, // Naive D-7
      ],
      showValue: true,
      dataLabelPosition: "outEnd",
      dataLabelFontFace: "+mn-lt",
      dataLabelFontSize: 12.5,
      dataLabelColor: C.text1,
      dataLabelFormatCode: "0.0",
      catAxisLabelFontFace: "+mn-lt",
      catAxisLabelFontSize: 13,
      catAxisLabelColor: C.text1,
      catGridLine: { style: "none" },
      valAxisHidden: true,
      valAxisMinVal: 0,
      valAxisMaxVal: 48,
      valGridLine: { color: THEME.colors.lt2, size: 0.75 },
      objectName: "results_mae_chart",
    }
  );

  // Percentage covariate-gain badges aligned at the end of the 3 "+ cov." bars
  // (Exact coordinates tuned & verified against rendered chart geometry)
  const gainBadges = [
    { label: "−39%", x: 5.1, y: 4.83 },  // SARIMAX (17.9)
    { label: "−40%", x: 4.62, y: 5.36 }, // TimesFM 3 + cov. (14.4)
    { label: "−43%", x: 4.42, y: 5.89 }, // Timestral + cov. (13.0)
  ];
  gainBadges.forEach((gb, i) => {
    addBadge(s, gb.x, gb.y, 0.74, 0.3, gb.label, C.accent4, C.background1, `gain_badge_${i}`, 11.5);
  });

  // Compact 1-line footnote under chart
  s.addText("Reference naive: 35.0 €/MWh  ·  Green badges = MAE reduction vs same model without covariates", {
    x: M,
    y: 6.48,
    w: chartW,
    h: 0.32,
    fontSize: 11.5,
    color: C.accent6,
    margin: 0,
    isTextBox: true,
  });

  // Right column: 3 crisp stacked insight stat cards
  const RX = 9.25;
  const RW = W - M - RX; // 3.48"
  const insightCards = [
    { val: "13.0 €/MWh", head: "Best Model", sub: "Timestral + cov. (−63% vs naive)", col: C.accent1 },
    { val: "−39 to −43%", head: "Covariate Gain", sub: "Consistent drop in every family", col: C.accent4 },
    { val: "17.9 < 22.8", head: "Features > Model", sub: "SARIMAX beats univariate TSFMs", col: C.accent3 },
  ];
  insightCards.forEach((ic, i) => {
    const iy = 1.56 + i * 1.72;
    s.addShape(pres.ShapeType.roundRect, {
      x: RX,
      y: iy,
      w: RW,
      h: 1.48,
      rectRadius: 0.08,
      fill: { color: C.background2 },
      line: { type: "none" },
      objectName: `res_insight_${i}`,
    });
    s.addText(ic.val, {
      x: RX + 0.22,
      y: iy + 0.16,
      w: RW - 0.44,
      h: 0.48,
      fontSize: 24,
      bold: true,
      color: ic.col,
      margin: 0,
      isTextBox: true,
    });
    s.addText(ic.head, {
      x: RX + 0.22,
      y: iy + 0.68,
      w: RW - 0.44,
      h: 0.3,
      fontSize: 15,
      bold: true,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });
    s.addText(ic.sub, {
      x: RX + 0.22,
      y: iy + 1.0,
      w: RW - 0.44,
      h: 0.34,
      fontSize: 13.5,
      color: C.accent6,
      margin: 0,
      isTextBox: true,
    });
  });

  s.addNotes(
    "~1:15. Here is the main test MAE across all 8 models over 183 days (4,392 hours). First, every model with covariates beats every model without: adding the 4 forecasts cuts MAE by 39% for SARIMA to SARIMAX, 40% for TimesFM 3, and 43% for Timestral. Second, with the same covariates, zero-shot foundation models beat SARIMAX by 19–27%, with Timestral + cov. winning at 13.0 EUR/MWh and TimesFM 3 + cov. close behind at 14.4. Third, notice that SARIMAX (17.9) beats both univariate foundation models (22.8 and 24.3): good covariates matter even more than switching model family."
  );
}

// ---------------------------------------------------------------------------
// SLIDE 8 — Failure Case: the models know the sign, not the depth (~0:55)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CONTENT_LIGHT", sectionTitle: "Results & Analysis" });
  s.addText("FAILURE CASE", { placeholder: "kicker" });
  s.addText("The Models Know the Sign, Not the Depth", { placeholder: "title" });

  // Top visual: analysis_worst_day.png (ratio = 3.571 -> w=12.13, h=3.40)
  s.addImage({
    path: path.join(FIG, "analysis_worst_day.png"),
    x: M,
    y: 1.5,
    w: CW,
    h: 3.4,
    altText: "Forecasts vs actual prices on Friday 1 May 2026 across Classical, TimesFM 3 and Timestral",
    objectName: "fig_worst_day",
  });

  // Bottom 3 clean callouts (big metric + 1 crisp 14.5pt line each)
  const dGap = 0.36;
  const dw = (CW - 2 * dGap) / 3;
  const dy = 5.2;
  const dh = 1.52;

  const diagnostics = [
    {
      stat: "−499 €/MWh",
      sub: "1 May (holiday): hit market floor",
      col: C.accent5,
    },
    {
      stat: "−41 to −102",
      sub: "Right sign, ~400 € too shallow",
      col: C.accent2,
    },
    {
      stat: "Missing Drivers",
      sub: "Grid flexibility, exports & gas/CO₂",
      col: C.text2,
    },
  ];

  diagnostics.forEach((d, i) => {
    const x = M + i * (dw + dGap);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: dy,
      w: dw,
      h: dh,
      rectRadius: 0.08,
      fill: { color: C.background2 },
      line: { type: "none" },
      objectName: `fail_card_${i}`,
    });
    s.addText(d.stat, {
      x: x + 0.24,
      y: dy + 0.22,
      w: dw - 0.48,
      h: 0.52,
      fontSize: 25,
      bold: true,
      color: d.col,
      margin: 0,
      isTextBox: true,
    });
    s.addText(d.sub, {
      x: x + 0.24,
      y: dy + 0.84,
      w: dw - 0.48,
      h: 0.48,
      fontSize: 15,
      color: C.text1,
      margin: 0,
      isTextBox: true,
    });
  });

  s.addNotes(
    "~0:55. Let's inspect the worst day of our best model: Friday 1 May 2026 (Labour Day). Under holiday low demand and strong wind and solar, prices crashed to -499 EUR/MWh at 13:00 — almost the -500 market floor. All three '+ cov.' models correctly predicted negative midday prices — so they know the sign — but stopped between -41 and -102 EUR/MWh, missing 400 EUR/MWh of depth. The exact same thing happens on upward spikes like +697 EUR/MWh on 14 September. Depth depends on system flexibility, exports, storage, and gas/CO2 prices — information missing from our covariates."
  );
}

// ---------------------------------------------------------------------------
// SLIDE 9 — Conclusion (~0:45)
// ---------------------------------------------------------------------------
{
  const s = pres.addSlide({ masterName: "CLOSING_DARK", sectionTitle: "Results & Analysis" });
  s.addText("CONCLUSION", { placeholder: "kicker" });
  s.addText("Key Takeaways", { placeholder: "title" });

  // 3 airy dark hero takeaway cards (big number + crisp headline + 1 short line)
  const kGap = 0.36;
  const kw = (CW - 2 * kGap) / 3;
  const ky = 1.68;
  const kh = 3.05;

  const takeaways = [
    {
      big: "−40%",
      title: "Covariates First",
      body: "Biggest lever in every family.\nSARIMAX beats univariate TSFMs.",
      col: C.accent2,
    },
    {
      big: "13.0 €/MWh",
      title: "Zero-Shot TSFMs Win",
      body: "Timestral + cov. (−27% vs SARIMAX).\nNo contamination signal.",
      col: C.accent4,
    },
    {
      big: "Extremes",
      title: "Sign Without Depth",
      body: "Missing gas/CO₂ prices &\ngrid flexibility cap accuracy.",
      col: C.accent5,
    },
  ];

  takeaways.forEach((tk, i) => {
    const x = M + i * (kw + kGap);
    s.addShape(pres.ShapeType.roundRect, {
      x,
      y: ky,
      w: kw,
      h: kh,
      rectRadius: 0.1,
      fill: { color: C.text2 },
      line: { type: "none" },
      objectName: `concl_card_${i}`,
    });
    s.addText(tk.big, {
      x: x + 0.28,
      y: ky + 0.3,
      w: kw - 0.56,
      h: 0.72,
      fontSize: 38,
      bold: true,
      color: tk.col,
      margin: 0,
      isTextBox: true,
    });
    s.addText(tk.title, {
      x: x + 0.28,
      y: ky + 1.18,
      w: kw - 0.56,
      h: 0.42,
      fontSize: 20,
      bold: true,
      color: C.background1,
      margin: 0,
      isTextBox: true,
    });
    s.addText(tk.body, {
      x: x + 0.28,
      y: ky + 1.72,
      w: kw - 0.56,
      h: 1.05,
      fontSize: 15.5,
      color: C.background2,
      margin: 0,
      isTextBox: true,
    });
  });

  // Compact single-row Limits & Outlook strip
  s.addShape(pres.ShapeType.roundRect, {
    x: M,
    y: 5.08,
    w: CW,
    h: 0.92,
    rectRadius: 0.08,
    fill: { color: C.text2 },
    line: { color: C.accent6, width: 0.75 },
    objectName: "concl_footer_strip",
  });
  s.addText(
    [
      { text: "Limits:  ", options: { bold: true, color: C.accent2 } },
      { text: "18:00 wind/solar release  ·  hourly avg vs 15-min  ·  no gas/CO₂", options: { color: C.background2, breakLine: true } },
      { text: "Next:   ", options: { bold: true, color: C.accent4 } },
      { text: "fuel & CO₂ covariates  ·  GARCH volatility modeling", options: { color: C.background2 } },
    ],
    {
      x: M + 0.28,
      y: 5.14,
      w: CW - 0.56,
      h: 0.8,
      fontSize: 14.5,
      valign: "middle",
      margin: 0,
      isTextBox: true,
    }
  );

  // Closing prompt
  s.addText("Thank you — Questions?", {
    x: M,
    y: 6.26,
    w: CW,
    h: 0.52,
    fontSize: 24,
    bold: true,
    color: C.background1,
    align: "center",
    valign: "middle",
    margin: 0,
    isTextBox: true,
    objectName: "thank_you",
  });

  s.addNotes(
    "~0:45. Three takeaways to close. First, covariates are the #1 driver, cutting MAE by ~40% in every family — giving covariates to SARIMA even beats univariate foundation models. Second, zero-shot foundation models win given the same covariates, with Timestral + cov. reaching 13.0 EUR/MWh and no contamination signal on our post-release control period. Third, extreme prices remain the main bottleneck because fuel/CO2 prices and grid flexibility are missing — natural next steps alongside GARCH volatility modeling from later in the course. Note also the main protocol limits: wind/solar forecasts can legally publish up to 18:00, and we average quarter-hours to hours. Thank you — happy to take questions!"
  );
}

// ---------------------------------------------------------------------------
// 3. Write PPTX & Apply Theme
// ---------------------------------------------------------------------------
(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log(`Built and themed ${path.relative(ROOT, OUT)} (9 slides).`);
})();
