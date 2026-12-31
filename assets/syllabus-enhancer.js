/**
 * syllabus-enhancer.js
 * Shared RPS + Bootcamp curriculum enhancer for Modul 01–05:
 * - Injects Target & Capaian Praktik card, compact Visual Mental Model card, and Kesalahan Umum vs Cara Benar card
 * - Merges extra real-world & debugging lab presets + extra analytical quiz questions
 * - Upgrades the Challenge Strip into 3-tier practice: Level 1 (Dasar), Level 2 (Menengah), Level 3 (Proyek Mini)
 *   with starter workspace hooks (onLevelChange) and clean "Petunjuk:" labeling.
 */

function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function injectEnhancerStyles() {
  if (typeof document === "undefined" || document.getElementById("syllabus-enhancer-css")) return;
  const style = document.createElement("style");
  style.id = "syllabus-enhancer-css";
  style.textContent = `
    .rps-target-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-left: 4px solid var(--accent);
      border-radius: var(--radius-md, 12px);
      padding: 16px 20px;
      box-shadow: var(--shadow-sm);
    }
    .rps-target-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 10px;
    }
    .rps-target-kicker {
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--accent);
    }
    .rps-meta-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .rps-pill {
      font-size: 11.5px;
      font-weight: 600;
      padding: 2px 9px;
      border-radius: 999px;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      color: var(--text-muted);
    }
    .rps-outcomes {
      margin: 0;
      padding-left: 18px;
      display: grid;
      gap: 4px;
      font-size: 14px;
    }
    .rps-outcomes li { margin: 0; color: var(--text); }

    /* Compact Visual Mental Model Card */
    .mental-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md, 12px);
      padding: 16px 20px;
      box-shadow: var(--shadow-sm);
    }
    .mental-card h2 {
      margin: 0 0 6px;
      font-size: 16.5px;
      line-height: 1.35;
    }
    .mental-lead {
      margin: 0 0 12px;
      font-size: 13.5px;
      color: var(--text-muted);
    }
    .flow-strip {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .flow-step {
      flex: 1 1 150px;
      background: var(--surface-subtle);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm, 8px);
      padding: 10px 12px;
    }
    .flow-step strong {
      display: block;
      font-size: 12.5px;
      color: var(--accent);
      font-family: var(--font-mono);
      margin-bottom: 3px;
    }
    .flow-step span {
      display: block;
      font-size: 12.5px;
      color: var(--text-muted);
      line-height: 1.4;
    }
    .flow-arr {
      font-weight: 800;
      color: var(--accent);
      font-size: 16px;
      user-select: none;
    }
    .micro-table-wrap { overflow-x: auto; }
    .micro-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    .micro-table th, .micro-table td {
      text-align: left;
      padding: 8px 10px;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }
    .micro-table th {
      background: var(--surface-subtle);
      font-size: 11.5px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-muted);
    }
    .micro-table code {
      font-family: var(--font-mono);
      font-size: 12px;
      background: var(--surface-subtle);
      padding: 1px 5px;
      border-radius: 4px;
    }

    .pitfall-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-md, 12px);
      padding: 18px 20px;
      box-shadow: var(--shadow-sm);
    }
    .pitfall-card h2 {
      margin: 0 0 6px;
      font-size: 17px;
      line-height: 1.35;
    }
    .pitfall-lead {
      margin: 0 0 12px;
      font-size: 13.5px;
      color: var(--text-muted);
    }
    .pitfall-list { display: grid; gap: 12px; }
    .pitfall-item {
      border: 1px solid var(--border);
      border-radius: var(--radius-sm, 8px);
      overflow: hidden;
      background: var(--surface-subtle);
    }
    .pitfall-title {
      padding: 8px 12px;
      font-size: 13px;
      font-weight: 700;
      border-bottom: 1px solid var(--border);
      background: var(--surface);
    }
    .pitfall-cols {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: 1px;
      background: var(--border);
    }
    .pitfall-col {
      background: var(--surface-subtle);
      padding: 10px 12px;
      font-size: 12.5px;
    }
    .pitfall-badge {
      display: inline-block;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      padding: 1px 7px;
      border-radius: 999px;
      margin-bottom: 6px;
    }
    .pitfall-badge.bad { background: var(--danger-soft); color: var(--danger); }
    .pitfall-badge.good { background: var(--success-soft); color: var(--success); }
    .pitfall-code {
      margin: 0 0 6px;
      padding: 8px 10px;
      border-radius: 6px;
      background: var(--surface-code);
      color: var(--text-code);
      font-family: var(--font-mono);
      font-size: 12px;
      line-height: 1.5;
      overflow-x: auto;
      white-space: pre;
    }
    .pitfall-note {
      margin: 0;
      color: var(--text-muted);
      font-size: 12.5px;
      line-height: 1.45;
    }

    /* Tiered Challenge Switcher */
    .tier-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin: 8px 0 10px;
    }
    .tier-btn {
      border: 1px solid var(--border-strong);
      background: var(--surface);
      color: var(--text-muted);
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.14s ease, border-color 0.14s ease, color 0.14s ease;
    }
    .tier-btn:hover { border-color: var(--accent); color: var(--text); }
    .tier-btn.active {
      background: var(--accent);
      border-color: var(--accent);
      color: var(--accent-ink);
    }
    .tier-notice {
      margin: 6px 0 0;
      font-size: 12px;
      color: var(--accent);
      font-weight: 600;
      display: none;
    }
    .tier-notice.show { display: block; }
  `;
  document.head.appendChild(style);
}

