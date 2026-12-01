#!/usr/bin/env python3
"""Crop, downsample and quantize the teaching volumes.

Sources (not committed; downloaded separately) and the exact files used are
recorded in assets/volumes/SOURCES.json. This script is the processing record.
It expects the raw files under /tmp/mri-data/raw.
"""
from __future__ import annotations

import json
import zlib
from pathlib import Path

import nibabel as nib
import numpy as np
from nibabel.processing import resample_from_to
from scipy.ndimage import zoom

RAW = Path("/tmp/mri-data/raw")
OUT = Path("/workspace/assets/volumes")
OUT.mkdir(parents=True, exist_ok=True)


def read_mha(path: Path):
    data = path.read_bytes()
    idx = data.find(b"ElementDataFile = LOCAL")
    nl = data.find(b"\n", idx)
    i = nl + 1
    if data[i : i + 1] == b"\n":
        i += 1
    meta = {}
    for line in data[:nl].decode("latin1").splitlines():
        if "=" in line:
            k, v = line.split("=", 1)
            meta[k.strip()] = v.strip()
    x, y, z = [int(n) for n in meta["DimSize"].split()]
    spacing = [float(n) for n in meta["ElementSpacing"].split()]
    raw = zlib.decompress(data[i:])
    arr = np.frombuffer(raw, dtype="<i2").reshape((z, y, x))
    # Visual check (midline sagittal): axis 0 increases superiorly,
    # axis 1 increases posteriorly, axis 2 increases to the patient's right.
    # Spacing order in the MetaImage header is X, Y, Z = axis2, axis1, axis0.
    sp_x, sp_y, sp_z = spacing
    aff = np.eye(4)
    aff[:3, 0] = [0, 0, sp_z]       # superior
    aff[:3, 1] = [0, -sp_y, 0]      # posterior
    aff[:3, 2] = [sp_x, 0, 0]       # right
    return arr, aff


def crop_pair(img, lab, margin=8):
    coords = np.argwhere(lab > 0)
    lo = np.maximum(coords.min(0) - margin, 0)
    hi = np.minimum(coords.max(0) + 1 + margin, img.shape)
    # Keep every sagittal slice (axis 2 is the thin stack).
    lo[2] = 0
    hi[2] = img.shape[2]
    sl = tuple(slice(int(a), int(b)) for a, b in zip(lo, hi))
    return img[sl], lab[sl], lo


def shift_affine(aff, origin):
    out = aff.copy()
    out[:3, 3] = aff[:3, 3] + aff[:3, :3] @ np.asarray(origin, dtype=float)
    return out


def save_nii(path, data, aff, dtype=None):
    arr = np.asanyarray(data)
    if dtype is not None:
        arr = arr.astype(dtype, copy=False)
    img = nib.Nifti1Image(arr, aff)
    img.header.set_slope_inter(1, 0)
    nib.save(img, str(path))
    return path.stat().st_size


def quantize(arr, lo, hi):
    x = np.clip((arr.astype(np.float32) - lo) / (hi - lo + 1e-8), 0, 1)
    return (x * 4000).astype(np.uint16), [0, 4000]


def robust_limits(arr):
    pos = arr[arr > 0]
    if pos.size < 100:
        pos = arr.ravel()
    lo, hi = np.percentile(pos, [0.5, 99.5])
    if hi <= lo:
        hi = lo + 1
    return float(lo), float(hi)


def downsample(arr, aff, factors):
    out = zoom(arr.astype(np.float32), factors, order=1)
    new = aff.copy()
    for ax, f in enumerate(factors):
        if f != 1:
            new[:3, ax] = aff[:3, ax] / f
    return out, new


def crop_air(arr, aff, thresh):
    mask = arr > thresh
    if mask.sum() < 100:
        return arr, aff
    coords = np.argwhere(mask)
    lo = np.maximum(coords.min(0) - 2, 0)
    hi = np.minimum(coords.max(0) + 3, arr.shape)
    sl = tuple(slice(int(a), int(b)) for a, b in zip(lo, hi))
    return arr[sl], shift_affine(aff, lo)


