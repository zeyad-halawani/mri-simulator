/* Teaching shell around NiiVue 0.55 (BSD-2-Clause). */
const Viewer = {
  nv: null,
  nvB: null,
  tool: "slice",
  overlay: true,
  plane: "sagittal",
  study: null,
  seq: null,
  compare: null,
  sim: false,
  onSlice: null,
  _dragY: null,
  _dragX: null,
  _panStart: null,
  _stackIndex: null,
  stackZoom: 1,
  panX: 0,
  panY: 0,
  _ready: false
};

Viewer.spineMap = function () {
  const rows = [
    [0, 0, 0, 0, 0, ""],
    [1, 232, 196, 140, 36, "L5"],
    [2, 232, 196, 140, 36, "L4"],
    [3, 220, 184, 130, 36, "L3"],
    [4, 210, 176, 124, 36, "L2"],
    [5, 200, 168, 118, 36, "L1"],
    [6, 190, 160, 112, 28, "T12"],
    [100, 80, 210, 190, 90, "Thecal sac"],
    [201, 150, 190, 255, 110, "L5–S1 disc"],
    [202, 255, 80, 70, 190, "L4–L5 disc"],
    [203, 150, 190, 255, 110, "L3–L4 disc"],
    [204, 150, 190, 255, 100, "L2–L3 disc"],
    [205, 150, 190, 255, 100, "L1–L2 disc"],
    [206, 170, 170, 190, 80, "T12–L1 disc"]
  ];
  const o = { R: [], G: [], B: [], A: [], I: [], labels: [] };
  rows.forEach(function (r) {
    o.I.push(r[0]); o.R.push(r[1]); o.G.push(r[2]); o.B.push(r[3]); o.A.push(r[4]); o.labels.push(r[5]);
  });
  return o;
};

Viewer.lesionMap = function () {
  return {
    R: [0, 255], G: [0, 64], B: [0, 72], A: [0, 180], I: [0, 1],
    labels: ["", "Infarct mask"]
  };
};

function planeConst(nv, name) {
  if (name === "axial") return nv.sliceTypeAxial;
  if (name === "coronal") return nv.sliceTypeCoronal;
  if (name === "mpr") return nv.sliceTypeMultiplanar;
  return nv.sliceTypeSagittal;
}

function sliceAxis(nv) {
  const t = nv.opts.sliceType;
  if (t === nv.sliceTypeAxial) return 2;
  if (t === nv.sliceTypeCoronal) return 1;
  if (t === nv.sliceTypeSagittal) return 0;
  return 2;
}

function dimCount(nv, axis) {
  const d = nv.volumes && nv.volumes[0] && nv.volumes[0].dims;
  if (!d) return 30;
  const n = d[axis + 1];
  return n && n > 1 ? n : 30;
}

Viewer.init = async function (canvas, canvasB) {
  const opts = {
    backColor: [0, 0, 0, 1],
    crosshairColor: [1, 1, 1, 0.45],
    crosshairWidth: 1,
    isColorbar: false,
    dragAndDropEnabled: false,
    isRadiologicalConvention: true
  };
  this.nv = new niivue.Niivue(opts);
  this.nvB = new niivue.Niivue(Object.assign({}, opts));
  await this.nv.attachToCanvas(canvas);
  await this.nvB.attachToCanvas(canvasB);
  this.nv.setRadiologicalConvention(true);
  this.nvB.setRadiologicalConvention(true);
  this.nv.opts.dragMode = this.nv.dragModes.none;
  this.nvB.opts.dragMode = this.nvB.dragModes.none;
  this._bind(canvas, this.nv, true);
  this._bind(canvasB, this.nvB, false);
  this._bindStage();
  const self = this;
  this.nv.onLocationChange = function () {
    if (self.compare && self.nvB && self.nvB.volumes && self.nvB.volumes.length) {
      self.nvB.scene.crosshairPos = self.nv.scene.crosshairPos.slice();
      self.nvB.drawScene();
    }
    if (self.onSlice) self.onSlice(self.sliceInfo());
  };
  this._ready = true;
  window.Viewer = Viewer;
};

