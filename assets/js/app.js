let lang = localStorage.getItem("mri-lang") || "en";
let mode = "view";
let studyId = "spider";
let seqId = "t2";
let compareId = "";
let plane = "sagittal";
let learnId = "machine";
let caseId = "back-pain";
let quizIndex = 0;
let quizOrder = [];
let simOn = false;
const PROGRESS_KEY = "mri-progress-v1";

function t(key) {
  const pack = I18N[lang] || I18N.en;
  return pack[key] != null ? pack[key] : (I18N.en[key] != null ? I18N.en[key] : key);
}
function tx(v) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[lang] || v.en || "";
}
function progress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || { answers: {} }; }
  catch (e) { return { answers: {} }; }
}
function saveProgress(p) { localStorage.setItem(PROGRESS_KEY, JSON.stringify(p)); }
function studyById(id) { return STUDIES.filter(function (s) { return s.id === id; })[0]; }
function seqById(study, id) {
  return study.sequences.filter(function (s) { return s.id === id; })[0] || study.sequences[0];
}
function caseById(id) { return CASES.filter(function (c) { return c.id === id; })[0]; }
function el(html) {
  const d = document.createElement("div");
  d.innerHTML = html;
  return d.firstElementChild;
}
function toast(msg) {
  const n = document.getElementById("toast");
  n.textContent = msg;
  n.hidden = false;
  clearTimeout(toast._t);
  toast._t = setTimeout(function () { n.hidden = true; }, 2400);
}

function applyChrome() {
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i]").forEach(function (node) {
    node.textContent = t(node.getAttribute("data-i"));
  });
  document.getElementById("btnLang").textContent = lang === "ar" ? "EN" : "ع";
  document.getElementById("btnProj").classList.toggle("on", document.documentElement.classList.contains("proj"));
  document.title = t("brand");
}

function signal(tissue, tr, te) {
  const a = tissue.pd * (1 - Math.exp(-tr / tissue.t1)) * Math.exp(-te / tissue.t2);
  return Math.max(0, Math.min(1, a));
}

function renderPhysics(host) {
  const tr = host.querySelector("#tr");
  const te = host.querySelector("#te");
  const bars = host.querySelector("#bars");
  const trOut = host.querySelector("#trOut");
  const teOut = host.querySelector("#teOut");
  function draw() {
    trOut.textContent = tr.value;
    teOut.textContent = te.value;
    bars.innerHTML = "";
    PHYSICS.tissues.forEach(function (tissue) {
      const s = signal(tissue, +tr.value, +te.value);
      const row = document.createElement("div");
      row.className = "barrow";
      const name = document.createElement("span");
      name.textContent = tx(tissue);
      const track = document.createElement("div");
      track.className = "track";
      const fill = document.createElement("div");
      fill.className = "fill";
      const g = Math.round(40 + s * 200);
      fill.style.width = Math.round(s * 100) + "%";
      fill.style.background = "rgb(" + g + "," + g + "," + g + ")";
      track.appendChild(fill);
      const num = document.createElement("span");
      num.textContent = s.toFixed(2);
      row.append(name, track, num);
      bars.appendChild(row);
    });
  }
  tr.addEventListener("input", draw);
  te.addEventListener("input", draw);
  host.querySelectorAll("[data-preset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const p = PHYSICS.presets.filter(function (x) { return x.id === btn.getAttribute("data-preset"); })[0];
      tr.value = p.tr;
      te.value = p.te;
      draw();
    });
  });
  draw();
}

function questionBlock(item, scope, q) {
  const wrap = document.createElement("div");
  wrap.className = "q";
  const b = document.createElement("b");
  b.textContent = tx(q.prompt);
  wrap.appendChild(b);
  const opts = document.createElement("div");
  opts.className = "opts";
  const saved = progress().answers[scope] && progress().answers[scope][q.id];
  q.options.forEach(function (opt, i) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt";
    btn.textContent = tx(opt);
    if (saved) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("good");
      else if (i === saved.choice) btn.classList.add("bad");
    }
    btn.addEventListener("click", function () {
      const p = progress();
      p.answers[scope] = p.answers[scope] || {};
      if (p.answers[scope][q.id]) return;
      p.answers[scope][q.id] = { choice: i, correct: i === q.answer };
      saveProgress(p);
      renderSide();
    });
    opts.appendChild(btn);
  });
  wrap.appendChild(opts);
  if (saved) {
    const why = document.createElement("p");
    why.className = "why note " + (saved.correct ? "ok" : "bad");
    why.textContent = (saved.correct ? t("correct") : t("notQuite")) + " — " + tx(q.why);
    wrap.appendChild(why);
  }
  return wrap;
}