def main():
    report = {}

    # --- SPIDER lumbar study 12, sagittal T2 (labels live on this grid) ---
    t2, aff2 = read_mha(RAW / "spider/12_t2.mha")
    lab, _ = read_mha(RAW / "spider/12_t2_mask.mha")
    t2c, labc, origin = crop_pair(t2, lab, margin=6)
    aff2c = shift_affine(aff2, origin)
    # In-plane (axes 0 and 1) to about 0.73*2 mm. Keep all 15 slices.
    t2d, aff2d = downsample(t2c, aff2c, (0.5, 0.5, 1))
    labd = zoom(labc.astype(np.float32), (0.5, 0.5, 1), order=0)
    inside = labc > 0
    # Window from the original cropped voxels that are anatomy.
    vals = t2c[inside]
    report["spider_t2_window_hint"] = [float(np.percentile(vals, 1)), float(np.percentile(vals, 99))]
    sz = save_nii(OUT / "spider-12-t2.nii.gz", np.clip(t2d, -2000, 4000), aff2d, np.int16)
    szl = save_nii(OUT / "spider-12-t2-labels.nii.gz", labd, aff2d, np.uint16)
    report["spider-12-t2"] = {"bytes": sz, "shape": list(t2d.shape)}
    report["spider-12-t2-labels"] = {"bytes": szl, "shape": list(labd.shape)}

    t1, aff1 = read_mha(RAW / "spider/12_t1.mha")
    lab1, _ = read_mha(RAW / "spider/12_t1_mask.mha")
    t1c, lab1c, origin1 = crop_pair(t1, lab1, margin=6)
    aff1c = shift_affine(aff1, origin1)
    t1d, aff1d = downsample(t1c, aff1c, (0.5, 0.5, 1))
    vals1 = t1c[lab1c > 0]
    report["spider_t1_window_hint"] = [float(np.percentile(vals1, 1)), float(np.percentile(vals1, 99))]
    sz = save_nii(OUT / "spider-12-t1.nii.gz", np.clip(t1d, -2000, 4000), aff1d, np.int16)
    report["spider-12-t1"] = {"bytes": sz, "shape": list(t1d.shape)}

    # --- ISLES sub-strokecase0062. FLAIR is resampled onto the DWI grid. ---
    dwi_img = nib.load(RAW / "isles2/sub-strokecase0062_ses-0001_dwi.nii.gz")
    adc_img = nib.load(RAW / "isles2/sub-strokecase0062_ses-0001_adc.nii.gz")
    flair_img = nib.load(RAW / "isles2/sub-strokecase0062_ses-0001_FLAIR.nii.gz")
    msk_img = nib.load(RAW / "isles2/sub-strokecase0062_ses-0001_msk.nii.gz")
    flair_r = resample_from_to(flair_img, (dwi_img.shape, dwi_img.affine), order=1)
    dwi = np.asanyarray(dwi_img.dataobj).astype(np.float32)
    adc = np.asanyarray(adc_img.dataobj).astype(np.float32)
    flair = np.asanyarray(flair_r.dataobj).astype(np.float32)
    msk = np.asanyarray(msk_img.dataobj) > 0
    brain = dwi > np.percentile(dwi, 45)
    ref = brain & ~msk

    def contrast(name, vol):
        return {
            "lesion": float(vol[msk].mean()),
            "reference": float(vol[ref].mean()),
            "ratio": float(vol[msk].mean() / (vol[ref].mean() + 1e-8)),
        }

    report["stroke_contrast"] = {
        "dwi": contrast("dwi", dwi),
        "adc": contrast("adc", adc),
        "flair": contrast("flair", flair),
        "lesion_voxels": int(msk.sum()),
    }
    # World centroid in RAS (positive x = patient right).
    c = np.argwhere(msk).mean(0)
    world = dwi_img.affine @ np.array([c[0], c[1], c[2], 1.0])
    report["stroke_world_mm_ras"] = [float(x) for x in world[:3]]

    for key, vol, aff in (
        ("isles-0062-dwi", dwi, dwi_img.affine),
        ("isles-0062-adc", adc, dwi_img.affine),
        ("isles-0062-flair", flair, dwi_img.affine),
    ):
        lo, hi = robust_limits(vol)
        q, window = quantize(vol, lo, hi)
        sz = save_nii(OUT / f"{key}.nii.gz", q, aff, np.uint16)
        report[key] = {"bytes": sz, "shape": list(q.shape), "window": window, "source_limits": [lo, hi]}
    sz = save_nii(OUT / "isles-0062-lesion.nii.gz", msk.astype(np.uint8), dwi_img.affine, np.uint8)
    report["isles-0062-lesion"] = {"bytes": sz, "shape": list(msk.shape)}

    # --- OpenNeuro AOMIC-PIOP1 sub-0001 T1, defaced, 1 mm -> 2 mm ---
    t1b = nib.load(RAW / "sub-0001_T1w.nii.gz")
    vol = np.asanyarray(t1b.dataobj).astype(np.float32)
    aff = t1b.affine.copy()
    vol, aff = downsample(vol, aff, (0.5, 0.5, 0.5))
    vol, aff = crop_air(vol, aff, thresh=np.percentile(vol, 60))
    lo, hi = robust_limits(vol)
    q, window = quantize(vol, lo, hi)
    sz = save_nii(OUT / "aomic-0001-t1.nii.gz", q, aff, np.uint16)
    report["aomic-0001-t1"] = {"bytes": sz, "shape": list(q.shape), "window": window}

    # --- Open Knee(s) oks001 proton-density planes. In-plane 0.35 -> 0.70 mm. ---
    for name, src in (
        ("openknee-oks001-pd-sag", RAW / "knee_sag.nii"),
        ("openknee-oks001-pd-ax", RAW / "knee_ax.nii"),
        ("openknee-oks001-pd-cor", RAW / "knee_cor.nii"),
    ):
        img = nib.load(src)
        vol = np.asanyarray(img.dataobj).astype(np.float32)
        aff = img.affine.copy()
        vol, aff = downsample(vol, aff, (0.25, 0.25, 1))
        vol, aff = crop_air(vol, aff, thresh=40)
        lo, hi = robust_limits(vol)
        q, window = quantize(vol, lo, hi)
        sz = save_nii(OUT / f"{name}.nii.gz", q, aff, np.uint16)
        report[name] = {"bytes": sz, "shape": list(q.shape), "window": window}

    (OUT / "prep-report.json").write_text(json.dumps(report, indent=2))
    total = sum(p.stat().st_size for p in OUT.glob("*.nii.gz"))
    print(json.dumps(report, indent=2))
    print("TOTAL_NIFTI_BYTES", total)


if __name__ == "__main__":
    main()
