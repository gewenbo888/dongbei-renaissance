// ===== Dongbei Renaissance — interactions =====
(() => {
  const html = document.documentElement;

  const setLang = (lang) => {
    html.setAttribute("data-lang", lang);
    document.querySelectorAll(".lang-toggle button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    try { localStorage.setItem("dr-lang", lang); } catch(_) {}
  };
  document.querySelectorAll(".lang-toggle button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  try { const s = localStorage.getItem("dr-lang"); if (s) setLang(s); } catch(_) {}

  const setTheme = (t) => {
    html.setAttribute("data-theme", t);
    document.querySelectorAll(".theme-toggle button").forEach(b => b.classList.toggle("active", b.dataset.themeSet === t));
    try { localStorage.setItem("dr-theme", t); } catch(_) {}
  };
  document.querySelectorAll(".theme-toggle button").forEach(b => b.addEventListener("click", () => setTheme(b.dataset.themeSet)));
  try { const s = localStorage.getItem("dr-theme"); if (s) setTheme(s); } catch(_) {}

  // ===== Map =====
  const mapEl = document.getElementById("dongbei-map");
  if (mapEl && window.CITIES) {
    const W = 600, H = 520;
    const tlabel = (en, zh, attrs) => `<text ${attrs} lang="en">${en}</text><text ${attrs} lang="zh">${zh}</text>`;

    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">`;

    // Stylised Northeast outline (Liaoning + Jilin + Heilongjiang + part of Inner Mongolia)
    // A rough hand-shaped silhouette
    svg += `<path d="M 100 470 Q 130 460 165 460 Q 190 425 215 425 Q 240 405 275 410 Q 320 405 360 405 Q 380 380 395 365 Q 410 340 405 320 Q 410 290 395 270 Q 410 250 425 235 Q 460 220 480 195 Q 530 165 560 130 Q 590 90 575 65 Q 530 55 490 60 Q 440 65 390 75 Q 360 85 340 90 Q 320 95 300 90 Q 280 75 260 80 Q 235 95 215 100 Q 195 120 180 140 Q 160 165 145 195 Q 125 230 115 260 Q 100 295 90 330 Q 85 370 90 410 Q 92 445 100 470 Z"
      fill="var(--bg-3)" stroke="var(--ink-soft)" stroke-width="1.4" opacity="0.8"/>`;

    // Russia border hint
    svg += `<text x="500" y="50" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--frost)" letter-spacing="2">RUSSIA / 俄</text>`;
    // Korea hint
    svg += `<text x="320" y="495" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--frost)" letter-spacing="2">DPRK / 朝</text>`;
    // Inner Mongolia hint
    svg += `<text x="60" y="280" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--frost)" letter-spacing="1">INNER MONGOLIA</text>`;
    // Sea hint
    svg += `<text x="160" y="475" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--frost)" letter-spacing="2">渤海 BOHAI</text>`;

    // Provincial boundaries (approximate)
    svg += `<path d="M 110 380 Q 195 370 270 365 Q 320 360 380 360" fill="none" stroke="var(--line-2)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/>`;
    svg += `<path d="M 230 305 Q 305 295 380 295 Q 405 290 415 285" fill="none" stroke="var(--line-2)" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.7"/>`;

    // Provincial labels
    svg += tlabel("LIAONING 辽宁", "辽宁", `x="200" y="430" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--ink-soft)" letter-spacing="2"`);
    svg += tlabel("JILIN 吉林", "吉林", `x="280" y="335" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--ink-soft)" letter-spacing="2"`);
    svg += tlabel("HEILONGJIANG 黑龙江", "黑龙江", `x="365" y="180" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--ink-soft)" letter-spacing="2"`);

    // Trans-Siberian / CER lines (illustrative)
    svg += `<path d="M 555 90 Q 460 130 360 200 Q 305 270 250 360 Q 230 410 230 410" fill="none" stroke="var(--furnace)" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.7">
      <animate attributeName="stroke-dashoffset" from="0" to="-30" dur="3s" repeatCount="indefinite"/>
    </path>`;
    svg += `<text x="395" y="175" font-family="JetBrains Mono, monospace" font-size="10" fill="var(--furnace)" font-style="italic">CER / 中东铁路</text>`;

    // Cities
    window.CITIES.forEach(c => {
      svg += `<g>`;
      svg += `<circle cx="${c.x}" cy="${c.y}" r="5.5" fill="${c.color}" stroke="var(--ink)" stroke-width="1.5"/>`;
      svg += tlabel(c.en, c.zh, `x="${c.x + 9}" y="${c.y + 4}" font-family="Space Grotesk, sans-serif" font-size="11" fill="var(--ink)" font-weight="600"`);
      svg += `</g>`;
    });

    // Compass
    svg += `<g transform="translate(540, 480)">
      <circle r="22" fill="none" stroke="var(--ink-soft)" stroke-width="1"/>
      <path d="M 0 -22 L 4 0 L 0 22 L -4 0 Z" fill="var(--ink)"/>
      ${tlabel("N", "北", `x="0" y="-28" text-anchor="middle" font-family="Space Grotesk, sans-serif" font-size="12" fill="var(--ink-soft)" font-style="italic"`)}
    </g>`;

    svg += `</svg>`;
    mapEl.innerHTML = svg;
  }

  // ===== Timeline =====
  const tlEl = document.getElementById("history-timeline");
  if (tlEl && window.HISTORY) {
    tlEl.innerHTML = window.HISTORY.map(h => `
      <div class="timeline-row${h.id === "renaissance" ? " peak" : ""}">
        <div class="tl-head">
          <h4><span lang="en">${h.en}</span><span lang="zh" class="zh">${h.zh}</span></h4>
        </div>
        <div class="tl-body">
          <p lang="en">${h.en_desc}</p>
          <p lang="zh">${h.zh_desc}</p>
        </div>
      </div>
    `).join("");
  }

  // ===== Card grid render helper =====
  const renderCards = (id, dataset, classes = []) => {
    const el = document.getElementById(id);
    if (!el || !dataset) return;
    el.innerHTML = dataset.map((d, i) => {
      const cls = classes[i % classes.length] || "frost";
      return `<div class="card ${cls}">
        <div class="meta">▸ ${id.replace(/-grid$/, '')}</div>
        <h3><span lang="en">${d.en}</span><span lang="zh" class="zh">${d.zh}</span></h3>
        <p lang="en">${d.en_desc}</p>
        <p lang="zh">${d.zh_desc}</p>
      </div>`;
    }).join("");
  };

  renderCards("danwei-grid",       window.DANWEI,       ["soviet","furnace","steel","frost","rust","pine"]);
  renderCards("humor-grid",        window.HUMOR,        ["furnace","frost","soviet","pine","rust","steel"]);
  renderCards("cold-grid",         window.COLD,         ["frost","steel","furnace","frost"]);
  renderCards("renaissance-grid",  window.RENAISSANCE,  ["furnace","frost","soviet","pine","rust","steel"]);
  renderCards("internet-grid",     window.INTERNET,     ["furnace","frost","soviet","pine"]);
  renderCards("future-grid",       window.FUTURE,       ["pine","frost","steel","furnace","rust"]);

  // ===== Contrast table =====
  const cBody = document.getElementById("contrast-body");
  if (cBody && window.CONTRAST) {
    cBody.innerHTML = window.CONTRAST.map(c => `
      <tr>
        <td><span lang="en">${c.en_axis}</span><span lang="zh">${c.zh_axis}</span></td>
        <td><span lang="en">${c.en_a}</span><span lang="zh">${c.zh_a}</span></td>
        <td><span lang="en">${c.en_b}</span><span lang="zh">${c.zh_b}</span></td>
      </tr>
    `).join("");
  }

  // ===== Simulator =====
  // Inputs: migration, industrialization, climate (cold), decline, internet, memory
  // Outputs: cultural distinctness, expressiveness, resilience, fragility
  const sim = document.getElementById("simulator");
  if (sim) {
    const ctrls = {
      migration:  document.getElementById("ctrl-migration"),
      industry:   document.getElementById("ctrl-industry"),
      climate:    document.getElementById("ctrl-climate"),
      decline:    document.getElementById("ctrl-decline"),
      internet:   document.getElementById("ctrl-internet"),
      memory:     document.getElementById("ctrl-memory"),
    };
    const update = () => {
      const v = Object.fromEntries(Object.entries(ctrls).map(([k,c]) => [k, parseFloat(c.value)/100]));
      Object.keys(ctrls).forEach(k => {
        const lbl = document.querySelector(`[data-val="${k}"]`);
        if (lbl) lbl.textContent = ctrls[k].value;
      });

      const distinctness = clamp01(0.3*v.migration + 0.25*v.industry + 0.2*v.climate + 0.15*v.memory + 0.1*v.decline - 0.05);
      const expressiveness = clamp01(0.3*v.internet + 0.25*v.decline + 0.2*v.climate + 0.15*v.memory + 0.1*v.industry - 0.05);
      const resilience = clamp01(0.35*v.memory + 0.25*v.climate + 0.2*v.migration + 0.2*(1 - v.decline*0.5) - 0.1);
      const fragility = clamp01(0.35*v.decline + 0.25*(1 - v.internet) + 0.2*(1 - v.memory) + 0.2*(1 - v.migration*0.5));

      const set = (id, val) => {
        const fill = document.querySelector(`[data-meter="${id}"] .bar-fill`);
        const num  = document.querySelector(`[data-meter="${id}"] .num`);
        if (fill) fill.style.width = (val*100).toFixed(0) + "%";
        if (num)  num.textContent  = (val*100).toFixed(0);
      };
      set("distinctness", distinctness);
      set("expressiveness", expressiveness);
      set("resilience", resilience);
      set("fragility", fragility);

      const summaryEn = document.getElementById("sim-summary-en");
      const summaryZh = document.getElementById("sim-summary-zh");
      let label_en, label_zh;
      if (distinctness > .7 && expressiveness > .7 && v.decline > .55 && v.internet > .55) {
        label_en = `Renaissance archetype — strong frontier substrate (${pct(v.migration)}), heavy industrial memory (${pct(v.industry)}), serious decline (${pct(v.decline)}), and an internet medium (${pct(v.internet)}) that lets the resulting voice travel. This is the actual configuration of post-2017 Northeast culture.`;
        label_zh = `文艺复兴原型——强边疆基底（${pct(v.migration)}）、深工业记忆（${pct(v.industry)}）、显著衰退（${pct(v.decline)}）、以及让所得之声得以远行的互联网媒介（${pct(v.internet)}）。这正是 2017 年后东北文化的实际构型。`;
      } else if (v.industry > .7 && v.decline < .35) {
        label_en = `Industrial-stable archetype — high industry, low decline. The danwei era at its 1970s peak: ordered, prideful, but with little incentive to develop a public expressive culture. Voice exists internally but does not export.`;
        label_zh = `工业—稳定型——高工业、低衰退。1970 年代鼎盛的单位时代：井然、自豪，但缺乏发展公共表现文化的动力。声存于内部，不出。`;
      } else if (v.industry < .3 && v.internet > .6) {
        label_en = `Coastal-platform archetype — low industrial substrate, high internet medium. Identity comes from market not memory. The voice is polished, professional, and far less emotionally direct than the Northeastern equivalent.`;
        label_zh = `沿海—平台型——工业基底低、互联网媒介高。身份来自市场而非记忆。声音抛光、职业化，情感远不及东北同侪那样直接。`;
      } else if (v.decline > .7 && v.memory < .3) {
        label_en = `Forgotten-decline scenario — heavy decline, low memory retention. This is the worst case: structural loss without a frame to make sense of it. Most regions in this configuration collapse into resignation rather than into Renaissance.`;
        label_zh = `被遗忘的衰退——深衰退、低记忆。这是最坏情形：结构性损失，无可解释之框。多数处于此配置的地区陷入消沉而非进入文艺复兴。`;
      } else if (v.climate > .7 && v.industry > .55 && v.memory > .55) {
        label_en = `Northern-canon trajectory — comparable to American Southern literature after 1940 or British post-industrial cinema after 1980. A regional voice cohering into a national canon over 30-50 years.`;
        label_zh = `北方经典轨迹——可比 1940 年后的美南文学、1980 年后的英国后工业电影。区域之声在 30—50 年间凝结为全国经典。`;
      } else {
        label_en = `Mixed profile — adjust the dials to land on a known regional configuration.`;
        label_zh = `混合画像——调节旋钮以落点于某一已知的区域构型。`;
      }
      if (summaryEn) summaryEn.textContent = label_en;
      if (summaryZh) summaryZh.textContent = label_zh;
    };
    Object.values(ctrls).forEach(c => c && c.addEventListener("input", update));
    update();
  }

  function clamp01(x){ return Math.max(0, Math.min(1, x)); }
  function pct(x){ return Math.round(x*100) + "%"; }
})();