function caseScore(c) {
  const a = progress().answers[c.id] || {};
  let correct = 0, answered = 0;
  c.questions.forEach(function (q) {
    if (!a[q.id]) return;
    answered++;
    if (a[q.id].correct) correct++;
  });
  return { correct: correct, answered: answered, total: c.questions.length };
}

function legendFor(study) {
  if (study.kind === "spine") {
    return [
      ["#e8c48c", lang === "ar" ? "فقرات" : "Vertebrae"],
      ["#50d2be", lang === "ar" ? "الكيس السحائي" : "Thecal sac"],
      ["#96beff", lang === "ar" ? "أقراص" : "Discs"],
      ["#ff5a50", "L4–L5"]
    ];
  }
  if (study.kind === "lesion") {
    return [["#ff4050", lang === "ar" ? "قناع الاحتشاء" : "Infarct mask"]];
  }
  return [];
}

function renderSide() {
  const side = document.getElementById("sidePane");
  side.innerHTML = "";
  const reading = mode === "learn" || mode === "credits" || mode === "progress";
  document.getElementById("app").classList.toggle("reading", reading);
  if (mode === "view") renderViewSide(side);
  else if (mode === "seq") renderSeqSide(side);
  else if (mode === "learn") renderLearn(side);
  else if (mode === "cases") renderCase(side, caseById(caseId), false);
  else if (mode === "quiz") renderQuiz(side);
  else if (mode === "progress") renderProgress(side);
  else if (mode === "credits") renderCredits(side);
  if (!reading) updateSimLayer();
  window.dispatchEvent(new Event("resize"));
}

function renderViewSide(side) {
  const study = studyById(studyId);
  const card = document.createElement("div");
  card.className = "card";
  const h = document.createElement("h2");
  h.textContent = tx(study.title);
  const p = document.createElement("p");
  p.textContent = tx(study.note);
  card.append(h, p);
  const leg = legendFor(study);
  if (leg.length && Viewer.overlay) {
    const title = document.createElement("div");
    title.className = "glab";
    title.textContent = t("legend");
    const box = document.createElement("div");
    box.className = "legend";
    leg.forEach(function (item) {
      const s = document.createElement("span");
      s.className = "swatch";
      s.innerHTML = '<i class="dot" style="background:' + item[0] + '"></i>' + item[1];
      box.appendChild(s);
    });
    card.append(title, box);
  }
  side.appendChild(card);
  const list = document.createElement("div");
  list.className = "card";
  const h3 = document.createElement("h3");
  h3.textContent = t("tabCases");
  list.appendChild(h3);
  appendCaseList(list, function (id) { openCase(id); }, caseId);
  side.appendChild(list);
}

