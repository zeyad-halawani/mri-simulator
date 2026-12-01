#!/usr/bin/env python3
"""Write assets/licence-manifest.json and the service-worker precache list."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STACK = ROOT / "assets" / "stacks"

NOTE = {
    "en": "One row is one published source. paths lists every file from that source. stripForCommercial is true for share-alike files, which a later commercial release would need to remove or replace. This build has no CC BY-NC image; the site is still non-commercial educational use. CC BY, CC0, public-domain, and the permissive code licences are not in the strip list.",
    "ar": "كل صف مصدر منشور واحد. paths يسرد كل ملف من ذلك المصدر. stripForCommercial صحيح لملفات المشاركة بالمثل، والتي يحتاج إصدار تجاري لاحق إلى إزالتها أو استبدالها. هذا البناء بلا صورة CC BY-NC؛ والموقع ما زال استخدامًا تعليميًا غير تجاري. تراخيص CC BY وCC0 والملك العام وتراخيص الشفرة المتساهلة ليست في قائمة النزع.",
}

MOD = "Downscaled so the long side is at most 960 pixels and recompressed as JPEG. No anatomy was painted."
MOD_PIT = MOD + " The source header was cropped off because it contained a date of birth and an accession-style number."


def paths(rel: str) -> list[str]:
    target = STACK / rel
    if target.is_file():
        return ["assets/stacks/" + rel]
    files = sorted(
        p.relative_to(ROOT).as_posix()
        for p in target.iterdir()
        if p.suffix.lower() in {".jpg", ".jpeg", ".png"}
    )
    if not files:
        raise SystemExit(f"no images in {target}")
    return files


def row(what_en, what_ar, rel, url, author, licence, licence_url, share_alike, modifications=MOD):
    return {
        "what": {"en": what_en, "ar": what_ar},
        "paths": paths(rel),
        "sourceUrl": url,
        "author": author,
        "licence": licence,
        "licenceUrl": licence_url,
        "nonCommercial": False,
        "shareAlike": share_alike,
        "stripForCommercial": share_alike,
        "modifications": modifications,
    }


def static(what_en, what_ar, path, url, author, licence, licence_url):
    return {
        "what": {"en": what_en, "ar": what_ar},
        "paths": [path] if isinstance(path, str) else path,
        "sourceUrl": url,
        "author": author,
        "licence": licence,
        "licenceUrl": licence_url,
        "nonCommercial": False,
        "shareAlike": False,
        "stripForCommercial": False,
        "modifications": "",
    }


def main() -> None:
    assets = [
        static("Teaching interface, vignettes, and sequence cartoon", "واجهة التعليم والسيناريوهات ورسم التسلسل",
               ["index.html", "assets/js/app.js", "assets/js/content.js", "assets/js/library.js", "assets/js/i18n.js", "assets/js/viewer.js", "assets/css/app.css", "sw.js"],
               "https://github.com/zeyad-halawani/mri-simulator", "Dr. Zeyad Halawani",
               "Copyright Dr. Zeyad Halawani. The public site is non-commercial educational use.", ""),
        static("NiiVue 0.55.0 viewer", "عارض NiiVue 0.55.0", "assets/vendor/niivue.umd.js",
               "https://github.com/niivue/niivue", "NiiVue authors", "BSD-2-Clause", "https://opensource.org/license/bsd-2-clause"),
        static("nifti-reader-js, gl-matrix, fflate, @lukeed/uuid, @ungap/structured-clone, array-equal (inside NiiVue)",
               "مكتبات ضمن NiiVue", "assets/vendor/niivue.umd.js",
               "https://github.com/niivue/niivue", "See assets/vendor/LICENSE-niivue.txt", "MIT, MIT, MIT, MIT, ISC, MIT", ""),
        static("Lexend, DM Sans, and IBM Plex Sans Arabic", "خطوط Lexend وDM Sans وIBM Plex Sans Arabic",
               ["assets/fonts/lexend-latin.woff2", "assets/fonts/dm-sans-latin.woff2", "assets/fonts/IBMPlexSansArabic-Regular.woff2", "assets/fonts/IBMPlexSansArabic-SemiBold.woff2"],
               "https://github.com/googlefonts/lexend", "Lexend Project, DM Sans Project, IBM Corp.",
               "SIL Open Font License 1.1", "https://openfontlicense.org"),
        static("SPIDER lumbar MRI, study 12, sagittal T1 and T2 and the T2 labels",
               "رنين SPIDER القطني، الدراسة ١٢، T1 وT2 السهميان وتسميات T2",
               ["assets/volumes/spider-12-t1.nii.gz", "assets/volumes/spider-12-t2.nii.gz", "assets/volumes/spider-12-t2-labels.nii.gz"],
               "https://doi.org/10.5281/zenodo.10159290",
               "van der Graaf JW, van Hooff ML, Buckens CFM, Rutten M, van Susante JLC, Kroeze RJ, de Kleuver M, van Ginneken B, Lessmann N",
               "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
        static("ISLES 2022 sub-strokecase0062 FLAIR, DWI, ADC, and expert mask",
               "ISLES 2022 الحالة 0062: فلير وDWI وADC والقناع الخبير",
               ["assets/volumes/isles-0062-dwi.nii.gz", "assets/volumes/isles-0062-adc.nii.gz", "assets/volumes/isles-0062-flair.nii.gz", "assets/volumes/isles-0062-lesion.nii.gz"],
               "https://doi.org/10.5281/zenodo.7960856",
               "Hernandez Petzsche MR, de la Rosa E, and the ISLES consortium",
               "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
        static("AOMIC-PIOP1 sub-0001 defaced T1-weighted MRI",
               "AOMIC-PIOP1 المشترك 0001، رنين T1 بعد إزالة الوجه",
               "assets/volumes/aomic-0001-t1.nii.gz",
               "https://doi.org/10.18112/openneuro.ds002785.v2.0.0",
               "Lukas Snoek, Maite van der Miesen, Andries van der Leij, Tinka Beemsterboer, Annemarie Eigenhuis, Steven Scholte",
               "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"),
        static("Open Knee(s) specimen oks001, proton-density sagittal, axial, and coronal MRI",
               "عينة Open Knee(s)‏ oks001، رنين كثافة البروتون",
               ["assets/volumes/openknee-oks001-pd-sag.nii.gz", "assets/volumes/openknee-oks001-pd-ax.nii.gz", "assets/volumes/openknee-oks001-pd-cor.nii.gz"],
               "https://simtk.org/projects/openknee",
               "Open Knee(s) Development Team, Cleveland Clinic",
               "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"),
        row("Lumbar T2 sagittal stack, 12 slices", "سلسلة T2 القطنية السهمية، ١٢ مقطعًا",
            "lumbar-t2", "https://commons.wikimedia.org/wiki/File:Lumbar_MRI_t2-tse-rst-sagittal_01.jpg",
            "Stillwaterising", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/", False),
        row("L4–5 extrusion compressing the left L5 root", "انبثاق القطنية ٤–٥ يضغط جذر القطنية ٥ الأيسر",
            "root", "https://commons.wikimedia.org/wiki/File:L4-l5-disc-herniation.png",
            "Edave", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Severe L4–5 disc herniation", "انفتاق شديد لقرص القطنية ٤–٥",
            "herniation", "https://commons.wikimedia.org/wiki/File:Severe_herniation_of_L4-L5_disc.png",
            "Jay Moore", "CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/", False),
        row("L3–4 stenosis with redundant cauda equina roots", "تضيق القطنية ٣–٤ مع جذور ذيل فرس متعرجة",
            "stenosis", "https://commons.wikimedia.org/wiki/File:Kaudaredundanz_bei_Spinalstenose_LWK_34_82W_-_MR_T2_sagittal_-_001.jpg",
            "Hellerhoff", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", True),
        row("L4–5 stenosis with grade I anterolisthesis, three sagittal slices", "تضيق القطنية ٤–٥ مع انزلاق أمامي من الدرجة الأولى، ثلاثة مقاطع سهمية",
            "stenosis67", "https://commons.wikimedia.org/wiki/File:LumbarSpinalStenosis_case1_1_7.png",
            "Jmarchn", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("L3–4 spondylodiscitis, MRI and CT figure", "التهاب القرص والفقار عند القطنية ٣–٤، شكل الرنين والمقطعية",
            "discitis", "https://commons.wikimedia.org/wiki/File:Spondylodiscitis_LWK_34_82M_-_MR_und_CT_-_001.jpg",
            "Hellerhoff", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", True),
        row("Posterior epidural collection compressing the cauda equina", "تجمع فوق الجافية من الخلف يضغط ذيل الفرس",
            "cauda", "https://commons.wikimedia.org/wiki/File:MRI_of_the_lumbar_spine_with_abscess_in_the_posterior_epidural_space,_causing_cauda_equina_syndrome.jpg",
            "Jing Jing Chan and Jen Jen Oh", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", False),
        row("C5–6 disc herniation compressing the cord", "انفتاق القرص بين الفقرتين الرقبيتين ٥ و٦ يضغط النخاع",
            "cervical", "https://commons.wikimedia.org/wiki/File:Bandscheibenvorfall_zwischen_5._und_6._Halswirbel_im_MRT.png",
            "Brain&Spineman9", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", True),
        row("Sagittal meniscal-tear photograph", "صورة سهمية لتمزق هلالي",
            "meniscus/gouvas.jpg", "https://commons.wikimedia.org/wiki/File:Meniscal_Tear_MRI.jpg",
            "Dr Harry Gouvas", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Coronal proton-density grade 2 medial meniscal tear", "تمزق هلالي إنسي من الدرجة ٢، كثافة بروتون إكليلية",
            "meniscus/grade2.jpg", "https://commons.wikimedia.org/wiki/File:Proton_density_MRI_of_a_grade_2_medial_meniscal_tear.jpg",
            "Nicolas Lefevre, Jean Francois Naouri, Serge Herman, Antoine Gerometta, Shahnaz Klouche, and Yoann Bohu",
            "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", False),
        row("ACL rupture, proton-density", "تمزق الرباط الصليبي الأمامي، كثافة البروتون",
            "acl/pd.jpg", "https://commons.wikimedia.org/wiki/File:MRT_VKB-Riss_PDW.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("ACL rupture, T1", "تمزق الرباط الصليبي الأمامي، T1",
            "acl/t1.jpg", "https://commons.wikimedia.org/wiki/File:MRT_VKB-Riss_T1.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Lobulated Baker cyst", "كيسة بيكر مفصصة",
            "baker", "https://commons.wikimedia.org/wiki/File:Grosse_lobulierte_Baker-Zyste_an_typischer_Stelle_26W_-_MR_-_001.jpg",
            "Hellerhoff", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", True),
        row("Full-thickness supraspinatus tear", "تمزق كامل السمك في فوق الشوك",
            "cuff", "https://commons.wikimedia.org/wiki/File:2_MRI._Complete_tear_and_rupture_of_the_supraspinatus_tendon._Wide_transmural_damage_(2.4_x_2.4_cm)..jpg",
            "RSatUSZ, University Hospital Zurich", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Avascular necrosis of the left femoral head", "نخر انعدام التروية في رأس الفخذ الأيسر",
            "avn", "https://commons.wikimedia.org/wiki/File:Osteonecrosis_femur_2img.jpg",
            "Jmarchn", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Multiple sclerosis, axial DIR", "التصلب المتعدد، DIR محوري",
            "ms/dir.jpg", "https://commons.wikimedia.org/wiki/File:Axial_DIR_MRI_of_a_brain_with_multiple_sclerosis_lesions.jpg",
            "Alice Favaretto, Davide Poggiali, Andrea Lazzarotto, Giuseppe Rolma, Francesco Causin, Paolo Gallo",
            "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", False),
        row("Multiple sclerosis, axial PSIR", "التصلب المتعدد، PSIR محوري",
            "ms/psir.jpg", "https://commons.wikimedia.org/wiki/File:Axial_PSIR_MRI_of_a_brain_with_multiple_sclerosis_lesions.jpg",
            "Alice Favaretto, Davide Poggiali, Andrea Lazzarotto, Giuseppe Rolma, Francesco Causin, Paolo Gallo",
            "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", False),
        row("Pituitary macroadenoma compressing the optic chiasm", "ورم غدي نخامي كبير يضغط التصالب البصري",
            "pituitary", "https://commons.wikimedia.org/wiki/File:Acromegaly_pituitary_macroadenoma.JPEG",
            "Philippe Chanson and Sylvie Salenave", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", False, MOD_PIT),
        row("Right cerebellopontine-angle schwannoma, post-contrast T1 axial", "ورم شوان في الزاوية الجسرية المخيخية اليمنى، T1 محوري بعد التباين",
            "schwannoma/t1ax.jpg", "https://commons.wikimedia.org/wiki/File:Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Right cerebellopontine-angle schwannoma, post-contrast T1 coronal", "ورم شوان في الزاوية الجسرية المخيخية اليمنى، T1 إكليلي بعد التباين",
            "schwannoma/t1cor.jpg", "https://commons.wikimedia.org/wiki/File:Akustikus-Schwannon_rechts_MRT_T1KM_coronar_001.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Right cerebellopontine-angle schwannoma, T2 axial", "ورم شوان في الزاوية الجسرية المخيخية اليمنى، T2 محوري",
            "schwannoma/t2ax.jpg", "https://commons.wikimedia.org/wiki/File:Akustikus-Schwannon_rechts_MRT_T2_axial_001.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Cerebellar haemorrhage on T2", "نزف مخيخي على T2",
            "ich", "https://commons.wikimedia.org/wiki/File:MRI_Cerebellum_Hemorrhage.jpg",
            "Bobjgalindo", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", True),
        row("Small cerebral haemorrhages on T2*", "نزوف دماغية صغيرة على T2*",
            "blood", "https://commons.wikimedia.org/wiki/File:Effective_T2-weighted_MRI_of_the_brain_with_a_small_hemorrhages.jpg",
            "Meng Yue Tang, Tian Wu Chen, Xiao Ming Zhang, and Xiao Hua Huang",
            "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/", False),
        row("Glioblastoma, ring-enhancing teaching image", "ورم أرومي دبقي، صورة تعليمية بتعزز حلقي",
            "gbm/ring.jpg", "https://commons.wikimedia.org/wiki/File:AFIP-00405558-Glioblastoma-Radiology.jpg",
            "Armed Forces Institute of Pathology", "Public domain", "https://creativecommons.org/publicdomain/mark/1.0/", False),
        row("Glioblastoma, enhancement that may be radionecrosis", "ورم أرومي دبقي، تعزز قد يكون نخرًا شعاعيًا",
            "gbm/recurrent.jpg", "https://commons.wikimedia.org/wiki/File:AFIP-00405589-Glioblastoma-Radiology.jpg",
            "Armed Forces Institute of Pathology", "Public domain", "https://creativecommons.org/publicdomain/mark/1.0/", False),
        row("Thoracic meningioma compressing the cord", "ورم سحائي صدري يضغط النخاع",
            "meningioma", "https://commons.wikimedia.org/wiki/File:Meningeom_im_Spinalkanal_MRT.jpg",
            "Hellerhoff", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
        row("Uterine fibroids, colourised pelvic MRI", "ألياف رحمية، رنين حوض ملوّن",
            "fibroid", "https://commons.wikimedia.org/wiki/File:Pelvic_MRI_05_fibroids.jpg",
            "Nevit Dilmen", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", True),
    ]
    for item in assets:
        for p in item["paths"]:
            if not (ROOT / p).exists():
                raise SystemExit("missing " + p)

    strip = []
    for item in assets:
        if item["stripForCommercial"]:
            strip.extend(item["paths"])
    manifest = {
        "siteUse": "non-commercial-educational",
        "note": NOTE,
        "stripForCommercial": strip,
        "assets": assets,
    }
    out = ROOT / "assets" / "licence-manifest.json"
    out.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
    print("manifest", out, "strip", len(strip))

    precache = [
        "index.html", "manifest.webmanifest", "assets/licence-manifest.json",
        "assets/css/app.css",
    ]
    for folder in ["assets/fonts", "assets/icons", "assets/js", "assets/vendor", "assets/volumes", "assets/stacks"]:
        for p in sorted((ROOT / folder).rglob("*")):
            if p.is_file() and p.name != "prep-report.json" and "OFL" not in p.name:
                # keep OFL text files, they are small and part of the font credit
                pass
            if p.is_file():
                precache.append(p.relative_to(ROOT).as_posix())
    # de-duplicate, stable
    seen = []
    for p in precache:
        if p not in seen and (ROOT / p).exists():
            seen.append(p)
    sw = ROOT / "sw.js"
    text = sw.read_text()
    start = text.index("const CACHE")
    end = text.index("self.addEventListener")
    files = json.dumps(seen, ensure_ascii=False)
    repl = 'const CACHE = "mri-sim-v2";\nconst FILES = ' + files + ";\n\n"
    sw.write_text(repl + text[end:])
    print("sw files", len(seen))


if __name__ == "__main__":
    main()
