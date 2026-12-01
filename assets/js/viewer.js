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
  if (!this.nv || !this.nv.volumes || !this.nv.volumes.length) return { frac: 0.5, index: 0, count: 1 };
  const ax = sliceAxis(this.nv);
  const n = dimCount(this.nv, ax);
  const frac = this.nv.scene.crosshairPos[ax];
  const index = Math.round(frac * (n - 1));
  return { frac: frac, index: index, count: n, axis: ax };
};

Viewer.nudgeSlice = function (delta) {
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