function renderSeqSide(side) {
  const card = document.createElement("div");
  card.className = "card";
  const h = document.createElement("h2");
  h.textContent = t("physics");
  const p = document.createElement("p");
  p.className = "muted";
  p.textContent = tx(PHYSICS.blurb);
  const presets = document.createElement("div");
  presets.className = "presets";
  PHYSICS.presets.forEach(function (pr) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pbtn";
    b.setAttribute("data-preset", pr.id);
    b.textContent = t(pr.key);
    presets.appendChild(b);
  });
  const controls = document.createElement("div");
  controls.innerHTML =
    '<label class="slider"><span class="glab">' + t("tr") + '</span><input id="tr" type="range" min="200" max="6000" step="50" value="600"><output id="trOut">600</output></label>' +
    '<label class="slider"><span class="glab">' + t("te") + '</span><input id="te" type="range" min="8" max="200" step="2" value="12"><output id="teOut">12</output></label>' +
    '<div class="bars" id="bars"></div>';
  card.append(h, p, presets, controls);
  const extra = document.createElement("div");
  extra.className = "note";
  extra.textContent = lang === "ar"
    ? "فلير يلغي السائل ثم يقرأ كـ T2. ستير يلغي الدهن فيبقى السائل لامعًا. DWI عن حركة الماء: اللمعان مع ADC معتم يعني تقييدًا. افتح صور السكتة للمقارنة."
    : "FLAIR nulls CSF and then reads out like T2. STIR nulls fat so fluid stays bright. DWI is about water motion: bright with a dark ADC means restriction. Open the stroke images to compare.";
  const open = document.createElement("button");
  open.type = "button";
  open.className = "ab";
  open.textContent = t("openStudy");
  open.addEventListener("click", function () {
    studyId = "stroke"; seqId = "dwi"; compareId = "adc"; plane = "axial";
    mode = "view";
    setMode("view");
  });
  card.append(extra, open);
  side.appendChild(card);
  renderPhysics(card);
  const real = document.createElement("div");
  real.className = "card";
  real.innerHTML = "<h3>" + (lang === "ar" ? "على الصور الحقيقية" : "On the real images") + "</h3>";
  const ul = document.createElement("ul");
  [
    { en: "Brain T1: CSF dark, scalp fat bright, white matter slightly brighter than grey.", ar: "T1 الدماغ: السائل معتم، دهن الفروة لامع، البيضاء ألمع قليلًا من الرمادية." },
    { en: "Lumbar T2: thecal sac bright. The L4–L5 disc in study 12 is dark.", ar: "T2 القطني: الكيس السحائي لامع. قرص القطنية ٤–٥ في الدراسة ١٢ معتم." },
    { en: "Stroke file: DWI bright and ADC dark inside the mask. FLAIR is also brighter there.", ar: "ملف السكتة: DWI لامع وADC معتم داخل القناع. فلير ألمع هناك أيضًا." }
  ].forEach(function (line) {
    const li = document.createElement("li");
    li.textContent = tx(line);
    ul.appendChild(li);
  });
  real.appendChild(ul);
  side.appendChild(real);
}

function renderLearn(side) {
  const nav = document.createElement("div");
  nav.className = "card";
  LEARN.forEach(function (page) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "listbtn" + (page.id === learnId ? " on" : "");
    b.textContent = tx(page.title);
    b.addEventListener("click", function () { learnId = page.id; renderSide(); });
    nav.appendChild(b);
  });
  side.appendChild(nav);
  const page = LEARN.filter(function (p) { return p.id === learnId; })[0];
  const card = document.createElement("div");
  card.className = "card";
  const h = document.createElement("h2");
  h.textContent = tx(page.title);
  card.appendChild(h);
  page.blocks.forEach(function (block) {
    if (block.type === "p") {
      const p = document.createElement("p");
      p.textContent = tx(block);
      card.appendChild(p);
    } else if (block.type === "table") {
      const table = document.createElement("table");
      table.className = "plain";
      const thead = document.createElement("tr");
      tx(block.headers).forEach(function (hcell) {
        const th = document.createElement("th");
        th.textContent = hcell;
        thead.appendChild(th);
      });
      table.appendChild(thead);
      block.rows.forEach(function (row) {
        const tr = document.createElement("tr");
        row.forEach(function (cell) {
          const td = document.createElement("td");
          td.textContent = tx(cell);
          tr.appendChild(td);
        });
        table.appendChild(tr);
      });
      card.appendChild(table);
    }
  });
  side.appendChild(card);
}

function renderCase(side, c, compact) {
  const card = document.createElement("div");
  card.className = "card";
  const k = document.createElement("p");
  k.className = "kicker";
  k.textContent = tx(c.kicker);
  const h = document.createElement("h2");
  h.textContent = tx(c.title);
  const v = document.createElement("p");
  v.textContent = tx(c.vignette);
  card.append(k, h, v);
  if (c.warning) {
    const warn = document.createElement("p");
    warn.className = "note bad";
    warn.textContent = tx(c.warning);
    card.appendChild(warn);
  }
  if (c.referral) card.appendChild(referralBox(c));
  if (!compact) {
    const sc = caseScore(c);
    const s = document.createElement("p");
    s.className = "score";
    s.textContent = t("score") + " " + sc.correct + " / " + sc.total;
    card.appendChild(s);
    const h3 = document.createElement("h3");
    h3.textContent = t("look");
    card.appendChild(h3);
    const ul = document.createElement("ul");
    c.look.forEach(function (line) {
      const li = document.createElement("li");
      li.textContent = tx(line);
      ul.appendChild(li);
    });
    card.appendChild(ul);
    const h4 = document.createElement("h3");
    h4.textContent = t("report");
    const rp = document.createElement("p");
    rp.className = "note ok";
    rp.textContent = tx(c.report);
    card.append(h4, rp);
  }
  const hq = document.createElement("h3");
  hq.textContent = t("questions");
  card.appendChild(hq);
  c.questions.forEach(function (q) { card.appendChild(questionBlock(c, c.id, q)); });
  side.appendChild(card);
  if (!compact) {
    const nav = document.createElement("div");
    nav.className = "card";
    const rand = document.createElement("button");
    rand.type = "button";
    rand.className = "ab";
    rand.textContent = t("random");
    rand.addEventListener("click", function () {
      const i = Math.floor(Math.random() * CASES.length);
      openCase(CASES[i].id);
    });
    nav.appendChild(rand);
    appendCaseList(nav, function (id) { openCase(id); }, c.id);
    side.appendChild(nav);
  }
}