Viewer._bind = function (canvas, nv, primary) {
  const self = this;
  canvas.addEventListener("wheel", function (e) {
    if (!primary || self.tool !== "slice") return;
    e.preventDefault();
    self.nudgeSlice(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  canvas.addEventListener("pointerdown", function (e) {
    if (!primary) return;
    self._dragY = e.clientY;
    if (self.tool === "slice") canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", function (e) {
    if (!primary || self.tool !== "slice" || self._dragY == null || (e.buttons === 0 && e.pointerType === "mouse")) return;
    const dy = e.clientY - self._dragY;
    if (Math.abs(dy) < 8) return;
    self._dragY = e.clientY;
    self.nudgeSlice(dy > 0 ? 1 : -1);
  });
  canvas.addEventListener("pointerup", function () { self._dragY = null; });
  canvas.addEventListener("pointercancel", function () { self._dragY = null; });
};

Viewer.applyTool = function () {
  const mode = this.tool === "pan" ? "pan" : this.tool === "window" ? "contrast" : "none";
  [this.nv, this.nvB].forEach(function (nv) {
    if (nv) nv.opts.dragMode = nv.dragModes[mode];
  });
};

Viewer.sliceInfo = function () {
  if (this.study && this.study.kind === "stack" && this.seq && this.seq.images) {
    const n = this.seq.images.length;
    const index = Math.max(0, Math.min(n - 1, this._stackIndex || 0));
    return { frac: n <= 1 ? 0.5 : index / (n - 1), index: index, count: n, axis: 2 };
  }
  if (!this.nv || !this.nv.volumes || !this.nv.volumes.length) return { frac: 0.5, index: 0, count: 1 };
  const ax = sliceAxis(this.nv);
  const n = dimCount(this.nv, ax);
  const frac = this.nv.scene.crosshairPos[ax];
  const index = Math.round(frac * (n - 1));
  return { frac: frac, index: index, count: n, axis: ax };
};

Viewer.nudgeSlice = function (delta) {
  if (this.study && this.study.kind === "stack") {
    const n = this.seq.images.length;
    this._stackIndex = Math.max(0, Math.min(n - 1, (this._stackIndex || 0) + delta));
    this.paintStack();
    if (this.onSlice) this.onSlice(this.sliceInfo());
    return;
  }
  if (!this.nv || !this.nv.volumes || !this.nv.volumes.length) return;
  const ax = sliceAxis(this.nv);
  const n = dimCount(this.nv, ax);
  const pos = this.nv.scene.crosshairPos.slice();
  const index = Math.round(pos[ax] * (n - 1)) + delta;
  const clamped = Math.max(0, Math.min(n - 1, index));
  pos[ax] = n === 1 ? 0.5 : clamped / (n - 1);
  this.nv.scene.crosshairPos = pos;
  this.nv.drawScene();
  if (this.onSlice) this.onSlice(this.sliceInfo());
};

Viewer.setFrac = function (frac) {
  if (this.study && this.study.kind === "stack") {
    const n = this.seq.images.length;
    this._stackIndex = n <= 1 ? 0 : Math.round(Math.max(0, Math.min(1, frac)) * (n - 1));
    this.paintStack();
    if (this.onSlice) this.onSlice(this.sliceInfo());
    return;
  }
  if (!this.nv || !this.nv.volumes || !this.nv.volumes.length) return;
  const ax = sliceAxis(this.nv);
  const pos = this.nv.scene.crosshairPos.slice();
  pos[ax] = Math.max(0, Math.min(1, frac));
  this.nv.scene.crosshairPos = pos;
  this.nv.drawScene();
  if (this.onSlice) this.onSlice(this.sliceInfo());
};

Viewer.setWindow = function (min, max) {
  if (!this.nv || !this.nv.volumes || !this.nv.volumes[0]) return;
  this.nv.volumes[0].cal_min = min;
  this.nv.volumes[0].cal_max = max;
  this.nv.updateGLVolume();
};

Viewer.setZoom = function (z) {
  if (this.study && this.study.kind === "stack") {
    this.stackZoom = z;
    this.layoutStack();
    return;
  }
  if (this.nv) this.nv.setScale(z);
  if (this.nvB && this.compare) this.nvB.setScale(z);
};

Viewer.setPlane = async function (name) {
  this.plane = name;
  if (!this.nv) return;
  this.nv.setSliceType(planeConst(this.nv, name));
  if (this.nvB && this.compare) this.nvB.setSliceType(planeConst(this.nvB, name));
  if (this.onSlice) this.onSlice(this.sliceInfo());
};

Viewer.setOverlay = function (on) {
  this.overlay = on;
  if (this.study && this.study.kind === "stack") {
    this.layoutStack();
    return;
  }
  [this.nv, this.nvB].forEach(function (nv) {
    if (!nv || !nv.volumes || !nv.volumes[1]) return;
    nv.volumes[1].opacity = on ? 1 : 0;
    nv.updateGLVolume();
  });
};

async function loadInto(nv, series, overlay, kind) {
  const list = [{
    url: series.url,
    colormap: "gray",
    opacity: 1,
    cal_min: series.cal[0],
    cal_max: series.cal[1]
  }];
  if (series.labelUrl) {
    list.push({ url: series.labelUrl, colormap: "gray", opacity: overlay ? 1 : 0 });
  }
  await nv.loadVolumes(list);
  nv.volumes[0].cal_min = series.cal[0];
  nv.volumes[0].cal_max = series.cal[1];
  if (nv.volumes[1]) {
    const map = kind === "lesion" ? Viewer.lesionMap() : Viewer.spineMap();
    if (typeof nv.volumes[1].setColormapLabel === "function") nv.volumes[1].setColormapLabel(map);
    else nv.volumes[1].colormapLabel = map;
    nv.volumes[1].opacity = overlay ? 1 : 0;
  }
  nv.updateGLVolume();
  nv.setSliceType(planeConst(nv, Viewer.plane));
  nv.scene.crosshairPos = [0.5, 0.5, 0.5];
  const fit = Viewer.study && Viewer.study.kind === "spine" ? 1.45 : 1.15;
  nv.setScale(fit);
  nv.drawScene();
}

Viewer.show = async function (study, seq, compareSeq) {
  this.study = study;
  this.seq = seq;
  this.compare = compareSeq || null;
  if (!this._ready) throw new Error("viewer");
  if (study.kind === "stack") {
    document.getElementById("cv").hidden = true;
    document.getElementById("cvB").hidden = true;
    if (this._stackIndex == null) this._stackIndex = Math.floor((seq.images.length - 1) / 2);
    this._stackIndex = Math.max(0, Math.min(seq.images.length - 1, this._stackIndex));
    this.paintStack();
    this.applyTool();
    if (this.onSlice) this.onSlice(this.sliceInfo());
    window.dispatchEvent(new Event("resize"));
    return;
  }
  document.getElementById("stackImg").hidden = true;
  document.getElementById("stackImgB").hidden = true;
  document.getElementById("markers").hidden = true;
  document.getElementById("markersB").hidden = true;
  document.getElementById("cv").hidden = false;
  document.getElementById("cvB").hidden = false;
  await loadInto(this.nv, seq, this.overlay && !!seq.labelUrl, study.kind);
  const cellB = document.getElementById("cellB");
  const grid = document.getElementById("viewgrid");
  if (compareSeq) {
    cellB.hidden = false;
    grid.classList.add("compare");
    await loadInto(this.nvB, compareSeq, this.overlay && !!compareSeq.labelUrl, study.kind);
  } else {
    cellB.hidden = true;
    grid.classList.remove("compare");
  }
  this.applyTool();
  if (this.onSlice) this.onSlice(this.sliceInfo());
  window.dispatchEvent(new Event("resize"));
};

Viewer._bindStage = function () {
  const stage = document.getElementById("stage");
  const self = this;
  stage.addEventListener("wheel", function (e) {
    if (!self.study || self.study.kind !== "stack" || self.tool !== "slice") return;
    e.preventDefault();
    self.nudgeSlice(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  stage.addEventListener("pointerdown", function (e) {
    if (!self.study || self.study.kind !== "stack") return;
    self._dragY = e.clientY;
    self._dragX = e.clientX;
    self._panStart = { x: self.panX, y: self.panY };
  });
  stage.addEventListener("pointermove", function (e) {
    if (!self.study || self.study.kind !== "stack" || self._dragY == null) return;
    if (e.buttons === 0 && e.pointerType === "mouse") return;
    if (self.tool === "pan" && self._panStart) {
      self.panX = self._panStart.x + (e.clientX - self._dragX);
      self.panY = self._panStart.y + (e.clientY - self._dragY);
      self.layoutStack();
      return;
    }
    if (self.tool !== "slice") return;
    const dy = e.clientY - self._dragY;
    if (Math.abs(dy) < 14) return;
    self._dragY = e.clientY;
    self.nudgeSlice(dy > 0 ? 1 : -1);
  });
  stage.addEventListener("pointerup", function () { self._dragY = null; self._panStart = null; });
  stage.addEventListener("pointercancel", function () { self._dragY = null; self._panStart = null; });
  window.addEventListener("resize", function () {
    if (self.study && self.study.kind === "stack") self.layoutStack();
  });
};

Viewer.paintStack = function () {
  const seq = this.seq;
  const idx = this._stackIndex || 0;
  const img = document.getElementById("stackImg");
  const imgB = document.getElementById("stackImgB");
  const cellB = document.getElementById("cellB");
  const grid = document.getElementById("viewgrid");
  img.hidden = false;
  img.alt = tx(seq.name);
  const src = seq.images[idx];
  if (img.getAttribute("src") !== src) img.src = src;
  if (this.compare && this.compare.images) {
    cellB.hidden = false;
    grid.classList.add("compare");
    imgB.hidden = false;
    const bsrc = this.compare.images[Math.min(idx, this.compare.images.length - 1)];
    imgB.alt = tx(this.compare.name);
    if (imgB.getAttribute("src") !== bsrc) imgB.src = bsrc;
  } else {
    cellB.hidden = true;
    grid.classList.remove("compare");
    imgB.hidden = true;
  }
  const self = this;
  function ready(node) {
    if (node.complete && node.naturalWidth) self.layoutStack();
    else node.onload = function () { self.layoutStack(); };
  }
  ready(img);
  if (this.compare) ready(imgB);
};

Viewer.layoutStack = function () {
  this.placeStack(document.getElementById("stackImg"), document.getElementById("markers"), true);
  const imgB = document.getElementById("stackImgB");
  if (this.compare && imgB && !imgB.hidden) this.placeStack(imgB, document.getElementById("markersB"), false);
};

Viewer.placeStack = function (img, markers, primary) {
  if (!img || img.hidden || !img.naturalWidth) return;
  const cell = img.parentElement;
  const fit = Math.min(cell.clientWidth / img.naturalWidth, cell.clientHeight / img.naturalHeight) || 1;
  const s = fit * (this.stackZoom || 1);
  const w = img.naturalWidth * s;
  const h = img.naturalHeight * s;
  const left = (cell.clientWidth - w) / 2 + (primary ? this.panX : 0);
  const top = (cell.clientHeight - h) / 2 + (primary ? this.panY : 0);
  img.style.width = w + "px";
  img.style.height = h + "px";
  img.style.left = left + "px";
  img.style.top = top + "px";
  if (primary) this.drawMarkers(markers, left, top, w, h);
  else if (markers) { markers.hidden = true; markers.innerHTML = ""; }
};

Viewer.drawMarkers = function (host, left, top, w, h) {
  if (!host) return;
  host.innerHTML = "";
  const findings = (this.seq && this.seq.findings) || [];
  const idx = this._stackIndex || 0;
  const rows = this.overlay ? findings.filter(function (f) {
    return !f.slices || f.slices.indexOf(idx) !== -1;
  }) : [];
  if (!rows.length) { host.hidden = true; return; }
  host.hidden = false;
  const lang = document.documentElement.lang === "ar" ? "ar" : "en";
  rows.forEach(function (f) {
    const text = (f.label && (f.label[lang] || f.label.en)) || "";
    if (f.x == null) {
      const banner = document.createElement("div");
      banner.className = "markbanner";
      banner.textContent = text;
      host.appendChild(banner);
      return;
    }
    const dot = document.createElement("div");
    dot.className = "marker";
    dot.style.left = (left + f.x * w) + "px";
    dot.style.top = (top + f.y * h) + "px";
    const tip = document.createElement("span");
    tip.textContent = text;
    dot.appendChild(tip);
    host.appendChild(dot);
  });
};