function buildTargetHtml(extra, levelCount, quizCount) {
  if (!extra || !extra.outcomes || extra.outcomes.length === 0) return "";
  const pills = [
    extra.duration ? `<span class="rps-pill">Estimasi ${escapeHtml(extra.duration)}</span>` : "",
    extra.focus ? `<span class="rps-pill">Fokus: ${escapeHtml(extra.focus)}</span>` : "",
    `<span class="rps-pill">${levelCount} Level Latihan · ${quizCount} Soal Evaluasi</span>`
  ].filter(Boolean).join("");

  return `
    <article class="rps-target-card" aria-label="Target Praktik Bab">
      <div class="rps-target-head">
        <span class="rps-target-kicker">Target &amp; Capaian Praktik Bab Ini</span>
        <div class="rps-meta-pills">${pills}</div>
      </div>
      <ul class="rps-outcomes">
        ${extra.outcomes.map((o) => `<li>${o}</li>`).join("")}
      </ul>
    </article>
  `;
}

function buildPitfallsHtml(extra) {
  if (!extra || !extra.pitfalls || extra.pitfalls.length === 0) return "";
  return `
    <article class="pitfall-card" aria-label="Kesalahan Umum dan Cara Benar">
      <h2>Kesalahan Umum di Lapangan &amp; Cara Menghindarinya</h2>
      <p class="pitfall-lead">Kenali pola bug yang paling sering dialami pemula pada topik ini agar lebih cepat melakukan debugging.</p>
      <div class="pitfall-list">
        ${extra.pitfalls.map((p) => `
          <div class="pitfall-item">
            <div class="pitfall-title">${escapeHtml(p.title)}</div>
            <div class="pitfall-cols">
              <div class="pitfall-col">
                <span class="pitfall-badge bad">Kurang Tepat / Bug</span>
                <pre class="pitfall-code">${escapeHtml(p.wrong)}</pre>
                <p class="pitfall-note">${escapeHtml(p.whyWrong)}</p>
              </div>
              <div class="pitfall-col">
                <span class="pitfall-badge good">Praktik Benar</span>
                <pre class="pitfall-code">${escapeHtml(p.right)}</pre>
                <p class="pitfall-note">${escapeHtml(p.whyRight)}</p>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

/**
 * Mutates CHAPTERS in-place with RPS target cards, optional visual mental-model cards,
 * pitfall cards, extra studio presets, 3-level tiered challenges, and extra quiz questions.
 */
export function applySyllabusEnrichment(chapters, extraByChapterId, kind) {
  for (const ch of chapters) {
    const extra = extraByChapterId[ch.id];
    if (!extra) continue;

    if (Array.isArray(extra.presets) && extra.presets.length > 0) {
      ch.presets = [...(ch.presets || []), ...extra.presets];
    }

    const baseLevel = {
      level: 1,
      badge: "Level 1 · Dasar",
      prompt: ch.challenge,
      hint: ch.hint,
      solution: ch.solution,
      solutionHtml: ch.solutionHtml,
      solutionCss: ch.solutionCss,
      solutionJs: ch.solutionJs,
      solutionCode: ch.solutionCode,
      solutionFiles: ch.solutionFiles ? { ...ch.solutionFiles } : undefined,
      starterHtml: ch.starterHtml,
      starterCss: ch.starterCss,
      starterJs: ch.starterJs,
      starterFiles: ch.starterFiles ? { ...ch.starterFiles } : undefined
    };

    const extraLevels = (extra.challenges || []).map((c, idx) => ({
      level: idx + 2,
      badge: c.badge || (idx === 0 ? "Level 2 · Menengah" : "Level 3 · Proyek Mini"),
      prompt: c.prompt,
      hint: c.hint,
      solution: c.solution,
      solutionHtml: c.solutionHtml,
      solutionCss: c.solutionCss,
      solutionJs: c.solutionJs,
      solutionCode: c.solutionCode,
      solutionFiles: c.solutionFiles ? { ...c.solutionFiles } : undefined,
      starterHtml: c.starterHtml,
      starterCss: c.starterCss,
      starterJs: c.starterJs,
      starterFiles: c.starterFiles ? { ...c.starterFiles } : undefined
    }));

    ch.tieredChallenges = [baseLevel, ...extraLevels];

    if (Array.isArray(extra.quiz) && extra.quiz.length > 0) {
      const normalizedQuiz = extra.quiz.map((q) => {
        const text = q.explanation ?? q.explain ?? "";
        if (kind === "python") {
          return { q: q.q, options: q.options, answer: q.answer, explanation: text };
        }
        return { q: q.q, options: q.options, answer: q.answer, explain: text };
      });
      ch.quiz = [...(ch.quiz || []), ...normalizedQuiz];
    }

    const targetHtml = buildTargetHtml(extra, ch.tieredChallenges.length, (ch.quiz || []).length);
    const mentalHtml = extra.mentalHtml || "";
    const pitfallsHtml = buildPitfallsHtml(extra);
    ch.materialHtml = `${targetHtml}\n${ch.materialHtml}\n${mentalHtml}\n${pitfallsHtml}`;
  }
}

/**
 * Mounts the 3-level challenge switcher into the existing challenge container.
 * Optional `onLevelChange(levelObj, ch, isUserClick)` lets modules auto-load
 * starter workspace files/HTML for Level 2/3 without revealing the solution!
 */
export function createTieredChallengeController({
  challengeTextEl,
  hintBoxEl,
  btnToggleHintEl,
  allowHtmlPrompt = true,
  onLevelChange = null
}) {
  injectEnhancerStyles();

  let tierBar = document.getElementById("challengeTierBar");
  if (!tierBar && challengeTextEl && challengeTextEl.parentNode) {
    tierBar = document.createElement("div");
    tierBar.id = "challengeTierBar";
    tierBar.className = "tier-bar";
    tierBar.setAttribute("role", "tablist");
    tierBar.setAttribute("aria-label", "Pilih tingkat latihan");
    challengeTextEl.parentNode.insertBefore(tierBar, challengeTextEl);
  }

  let tierNotice = document.getElementById("challengeTierNotice");
  if (!tierNotice && challengeTextEl && challengeTextEl.parentNode) {
    tierNotice = document.createElement("p");
    tierNotice.id = "challengeTierNotice";
    tierNotice.className = "tier-notice";
    challengeTextEl.insertAdjacentElement("afterend", tierNotice);
  }

  let activeChapter = null;
  let activeLevelIdx = 0;

  function setNotice(msg) {
    if (!tierNotice) return;
    if (msg) {
      tierNotice.textContent = msg;
      tierNotice.classList.add("show");
    } else {
      tierNotice.textContent = "";
      tierNotice.classList.remove("show");
    }
  }

  function applyLevel(idx, isUserClick = false) {
    if (!activeChapter || !Array.isArray(activeChapter.tieredChallenges)) return;
    const levels = activeChapter.tieredChallenges;
    activeLevelIdx = Math.max(0, Math.min(levels.length - 1, idx));
    const cur = levels[activeLevelIdx];

    if (allowHtmlPrompt) {
      challengeTextEl.innerHTML = cur.prompt;
      hintBoxEl.innerHTML = `<strong>Petunjuk:</strong> ${cur.hint}`;
    } else {
      challengeTextEl.textContent = cur.prompt;
      hintBoxEl.textContent = `Petunjuk: ${cur.hint}`;
    }

    hintBoxEl.classList.remove("open");
    if (btnToggleHintEl) btnToggleHintEl.textContent = "Lihat Petunjuk";
    setNotice("");

    // Sync active level's solution onto the chapter object so existing btnLoadSolution works seamlessly
    if (cur.solution !== undefined) activeChapter.solution = cur.solution;
    if (cur.solutionHtml !== undefined) activeChapter.solutionHtml = cur.solutionHtml;
    if (cur.solutionCss !== undefined) activeChapter.solutionCss = cur.solutionCss;
    if (cur.solutionJs !== undefined) activeChapter.solutionJs = cur.solutionJs;
    if (cur.solutionCode !== undefined) activeChapter.solutionCode = cur.solutionCode;
    if (cur.solutionFiles !== undefined) activeChapter.solutionFiles = { ...cur.solutionFiles };

    if (tierBar) {
      tierBar.querySelectorAll(".tier-btn").forEach((btn, i) => {
        const isOn = i === activeLevelIdx;
        btn.classList.toggle("active", isOn);
        btn.setAttribute("aria-selected", isOn ? "true" : "false");
      });
    }

    if (typeof onLevelChange === "function") {
      const noticeMsg = onLevelChange(cur, activeChapter, isUserClick);
      if (noticeMsg) setNotice(noticeMsg);
    }
  }

  function syncChapter(ch) {
    activeChapter = ch;
    if (!tierBar) return;
    const levels = ch && Array.isArray(ch.tieredChallenges) ? ch.tieredChallenges : [];
    if (levels.length <= 1) {
      tierBar.style.display = "none";
      setNotice("");
      return;
    }
    tierBar.style.display = "flex";
    tierBar.innerHTML = levels.map((lvl, i) => `
      <button type="button" class="tier-btn ${i === 0 ? "active" : ""}" data-tier="${i}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">${escapeHtml(lvl.badge)}</button>
    `).join("");

    tierBar.querySelectorAll(".tier-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLevel(Number(btn.dataset.tier), true));
    });

    applyLevel(0, false);
  }

  return { syncChapter, applyLevel, setNotice };
}