function flatQuiz() {
  const rows = [];
  CASES.forEach(function (c) {
    c.questions.forEach(function (q) {
      rows.push({ caseId: c.id, q: q, study: c.study, seq: c.seq });
    });
  });
  return rows;
}
function shuffledQuiz() {
  const order = flatQuiz().map(function (_, i) { return i; });
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
  return order;
}

function renderQuiz(side) {
  if (!quizOrder.length) quizOrder = shuffledQuiz();
  const all = flatQuiz();
  const card = document.createElement("div");
  card.className = "card";
  if (quizIndex >= quizOrder.length) {
    let correct = 0;
    quizOrder.forEach(function (idx) {
      const row = all[idx];
      const a = (progress().answers.quiz || {})[row.caseId + ":" + row.q.id];
      if (a && a.correct) correct++;
    });
    const h = document.createElement("h2");
    h.textContent = t("quizDone");
    const s = document.createElement("p");
    s.className = "score";
    s.textContent = correct + " / " + quizOrder.length;
    const again = document.createElement("button");
    again.type = "button";
    again.className = "ab";
    again.textContent = t("again");
    again.addEventListener("click", function () {
      const p = progress();
      p.answers.quiz = {};
      saveProgress(p);
      quizIndex = 0;
      quizOrder = shuffledQuiz();
      renderSide();
      syncViewer();
    });
    card.append(h, s, again);
    side.appendChild(card);
    return;
  }
  const row = all[quizOrder[quizIndex]];
  const h = document.createElement("h2");
  h.textContent = t("tabQuiz") + " " + (quizIndex + 1) + " " + t("of") + " " + quizOrder.length;
  const src = document.createElement("p");
  src.className = "muted";
  src.textContent = tx(caseById(row.caseId).title);
  card.append(h, src);
  const qwrap = questionBlock({ id: "quiz" }, "quiz", Object.assign({}, row.q, { id: row.caseId + ":" + row.q.id }));
  card.appendChild(qwrap);
  const saved = (progress().answers.quiz || {})[row.caseId + ":" + row.q.id];
  if (saved) {
    const next = document.createElement("button");
    next.type = "button";
    next.className = "ab big";
    next.textContent = t("next");
    next.addEventListener("click", function () {
      quizIndex++;
      const nxt = flatQuiz()[quizOrder[quizIndex]];
      if (nxt) {
        studyId = nxt.study;
        seqId = nxt.seq;
        compareId = "";
        plane = studyById(studyId).plane;
      }
      renderSide();
      if (nxt) syncViewer();
    });
    card.appendChild(next);
  }
  side.appendChild(card);
}

function renderProgress(side) {
  const card = document.createElement("div");
  card.className = "card";
  const h = document.createElement("h2");
  h.textContent = t("tabProgress");
  card.appendChild(h);
  let any = false;
  CASES.forEach(function (c) {
    const sc = caseScore(c);
    if (!sc.answered) return;
    any = true;
    const p = document.createElement("p");
    p.textContent = tx(c.title) + " — " + sc.correct + " / " + sc.total;
    card.appendChild(p);
  });
  const quizAns = progress().answers.quiz || {};
  const qn = Object.keys(quizAns).length;
  if (qn) {
    any = true;
    let correct = 0;
    Object.keys(quizAns).forEach(function (k) { if (quizAns[k].correct) correct++; });
    const p = document.createElement("p");
    p.textContent = t("tabQuiz") + " — " + correct + " / " + qn;
    card.appendChild(p);
  }
  if (!any) {
    const p = document.createElement("p");
    p.textContent = t("noProgress");
    card.appendChild(p);
  }
  const note = document.createElement("p");
  note.className = "muted";
  note.textContent = t("saved");
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "ab ghost";
  clear.textContent = t("clear");
  clear.addEventListener("click", function () {
    localStorage.removeItem(PROGRESS_KEY);
    quizIndex = 0;
    renderSide();
  });
  card.append(note, clear);
  side.appendChild(card);
}

