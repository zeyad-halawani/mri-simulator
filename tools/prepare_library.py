#!/usr/bin/env python3
"""Download redistributable teaching images and write the licence manifest.

Sources are Wikimedia Commons files whose licences allow public redistribution
(CC0, CC BY, CC BY-SA, or public domain). Each derivative is a downscaled JPEG.
No anatomy is painted in. The pituitary file's header is cropped because it
contained a date of birth and an accession-style number.

Run from the repository root: python3 tools/prepare_library.py
"""
from __future__ import annotations

import json
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "stacks"
UA = "MRI-simulator-teaching/1.0 (educational; https://github.com/zeyad-halawani/mri-simulator)"
MAX_EDGE = 960
QUALITY = 73


def commons_url(name: str) -> str:
    return "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(name)


def fetch(name: str) -> Image.Image:
    req = urllib.request.Request(commons_url(name), headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as resp:
        data = resp.read()
    tmp = Path("/tmp/mri-fetch.bin")
    tmp.write_bytes(data)
    im = Image.open(tmp)
    im.load()
    return im


def to_jpeg(im: Image.Image, dest: Path, crop=None) -> int:
    rgb = im.convert("RGB")
    if crop:
        w, h = rgb.size
        l, t, r, b = crop
        rgb = rgb.crop((int(w * l), int(h * t), int(w * r), int(h * b)))
    rgb.thumbnail((MAX_EDGE, MAX_EDGE), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    rgb.save(dest, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    return dest.stat().st_size


# (commons filename, output path, crop fractions or None)
FILES = [
    ("Lumbar_MRI_t2-tse-rst-sagittal_01.jpg", "lumbar-t2/01.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_02.jpg", "lumbar-t2/02.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_03.jpg", "lumbar-t2/03.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-satgittal_04.jpg", "lumbar-t2/04.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_05.jpg", "lumbar-t2/05.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_06.jpg", "lumbar-t2/06.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_07.jpg", "lumbar-t2/07.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_08.jpg", "lumbar-t2/08.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_09.jpg", "lumbar-t2/09.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_10.jpg", "lumbar-t2/10.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_11.jpg", "lumbar-t2/11.jpg", None),
    ("Lumbar_MRI_t2-tse-rst-sagittal_12.jpg", "lumbar-t2/12.jpg", None),
    ("L4-l5-disc-herniation.png", "root/l4l5.jpg", None),
    ("Severe_herniation_of_L4-L5_disc.png", "herniation/l4l5.jpg", None),
    ("Kaudaredundanz_bei_Spinalstenose_LWK_34_82W_-_MR_T2_sagittal_-_001.jpg", "stenosis/redundant.jpg", None),
    ("LumbarSpinalStenosis_case1_1_6.png", "stenosis67/01.jpg", None),
    ("LumbarSpinalStenosis_case1_1_7.png", "stenosis67/02.jpg", None),
    ("LumbarSpinalStenosis_case1_1_8.png", "stenosis67/03.jpg", None),
    ("Spondylodiscitis_LWK_34_82M_-_MR_und_CT_-_001.jpg", "discitis/l34.jpg", None),
    ("MRI_of_the_lumbar_spine_with_abscess_in_the_posterior_epidural_space,_causing_cauda_equina_syndrome.jpg", "cauda/abscess.jpg", None),
    ("Bandscheibenvorfall_zwischen_5._und_6._Halswirbel_im_MRT.png", "cervical/c56.jpg", None),
    ("Meniscal_Tear_MRI.jpg", "meniscus/gouvas.jpg", None),
    ("Proton_density_MRI_of_a_grade_2_medial_meniscal_tear.jpg", "meniscus/grade2.jpg", None),
    ("MRT_VKB-Riss_PDW.jpg", "acl/pd.jpg", None),
    ("MRT_VKB-Riss_T1.jpg", "acl/t1.jpg", None),
    ("Grosse_lobulierte_Baker-Zyste_an_typischer_Stelle_26W_-_MR_-_001.jpg", "baker/cyst.jpg", None),
    ("2_MRI._Complete_tear_and_rupture_of_the_supraspinatus_tendon._Wide_transmural_damage_(2.4_x_2.4_cm)..jpg", "cuff/supraspinatus.jpg", None),
    ("Osteonecrosis_femur_2img.jpg", "avn/femur.jpg", None),
    ("Axial_DIR_MRI_of_a_brain_with_multiple_sclerosis_lesions.jpg", "ms/dir.jpg", None),
    ("Axial_PSIR_MRI_of_a_brain_with_multiple_sclerosis_lesions.jpg", "ms/psir.jpg", None),
    # Header held a date of birth, hospital id and initials. Crop it off.
    ("Acromegaly_pituitary_macroadenoma.JPEG", "pituitary/macroadenoma.jpg", (0, 0.19, 1, 1)),
    ("Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg", "schwannoma/t1ax.jpg", None),
    ("Akustikus-Schwannon_rechts_MRT_T1KM_coronar_001.jpg", "schwannoma/t1cor.jpg", None),
    ("Akustikus-Schwannon_rechts_MRT_T2_axial_001.jpg", "schwannoma/t2ax.jpg", None),
    ("MRI_Cerebellum_Hemorrhage.jpg", "ich/cerebellum.jpg", None),
    ("Effective_T2-weighted_MRI_of_the_brain_with_a_small_hemorrhages.jpg", "blood/t2star.jpg", None),
    ("AFIP-00405558-Glioblastoma-Radiology.jpg", "gbm/ring.jpg", None),
    ("AFIP-00405589-Glioblastoma-Radiology.jpg", "gbm/recurrent.jpg", None),
    ("Meningeom_im_Spinalkanal_MRT.jpg", "meningioma/thoracic.jpg", None),
    ("Pelvic_MRI_05_fibroids.jpg", "fibroid/axial.jpg", None),
]


def file_page(name: str) -> str:
    return "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(name)


def main() -> None:
    written = []
    for src, rel, crop in FILES:
        dest = OUT / rel
        im = fetch(src)
        size = to_jpeg(im, dest, crop)
        written.append((rel, size))
        print(f"{size/1024:7.1f} KB  {rel}")
    total = sum(n for _, n in written)
    print(f"STACK_BYTES {total}")


if __name__ == "__main__":
    main()