function renderCredits(side) {
  const card = document.createElement("div");
  card.className = "card credits";
  const h = document.createElement("h2");
  h.textContent = t("tabCredits");
  const who = document.createElement("p");
  who.innerHTML = "<b>" + t("author") + "</b>";
  const nc = document.createElement("p");
  nc.className = "note";
  nc.textContent = t("siteNc");
  const proc = document.createElement("p");
  proc.textContent = tx(PROCESSING);
  const gap = document.createElement("p");
  gap.className = "note";
  gap.textContent = tx(NOT_BUNDLED);
  card.append(h, who, nc, proc, gap);
  side.appendChild(card);
  const table = document.createElement("table");
  card.appendChild(table);
  fetch("assets/licence-manifest.json").then(function (res) { return res.json(); }).then(function (manifest) {
    window.__licenceManifest = manifest;
    const intro = document.createElement("p");
    intro.className = "muted";
    intro.textContent = manifest.note && (manifest.note[lang] || manifest.note.en || "");
    card.insertBefore(intro, table);
    const head = document.createElement("tr");
    [lang === "ar" ? "المادة" : "Asset", lang === "ar" ? "المصدر" : "Source", lang === "ar" ? "الترخيص" : "Licence"].forEach(function (label) {
      const th = document.createElement("th");
      th.textContent = label;
      head.appendChild(th);
    });
    table.appendChild(head);
    (manifest.assets || []).forEach(function (row) {
      const tr = document.createElement("tr");
      const a = document.createElement("td");
      a.textContent = tx(row.what) + " — " + row.author;
      const b = document.createElement("td");
      const link = document.createElement("a");
      link.href = row.sourceUrl;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = String(row.sourceUrl || "").replace(/^https?:\/\//, "");
      const small = document.createElement("div");
      small.className = "muted";
      small.textContent = (row.paths || []).join(", ");
      b.append(link, small);
      const c = document.createElement("td");
      c.textContent = row.licence + " ";
      if (row.nonCommercial) {
        const badge = document.createElement("span");
        badge.className = "badge-nc";
        badge.textContent = t("nonCommercial");
        c.appendChild(badge);
      }
      if (row.shareAlike) {
        const badge = document.createElement("span");
        badge.className = "badge-sa";
        badge.textContent = t("shareAlike");
        c.appendChild(badge);
      }
      if (row.stripForCommercial) {
        const flag = document.createElement("div");
        flag.className = "muted";
        flag.textContent = t("stripFlag");
        c.appendChild(flag);
      }
      tr.append(a, b, c);
      table.appendChild(tr);
    });
  }).catch(function () {
    const p = document.createElement("p");
    p.textContent = t("manifestMissing");
    card.appendChild(p);
  });
}

function updateSimLayer() {
  const layer = document.getElementById("simLayer");
  if (layer) { layer.hidden = true; layer.innerHTML = ""; }
}

function referralBox(c) {
  const d = document.createElement("div");
  d.className = "referral " + (c.referral.level || "soon");
  const b = document.createElement("b");
  b.textContent = t("referral") + " · " + t("ref_" + c.referral.level);
  const p = document.createElement("p");
  p.textContent = tx(c.referral);
  d.append(b, p);
  return d;
}

function appendCaseList(host, onPick, currentId) {
  const regions = (typeof REGIONS !== "undefined" && REGIONS.length) ? REGIONS : [{ id: "all", en: "", ar: "" }];
  regions.forEach(function (region) {
    const items = CASES.filter(function (c) { return !region.id || region.id === "all" || c.region === region.id || (!c.region && region.id === "spine"); });
    if (!items.length) return;
    if (region.en) {
      const lab = document.createElement("div");
      lab.className = "regionlab";
      lab.textContent = tx(region);
      host.appendChild(lab);
    }
    items.forEach(function (item) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "listbtn" + (item.id === currentId ? " on" : "");
      b.setAttribute("data-case", item.id);
      const title = document.createElement("b");
      title.textContent = tx(item.title);
      const small = document.createElement("small");
      small.textContent = tx(item.kicker);
      b.append(title, small);
      b.addEventListener("click", function () { onPick(item.id); });
      host.appendChild(b);
    });
  });
}

function updateCredline() {
  const study = studyById(studyId);
  const seq = seqById(study, seqId);
  const line = document.getElementById("credline");
  line.innerHTML = "";
  line.appendChild(document.createTextNode(tx(study.title) + " · " + tx(seq.name)));
  if (study.credit) {
    if (study.credit.nonCommercial) {
      const b = document.createElement("span");
      b.className = "badge-nc";
      b.textContent = t("nonCommercial");
      line.appendChild(b);
    }
    if (study.credit.shareAlike) {
      const b = document.createElement("span");
      b.className = "badge-sa";
      b.textContent = t("shareAlike");
      line.appendChild(b);
    }
    line.appendChild(document.createTextNode(" · "));
    const a = document.createElement("a");
    a.href = study.credit.url;
    a.target = "_blank";
    a.rel = "noreferrer";
    a.textContent = study.credit.who + " · " + study.credit.licence;
    line.appendChild(a);
  }
  line.appendChild(document.createTextNode(" · " + t("author")));
}

function toolbar() {
  const bar = document.getElementById("toolbar");
  const study = studyById(studyId);
  const seq = seqById(study, seqId);
  bar.innerHTML = "";
  function group(label) {
    const g = document.createElement("div");
    g.className = "group";
    const s = document.createElement("span");
    s.className = "glab";
    s.textContent = label;
    g.appendChild(s);
    bar.appendChild(g);
    return g;
  }
  const gSeq = group(t("seq"));
  study.sequences.forEach(function (s) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (s.id === seqId ? " on" : "");
    b.textContent = tx(s.name);
    b.addEventListener("click", function () { seqId = s.id; if (compareId === seqId) compareId = ""; syncViewer(); });
    gSeq.appendChild(b);
  });
  const gCmp = group(t("compare"));
  const off = document.createElement("button");
  off.type = "button";
  off.className = "chip" + (!compareId ? " on" : "");
  off.textContent = t("off");
  off.addEventListener("click", function () { compareId = ""; syncViewer(); });
  gCmp.appendChild(off);
  study.sequences.forEach(function (s) {
    if (s.id === seqId) return;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (compareId === s.id ? " on" : "");
    b.textContent = tx(s.name);
    b.addEventListener("click", function () { compareId = s.id; syncViewer(); });
    gCmp.appendChild(b);
  });
  const gPlane = group(t("plane"));
  if (study.kind === "stack") {
    const chip = document.createElement("span");
    chip.className = "chip on";
    const key = study.plane === "multi" ? "multi" : (study.plane || "sagittal");
    chip.textContent = t(key);
    gPlane.appendChild(chip);
  } else {
    const seg = document.createElement("div");
    seg.className = "seg";
    [["sagittal", "sagittal"], ["axial", "axial"], ["coronal", "coronal"], ["mpr", "mpr"]].forEach(function (pair) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = plane === pair[0] ? "on" : "";
      b.textContent = t(pair[1] === "mpr" ? "mpr" : pair[1]);
      b.addEventListener("click", function () { plane = pair[0]; Viewer.setPlane(plane); updateSimLayer(); toolbar(); });
      seg.appendChild(b);
    });
    gPlane.appendChild(seg);
  }
  const gTool = group(t("tool"));
  const tools = document.createElement("div");
  tools.className = "seg";
  const toolNames = study.kind === "stack" ? ["slice", "pan"] : ["slice", "pan", "window"];
  if (study.kind === "stack" && Viewer.tool === "window") Viewer.tool = "slice";
  toolNames.forEach(function (name) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = Viewer.tool === name ? "on" : "";
    b.textContent = t(name);
    b.addEventListener("click", function () { Viewer.tool = name; Viewer.applyTool(); toolbar(); });
    tools.appendChild(b);
  });
  gTool.appendChild(tools);
  const canLabel = study.kind === "spine" || study.kind === "lesion" || (study.kind === "stack" && study.sequences.some(function (s) { return s.findings && s.findings.length; }));
  if (canLabel) {
    const gLab = group("");
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (Viewer.overlay ? " on" : "");
    b.textContent = study.kind === "stack" ? t("findings") : t("overlay");
    b.setAttribute("aria-pressed", Viewer.overlay ? "true" : "false");
    b.addEventListener("click", function () { Viewer.setOverlay(!Viewer.overlay); renderSide(); toolbar(); });
    gLab.appendChild(b);
  }
  const info = Viewer.sliceInfo();
  const gSlice = group(t("slice"));
  const sl = document.createElement("label");
  sl.className = "slider";
  const input = document.createElement("input");
  input.type = "range";
  input.min = "0";
  input.max = String(Math.max(1, info.count - 1));
  input.value = String(info.index || 0);
  input.id = "sliceSlider";
  input.addEventListener("input", function () {
    const n = Math.max(1, Viewer.sliceInfo().count - 1);
    Viewer.setFrac(n === 0 ? 0 : (+input.value) / n);
  });
  const out = document.createElement("output");
  out.id = "sliceReadout";
  out.textContent = (info.index + 1) + "/" + info.count;
  sl.append(input, out);
  gSlice.appendChild(sl);
  function range(id, label, min, max, value, oninput) {
    const lab = document.createElement("label");
    lab.className = "slider";
    const span = document.createElement("span");
    span.className = "glab";
    span.textContent = label;
    const inp = document.createElement("input");
    inp.type = "range";
    inp.id = id;
    inp.min = String(min);
    inp.max = String(max);
    inp.value = String(Math.round(value));
    const o = document.createElement("output");
    o.textContent = inp.value;
    inp.addEventListener("input", function () { o.textContent = inp.value; oninput(); });
    lab.append(span, inp, o);
    return lab;
  }
  if (study.kind !== "stack" && seq.cal) {
    const center0 = (seq.cal[0] + seq.cal[1]) / 2;
    const width0 = seq.cal[1] - seq.cal[0];
    const gW = group(t("window"));
    gW.appendChild(range("winLevel", t("level"), seq.cal[0], seq.cal[1], center0, applyWindow));
    gW.appendChild(range("winWidth", t("width"), 50, Math.max(200, width0 * 1.4), width0, applyWindow));
  }
  const gZ = group(t("zoom"));
  const zNow = study.kind === "stack" ? (Viewer.stackZoom || 1) : (Viewer.nv && Viewer.nv.scene ? Viewer.nv.scene.volScaleMultiplier : 1);
  gZ.appendChild(range("zoom", "", 50, 250, Math.round((zNow || 1) * 100), function () {
    Viewer.setZoom((+document.getElementById("zoom").value) / 100);
  }));
  const reset = document.createElement("button");
  reset.type = "button";
  reset.className = "ab ghost";
  reset.textContent = t("reset");
  reset.addEventListener("click", function () {
    if (study.kind === "stack") {
      Viewer.stackZoom = 1;
      Viewer.panX = 0;
      Viewer.panY = 0;
      Viewer.setFrac(0.5);
    } else {
      Viewer.setWindow(seq.cal[0], seq.cal[1]);
      Viewer.setZoom(1);
      Viewer.setFrac(0.5);
    }
    toolbar();
  });
  bar.appendChild(reset);
  function applyWindow() {
    const level = +document.getElementById("winLevel").value;
    const width = +document.getElementById("winWidth").value;
    Viewer.setWindow(level - width / 2, level + width / 2);
  }
}

function refreshSlice() {
  const info = Viewer.sliceInfo();
  const slider = document.getElementById("sliceSlider");
  const out = document.getElementById("sliceReadout");
  if (!slider || !out) return;
  slider.max = String(Math.max(1, info.count - 1));
  slider.value = String(info.index);
  out.textContent = (info.index + 1) + "/" + info.count;
  out.setAttribute("data-slice", String(info.index));
}

async function syncViewer() {
  const study = studyById(studyId);
  const seq = seqById(study, seqId);
  const cmp = compareId ? seqById(study, compareId) : null;
  document.getElementById("osd").textContent = t("loading");
  try {
    Viewer.plane = plane;
    await Viewer.show(study, seq, cmp);
    document.getElementById("osd").textContent = tx(seq.name);
  } catch (err) {
    document.getElementById("osd").textContent = t("webgl");
    console.error(err);
  }
  updateCredline();
  updateSimLayer();
  toolbar();
  renderSide();
}

function setMode(next) {
  mode = next;
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.classList.toggle("on", tab.getAttribute("data-mode") === mode);
  });
  if (mode === "quiz") {
    if (!quizOrder.length) quizOrder = shuffledQuiz();
    const row = flatQuiz()[quizOrder[quizIndex]];
    if (row) {
      studyId = row.study;
      seqId = row.seq;
      compareId = "";
      plane = studyById(studyId).plane || "axial";
      Viewer._stackIndex = null;
      Viewer.stackZoom = 1;
    }
  }
  if (mode === "seq" && studyId !== "brain" && studyId !== "stroke") {
    /* keep current images so the cartoon sits beside a real scan */
  }
  renderSide();
  if (mode !== "learn" && mode !== "credits" && mode !== "progress") syncViewer();
}

function openCase(id) {
  const c = caseById(id);
  caseId = id;
  studyId = c.study;
  seqId = c.seq;
  compareId = "";
  plane = studyById(c.study).plane || "axial";
  simOn = false;
  Viewer._stackIndex = (typeof c.slice === "number") ? c.slice : null;
  Viewer.stackZoom = 1;
  Viewer.panX = 0;
  Viewer.panY = 0;
  mode = "cases";
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.classList.toggle("on", tab.getAttribute("data-mode") === "cases");
  });
  syncViewer();
}

function keysHelp() {
  const rows = lang === "ar"
    ? [["↑ ↓", "المقطع"], ["A / S / C", "محوري / سهمي / إكليلي"], ["L", "اللغة"], ["P", "جهاز العرض"], ["?", "المساعدة"]]
    : [["↑ ↓", "Slice"], ["A / S / C", "Axial / sagittal / coronal"], ["L", "Language"], ["P", "Projector"], ["?", "Help"]];
  const host = document.getElementById("keysList");
  host.innerHTML = "";
  rows.forEach(function (row) {
    const k = document.createElement("kbd");
    k.textContent = row[0];
    const s = document.createElement("span");
    s.textContent = row[1];
    host.append(k, s);
  });
}

function toggleLang(next) {
  lang = next || (lang === "ar" ? "en" : "ar");
  localStorage.setItem("mri-lang", lang);
  applyChrome();
  keysHelp();
  renderSide();
  updateCredline();
  updateSimLayer();
  toolbar();
}

function registerSW() {
  if (!("serviceWorker" in navigator)) return;
  navigator.serviceWorker.register("sw.js").catch(function (err) { console.warn(err); });
}

document.addEventListener("DOMContentLoaded", async function () {
  applyChrome();
  keysHelp();
  document.getElementById("toast").hidden = true;
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () { setMode(tab.getAttribute("data-mode")); });
  });
  document.getElementById("btnLang").addEventListener("click", function () { toggleLang(); });
  document.getElementById("splashLang").addEventListener("click", function () { toggleLang("ar"); });
  document.getElementById("btnProj").addEventListener("click", function () {
    document.documentElement.classList.toggle("proj");
    applyChrome();
  });
  document.getElementById("btnFull").addEventListener("click", function () {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {});
    else document.exitFullscreen();
  });
  document.getElementById("btnHelp").addEventListener("click", function () {
    document.getElementById("help").hidden = false;
  });
  document.querySelectorAll("[data-close]").forEach(function (b) {
    b.addEventListener("click", function () { document.getElementById("help").hidden = true; });
  });
  document.getElementById("splashGo").addEventListener("click", function () {
    document.getElementById("splash").hidden = true;
    sessionStorage.setItem("mri-splash", "1");
  });
  if (sessionStorage.getItem("mri-splash")) document.getElementById("splash").hidden = true;
  document.addEventListener("keydown", function (e) {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "?" ) { document.getElementById("help").hidden = false; }
    if (e.key === "Escape") document.getElementById("help").hidden = true;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); Viewer.nudgeSlice(-1); }
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); Viewer.nudgeSlice(1); }
    if (e.key === "a" || e.key === "A") { plane = "axial"; Viewer.setPlane(plane); toolbar(); }
    if (e.key === "s" || e.key === "S") { plane = "sagittal"; Viewer.setPlane(plane); toolbar(); }
    if (e.key === "c" || e.key === "C") { plane = "coronal"; Viewer.setPlane(plane); toolbar(); }
    if (e.key === "l" || e.key === "L") toggleLang();
    if (e.key === "p" || e.key === "P") document.getElementById("btnProj").click();
  });
  Viewer.onSlice = refreshSlice;
  try {
    await Viewer.init(document.getElementById("cv"), document.getElementById("cvB"));
    await syncViewer();
  } catch (err) {
    document.getElementById("osd").textContent = t("webgl");
    console.error(err);
    renderSide();
  }
  registerSW();
});
