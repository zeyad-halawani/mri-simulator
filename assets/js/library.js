/* Primary-care cases added in v2. Image findings follow the published captions of the files in assets/stacks/. */
const REGIONS = [
  { id: "spine", en: "Spine", ar: "العمود الفقري" },
  { id: "msk", en: "Knee, hip, and shoulder", ar: "الركبة والورك والكتف" },
  { id: "brain", en: "Brain", ar: "الدماغ" },
  { id: "pelvis", en: "Pelvis", ar: "الحوض" }
];

function series(dir, names) {
  return names.map(function (name) { return "assets/stacks/" + dir + "/" + name; });
}
function nums(dir, n) {
  const out = [];
  for (let i = 1; i <= n; i++) out.push("assets/stacks/" + dir + "/" + String(i).padStart(2, "0") + ".jpg");
  return out;
}

STUDIES.push(
  {
    id: "lumbar-t2",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Lumbar T2 stack · 12 slices", ar: "سلسلة T2 قطنية · ١٢ مقطعًا" },
    note: {
      en: "Twelve sagittal T2 slices released as CC0. There is no published herniation or stenosis grade for this series. Use it to practise scrolling, not to invent a report.",
      ar: "اثنا عشر مقطعًا سهميًا بترجيح T2 نُشرت بترخيص CC0. لا درجة منشورة لانفتاق أو تضيق لهذه السلسلة. استخدمها للتمرين على التمرير، لا لاختراع تقرير."
    },
    credit: { who: "Stillwaterising", licence: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Lumbar_MRI_t2-tse-rst-sagittal_01.jpg", shareAlike: false },
    sequences: [
      {
        id: "t2",
        name: { en: "T2 sagittal", ar: "T2 سهمي" },
        images: nums("lumbar-t2", 12),
        findings: [
          { slices: [4, 5, 6], x: 0.56, y: 0.46, label: { en: "Bright CSF in the thecal sac on a midline-type slice", ar: "سائل لامع في الكيس السحائي في مقطع قريب من الناصف" } }
        ]
      }
    ]
  },
  {
    id: "root",
    kind: "stack",
    plane: "sagittal",
    title: { en: "L4–5 extrusion · published root compression", ar: "انبثاق القطنية ٤–٥ · ضغط جذر منشور" },
    note: {
      en: "One published sagittal image. The file’s own description: a 15 mm disc extrusion in the left lateral recess at L4–5, compressing the left L5 root, with a dark, narrowed disc.",
      ar: "صورة سهمية منشورة واحدة. وصف الملف نفسه: انبثاق قرص ١٥ مم في التجويف الجانبي الأيسر عند القطنية ٤–٥، يضغط جذر القطنية ٥ الأيسر، مع قرص معتم ومتضيّق."
    },
    credit: { who: "Edave", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:L4-l5-disc-herniation.png", shareAlike: true },
    sequences: [
      {
        id: "t2",
        name: { en: "Sagittal", ar: "سهمي" },
        images: series("root", ["l4l5.jpg"]),
        findings: [
          { slices: [0], x: 0.58, y: 0.7, label: { en: "Published finding: L4–5 extrusion compressing the left L5 root", ar: "الموجود المنشور: انبثاق القطنية ٤–٥ يضغط جذر القطنية ٥ الأيسر" } }
        ]
      }
    ]
  },
  {
    id: "severe-hnp",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Severe L4–5 herniation · CC0", ar: "انفتاق شديد القطنية ٤–٥ · CC0" },
    note: {
      en: "The publisher’s caption, Jay Moore, CC0: a rather severe herniation of the L4–5 disc, from his own MRI. No root is named in that caption, so this page does not name one.",
      ar: "تعليق الناشر، جاي مور، CC0: انفتاق شديد نسبيًا لقرص القطنية ٤–٥، من رنينه الشخصي. التعليق لا يسمّي جذرًا، فهذه الصفحة لا تسمّي جذرًا."
    },
    credit: { who: "Jay Moore", licence: "CC0 1.0", url: "https://commons.wikimedia.org/wiki/File:Severe_herniation_of_L4-L5_disc.png", shareAlike: false },
    sequences: [
      {
        id: "t2",
        name: { en: "Sagittal", ar: "سهمي" },
        images: series("herniation", ["l4l5.jpg"]),
        findings: [
          { slices: [0], x: 0.5, y: 0.62, label: { en: "Published finding: severe L4–5 herniation", ar: "الموجود المنشور: انفتاق شديد عند القطنية ٤–٥" } }
        ]
      }
    ]
  },
  {
    id: "stenosis-roots",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Stenosis with redundant cauda equina", ar: "تضيق مع جذور ذيل فرس متعرجة" },
    note: {
      en: "Hellerhoff, CC BY-SA 4.0. Caption: redundant cauda equina roots (large, elongated, tortuous) from canal stenosis at L3–4, in an 82-year-old woman.",
      ar: "هيلرهوف، CC BY-SA 4.0. التعليق: جذور ذيل فرس متعرجة (كبيرة وممتدة وملتوية) بسبب تضيق القناة عند القطنية ٣–٤، امرأة عمرها ٨٢ سنة."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kaudaredundanz_bei_Spinalstenose_LWK_34_82W_-_MR_T2_sagittal_-_001.jpg", shareAlike: true },
    sequences: [
      {
        id: "t2",
        name: { en: "T2 sagittal", ar: "T2 سهمي" },
        images: series("stenosis", ["redundant.jpg"]),
        findings: [
          { slices: [0], x: 0.46, y: 0.4, label: { en: "Canal stenosis at L3–4", ar: "تضيق القناة عند القطنية ٣–٤" } },
          { slices: [0], x: 0.5, y: 0.62, label: { en: "Redundant, tortuous roots below the stenosis", ar: "جذور متعرجة وملتوية تحت التضيق" } }
        ]
      }
    ]
  },
  {
    id: "stenosis-67",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Lumbar stenosis and anterolisthesis", ar: "تضيق قطني وانزلاق أمامي" },
    note: {
      en: "Three sagittal slices from one published case (Jmarchn, CC BY-SA 3.0): a 67-year-old man, L4–5 stenosis, grade I L4–5 anterolisthesis, and hypertrophied interspinous ligaments (Baastrup).",
      ar: "ثلاثة مقاطع سهمية من حالة منشورة واحدة (Jmarchn،‏ CC BY-SA 3.0): رجل عمره ٦٧ سنة، تضيق عند القطنية ٤–٥، انزلاق أمامي من الدرجة الأولى، وأربطة بين الأشواك متضخمة (باستروب)."
    },
    credit: { who: "Jmarchn", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:LumbarSpinalStenosis_case1_1_7.png", shareAlike: true },
    sequences: [
      {
        id: "sag",
        name: { en: "Sagittal", ar: "سهمي" },
        images: nums("stenosis67", 3),
        findings: [
          { slices: [1], x: 0.52, y: 0.58, label: { en: "Published finding: L4–5 stenosis with grade I anterolisthesis", ar: "الموجود المنشور: تضيق القطنية ٤–٥ مع انزلاق أمامي من الدرجة الأولى" } }
        ]
      }
    ]
  },
  {
    id: "discitis",
    kind: "stack",
    plane: "multi",
    title: { en: "L3–4 spondylodiscitis · MRI and CT", ar: "التهاب قرص وفقار القطنية ٣–٤ · رنين ومقطعية" },
    note: {
      en: "Hellerhoff montage, CC BY-SA 4.0, of an 82-year-old man. The caption lists sagittal T1 and T2, axial and coronal T2/STIR, post-contrast fat-suppressed T1, and CT in three planes. It is one figure, not a scrollable single sequence.",
      ar: "لوحة هيلرهوف، CC BY-SA 4.0، لرجل عمره ٨٢ سنة. يذكر التعليق T1 وT2 السهميين، وT2/ستير المحوري والإكليلي، وT1 بعد التباين مع كبح الدهن، والمقطعية في ثلاثة مستويات. هي شكل واحد لا سلسلة تمرير لتسلسل واحد."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Spondylodiscitis_LWK_34_82M_-_MR_und_CT_-_001.jpg", shareAlike: true },
    sequences: [
      {
        id: "fig",
        name: { en: "MRI and CT figure", ar: "شكل الرنين والمقطعية" },
        images: series("discitis", ["l34.jpg"]),
        findings: [
          { slices: [0], x: 0.18, y: 0.55, label: { en: "Published finding: L3–4 spondylodiscitis", ar: "الموجود المنشور: التهاب القرص والفقار عند القطنية ٣–٤" } }
        ]
      }
    ]
  },
  {
    id: "cauda-abscess",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Epidural collection compressing the cauda equina", ar: "تجمع فوق الجافية يضغط ذيل الفرس" },
    note: {
      en: "Chan and Oh, CC BY 4.0. Caption: lumbar MRI of a 57-year-old woman. A posterior epidural collection and a posterior disc bulge compress the thecal sac and the cauda equina.",
      ar: "تشان وأوه، CC BY 4.0. التعليق: رنين قطني لامرأة عمرها ٥٧ سنة. تجمع فوق الجافية من الخلف وانتباج قرص خلفي يضغطان الكيس السحائي وذيل الفرس."
    },
    credit: { who: "Jing Jing Chan and Jen Jen Oh", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:MRI_of_the_lumbar_spine_with_abscess_in_the_posterior_epidural_space,_causing_cauda_equina_syndrome.jpg", shareAlike: false },
    sequences: [
      {
        id: "sag",
        name: { en: "Sagittal", ar: "سهمي" },
        images: series("cauda", ["abscess.jpg"]),
        findings: [
          { slices: [0], x: 0.55, y: 0.48, label: { en: "Posterior epidural collection compressing the thecal sac", ar: "تجمع فوق الجافية من الخلف يضغط الكيس السحائي" } }
        ]
      }
    ]
  },
  {
    id: "cervical-cord",
    kind: "stack",
    plane: "sagittal",
    title: { en: "C5–6 disc compressing the cord", ar: "قرص بين الفقرة ٥ و٦ الرقبية يضغط النخاع" },
    note: {
      en: "Brain&Spineman9, CC BY-SA 4.0. Caption: lateral cervical MRI with a C5–6 disc herniation compressing the spinal cord.",
      ar: "Brain&Spineman9،‏ CC BY-SA 4.0. التعليق: رنين رقبي جانبي مع انفتاق القرص بين الفقرتين ٥ و٦ يضغط النخاع."
    },
    credit: { who: "Brain&Spineman9", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Bandscheibenvorfall_zwischen_5._und_6._Halswirbel_im_MRT.png", shareAlike: true },
    sequences: [
      {
        id: "t2",
        name: { en: "Sagittal", ar: "سهمي" },
        images: series("cervical", ["c56.jpg"]),
        findings: [
          { slices: [0], x: 0.55, y: 0.58, label: { en: "C5–6 herniation indenting the cord", ar: "انفتاق بين الفقرة ٥ و٦ يضغط النخاع" } }
        ]
      }
    ]
  },
  {
    id: "meniscus",
    kind: "stack",
    plane: "multi",
    title: { en: "Meniscal tear · two published knees", ar: "تمزق هلالي · ركبتان منشورتان" },
    note: {
      en: "Two different published images, not one patient. Gouvas, CC BY-SA 3.0: sagittal fluid-sensitive image with a yellow arrow and Greek title already on the file. Lefevre and colleagues, CC BY 4.0: coronal proton-density image of a grade 2 medial meniscal tear, arrow already on the file.",
      ar: "صورتان منشورتان مختلفتان، وليستا مريضًا واحدًا. غوفاس، CC BY-SA 3.0: صورة سهمية حساسة للسائل مع سهم أصفر وعنوان يوناني على الملف. لوفيفر وزملاؤه، CC BY 4.0: صورة إكليلية كثافة بروتون لتمزق هلالي إنسي من الدرجة ٢، والسهم على الملف."
    },
    credit: { who: "Dr Harry Gouvas; Lefevre and colleagues", licence: "CC BY-SA 3.0 and CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Meniscal_Tear_MRI.jpg", shareAlike: true },
    sequences: [
      {
        id: "sag",
        name: { en: "Sagittal example", ar: "مثال سهمي" },
        images: series("meniscus", ["gouvas.jpg"]),
        findings: [
          { slices: [0], x: 0.55, y: 0.64, label: { en: "Arrow already in the file: meniscal tear", ar: "السهم موجود في الملف: تمزق هلالي" } }
        ]
      },
      {
        id: "cor",
        name: { en: "Coronal grade 2", ar: "إكليلي درجة ٢" },
        images: series("meniscus", ["grade2.jpg"]),
        findings: [
          { slices: [0], x: 0.64, y: 0.5, label: { en: "Published grade 2 medial meniscal tear", ar: "تمزق هلالي إنسي من الدرجة ٢ كما نُشر" } }
        ]
      }
    ]
  },
  {
    id: "acl",
    kind: "stack",
    plane: "sagittal",
    title: { en: "ACL rupture · PD and T1", ar: "تمزق الرباط الصليبي · PD وT1" },
    note: {
      en: "Hellerhoff, CC BY-SA 3.0. Two published images, proton-density and T1, both captioned as rupture of the anterior cruciate ligament.",
      ar: "هيلرهوف، CC BY-SA 3.0. صورتان منشورتان، كثافة البروتون وT1، والتعليق على كلتيهما تمزق الرباط الصليبي الأمامي."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:MRT_VKB-Riss_PDW.jpg", shareAlike: true },
    sequences: [
      {
        id: "pd",
        name: { en: "PD", ar: "PD" },
        images: series("acl", ["pd.jpg"]),
        findings: [
          { slices: [0], x: 0.5, y: 0.46, label: { en: "Published finding: ACL rupture", ar: "الموجود المنشور: تمزق الرباط الصليبي الأمامي" } }
        ]
      },
      {
        id: "t1",
        name: { en: "T1", ar: "T1" },
        images: series("acl", ["t1.jpg"]),
        findings: [
          { slices: [0], x: 0.52, y: 0.42, label: { en: "Same published diagnosis on the T1 image", ar: "التشخيص المنشور نفسه على صورة T1" } }
        ]
      }
    ]
  },
  {
    id: "baker",
    kind: "stack",
    plane: "multi",
    title: { en: "Lobulated Baker cyst", ar: "كيسة بيكر مفصصة" },
    note: {
      en: "Hellerhoff, CC BY-SA 4.0, a 26-year-old woman. Caption: a large lobulated Baker cyst in the usual place, passing back between semimembranosus and the medial head of gastrocnemius. Aspiration failed because the contents were extremely viscous.",
      ar: "هيلرهوف، CC BY-SA 4.0، امرأة عمرها ٢٦ سنة. التعليق: كيسة بيكر كبيرة مفصصة في مكانها المعتاد، تمر إلى الخلف بين العضلة نصف الغشائية والرأس الإنسي للتوأمية. فشل البزل لأن المحتوى شديد اللزوجة."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Grosse_lobulierte_Baker-Zyste_an_typischer_Stelle_26W_-_MR_-_001.jpg", shareAlike: true },
    sequences: [
      {
        id: "mr",
        name: { en: "Four-panel MRI", ar: "رنين من أربع لوحات" },
        images: series("baker", ["cyst.jpg"]),
        findings: [
          { slices: [0], x: 0.8, y: 0.22, label: { en: "Bright cyst behind the joint, between the two tendons", ar: "كيسة لامعة خلف المفصل بين الوترين" } }
        ]
      }
    ]
  },
  {
    id: "cuff",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Full-thickness supraspinatus tear", ar: "تمزق كامل السمك في فوق الشوك" },
    note: {
      en: "University Hospital Zurich radiology teaching file (RSatUSZ), CC BY-SA 3.0. Caption: complete tear of supraspinatus with a transmural gap of 2.4 × 2.4 cm. The picture is a sagittal fat-suppressed T2. Scanner text on the image is technical, not a patient name.",
      ar: "ملف تعليم أشعة مستشفى جامعة زيورخ (RSatUSZ)،‏ CC BY-SA 3.0. التعليق: تمزق كامل لفوق الشوك مع فجوة عابرة ٢٫٤ × ٢٫٤ سم. الصورة T2 سهمي مع كبح الدهن. نص الماسح على الصورة تقني وليس اسم مريض."
    },
    credit: { who: "RSatUSZ", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:2_MRI._Complete_tear_and_rupture_of_the_supraspinatus_tendon._Wide_transmural_damage_(2.4_x_2.4_cm)..jpg", shareAlike: true },
    sequences: [
      {
        id: "t2fs",
        name: { en: "Sagittal T2 fat-suppressed", ar: "T2 سهمي مع كبح الدهن" },
        images: series("cuff", ["supraspinatus.jpg"]),
        findings: [
          { slices: [0], x: 0.48, y: 0.36, label: { en: "Fluid-filled gap in supraspinatus, measured 2.4 cm on the file", ar: "فجوة مملوءة بالسائل في فوق الشوك، مقاسها ٢٫٤ سم على الملف" } }
        ]
      }
    ]
  },
  {
    id: "avn",
    kind: "stack",
    plane: "coronal",
    title: { en: "Femoral-head osteonecrosis", ar: "نخر رأس الفخذ" },
    note: {
      en: "Jmarchn, CC BY-SA 3.0. Caption: MRI of avascular necrosis of the left femoral head in a 45-year-old man with AIDS. The colours on the right-hand panel are already drawn on the published file. The left panel is the MRI.",
      ar: "Jmarchn،‏ CC BY-SA 3.0. التعليق: رنين لنخر انعدام التروية في رأس الفخذ الأيسر لرجل عمره ٤٥ سنة لديه إيدز. الألوان في اللوحة اليمنى مرسومة أصلًا على الملف المنشور. اللوحة اليسرى هي الرنين."
    },
    credit: { who: "Jmarchn", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Osteonecrosis_femur_2img.jpg", shareAlike: true },
    sequences: [
      {
        id: "mri",
        name: { en: "MRI and published colour panel", ar: "الرنين ولوحة الألوان المنشورة" },
        images: series("avn", ["femur.jpg"]),
        findings: [
          { slices: [0], x: 0.22, y: 0.46, label: { en: "Left femoral head: published avascular necrosis", ar: "رأس الفخذ الأيسر: نخر انعدام التروية كما نُشر" } }
        ]
      }
    ]
  },
  {
    id: "ms",
    kind: "stack",
    plane: "axial",
    title: { en: "Multiple sclerosis · DIR and PSIR", ar: "التصلب المتعدد · DIR وPSIR" },
    note: {
      en: "Favaretto and colleagues, CC BY 4.0. The two images are a pair: DIR and PSIR of the same brain. White circles and arrows are printed on the files. The paper describes cortical and juxtacortical lesions.",
      ar: "فافاريتو وزملاؤه، CC BY 4.0. الصورتان زوج: DIR وPSIR للدماغ نفسه. الدوائر والأسهم البيضاء مطبوعة على الملفين. تصف الورقة آفات قشرية ومجاورة للقشرة."
    },
    credit: { who: "Alice Favaretto and colleagues", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Axial_DIR_MRI_of_a_brain_with_multiple_sclerosis_lesions.jpg", shareAlike: false },
    sequences: [
      {
        id: "dir",
        name: { en: "DIR", ar: "DIR" },
        images: series("ms", ["dir.jpg"]),
        findings: [
          { slices: [0], label: { en: "Circles and arrows are already on the file: cortical and juxtacortical lesions", ar: "الدوائر والأسهم على الملف أصلًا: آفات قشرية ومجاورة للقشرة" } }
        ]
      },
      {
        id: "psir",
        name: { en: "PSIR", ar: "PSIR" },
        images: series("ms", ["psir.jpg"]),
        findings: [
          { slices: [0], label: { en: "PSIR of the same brain, with the paper’s markers", ar: "PSIR للدماغ نفسه مع علامات الورقة" } }
        ]
      }
    ]
  },
  {
    id: "pituitary",
    kind: "stack",
    plane: "coronal",
    title: { en: "Pituitary macroadenoma", ar: "ورم غدي كبير في النخامية" },
    note: {
      en: "Chanson and Salenave, CC BY 2.0. Caption: pituitary macroadenoma with suprasellar extension compressing the optic chiasm, in the setting of acromegaly. The header of the source file (date of birth and an id) was cropped off before this copy was made. Measurements on the right panel were already in the file.",
      ar: "شانسون وسالناف، CC BY 2.0. التعليق: ورم غدي نخامي كبير بامتداد فوق السرج يضغط التصالب البصري، في سياق ضخامة النهايات. قُصّ رأس الملف الأصلي (تاريخ الميلاد ومعرّف) قبل صنع هذه النسخة. القياسات على اللوحة اليمنى كانت في الملف."
    },
    credit: { who: "Philippe Chanson and Sylvie Salenave", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Acromegaly_pituitary_macroadenoma.JPEG", shareAlike: false },
    sequences: [
      {
        id: "cor",
        name: { en: "Coronal, before and after contrast", ar: "إكليلي، قبل التباين وبعده" },
        images: series("pituitary", ["macroadenoma.jpg"]),
        findings: [
          { slices: [0], x: 0.72, y: 0.48, label: { en: "Macroadenoma extending up and compressing the chiasm", ar: "ورم غدي كبير يمتد إلى الأعلى ويضغط التصالب" } }
        ]
      }
    ]
  },
  {
    id: "schwannoma",
    kind: "stack",
    plane: "axial",
    title: { en: "Vestibular schwannoma · right CPA", ar: "ورم شوان دهليزي · الزاوية الجسرية المخيخية اليمنى" },
    note: {
      en: "Hellerhoff, CC BY-SA 3.0. Three images of one right-sided cerebellopontine-angle schwannoma: post-contrast T1 axial, post-contrast T1 coronal, and T2 axial. On the axial pictures the patient’s right is on the left of the screen.",
      ar: "هيلرهوف، CC BY-SA 3.0. ثلاث صور لورم شوان واحد في الزاوية الجسرية المخيخية اليمنى: T1 محوري بعد التباين، وT1 إكليلي بعد التباين، وT2 محوري. في الصور المحورية يمين المريض على يسار الشاشة."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg", shareAlike: true },
    sequences: [
      {
        id: "t1ax",
        name: { en: "T1 post-contrast axial", ar: "T1 محوري بعد التباين" },
        images: series("schwannoma", ["t1ax.jpg"]),
        findings: [
          { slices: [0], x: 0.33, y: 0.58, label: { en: "Enhancing mass on the patient’s right (left of the image)", ar: "كتلة متعززة في يمين المريض (يسار الصورة)" } }
        ]
      },
      {
        id: "t1cor",
        name: { en: "T1 post-contrast coronal", ar: "T1 إكليلي بعد التباين" },
        images: series("schwannoma", ["t1cor.jpg"]),
        findings: [
          { slices: [0], x: 0.38, y: 0.55, label: { en: "Same right-sided enhancing mass, coronal", ar: "الكتلة المتعززة اليمنى نفسها، إكليليًا" } }
        ]
      },
      {
        id: "t2ax",
        name: { en: "T2 axial", ar: "T2 محوري" },
        images: series("schwannoma", ["t2ax.jpg"]),
        findings: [
          { slices: [0], x: 0.34, y: 0.55, label: { en: "The mass on T2, still on the patient’s right", ar: "الكتلة على T2، ما زالت في يمين المريض" } }
        ]
      }
    ]
  },
  {
    id: "ich",
    kind: "stack",
    plane: "coronal",
    title: { en: "Cerebellar haemorrhage on T2", ar: "نزف مخيخي على T2" },
    note: {
      en: "Bobjgalindo, CC BY-SA 4.0. Caption: deep intracerebral haemorrhage in the cerebellum. This frame is T2-weighted (TR 4450, TE 104 on the image). The dark area is the published haemorrhage, not a flow void to dismiss.",
      ar: "Bobjgalindo،‏ CC BY-SA 4.0. التعليق: نزف دماغي عميق في المخيخ. هذا الإطار بترجيح T2 (‏TR 4450 وTE 104 على الصورة). المنطقة المعتمة هي النزف المنشور، وليست فراغ جريان تتجاهله."
    },
    credit: { who: "Bobjgalindo", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:MRI_Cerebellum_Hemorrhage.jpg", shareAlike: true },
    sequences: [
      {
        id: "t2",
        name: { en: "T2 coronal", ar: "T2 إكليلي" },
        images: series("ich", ["cerebellum.jpg"]),
        findings: [
          { slices: [0], x: 0.45, y: 0.74, label: { en: "Dark cerebellar haemorrhage on this T2 image", ar: "نزف مخيخي معتم في صورة T2 هذه" } }
        ]
      }
    ]
  },
  {
    id: "microbleeds",
    kind: "stack",
    plane: "axial",
    title: { en: "Small haemorrhages on T2*", ar: "نزوف صغيرة على T2*" },
    note: {
      en: "Tang, Chen, Zhang, and Huang, CC BY 4.0. Caption: effective T2 (T2*) weighted MRI with small cerebral haemorrhages, seen as dark spots. The white arrow is already on the file.",
      ar: "تانغ وتشن وتشانغ وهوانغ، CC BY 4.0. التعليق: رنين بترجيح T2 الفعال (T2*) مع نزوف دماغية صغيرة تُرى بقعًا معتمة. السهم الأبيض على الملف أصلًا."
    },
    credit: { who: "Meng Yue Tang, Tian Wu Chen, Xiao Ming Zhang, and Xiao Hua Huang", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Effective_T2-weighted_MRI_of_the_brain_with_a_small_hemorrhages.jpg", shareAlike: false },
    sequences: [
      {
        id: "t2s",
        name: { en: "T2*", ar: "T2*" },
        images: series("blood", ["t2star.jpg"]),
        findings: [
          { slices: [0], x: 0.3, y: 0.48, label: { en: "Dark spots: the published small haemorrhages", ar: "بقع معتمة: النزوف الصغيرة المنشورة" } }
        ]
      }
    ]
  },
  {
    id: "gbm",
    kind: "stack",
    plane: "axial",
    title: { en: "Glioblastoma · two AFIP teaching images", ar: "ورم أرومي دبقي · صورتان تعليميتان من AFIP" },
    note: {
      en: "Public domain, Armed Forces Institute of Pathology. These are two teaching files, not one person’s scan on two dates. The first caption: glioblastoma usually shows a ring of contrast enhancement around a dark necrotic centre. The second caption: recurrent glioblastoma can enhance, but the same look can be radionecrosis.",
      ar: "ملك عام، معهد القوات المسلحة للباثولوجيا. هذان ملفان تعليميان، وليسا فحص شخص واحد في تاريخين. التعليق الأول: الورم الأرومي الدبقي يُظهر عادة حلقة تعزز حول مركز نخر معتم. التعليق الثاني: الورم الناكس قد يتعزز، والمظهر نفسه قد يكون نخرًا شعاعيًا."
    },
    credit: { who: "Armed Forces Institute of Pathology", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:AFIP-00405558-Glioblastoma-Radiology.jpg", shareAlike: false },
    sequences: [
      {
        id: "ring",
        name: { en: "Ring-enhancing", ar: "حلقة متعززة" },
        images: series("gbm", ["ring.jpg"]),
        findings: [
          { slices: [0], x: 0.76, y: 0.4, label: { en: "Ring of enhancement around a dark centre", ar: "حلقة تعزز حول مركز معتم" } }
        ]
      },
      {
        id: "again",
        name: { en: "Enhancement, nonspecific", ar: "تعزز غير نوعي" },
        images: series("gbm", ["recurrent.jpg"]),
        findings: [
          { slices: [0], x: 0.52, y: 0.28, label: { en: "Enhancement that the caption says is not specific for tumour", ar: "تعزز يقول التعليق إنه غير نوعي للورم" } }
        ]
      }
    ]
  },
  {
    id: "meningioma",
    kind: "stack",
    plane: "sagittal",
    title: { en: "Thoracic meningioma compressing the cord", ar: "ورم سحائي صدري يضغط النخاع" },
    note: {
      en: "Hellerhoff, CC BY-SA 3.0. Caption: thoracic meningioma. Left: post-contrast T1, sagittal, enhancing tumour in the canal. Right: T2 coronal, the tumour compressing the cord. This is not a vertebral metastasis.",
      ar: "هيلرهوف، CC BY-SA 3.0. التعليق: ورم سحائي صدري. اليسار: T1 بعد التباين، سهمي، ورم متعزز في القناة. اليمين: T2 إكليلي، الورم يضغط النخاع. هذه ليست نقيلة فقرية."
    },
    credit: { who: "Hellerhoff", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Meningeom_im_Spinalkanal_MRT.jpg", shareAlike: true },
    sequences: [
      {
        id: "pair",
        name: { en: "Post-contrast T1 and T2", ar: "T1 بعد التباين وT2" },
        images: series("meningioma", ["thoracic.jpg"]),
        findings: [
          { slices: [0], x: 0.28, y: 0.42, label: { en: "Enhancing intradural mass compressing the cord", ar: "كتلة داخل الجافية متعززة تضغط النخاع" } }
        ]
      }
    ]
  },
  {
    id: "fibroid",
    kind: "stack",
    plane: "axial",
    title: { en: "Uterine fibroids · colourised MRI", ar: "ألياف رحمية · رنين ملوّن" },
    note: {
      en: "Nevit Dilmen, CC BY-SA 3.0. Caption: uterine fibroids. The colour is in the source file. It is not the greyscale T2 a PACS will show you. Use it for the referral decision, and do not learn sequence contrast from the colours.",
      ar: "نيفيت ديلمن، CC BY-SA 3.0. التعليق: ألياف رحمية. اللون في الملف الأصلي. ليس تدرج الرمادي لـ T2 الذي ستراه في نظام الصور. استخدمه لقرار التحويل، ولا تتعلم تباين التسلسل من الألوان."
    },
    credit: { who: "Nevit Dilmen", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Pelvic_MRI_05_fibroids.jpg", shareAlike: true },
    sequences: [
      {
        id: "ax",
        name: { en: "Colourised axial", ar: "محوري ملوّن" },
        images: series("fibroid", ["axial.jpg"]),
        findings: [
          { slices: [0], x: 0.55, y: 0.48, label: { en: "Enlarged uterus with rounded masses: the published fibroids", ar: "رحم متضخم مع كتل مدوّرة: الألياف المنشورة" } }
        ]
      }
    ]
  }
);

CASES.push(
  {
    id: "lumbar-scroll",
    region: "spine",
    study: "lumbar-t2",
    seq: "t2",
    slice: 5,
    title: { en: "Three weeks of back pain, no leg pain", ar: "ألم ظهر منذ ثلاثة أسابيع بلا ألم ساق" },
    kicker: { en: "Scroll a real T2 stack. No published grade.", ar: "مرّر سلسلة T2 حقيقية. بلا درجة منشورة." },
    vignette: {
      en: "A 44-year-old woman has had low back pain for three weeks. It does not go below the knee. Power, reflexes, and perineal sensation are normal, and she passes urine normally. There is no fever, cancer history, trauma, or night pain. She wants an MRI because a neighbour had one.",
      ar: "امرأة عمرها ٤٤ سنة تعاني ألم أسفل الظهر منذ ثلاثة أسابيع. لا ينزل تحت الركبة. القوة والمنعكسات وحس العجان طبيعية، وتتبوّل بشكل طبيعي. لا حمى ولا قصة سرطان ولا رضّ ولا ألم ليلي. تريد رنينًا لأن جارتها أجرت واحدًا."
    },
    look: [
      { en: "Scroll all twelve slices, including the ends. The bright column on the midline slices is cerebrospinal fluid in the thecal sac.", ar: "مرّر المقاطع الاثني عشر كلها، بما فيها الطرفان. العمود اللامع في المقاطع الناصفة هو السائل في الكيس السحائي." },
      { en: "Count discs from the lumbosacral junction. Do not call a herniation: this series has no published grade.", ar: "عُدّ الأقراص من الوصل القطني العجزي. لا تسمِّ انفتاقًا: هذه السلسلة بلا درجة منشورة." },
      { en: "Turn the finding marker off and say out loud which slices are midline.", ar: "أطفئ علامة الموجود وقل بصوت عالٍ أي المقاطع ناصف." }
    ],
    report: {
      en: "Teaching note only: sagittal T2 stack of twelve slices, CC0, with no published disc grade. Cerebrospinal fluid is bright. No diagnosis is added by this simulator.",
      ar: "ملاحظة تعليمية فقط: سلسلة T2 سهمية من اثني عشر مقطعًا، CC0، بلا درجة قرص منشورة. السائل لامع. لا يضيف هذا المحاكي تشخيصًا."
    },
    referral: {
      level: "none",
      en: "No imaging and no referral now. Explain why, keep her active, and review if pain spreads below the knee, a deficit appears, or a red flag shows up.",
      ar: "لا تصوير ولا تحويل الآن. اشرح السبب، أبقِها نشيطة، وراجعها إذا نزل الألم تحت الركبة أو ظهر عجز أو علامة خطر."
    },
    questions: [
      {
        id: "when",
        prompt: { en: "Does she need an MRI this week?", ar: "هل تحتاج رنينًا هذا الأسبوع؟" },
        options: [
          { en: "No. Three weeks of non-specific pain with a normal examination is not an indication", ar: "لا. ألم غير نوعي منذ ثلاثة أسابيع مع فحص طبيعي ليس استطبابًا" },
          { en: "Yes, because a neighbour’s scan found a disc", ar: "نعم، لأن صورة الجارة أظهرت قرصًا" },
          { en: "Yes, CT today to rule out cancer", ar: "نعم، مقطعية اليوم لنفي السرطان" }
        ],
        answer: 0,
        why: { en: "Without red flags or true radiculopathy, early imaging does not help and often finds irrelevant disc changes. The stack is here so you can practise scrolling, not because she needs the test.", ar: "بلا علامات خطر أو ألم جذري حقيقي، التصوير المبكر لا يفيد وغالبًا يجد تغيّرات قرص لا علاقة لها. السلسلة هنا لتتمرن على التمرير، لا لأنها تحتاج الفحص." }
      },
      {
        id: "fluid",
        prompt: { en: "On these T2 slices, fluid in the thecal sac is:", ar: "في مقاطع T2 هذه، يكون السائل في الكيس السحائي:" },
        options: [
          { en: "Bright", ar: "لامعًا" },
          { en: "The same black as cortical bone", ar: "أسود كالعظم القشري" },
          { en: "Invisible, because T2 cannot show fluid", ar: "غير مرئي، لأن T2 لا يُظهر السائل" }
        ],
        answer: 0,
        why: { en: "T2 makes fluid bright. That is how you know you are on T2, and how you see the thecal sac while you scroll.", ar: "T2 يجعل السائل لامعًا. هكذا تعرف أنك على T2، وهكذا ترى الكيس السحائي وأنت تمرّر." }
      }
    ]
  },
  {
    id: "root-compression",
    region: "spine",
    study: "root",
    seq: "t2",
    slice: 0,
    title: { en: "Sciatica and a compressed L5 root", ar: "عرق النسا وجذر قطني ٥ مضغوط" },
    kicker: { en: "Published 15 mm L4–5 extrusion. Fictional clinic story.", ar: "انبثاق منشور ١٥ مم عند القطنية ٤–٥. قصة عيادة خيالية." },
    vignette: {
      en: "A 41-year-old man has had pain from the left buttock to the top of the foot for eight weeks. Big-toe extension is weak, the ankle jerk is present, saddle sensation and bladder function are normal, and there is no fever. Analgesia and staying active have not been enough. He asks if the scan means he needs an operation this week.",
      ar: "رجل عمره ٤١ سنة يشكو ألمًا من الألية اليسرى إلى ظهر القدم منذ ثمانية أسابيع. بسط إبهام القدم ضعيف، ومنعكس الكاحل موجود، وحس السرج والتبوّل طبيعيان، ولا حمى. المسكنات والحركة لم تكفِ. يسأل إن كانت الصورة تعني عملية هذا الأسبوع."
    },
    look: [
      { en: "The published caption is the finding: 15 mm extrusion in the left lateral recess at L4–5, compressing the traversing left L5 root. The disc is dark and narrowed.", ar: "التعليق المنشور هو الموجود: انبثاق ١٥ مم في التجويف الجانبي الأيسر عند القطنية ٤–٥، يضغط جذر القطنية ٥ الأيسر العابر. القرص معتم ومتضيّق." },
      { en: "A single sagittal picture does not replace axial slices when you are judging the foramen. Say that limit out loud.", ar: "صورة سهمية واحدة لا تغني عن المقاطع المحورية حين تحكم على الثقبة. قل هذا الحد بصوت عالٍ." },
      { en: "No saddle anaesthesia and no retention: this is not a cauda equina emergency, even though a root is compressed.", ar: "لا خدر سرج ولا احتباس: هذه ليست طارئ ذيل فرس، حتى مع ضغط جذر." }
    ],
    report: {
      en: "Sagittal image, as published: L4–5 disc extrusion about 15 mm in the left lateral recess, compressing the left L5 root, with loss of disc signal and height. No cauda equina compression is described in the source caption. Clinical correlation is required. Not a signed report.",
      ar: "صورة سهمية كما نُشرت: انبثاق قرص القطنية ٤–٥ بنحو ١٥ مم في التجويف الجانبي الأيسر، يضغط جذر القطنية ٥ الأيسر، مع فقد إشارة القرص وارتفاعه. لا يصف تعليق المصدر ضغط ذيل الفرس. يلزم الربط السريري. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "soon",
      en: "Outpatient spinal referral is reasonable: radicular pain and weakness have lasted eight weeks, and the published image shows root compression. Not same-day surgery, and not the emergency department, unless he develops cauda equina features or the weakness is rapidly worsening.",
      ar: "تحويل خارجي للعمود معقول: الألم الجذري والضعف منذ ثمانية أسابيع، والصورة المنشورة تُظهر ضغط الجذر. ليست جراحة في اليوم نفسه، ولا الطوارئ، إلا إذا ظهرت ملامح ذيل الفرس أو تفاقم الضعف بسرعة."
    },
    questions: [
      {
        id: "root",
        prompt: { en: "Which root does the published caption say is compressed?", ar: "أي جذر يقول التعليق المنشور إنه مضغوط؟" },
        options: [
          { en: "Left L5", ar: "القطنية ٥ اليسرى" },
          { en: "Right S1", ar: "العجزية ١ اليمنى" },
          { en: "The whole cauda equina", ar: "ذيل الفرس كله" }
        ],
        answer: 0,
        why: { en: "The file description names a left lateral-recess extrusion at L4–5 compressing the left L5 root. Do not upgrade that sentence to cauda equina.", ar: "وصف الملف يسمّي انبثاقًا في التجويف الجانبي الأيسر عند القطنية ٤–٥ يضغط جذر القطنية ٥ الأيسر. لا ترقِّ هذه الجملة إلى متلازمة ذيل الفرس." }
      },
      {
        id: "speed",
        prompt: { en: "What referral fits this story?", ar: "أي تحويل يناسب هذه القصة؟" },
        options: [
          { en: "Emergency decompression today because any root compression is an emergency", ar: "تخفيف ضغط طارئ اليوم لأن أي ضغط على جذر طارئ" },
          { en: "Outpatient spinal opinion. Emergency care only if cauda equina features or rapidly worsening weakness appear", ar: "رأي عمود في العيادة الخارجية. الطوارئ فقط إذا ظهرت ملامح ذيل الفرس أو تفاقم الضعف بسرعة" },
          { en: "No follow-up, because the scan has been done", ar: "لا متابعة، لأن الصورة أُجريت" }
        ],
        answer: 1,
        why: { en: "Root compression with matching sciatica is a reason to refer for an opinion. It is not, by itself, a same-day operation. Cauda equina features change the speed.", ar: "ضغط الجذر مع عرق نسا موافق سبب للتحويل لرأي. ليس بذاته عملية في اليوم نفسه. ملامح ذيل الفرس تغيّر السرعة." }
      }
    ]
  },
  {
    id: "severe-disc",
    region: "spine",
    study: "severe-hnp",
    seq: "t2",
    slice: 0,
    title: { en: "A severe L4–5 herniation, and nothing extra", ar: "انفتاق شديد عند القطنية ٤–٥، وبلا زيادة" },
    kicker: { en: "CC0 image. The caption names the disc and stops.", ar: "صورة CC0. التعليق يسمّي القرص ويتوقف." },
    vignette: {
      en: "A 52-year-old has had right leg pain for six weeks. Examination shows a positive straight-leg raise and no red flags. You are looking at a published image whose only caption is a severe L4–5 herniation.",
      ar: "شخص عمره ٥٢ سنة يشكو ألم الساق اليمنى منذ ستة أسابيع. الفحص يُظهر رفع الساق مستقيمة إيجابيًا وبلا علامات خطر. تنظر إلى صورة منشورة تعليقها الوحيد انفتاق شديد عند القطنية ٤–٥."
    },
    look: [
      { en: "Read the caption before you add a root level, a side, or a measurement. This caption does not give them.", ar: "اقرأ التعليق قبل أن تضيف مستوى جذر أو جهة أو قياسًا. هذا التعليق لا يعطيها." },
      { en: "The disc material and the bright sac should both be visible before you describe compression.", ar: "يجب أن ترى مادة القرص والكيس اللامع معًا قبل أن تصف الضغط." }
    ],
    report: {
      en: "As published: severe herniation of the L4–5 disc. No nerve root, side, or canal grade is stated in the source caption, so none is stated here.",
      ar: "كما نُشر: انفتاق شديد لقرص القطنية ٤–٥. لا جذر ولا جهة ولا درجة قناة في تعليق المصدر، فلا تُذكر هنا."
    },
    referral: {
      level: "soon",
      en: "If leg pain is still limiting life after a real trial of conservative care, an outpatient spinal referral is reasonable. Do not send him to the emergency department for a caption that says only “severe herniation”.",
      ar: "إذا بقي ألم الساق يحدّ الحياة بعد محاولة حقيقية للعلاج التحفظي، فتحويل خارجي للعمود معقول. لا ترسله للطوارئ بسبب تعليق يقول فقط «انفتاق شديد»."
    },
    questions: [
      {
        id: "honest",
        prompt: { en: "What may you write from this file’s caption?", ar: "ماذا يجوز أن تكتب من تعليق هذا الملف؟" },
        options: [
          { en: "Severe L4–5 herniation, and no root that the caption did not name", ar: "انفتاق شديد عند القطنية ٤–٥، وبلا جذر لم يسمّه التعليق" },
          { en: "Cauda equina syndrome", ar: "متلازمة ذيل الفرس" },
          { en: "A 15 mm left L5 compression, copied from a different case", ar: "ضغط ١٥ مم على القطنية ٥ اليسرى، منسوخ من حالة أخرى" }
        ],
        answer: 0,
        why: { en: "The 15 mm left L5 sentence belongs to a different file in this app. Mixing captions is how a teaching note becomes a false record.", ar: "جملة ١٥ مم والقطنية ٥ اليسرى تخص ملفًا آخر في هذا التطبيق. خلط التعليقات هو كيف تصير الملاحظة التعليمية سجلًا كاذبًا." }
      }
    ]
  },
  {
    id: "stenosis-claudication",
    region: "spine",
    study: "stenosis-roots",
    seq: "t2",
    slice: 0,
    title: { en: "Legs heavy after one street", ar: "ثقل الساقين بعد شارع واحد" },
    kicker: { en: "Redundant roots from L3–4 stenosis. Not acute cauda equina.", ar: "جذور متعرجة من تضيق القطنية ٣–٤. ليست متلازمة ذيل فرس حادة." },
    vignette: {
      en: "An 82-year-old woman can walk one street before both calves feel heavy. Leaning on a trolley helps. She can cycle further than she can walk. Foot pulses are present. Saddle sensation and bladder control are normal. The published image is hers in age and caption: canal stenosis at L3–4 with redundant cauda equina roots.",
      ar: "امرأة عمرها ٨٢ سنة تمشي شارعًا واحدًا ثم تثقل الساقان. الاتكاء على عربة التسوق يساعد. تستطيع ركوب الدراجة أبعد مما تمشي. نبض القدم موجود. حس السرج والتحكم بالبول طبيعيان. الصورة المنشورة توافق العمر والتعليق: تضيق القناة عند القطنية ٣–٤ مع جذور ذيل فرس متعرجة."
    },
    look: [
      { en: "Find the tight spot at L3–4, then the wavy elongated roots below it. Those roots are redundant, not a sign you have missed acute cauda equina.", ar: "جد البقعة الضيقة عند القطنية ٣–٤، ثم الجذور الممتدة المتموجة تحتها. هذه الجذور متعرجة، وليست علامة أنك فوتّ ذيل فرس حادًا." },
      { en: "Ask about saddle sensation, bladder, and bilateral weakness today. They are normal in this story.", ar: "اسأل عن حس السرج والمثانة وضعف الجهتين اليوم. هي طبيعية في هذه القصة." },
      { en: "Pulses are present and cycling is easier than walking: think neurogenic claudication, and still do not forget vascular disease in an 82-year-old.", ar: "النبض موجود وركوب الدراجة أسهل من المشي: فكّر في عرج عصبي، ولا تنسَ مرض الأوعية عند عمر ٨٢." }
    ],
    report: {
      en: "Sagittal T2, as published: spinal canal stenosis at L3–4 with redundant, elongated, tortuous cauda equina roots below the stenosis. No acute cauda equina syndrome is diagnosed from the image. Not a signed report.",
      ar: "T2 سهمي كما نُشر: تضيق القناة الشوكية عند القطنية ٣–٤ مع جذور ذيل فرس متعرجة وممتدة وملتوية تحت التضيق. لا تُشخَّص متلازمة ذيل فرس حادة من الصورة. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "soon",
      en: "Outpatient spinal referral if walking is limiting her life. Not the emergency department. Go to emergency care the same day if she develops retention, saddle anaesthesia, or rapidly worsening leg weakness.",
      ar: "تحويل خارجي للعمود إذا كان المشي يحدّ حياتها. ليست الطوارئ. الطوارئ في اليوم نفسه إذا ظهر احتباس أو خدر سرج أو ضعف ساقين يتفاقم بسرعة."
    },
    questions: [
      {
        id: "roots",
        prompt: { en: "Redundant, tortuous cauda equina roots on this image mean:", ar: "جذور ذيل الفرس المتعرجة الملتوية في هذه الصورة تعني:" },
        options: [
          { en: "Chronic tightness upstream, usually stenosis. They are not themselves acute cauda equina syndrome", ar: "ضيقًا مزمنًا في الأعلى، عادة تضيق. ليست بذاتها متلازمة ذيل فرس حادة" },
          { en: "She must go to theatre tonight", ar: "يجب أن تذهب إلى غرفة العمليات الليلة" },
          { en: "A normal finding at age 82", ar: "موجودًا طبيعيًا عند عمر ٨٢" }
        ],
        answer: 0,
        why: { en: "Roots bunch and elongate below a tight canal. The syndrome of cauda equina is a clinical emergency: retention, saddle sensory loss, or bilateral progressive weakness. This story has none of those.", ar: "تتكدس الجذور وتطول تحت قناة ضيقة. متلازمة ذيل الفرس طارئ سريري: احتباس أو فقد حس السرج أو ضعف متفاقم في الجهتين. هذه القصة بلا شيء من ذلك." }
      },
      {
        id: "where",
        prompt: { en: "Where does the published caption put the stenosis?", ar: "أين يضع التعليق المنشور التضيق؟" },
        options: [
          { en: "L3–4", ar: "القطنية ٣–٤" },
          { en: "C5–6", ar: "الرقبية ٥–٦" },
          { en: "The foramen magnum", ar: "الثقبة الكبرى" }
        ],
        answer: 0,
        why: { en: "The caption says canal stenosis at the L3–4 level, with the redundant roots as the consequence.", ar: "يقول التعليق إن تضيق القناة عند مستوى القطنية ٣–٤، والجذور المتعرجة نتيجة لذلك." }
      }
    ]
  },
  {
    id: "listhesis",
    region: "spine",
    study: "stenosis-67",
    seq: "sag",
    slice: 1,
    title: { en: "Grade I slip and a tight canal", ar: "انزلاق من الدرجة الأولى وقناة ضيقة" },
    kicker: { en: "67-year-old man. Three sagittal slices.", ar: "رجل عمره ٦٧ سنة. ثلاثة مقاطع سهمية." },
    vignette: {
      en: "A 67-year-old man has back and buttock pain on standing. He has no saddle anaesthesia and no urinary retention. The published case is L4–5 stenosis with grade I anterolisthesis and Baastrup change of the interspinous ligaments.",
      ar: "رجل عمره ٦٧ سنة يشكو ألم الظهر والأليتين عند الوقوف. لا خدر سرج ولا احتباس بول. الحالة المنشورة تضيق عند القطنية ٤–٥ مع انزلاق أمامي من الدرجة الأولى وتغيّر باستروب في الأربطة بين الأشواك."
    },
    look: [
      { en: "Scroll the three sagittal slices. The published slip is grade I, which is a small forward step of L4 on L5, not a complete dislocation.", ar: "مرّر المقاطع السهمية الثلاثة. الانزلاق المنشور من الدرجة الأولى، وهي خطوة أمامية صغيرة للفقرة ٤ على ٥، وليست خلعًا كاملًا." },
      { en: "Baastrup means the spinous processes and the ligament between them are involved. It is not the cause of cauda equina by itself.", ar: "باستروب يعني أن النواتئ الشوكية والرباط بينها مشتركة. ليس سبب متلازمة ذيل الفرس بذاته." }
    ],
    report: {
      en: "As published for this 67-year-old man: L4–5 canal stenosis, grade I L4–5 anterolisthesis, and interspinous ligament hypertrophy in keeping with Baastrup. Three sagittal slices are shown, not a full study.",
      ar: "كما نُشر لهذا الرجل ذي ٦٧ سنة: تضيق القناة عند القطنية ٤–٥، وانزلاق أمامي من الدرجة الأولى، وتضخّم الرباط بين الأشواك بما يوافق باستروب. تُعرض ثلاثة مقاطع سهمية لا دراسة كاملة."
    },
    referral: {
      level: "soon",
      en: "Outpatient spinal or pain-service referral if standing and walking are limiting him. Emergency referral if bladder, saddle sensation, or leg power change.",
      ar: "تحويل خارجي للعمود أو عيادة الألم إذا كان الوقوف والمشي يحدّانه. تحويل طارئ إذا تغيّر البول أو حس السرج أو قوة الساق."
    },
    questions: [
      {
        id: "grade",
        prompt: { en: "Grade I anterolisthesis on this case means:", ar: "الانزلاق الأمامي من الدرجة الأولى في هذه الحالة يعني:" },
        options: [
          { en: "A small forward slip of L4 on L5, as published", ar: "انزلاقًا أماميًا صغيرًا للفقرة ٤ على ٥، كما نُشر" },
          { en: "The vertebral body has left the spine", ar: "أن جسم الفقرة غادر العمود" },
          { en: "An acute fracture until proved otherwise", ar: "كسرًا حادًا حتى يثبت العكس" }
        ],
        answer: 0,
        why: { en: "The caption says grade I. That is a limited slip. It still narrows the canal together with the disc and the facet joints, which is why the case is about stenosis.", ar: "يقول التعليق الدرجة الأولى. ذلك انزلاق محدود. ما زال يضيّق القناة مع القرص والمفاصل الوجيهية، ولذلك الحالة عن التضيق." }
      }
    ]
  },
  {
    id: "infection",
    region: "spine",
    study: "discitis",
    seq: "fig",
    slice: 0,
    title: { en: "Back pain and a fever", ar: "ألم ظهر وحمى" },
    kicker: { en: "Published L3–4 spondylodiscitis. MRI and CT in one figure.", ar: "التهاب قرص وفقار منشور عند القطنية ٣–٤. الرنين والمقطعية في شكل واحد." },
    vignette: {
      en: "An 82-year-old man with diabetes has had worsening low back pain for two weeks and a fever. He is tender on percussion of the lumbar spine. There is no saddle anaesthesia. You are worried about infection, not a simple strain.",
      ar: "رجل عمره ٨٢ سنة لديه سكري، وألم أسفل الظهر يتفاقم منذ أسبوعين مع حمى. القرع على العمود القطني مؤلم. لا خدر سرج. قلقك العدوى لا الشدّ البسيط."
    },
    look: [
      { en: "This is a montage. The caption names sagittal T1 and T2, axial and coronal fluid-sensitive images, post-contrast fat-suppressed T1, and CT. Do not pretend it is one sequence.", ar: "هذه لوحة. يسمّي التعليق T1 وT2 السهميين، وصورًا حساسة للسائل محورية وإكليلية، وT1 بعد التباين مع كبح الدهن، والمقطعية. لا تدّعِ أنها تسلسل واحد." },
      { en: "Infection likes the disc and both endplates. Tumour more often spares the disc. This file is published as infection, so do not relabel it as metastasis.", ar: "العدوى تحب القرص وصفيحتي النهاية معًا. الورم غالبًا يوفر القرص. هذا الملف منشور كعدوى، فلا تعِد تسميته نقيلة." },
      { en: "Say “concern for discitis” on the request. “Back pain, please scan” hides the urgency.", ar: "اكتب «قلق من التهاب القرص» في الطلب. «ألم ظهر، أرجو التصوير» يخفي العجلة." }
    ],
    report: {
      en: "Published figure of L3–4 spondylodiscitis: MRI (T1, T2, STIR, post-contrast fat-suppressed T1) and CT. The figure is a montage. Clinical correlation, cultures, and urgent review are required. Not a signed report.",
      ar: "شكل منشور لالتهاب القرص والفقار عند القطنية ٣–٤: رنين (T1 وT2 وستير وT1 بعد التباين مع كبح الدهن) ومقطعية. الشكل لوحة. يلزم الربط السريري والزرع والمراجعة العاجلة. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "emergency",
      en: "Same-day hospital assessment. Blood cultures before antibiotics if he is stable enough to wait those minutes, urgent MRI if it will not delay care, and a spinal or infectious-diseases review. Do not book this as a routine outpatient scan in three weeks.",
      ar: "تقييم في المستشفى في اليوم نفسه. زرع دم قبل المضاد إن كان مستقرًا بما يكفي لانتظار تلك الدقائق، ورنين عاجل إذا لن يؤخر الرعاية، ومراجعة العمود أو الأمراض المعدية. لا تحجز هذا كتصوير خارجي روتيني بعد ثلاثة أسابيع."
    },
    questions: [
      {
        id: "test",
        prompt: { en: "Which test best shows discitis and an epidural collection?", ar: "أي فحص يُظهر التهاب القرص والتجمع فوق الجافية أفضل؟" },
        options: [
          { en: "MRI", ar: "الرنين" },
          { en: "Plain radiographs alone", ar: "الأشعة العادية وحدها" },
          { en: "A urine dipstick", ar: "شريط البول" }
        ],
        answer: 0,
        why: { en: "MRI sees the disc, marrow oedema, and any epidural pus. Plain films are late and poor. A urine dip does not clear the spine.", ar: "الرنين يرى القرص ووذمة النقي وأي قيح فوق الجافية. الأشعة العادية متأخرة وضعيفة. شريط البول لا يبرّئ العمود." }
      },
      {
        id: "speed2",
        prompt: { en: "Fever, diabetes, and focal spinal tenderness mean:", ar: "الحمى والسكري وإيلام موضعي في العمود تعني:" },
        options: [
          { en: "Same-day assessment, not a routine slot", ar: "تقييمًا في اليوم نفسه، لا موعدًا روتينيًا" },
          { en: "Physiotherapy for six weeks first", ar: "علاجًا طبيعيًا لستة أسابيع أولًا" },
          { en: "Reassurance, because metastasis is impossible", ar: "طمأنة، لأن النقيلة مستحيلة" }
        ],
        answer: 0,
        why: { en: "This pattern is infection until proved otherwise, and tumour can look urgent too. Either way the speed is not “six weeks of stretches”.", ar: "هذا النمط عدوى حتى يثبت العكس، والورم قد يبدو عاجلًا أيضًا. في الحالتين السرعة ليست «ستة أسابيع من التمدد»." }
      }
    ]
  },
  {
    id: "abscess-cauda",
    region: "spine",
    study: "cauda-abscess",
    seq: "sag",
    slice: 0,
    title: { en: "Retention, fever, and a compressed sac", ar: "احتباس وحمى وكيس مضغوط" },
    kicker: { en: "Real epidural collection. The decision is still emergency.", ar: "تجمع حقيقي فوق الجافية. القرار ما زال طارئًا." },
    vignette: {
      en: "A 57-year-old woman has had back pain and a fever. This morning she cannot pass urine and the skin between her legs is numb. The published image shows a posterior epidural collection and a disc bulge compressing the thecal sac and the cauda equina.",
      ar: "امرأة عمرها ٥٧ سنة تعاني ألم ظهر وحمى. منذ الصباح لا تستطيع التبوّل وجلد ما بين الفخذين مخدر. تُظهر الصورة المنشورة تجمعًا فوق الجافية من الخلف وانتباج قرص يضغطان الكيس السحائي وذيل الفرس."
    },
    look: [
      { en: "The collection is behind the sac, not only a disc in front. Infection and compression are both in the caption.", ar: "التجمع خلف الكيس، وليس قرصًا من الأمام فقط. العدوى والضغط كلاهما في التعليق." },
      { en: "The clinical emergency stands even before you open the picture: retention plus saddle numbness.", ar: "الطارئ السريري قائم حتى قبل أن تفتح الصورة: احتباس مع خدر السرج." }
    ],
    report: {
      en: "As published: posterior epidural collection and posterior disc bulge compressing the thecal sac and cauda equina. This is a surgical emergency pattern. Not a signed report.",
      ar: "كما نُشر: تجمع فوق الجافية من الخلف وانتباج قرص خلفي يضغطان الكيس السحائي وذيل الفرس. هذا نمط طارئ جراحي. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "emergency",
      en: "Emergency department now. Urgent MRI is organised there, with spinal surgeons and antibiotics. Do not send her home with a routine appointment.",
      ar: "الطوارئ الآن. يُرتَّب الرنين العاجل هناك، مع جراحي العمود والمضادات. لا تصرفها إلى البيت بموعد روتيني."
    },
    questions: [
      {
        id: "what",
        prompt: { en: "The published compression is from:", ar: "الضغط المنشور ناتج عن:" },
        options: [
          { en: "A posterior epidural collection as well as disc material", ar: "تجمع فوق الجافية من الخلف وكذلك مادة القرص" },
          { en: "A drawing added by this app", ar: "رسم أضافه هذا التطبيق" },
          { en: "A normal fat pad", ar: "وسادة دهن طبيعية" }
        ],
        answer: 0,
        why: { en: "The caption names both the posterior epidural collection and the disc bulge. That combination, with retention and saddle numbness, is an emergency.", ar: "يسمّي التعليق تجمع فوق الجافية الخلفي وانتباج القرص معًا. هذا المزيج، مع الاحتباس وخدر السرج، طارئ." }
      }
    ]
  },
  {
    id: "myelopathy",
    region: "spine",
    study: "cervical-cord",
    seq: "t2",
    slice: 0,
    title: { en: "Clumsy hands and an unsteady walk", ar: "يدان مرتبكتان ومشية غير ثابتة" },
    kicker: { en: "C5–6 disc compressing the cord.", ar: "قرص بين الفقرة ٥ و٦ الرقبية يضغط النخاع." },
    vignette: {
      en: "A 58-year-old has neck pain, dropping cups, and an unsteady gait for six weeks. The legs are stiff and the reflexes are brisk. There is no history of trauma. The published image shows a C5–6 disc herniation compressing the cord.",
      ar: "شخص عمره ٥٨ سنة يشكو ألم رقبة وإسقاط الأكواب ومشية غير ثابتة منذ ستة أسابيع. الساقان متيبستان والمنعكسات نشيطة. لا قصة رضّ. تُظهر الصورة المنشورة انفتاق القرص بين الفقرتين الرقبيتين ٥ و٦ يضغط النخاع."
    },
    look: [
      { en: "Find the disc at C5–6 and the cord in front of the bright CSF. The caption says the cord is compressed.", ar: "جد القرص بين الفقرتين ٥ و٦ والنخاع أمام السائل اللامع. يقول التعليق إن النخاع مضغوط." },
      { en: "Hand clumsiness, a stiff gait, and brisk reflexes are myelopathy. That is a different referral from mechanical neck pain.", ar: "ارتباك اليدين والمشية المتيبسة والمنعكسات النشيطة اعتلال نخاع. ذلك تحويل مختلف عن ألم الرقبة الميكانيكي." }
    ],
    report: {
      en: "Sagittal cervical MRI, as published: C5–6 disc herniation compressing the spinal cord. Clinical myelopathy. Urgent specialist review. Not a signed report.",
      ar: "رنين رقبي سهمي كما نُشر: انفتاق القرص بين الفقرتين ٥ و٦ يضغط النخاع. اعتلال نخاع سريري. مراجعة اختصاص عاجلة. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "Urgent spinal or neurosurgical pathway this week, sooner if he is deteriorating or cannot walk safely. Not a routine physiotherapy-only plan, and not “MRI in three months”.",
      ar: "مسار جراحة العمود أو الأعصاب هذا الأسبوع، وأسرع إذا كان يتدهور أو لا يستطيع المشي بأمان. ليست خطة علاج طبيعي فقط، وليس «الرنين بعد ثلاثة أشهر»."
    },
    questions: [
      {
        id: "cord",
        prompt: { en: "Clumsy hands, a stiff gait, and cord compression on MRI are:", ar: "اليدان المرتبكتان والمشية المتيبسة وضغط النخاع في الرنين هي:" },
        options: [
          { en: "Myelopathy, and the referral is urgent", ar: "اعتلال نخاع، والتحويل عاجل" },
          { en: "Ordinary neck strain", ar: "شدّ رقبة عادي" },
          { en: "A reason to avoid MRI because CT is better for the cord", ar: "سببًا لتجنب الرنين لأن المقطعية أفضل للنخاع" }
        ],
        answer: 0,
        why: { en: "MRI is the test that shows the cord. Myelopathy from a disc is not a routine neck-pain pathway.", ar: "الرنين هو الفحص الذي يُظهر النخاع. اعتلال النخاع بسبب قرص ليس مسار ألم رقبة روتينيًا." }
      }
    ]
  },
  {
    id: "meniscal-tear",
    region: "msk",
    study: "meniscus",
    seq: "sag",
    slice: 0,
    title: { en: "A locked knee after a twist", ar: "ركبة انقفلت بعد التواء" },
    kicker: { en: "Real published tears. Two knees, not one patient.", ar: "تمزقات منشورة حقيقية. ركبتان لا مريض واحد." },
    vignette: {
      en: "A 34-year-old twists a knee and now cannot fully straighten it. Joint-line tenderness is there, and the radiographs you would request under the Ottawa knee rule are assumed negative. Three weeks later it still locks. He wants “the cartilage scan” today.",
      ar: "شخص عمره ٣٤ سنة التوت ركبته ولم يعد يستطيع مدّها بالكامل. خط المفصل مؤلم، ونفترض أن الأشعة التي تطلبها وفق قاعدة أوتاوا سلبية. بعد ثلاثة أسابيع ما زالت تنقفل. يريد «صورة الغضروف» اليوم."
    },
    warning: {
      en: "The sagittal picture and the coronal picture are two published knees. Do not write one report as if they were the same person.",
      ar: "الصورة السهمية والصورة الإكليلية ركبتان منشورتان. لا تكتب تقريرًا واحدًا كأنهما الشخص نفسه."
    },
    look: [
      { en: "On the sagittal example the yellow arrow and the Greek title are already in the file. They are not drawn by this app.", ar: "في المثال السهمي السهم الأصفر والعنوان اليوناني في الملف أصلًا. ليست من رسم هذا التطبيق." },
      { en: "Switch to the coronal proton-density image. The caption calls it a grade 2 medial meniscal tear. The meniscus itself is dark; the tear signal is inside it.", ar: "انتقل إلى صورة كثافة البروتون الإكليلية. يسمّيها التعليق تمزقًا هلاليًا إنسيًا من الدرجة ٢. الهلالة نفسها معتمة؛ إشارة التمزق داخلها." },
      { en: "A locked knee is the clinical reason the scan may change care. A swollen knee on day one usually is not.", ar: "الركبة المقفلة هي السبب السريري الذي قد تغيّر به الصورة الرعاية. الركبة المتورمة في اليوم الأول عادة ليست كذلك." }
    ],
    report: {
      en: "Two published examples, reported separately. Sagittal teaching photo: meniscal tear, arrow in the source file (Gouvas). Coronal proton-density image: grade 2 medial meniscal tear, arrow in the source file (Lefevre and colleagues). Not one patient’s report.",
      ar: "مثالان منشوران، يُكتبان منفصلين. صورة تعليم سهمية: تمزق هلالي، والسهم في الملف الأصلي (غوفاس). صورة كثافة بروتون إكليلية: تمزق هلالي إنسي من الدرجة ٢، والسهم في الملف الأصلي (لوفيفر وزملاؤه). ليسا تقرير مريض واحد."
    },
    referral: {
      level: "soon",
      en: "Not an MRI on the day of the twist if he can bear weight and the radiograph is negative. A knee that truly locks, or that is still stopping work after rehabilitation, is when MRI and an orthopaedic opinion help.",
      ar: "ليس رنينًا في يوم الالتواء إذا كان يحمل الوزن والأشعة سلبية. الركبة التي تنقفل فعلًا، أو التي ما زالت توقف العمل بعد التأهيل، هي حين يفيد الرنين ورأي العظام."
    },
    questions: [
      {
        id: "arrow",
        prompt: { en: "The arrows on these meniscus pictures are:", ar: "الأسهم على صور الهلالة هذه هي:" },
        options: [
          { en: "Already printed on the published files", ar: "مطبوعة أصلًا على الملفات المنشورة" },
          { en: "Drawn by this simulator on the Open Knee specimen", ar: "رسمها هذا المحاكي على عينة Open Knee" },
          { en: "Registration markers", ar: "علامات تسجيل" }
        ],
        answer: 0,
        why: { en: "The specimen knee in the workstation has no tear and no drawn line. These arrows came with the Commons files.", ar: "ركبة العينة في محطة العمل بلا تمزق وبلا خط مرسوم. هذه الأسهم جاءت مع ملفات كومنز." }
      },
      {
        id: "whenmri",
        prompt: { en: "When does MRI change care for a meniscal tear?", ar: "متى يغيّر الرنين الرعاية في تمزق الهلالة؟" },
        options: [
          { en: "When the knee locks or symptoms persist and an operation is a real option", ar: "حين تنقفل الركبة أو تستمر الأعراض وتكون العملية خيارًا حقيقيًا" },
          { en: "For every swollen knee, before any examination", ar: "لكل ركبة متورمة، قبل أي فحص" },
          { en: "Never. Meniscal tears are not visible on MRI", ar: "أبدًا. تمزقات الهلالة لا تُرى في الرنين" }
        ],
        answer: 0,
        why: { en: "MRI is for decisions, usually about surgery or a locked knee. It is not the first picture of every sprain, and a dark meniscus with a bright line inside it is exactly the sort of finding MRI is for.", ar: "الرنين للقرارات، وعادة عن الجراحة أو الركبة المقفلة. ليس الصورة الأولى لكل التواء، والهلالة المعتمة وفي داخلها خط لامع هي تمامًا نوع الموجود الذي يُطلب الرنين من أجله." }
      }
    ]
  },
  {
    id: "acl-tear",
    region: "msk",
    study: "acl",
    seq: "pd",
    slice: 0,
    title: { en: "A pop, a swelling, and a soft Lachman", ar: "طقة وتورّم واختبار لاكمان لين" },
    kicker: { en: "Published ACL rupture on PD and T1.", ar: "تمزق صليبي منشور على PD وT1." },
    vignette: {
      en: "A 23-year-old changes direction in a game, hears a pop, and cannot continue. The knee is swollen. Radiographs are assumed not to show a fracture. Lachman is soft compared with the other knee. She asks for an MRI before she leaves the clinic.",
      ar: "شخص عمره ٢٣ سنة يغيّر الاتجاه في مباراة، ويسمع طقة، ولا يستطيع الإكمال. الركبة متورمة. نفترض أن الأشعة لا تُظهر كسرًا. اختبار لاكمان لين مقارنة بالركبة الأخرى. تطلب رنينًا قبل أن تغادر العيادة."
    },
    look: [
      { en: "Open the proton-density image and the T1 image. Both are captioned as rupture of the anterior cruciate ligament. The ligament should be a dark band in the notch; the published finding is that it is not intact.", ar: "افتح صورة كثافة البروتون وصورة T1. كلتاهما معلّقتان كتمزق للرباط الصليبي الأمامي. يفترض أن يكون الرباط شريطًا معتمًا في الثلمة؛ الموجود المنشور أنه غير سليم." },
      { en: "Fat-suppressed fluid-sensitive sequences are where a bone bruise would be bright. These two files are not captioned as a bone bruise, so do not add one.", ar: "التسلسلات الحساسة للسائل مع كبح الدهن هي حيث تكون كدمة العظم لامعة. هذان الملفان غير معلّقين ككدمة عظم، فلا تضف واحدة." }
    ],
    report: {
      en: "Proton-density and T1 images, as published: rupture of the anterior cruciate ligament. No bone-bruise caption is attached to these files. Not a signed report.",
      ar: "صور كثافة البروتون وT1 كما نُشرت: تمزق الرباط الصليبي الأمامي. لا تعليق كدمة عظم ملحق بهذين الملفين. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "soon",
      en: "Not an emergency MRI tonight if the radiograph shows no fracture and the knee is not truly locked. Early rehabilitation, then MRI and orthopaedics if she is unstable or reconstruction is a real option. Emergency care if you suspect a fracture, dislocation, or a knee that will not unlock.",
      ar: "ليس رنينًا طارئًا الليلة إذا لم تُظهر الأشعة كسرًا ولم تكن الركبة مقفلة فعلًا. تأهيل مبكر، ثم الرنين والعظام إذا كانت غير مستقرة أو إعادة البناء خيارًا حقيقيًا. الطوارئ إذا اشتبهت بكسر أو خلع أو ركبة لا تنفك."
    },
    questions: [
      {
        id: "which",
        prompt: { en: "What do both published captions say is ruptured?", ar: "ماذا يقول التعليقان المنشوران إنه متمزق؟" },
        options: [
          { en: "The anterior cruciate ligament", ar: "الرباط الصليبي الأمامي" },
          { en: "The patellar tendon only", ar: "وتر الرضفة فقط" },
          { en: "Nothing. The files are normal", ar: "لا شيء. الملفان طبيعيان" }
        ],
        answer: 0,
        why: { en: "Hellerhoff’s captions on the PD and T1 images both say rupture of the anterior cruciate ligament.", ar: "تعليقا هيلرهوف على صورتي كثافة البروتون وT1 يقولان تمزق الرباط الصليبي الأمامي." }
      },
      {
        id: "tonight",
        prompt: { en: "She is in your clinic, swollen but able to be examined, radiograph negative. MRI?", ar: "هي في عيادتك، متورمة لكن يمكن فحصها، والأشعة سلبية. الرنين؟" },
        options: [
          { en: "Not tonight. Plan rehabilitation and MRI if instability persists and surgery is being considered", ar: "ليس الليلة. خطّط للتأهيل والرنين إذا استمر عدم الاستقرار والجراحة قيد النظر" },
          { en: "MRI before you examine the knee", ar: "الرنين قبل أن تفحص الركبة" },
          { en: "MRI is useless for the ACL", ar: "الرنين لا يفيد للرباط الصليبي" }
        ],
        answer: 0,
        why: { en: "The diagnosis is often clinical. MRI plans the operation; it is not the first act of every sideline injury. A fracture or a locked knee changes that.", ar: "التشخيص غالبًا سريري. الرنين يخطّط للعملية؛ ليس أول فعل في كل إصابة ملعب. الكسر أو الركبة المقفلة يغيّران ذلك." }
      }
    ]
  },
  {
    id: "baker-cyst",
    region: "msk",
    study: "baker",
    seq: "mr",
    slice: 0,
    title: { en: "A swelling in the back of the knee", ar: "تورّم في خلف الركبة" },
    kicker: { en: "Baker cyst between two tendons. Age 26 in the file.", ar: "كيسة بيكر بين وترين. العمر ٢٦ في الملف." },
    vignette: {
      en: "A 26-year-old woman has a soft swelling behind the knee and an ache after standing. The calf is not hot, red, or suddenly swollen. The published MRI shows a large lobulated cyst in the usual Baker cyst place.",
      ar: "امرأة عمرها ٢٦ سنة لديها تورّم لين خلف الركبة وألم بعد الوقوف. الربلة ليست حارة ولا حمراء ولا متورمة فجأة. يُظهر الرنين المنشور كيسة مفصصة كبيرة في مكان كيسة بيكر المعتاد."
    },
    look: [
      { en: "The cyst is bright, lobulated, and behind the joint. The caption places it between semimembranosus and the medial head of gastrocnemius.", ar: "الكيسة لامعة ومفصصة وخلف المفصل. يضعها التعليق بين نصف الغشائية والرأس الإنسي للتوأمية." },
      { en: "The axial panel shows it in the soft tissues, not inside the bone.", ar: "اللوحة المحورية تُظهرها في الأنسجة الرخوة لا داخل العظم." },
      { en: "A suddenly swollen calf is a different question: ultrasound for deep-vein thrombosis comes before MRI.", ar: "الربلة التي تتورم فجأة سؤال مختلف: الأمواج فوق الصوتية لخثار الوريد العميق قبل الرنين." }
    ],
    report: {
      en: "As published: large lobulated Baker cyst passing posteriorly between semimembranosus and the medial head of gastrocnemius. The source notes that aspiration failed because the contents were extremely viscous. Not a signed report.",
      ar: "كما نُشر: كيسة بيكر كبيرة مفصصة تمر إلى الخلف بين نصف الغشائية والرأس الإنسي للتوأمية. يذكر المصدر أن البزل فشل لأن المحتوى شديد اللزوجة. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "none",
      en: "A typical Baker cyst with a calm calf does not need an emergency referral or an MRI as the first test. Ultrasound if you are worried about a clot. Refer if the swelling is solid, atypical, or causing nerve or vessel symptoms.",
      ar: "كيسة بيكر النموذجية مع ربلة هادئة لا تحتاج تحويلًا طارئًا ولا الرنين كفحص أول. الأمواج فوق الصوتية إذا أقلقك الخثار. حوّل إذا كان التورّم صلبًا أو غير نموذجي أو يسبب أعراض عصب أو وعاء."
    },
    questions: [
      {
        id: "place",
        prompt: { en: "Where does a Baker cyst usually sit?", ar: "أين تقعد كيسة بيكر عادة؟" },
        options: [
          { en: "Behind the knee, between semimembranosus and the medial head of gastrocnemius", ar: "خلف الركبة، بين نصف الغشائية والرأس الإنسي للتوأمية" },
          { en: "Inside the femoral shaft", ar: "داخل جدل الفخذ" },
          { en: "In the prepatellar bursa only", ar: "في الجراب أمام الرضفة فقط" }
        ],
        answer: 0,
        why: { en: "That interval is the usual place, and it is the place named in this caption. Fluid can track into the calf if the cyst ruptures, which is why a swollen calf still needs a clot excluded.", ar: "هذا الفاصل هو المكان المعتاد، وهو المكان الذي يسمّيه هذا التعليق. قد يسلك السائل إلى الربلة إذا تمزقت الكيسة، ولذلك الربلة المتورمة ما زالت تحتاج نفي الخثار." }
      },
      {
        id: "calf",
        prompt: { en: "The calf is suddenly swollen and tender. First imaging step?", ar: "الربلة متورمة فجأة ومؤلمة. أول خطوة تصوير؟" },
        options: [
          { en: "Ultrasound to look for deep-vein thrombosis", ar: "أمواج فوق صوتية للبحث عن خثار الوريد العميق" },
          { en: "Routine MRI in six weeks", ar: "رنين روتيني بعد ستة أسابيع" },
          { en: "No imaging, because Baker cysts never mimic a clot", ar: "لا تصوير، لأن كيسة بيكر لا تقلّد الخثار أبدًا" }
        ],
        answer: 0,
        why: { en: "A ruptured cyst and a clot can feel the same. Ultrasound is the first test. MRI does not rule out a clot in clinic.", ar: "الكيسة المتمزقة والخثار قد يبدوان متماثلين. الأمواج فوق الصوتية الفحص الأول. الرنين لا ينفي الخثار في العيادة." }
      }
    ]
  },
  {
    id: "cuff-tear",
    region: "msk",
    study: "cuff",
    seq: "t2fs",
    slice: 0,
    title: { en: "Cannot lift the arm past the shoulder", ar: "لا يستطيع رفع الذراع فوق الكتف" },
    kicker: { en: "Full-thickness supraspinatus tear, 2.4 cm.", ar: "تمزق كامل السمك في فوق الشوك، ٢٫٤ سم." },
    vignette: {
      en: "A 62-year-old has night pain and weak abduction. Drop-arm testing reproduces the weakness. There was no dislocation. The published image is a sagittal fat-suppressed T2 with a 2.4 cm transmural gap in supraspinatus.",
      ar: "شخص عمره ٦٢ سنة يشكو ألمًا ليليًا وضعف التبعيد. اختبار سقوط الذراع يعيد الضعف. لم يحدث خلع. الصورة المنشورة T2 سهمي مع كبح الدهن وفيها فجوة عابرة ٢٫٤ سم في فوق الشوك."
    },
    look: [
      { en: "Fluid is bright because fat is suppressed. The gap in the tendon is the bright measured defect, 2.4 cm on the file.", ar: "السائل لامع لأن الدهن مكبوحة إشارته. الفجوة في الوتر هي العيب اللامع المقاس، ٢٫٤ سم على الملف." },
      { en: "The text around the picture is the scanner’s own annotation (hospital, sequence, window). It is not a patient name.", ar: "النص حول الصورة تعليق الماسح نفسه (المستشفى والتسلسل والنافذة). ليس اسم مريض." },
      { en: "This replaces the drawn knee line: the tear is in the pixels of a published MRI.", ar: "هذا يحل محل خط الركبة المرسوم: التمزق في بكسلات رنين منشور." }
    ],
    report: {
      en: "Sagittal fat-suppressed T2, as published: complete rupture of the supraspinatus tendon with a transmural defect about 2.4 cm. Not a signed report.",
      ar: "T2 سهمي مع كبح الدهن كما نُشر: تمزق كامل لوتر فوق الشوك مع عيب عابر نحو ٢٫٤ سم. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "soon",
      en: "Many degenerative cuff tears start with analgesia and physiotherapy. Refer to orthopaedics or a shoulder service if weakness is marked, function does not return, or the tear followed a definite injury in a person for whom repair is realistic. Not an emergency overnight unless you suspect dislocation, fracture, or infection.",
      ar: "كثير من تمزقات الكفة التنكسية تبدأ بمسكّن وعلاج طبيعي. حوّل للعظام أو عيادة الكتف إذا كان الضعف واضحًا أو لم تعد الوظيفة أو جاء التمزق بعد إصابة واضحة عند من يكون الإصلاح واقعيًا له. ليس طارئًا ليلًا إلا إذا اشتبهت بخلع أو كسر أو عدوى."
    },
    questions: [
      {
        id: "gap",
        prompt: { en: "On this fat-suppressed image, the tear is:", ar: "في هذه الصورة مع كبح الدهن، يكون التمزق:" },
        options: [
          { en: "A bright fluid gap in supraspinatus, already measured on the file", ar: "فجوة سائل لامعة في فوق الشوك، مقاسة أصلًا على الملف" },
          { en: "A red line this app draws on a normal tendon", ar: "خطًا أحمر يرسمه هذا التطبيق على وتر طبيعي" },
          { en: "The humeral shaft", ar: "جدل العضد" }
        ],
        answer: 0,
        why: { en: "Fat suppression makes fluid bright and fat dark, so the gap in the tendon stands out. The 2.4 cm measurement is part of the published image.", ar: "كبح الدهن يجعل السائل لامعًا والدهن معتمًا، فتبرز الفجوة في الوتر. قياس ٢٫٤ سم جزء من الصورة المنشورة." }
      }
    ]
  },
  {
    id: "hip-avn",
    region: "msk",
    study: "avn",
    seq: "mri",
    slice: 0,
    title: { en: "Groin pain and a normal-looking start on X-ray", ar: "ألم أربية وبداية تبدو طبيعية في الأشعة" },
    kicker: { en: "Published osteonecrosis of the left femoral head.", ar: "نخر منشور في رأس الفخذ الأيسر." },
    vignette: {
      en: "A 45-year-old man with long-standing HIV has weeks of groin pain and a limp. The hip radiograph you would start with can be normal early. The published MRI is avascular necrosis of the left femoral head. The coloured panel on the right of the file is an overlay that was already published, not a segmentation made here.",
      ar: "رجل عمره ٤٥ سنة لديه فيروس نقص المناعة منذ مدة، وألم أربية وعرج منذ أسابيع. أشعة الورك التي تبدأ بها قد تكون طبيعية باكرًا. الرنين المنشور نخر انعدام التروية في رأس الفخذ الأيسر. اللوحة الملونة على يمين الملف طبقة نُشرت أصلًا، وليست تقسيمًا صُنع هنا."
    },
    look: [
      { en: "Use the left panel as the MRI. The right panel’s colours were in the source file.", ar: "استخدم اللوحة اليسرى رنينًا. ألوان اللوحة اليمنى كانت في الملف الأصلي." },
      { en: "The caption says the left femoral head. Do not flip the side because the picture feels ambiguous.", ar: "يقول التعليق رأس الفخذ الأيسر. لا تقلب الجهة لأن الصورة تبدو ملتبسة." },
      { en: "Steroids, alcohol, and HIV are classic risk factors. Groin pain plus a risk factor is a reason to image, not to stretch for months.", ar: "الستيرويد والكحول وفيروس نقص المناعة عوامل خطر كلاسيكية. ألم الأربية مع عامل خطر سبب للتصوير، لا للتمدد لأشهر." }
    ],
    report: {
      en: "As published: MRI of avascular necrosis of the left femoral head. The colour overlay on the companion panel is part of the source file. Not a signed report.",
      ar: "كما نُشر: رنين لنخر انعدام التروية في رأس الفخذ الأيسر. طبقة اللون في اللوحة المرافقة جزء من الملف الأصلي. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "Orthopaedic referral without a long delay once osteonecrosis is confirmed or strongly suspected. MRI is appropriate when the radiograph is normal and the story fits. Emergency care if he cannot walk because of sudden collapse and severe pain.",
      ar: "تحويل للعظام بلا تأخير طويل حين يتأكد النخر أو يُشتبه به بقوة. الرنين مناسب حين تكون الأشعة طبيعية والقصة توافق. الطوارئ إذا لم يستطع المشي بسبب انخماص مفاجئ وألم شديد."
    },
    questions: [
      {
        id: "side",
        prompt: { en: "Which femoral head does the caption name?", ar: "أي رأس فخذ يسمّيه التعليق؟" },
        options: [
          { en: "The left", ar: "الأيسر" },
          { en: "Neither. The file is a dog", ar: "لا أحد. الملف لكلب" },
          { en: "Both, equally", ar: "كلاهما بالتساوي" }
        ],
        answer: 0,
        why: { en: "The caption says the left femoral head of a 45-year-old man. A different Commons file is a dog and was not used.", ar: "يقول التعليق رأس الفخذ الأيسر لرجل عمره ٤٥ سنة. ملف آخر على كومنز لكلب ولم يُستخدم." }
      },
      {
        id: "xray",
        prompt: { en: "Early osteonecrosis and a normal radiograph. Next imaging?", ar: "نخر باكر وأشعة طبيعية. التصوير التالي؟" },
        options: [
          { en: "MRI", ar: "الرنين" },
          { en: "Repeat the same radiograph every two days", ar: "أعد الأشعة نفسها كل يومين" },
          { en: "No further imaging for a year", ar: "لا تصوير إضافي لسنة" }
        ],
        answer: 0,
        why: { en: "MRI shows dead bone before the radiograph collapses. Waiting a year with groin pain and a risk factor misses the window for referral.", ar: "الرنين يُظهر العظم الميت قبل أن تنخمص الأشعة. الانتظار سنة مع ألم أربية وعامل خطر يفوّت نافذة التحويل." }
      }
    ]
  },
  {
    id: "ms-plaques",
    region: "brain",
    study: "ms",
    seq: "dir",
    slice: 0,
    title: { en: "A second neurological episode", ar: "نوبة عصبية ثانية" },
    kicker: { en: "DIR and PSIR of one brain. Markers are in the files.", ar: "DIR وPSIR لدماغ واحد. العلامات في الملفين." },
    vignette: {
      en: "A 29-year-old had optic neuritis last year and now has a band of numbness. Examination is otherwise modest. You are looking at published DIR and PSIR images of multiple sclerosis lesions. The circles and arrows were printed by the paper, not by this app.",
      ar: "شخص عمره ٢٩ سنة أُصيب بالتهاب العصب البصري السنة الماضية ولديه الآن شريط من الخدر. الفحص فيما عدا ذلك متواضع. تنظر إلى صور DIR وPSIR منشورة لآفات تصلب متعدد. الدوائر والأسهم طبعتها الورقة لا هذا التطبيق."
    },
    look: [
      { en: "DIR suppresses white matter and CSF so cortical lesions stand out. PSIR is the companion sequence in the same paper.", ar: "DIR يكبح المادة البيضاء والسائل فتبرز الآفات القشرية. PSIR التسلسل المرافق في الورقة نفسها." },
      { en: "The caption describes cortical and juxtacortical lesions. Switch sequences and see that the paper says PSIR confirmed the DIR lesions and showed more.", ar: "يصف التعليق آفات قشرية ومجاورة للقشرة. بدّل التسلسل وسترى أن الورقة تقول إن PSIR أكد آفات DIR وأظهر المزيد." },
      { en: "Two slices do not let you declare dissemination in space and time by yourself. That is a neurology and full-MRI decision.", ar: "مقطعان لا يسمحان لك أن تعلن الانتشار في المكان والزمان وحدك. ذلك قرار أعصاب ورنين كامل." }
    ],
    report: {
      en: "DIR and PSIR, as published by Favaretto and colleagues: multiple sclerosis lesions, including cortical and juxtacortical lesions marked on the files. Not a complete diagnostic criteria assessment. Not a signed report.",
      ar: "DIR وPSIR كما نشرها فافاريتو وزملاؤه: آفات تصلب متعدد، منها آفات قشرية ومجاورة للقشرة معلّمة على الملفين. ليس تقييم معايير تشخيص كاملًا. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "Neurology soon, on a suspected-demyelination pathway rather than a routine slot months away. Do not start disease-modifying treatment from this teaching file.",
      ar: "الأعصاب قريبًا، على مسار اشتباه إزالة الميالين لا على موعد روتيني بعد أشهر. لا تبدأ علاجًا معدّلًا للمرض من هذا الملف التعليمي."
    },
    questions: [
      {
        id: "marks",
        prompt: { en: "The circles and arrows are:", ar: "الدوائر والأسهم هي:" },
        options: [
          { en: "Printed on the published images", ar: "مطبوعة على الصور المنشورة" },
          { en: "Proof that you have measured new lesions today", ar: "دليلًا على أنك قست آفات جديدة اليوم" },
          { en: "Added by the simulator as a guess", ar: "أضافها المحاكي تخمينًا" }
        ],
        answer: 0,
        why: { en: "The paper marked cortical and juxtacortical lesions. Your job is to know what those marks mean, not to pretend you placed them.", ar: "علّمت الورقة الآفات القشرية والمجاورة للقشرة. مهمتك أن تعرف معنى هذه العلامات، لا أن تدّعي أنك وضعتها." }
      },
      {
        id: "refer",
        prompt: { en: "A young adult with a second neurological episode. Referral?", ar: "بالغ شاب مع نوبة عصبية ثانية. التحويل؟" },
        options: [
          { en: "Neurology on an urgent suspected-demyelination pathway", ar: "الأعصاب على مسار عاجل لاشتباه إزالة الميالين" },
          { en: "Reassure and review in a year", ar: "طمئن وراجع بعد سنة" },
          { en: "Start disease-modifying therapy yourself tonight from two slices", ar: "ابدأ علاجًا معدّلًا للمرض بنفسك الليلة من مقطعين" }
        ],
        answer: 0,
        why: { en: "Two events separated in time need a specialist and a proper MRI protocol. Treatment decisions are not made from a teaching pair of slices.", ar: "حدثان منفصلان في الزمن يحتاجان مختصًا وبروتوكول رنين مناسبًا. قرارات العلاج لا تُتخذ من زوج مقاطع تعليمي." }
      }
    ]
  },
  {
    id: "pituitary-macro",
    region: "brain",
    study: "pituitary",
    seq: "cor",
    slice: 0,
    title: { en: "Headache, big hands, and a visual change", ar: "صداع ويدان كبيرتان وتغيّر في البصر" },
    kicker: { en: "Macroadenoma compressing the chiasm. Header with a date of birth was removed.", ar: "ورم غدي كبير يضغط التصالب. أُزيل رأس فيه تاريخ ميلاد." },
    vignette: {
      en: "A middle-aged adult has sweating, enlarging hands, headache, and a hint of bitemporal blur. The published image is a pituitary macroadenoma with suprasellar extension compressing the optic chiasm, from an acromegaly paper. A date of birth that was printed on the source header is not in this copy.",
      ar: "بالغ في منتصف العمر يعاني تعرقًا وتضخّم اليدين وصداعًا ولمحة من ضبابية صدغية ثنائية. الصورة المنشورة ورم غدي نخامي كبير بامتداد فوق السرج يضغط التصالب البصري، من ورقة عن ضخامة النهايات. تاريخ الميلاد الذي كان مطبوعًا على رأس المصدر ليس في هذه النسخة."
    },
    look: [
      { en: "The mass sits in and above the sella. The caption says it compresses the chiasm. The right panel is after contrast and already has measurements.", ar: "الكتلة في السرج وفوقه. يقول التعليق إنها تضغط التصالب. اللوحة اليمنى بعد التباين وفيها قياسات أصلًا." },
      { en: "Visual fields and an endocrine screen belong with the referral. You do not decide surgery from this one figure.", ar: "ساحات البصر ومسح الغدد يرافقان التحويل. لا تقرر الجراحة من هذا الشكل الواحد." }
    ],
    report: {
      en: "Coronal MRI, as published: pituitary macroadenoma with suprasellar extension compressing the optic chiasm. The source header containing a date of birth was cropped off. Not a signed report.",
      ar: "رنين إكليلي كما نُشر: ورم غدي نخامي كبير بامتداد فوق السرج يضغط التصالب البصري. قُصّ رأس المصدر الذي كان فيه تاريخ ميلاد. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "Urgent endocrinology, visual fields, and a neurosurgical pathway through that team. Chiasm compression is not a routine “headache, review in three months”.",
      ar: "غدد صم عاجلة، وساحات بصر، ومسار جراحة أعصاب عبر ذلك الفريق. ضغط التصالب ليس «صداعًا، مراجعة بعد ثلاثة أشهر» روتينيًا."
    },
    questions: [
      {
        id: "chiasm",
        prompt: { en: "What does the caption say the mass compresses?", ar: "ماذا يقول التعليق إن الكتلة تضغط؟" },
        options: [
          { en: "The optic chiasm", ar: "التصالُب البصري" },
          { en: "The cervical cord", ar: "النخاع الرقبي" },
          { en: "Nothing. It is an empty sella", ar: "لا شيء. إنه سرج فارغ" }
        ],
        answer: 0,
        why: { en: "Suprasellar extension up to the chiasm is why vision changes, and why the referral is urgent rather than casual.", ar: "الامتداد فوق السرج حتى التصالب هو سبب تغيّر البصر، وسبب أن التحويل عاجل لا عابر." }
      }
    ]
  },
  {
    id: "acoustic",
    region: "brain",
    study: "schwannoma",
    seq: "t1ax",
    slice: 0,
    title: { en: "Hearing going in one ear", ar: "السمع يضعف في أذن واحدة" },
    kicker: { en: "Right cerebellopontine-angle schwannoma. Three planes.", ar: "ورم شوان في الزاوية الجسرية المخيخية اليمنى. ثلاثة مستويات." },
    vignette: {
      en: "A 55-year-old has progressive hearing loss and tinnitus in one ear. The other ear is fine. There is no sudden complete deafness and no features of raised pressure. The published MRI is a schwannoma at the right cerebellopontine angle.",
      ar: "شخص عمره ٥٥ سنة يعاني نقص سمع وطنينًا مترقيين في أذن واحدة. الأذن الأخرى سليمة. لا صمم كامل مفاجئ ولا ملامح ارتفاع الضغط. الرنين المنشور ورم شوان في الزاوية الجسرية المخيخية اليمنى."
    },
    look: [
      { en: "On the axial post-contrast T1 the mass is bright and on the left of the image. The caption says that is the patient’s right.", ar: "في T1 المحوري بعد التباين الكتلة لامعة وعلى يسار الصورة. يقول التعليق إن ذلك يمين المريض." },
      { en: "Compare coronal post-contrast T1 and axial T2. Same mass, three views. Post-contrast T1 is the sequence that makes this tumour stand out.", ar: "قارن T1 الإكليلي بعد التباين وT2 المحوري. الكتلة نفسها، ثلاثة مشاهد. T1 بعد التباين هو التسلسل الذي يُبرز هذا الورم." },
      { en: "Unilateral progressive hearing loss needs assessment. A hearing-aid leaflet alone is not the pathway.", ar: "نقص السمع المترقي في جهة واحدة يحتاج تقييمًا. نشرة سماعة وحدها ليست المسار." }
    ],
    report: {
      en: "Post-contrast T1 axial and coronal, and T2 axial, as published: schwannoma at the right cerebellopontine angle (patient’s right is on the left of the axial images). Not a signed report.",
      ar: "T1 بعد التباين محوري وإكليلي، وT2 محوري، كما نُشر: ورم شوان في الزاوية الجسرية المخيخية اليمنى (يمين المريض على يسار الصور المحورية). ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "ENT or a skull-base pathway, with audiology, on an urgent rather than routine timetable. Same-day emergency care if there is sudden total hearing loss, severe headache, or signs of raised intracranial pressure.",
      ar: "أنف وأذن أو مسار قاعدة الجمجمة، مع السمع، بجدول عاجل لا روتيني. الطوارئ في اليوم نفسه إذا حدث صمم تام مفاجئ أو صداع شديد أو علامات ارتفاع الضغط داخل القحف."
    },
    questions: [
      {
        id: "side",
        prompt: { en: "Which side is the schwannoma on?", ar: "في أي جهة ورم الشوان؟" },
        options: [
          { en: "The patient’s right, which is the left side of the axial image", ar: "يمين المريض، وهو الجانب الأيسر من الصورة المحورية" },
          { en: "Both internal auditory canals equally", ar: "كلا القناتين السمعيتين بالتساوي" },
          { en: "The left orbit", ar: "الحجاج الأيسر" }
        ],
        answer: 0,
        why: { en: "The caption states the patient’s right, and reminds you that radiological display puts that side on the left of the axial image.", ar: "ينص التعليق على يمين المريض، ويذكّرك أن العرض الشعاعي يضع تلك الجهة على يسار الصورة المحورية." }
      },
      {
        id: "seq",
        prompt: { en: "Which of these sequences makes the tumour enhance?", ar: "أي من هذه التسلسلات يجعل الورم يتعزز؟" },
        options: [
          { en: "Post-contrast T1", ar: "T1 بعد التباين" },
          { en: "A plain radiograph of the skull", ar: "أشعة عادية للجمجمة" },
          { en: "T2 alone, because contrast is never used", ar: "T2 وحده، لأن التباين لا يُستخدم أبدًا" }
        ],
        answer: 0,
        why: { en: "The bright mass on the post-contrast T1 images is enhancement. T2 shows the mass too, but the caption’s contrast images are what make it conspicuous.", ar: "الكتلة اللامعة على صور T1 بعد التباين هي التعزز. T2 يُظهر الكتلة أيضًا، لكن صور التباين في التعليق هي ما يجعلها واضحة." }
      }
    ]
  },
  {
    id: "cerebellar-bleed",
    region: "brain",
    study: "ich",
    seq: "t2",
    slice: 0,
    title: { en: "Sudden headache, vomiting, and a warfarin history", ar: "صداع مفاجئ وقيء وقصة وارفارين" },
    kicker: { en: "T2 shows the cerebellar haemorrhage as dark.", ar: "T2 يُظهر النزف المخيخي معتمًا." },
    vignette: {
      en: "A 70-year-old on warfarin has a sudden headache, vomits, and cannot walk straight. You are in clinic. The published MRI is a later teaching image of a deep cerebellar haemorrhage, dark on this T2-weighted frame.",
      ar: "شخص عمره ٧٠ سنة على الوارفارين يعاني صداعًا مفاجئًا ويقيء ولا يستطيع المشي مستقيمًا. أنت في العيادة. الرنين المنشور صورة تعليم لاحقة لنزف مخيخي عميق، معتم في إطار T2 هذا."
    },
    look: [
      { en: "The dark focus low in the posterior fossa is the published haemorrhage. On T2, acute blood is not always bright.", ar: "البؤرة المعتمة في أسفل الحفرة الخلفية هي النزف المنشور. في T2 لا يكون الدم الحاد لامعًا دائمًا." },
      { en: "In clinic you do not wait to see this picture. Sudden headache with vomiting and ataxia on an anticoagulant is an emergency. Hospital CT is usually first.", ar: "في العيادة لا تنتظر لترى هذه الصورة. الصداع المفاجئ مع القيء والرنح على مضاد تخثر طارئ. المقطعية في المستشفى عادة أولًا." }
    ],
    report: {
      en: "T2-weighted MRI, as published: deep cerebellar haemorrhage, dark on this image. Scanner text on the frame is technical. Not a signed report, and not the test to order from clinic while the patient waits.",
      ar: "رنين بترجيح T2 كما نُشر: نزف مخيخي عميق، معتم في هذه الصورة. نص الماسح على الإطار تقني. ليس تقريرًا موقّعًا، وليس الفحص الذي تطلبه من العيادة والمريض ينتظر."
    },
    referral: {
      level: "emergency",
      en: "Emergency services now. Say anticoagulant and sudden cerebellar symptoms. Do not book an outpatient MRI.",
      ar: "الإسعاف الآن. اذكر مضاد التخثر والأعراض المخيخية المفاجئة. لا تحجز رنينًا خارجيًا."
    },
    questions: [
      {
        id: "now",
        prompt: { en: "He is in your clinic with these symptoms now. What do you do?", ar: "هو في عيادتك بهذه الأعراض الآن. ماذا تفعل؟" },
        options: [
          { en: "Emergency department now. CT there is usually the first scan", ar: "الطوارئ الآن. المقطعية هناك عادة الفحص الأول" },
          { en: "Outpatient MRI next month", ar: "رنين خارجي الشهر القادم" },
          { en: "Stop warfarin and review in a week", ar: "أوقف الوارفارين وراجعه بعد أسبوع" }
        ],
        answer: 0,
        why: { en: "This is a bleed until proved otherwise. CT is fast and sees acute blood. Stopping warfarin without an emergency assessment is not a plan.", ar: "هذا نزف حتى يثبت العكس. المقطعية سريعة وترى الدم الحاد. إيقاف الوارفارين بلا تقييم طارئ ليس خطة." }
      },
      {
        id: "dark",
        prompt: { en: "On this particular T2 image, the published haemorrhage looks:", ar: "في صورة T2 هذه تحديدًا، يبدو النزف المنشور:" },
        options: [
          { en: "Dark", ar: "معتمًا" },
          { en: "Brighter than fat, like a lipoma", ar: "ألمع من الدهن، مثل ورم شحمي" },
          { en: "It cannot be seen on MRI at all", ar: "لا يُرى في الرنين أبدًا" }
        ],
        answer: 0,
        why: { en: "Blood products change with time and with the sequence. On this T2 frame the haemorrhage is dark. A T2* image elsewhere in the app shows small bleeds as dark spots too. Do not expect every bleed to be bright.", ar: "نواتج الدم تتغير مع الزمن ومع التسلسل. في إطار T2 هذا النزف معتم. صورة T2* في مكان آخر من التطبيق تُظهر النزوف الصغيرة بقعًا معتمة أيضًا. لا تتوقع أن كل نزف لامع." }
      }
    ]
  },
  {
    id: "t2star-bleeds",
    region: "brain",
    study: "microbleeds",
    seq: "t2s",
    slice: 0,
    title: { en: "Small dark spots on a blood-sensitive sequence", ar: "بقع معتمة صغيرة على تسلسل حسّاس للدم" },
    kicker: { en: "T2* microhaemorrhages. The arrow is in the file.", ar: "نزوف دقيقة على T2*. السهم في الملف." },
    vignette: {
      en: "You are shown a published T2* image after an older patient had a scan for stepwise confusion. The caption calls the dark spots small cerebral haemorrhages. There is no acute paralysis in front of you today.",
      ar: "تُعرض عليك صورة T2* منشورة بعد أن أُجري فحص لمريض أكبر بسبب تخليط متدرّج. يسمّي التعليق البقع المعتمة نزوفًا دماغية صغيرة. لا شلل حاد أمامك اليوم."
    },
    look: [
      { en: "T2* (and SWI) make blood products bloom dark. The arrow on the file points at one of those spots.", ar: "T2* (وSWI) يجعل نواتج الدم تتفتح معتمة. السهم على الملف يشير إلى إحدى هذه البقع." },
      { en: "Do not call every black dot a vessel or a calcification without the report. The caption of this file says haemorrhage.", ar: "لا تسمِّ كل نقطة سوداء وعاءً أو تكلسًا بلا التقرير. تعليق هذا الملف يقول نزفًا." },
      { en: "If the same person had a sudden focal deficit, the pathway would be emergency care, not a teaching screenshot.", ar: "لو كان لدى الشخص نفسه عجز بؤري مفاجئ، لكان المسار الطوارئ لا لقطة تعليم." }
    ],
    report: {
      en: "T2*-weighted MRI, as published: small cerebral haemorrhages seen as hypointense foci. The arrow is part of the source image. Interpretation of cause (hypertensive microbleeds, amyloid, trauma) is not made from this single slice.",
      ar: "رنين بترجيح T2* كما نُشر: نزوف دماغية صغيرة تُرى بؤرًا منخفضة الإشارة. السهم جزء من صورة المصدر. لا يُحسم السبب (نزوف دقيقة ارتفاع ضغط، أو نشواني، أو رض) من هذا المقطع الواحد."
    },
    referral: {
      level: "soon",
      en: "This still image is not an emergency by itself. The person needs the clinician who ordered the scan to explain it, and neurology or stroke-service advice if the finding is new. Acute stroke symptoms are a different, emergency pathway.",
      ar: "هذه الصورة الثابتة ليست طارئًا بذاتها. يحتاج الشخص إلى من طلب الفحص ليشرحها، وإلى رأي الأعصاب أو خدمة السكتة إذا كان الموجود جديدًا. أعراض السكتة الحادة مسار مختلف طارئ."
    },
    questions: [
      {
        id: "spot",
        prompt: { en: "The dark spots on this T2* image are published as:", ar: "البقع المعتمة على صورة T2* هذه منشورة على أنها:" },
        options: [
          { en: "Small cerebral haemorrhages", ar: "نزوف دماغية صغيرة" },
          { en: "Normal grey matter", ar: "مادة رمادية طبيعية" },
          { en: "A meniscal tear", ar: "تمزق هلالي" }
        ],
        answer: 0,
        why: { en: "The caption says small cerebral haemorrhages, hypointense on effective T2. Blood-sensitive sequences are how MRI shows bleeds that CT can miss when they are tiny or old.", ar: "يقول التعليق نزوفًا دماغية صغيرة، منخفضة الإشارة على T2 الفعال. التسلسلات الحساسة للدم هي كيف يُظهر الرنين نزوفًا قد تفوتها المقطعية حين تكون دقيقة أو قديمة." }
      }
    ]
  },
  {
    id: "tumour",
    region: "brain",
    study: "gbm",
    seq: "ring",
    slice: 0,
    title: { en: "A first seizure and a morning headache", ar: "اختلاج أول وصداع صباحي" },
    kicker: { en: "Public-domain AFIP glioblastoma images. Not BraTS.", ar: "صور ورم أرومي دبقي من AFIP في الملك العام. ليست BraTS." },
    vignette: {
      en: "A 61-year-old has a new headache that is worse on waking, then a first seizure, then mild weakness. You need a same-day pathway. The pictures are two public-domain teaching images of glioblastoma, not one person’s before-and-after.",
      ar: "شخص عمره ٦١ سنة يعاني صداعًا جديدًا أسوأ عند الاستيقاظ، ثم اختلاجًا أول، ثم ضعفًا خفيفًا. تحتاج مسارًا في اليوم نفسه. الصورتان ملفان تعليميان في الملك العام لورم أرومي دبقي، وليستا قبل وبعد لشخص واحد."
    },
    warning: {
      en: "Two separate AFIP files. The second caption warns that enhancement after treatment can be radionecrosis rather than recurrent tumour.",
      ar: "ملفان منفصلان من AFIP. يحذّر التعليق الثاني أن التعزز بعد العلاج قد يكون نخرًا شعاعيًا لا ورمًا ناكساً."
    },
    look: [
      { en: "On the first image, find the ring of bright enhancement around a dark centre. That is the classic published description of glioblastoma, and it is not specific on its own.", ar: "في الصورة الأولى جد حلقة التعزز اللامعة حول مركز معتم. ذلك الوصف الكلاسيكي المنشور للورم الأرومي الدبقي، وهو غير نوعي وحده." },
      { en: "Open the second image. The caption says expansile enhancement can be recurrence or radionecrosis. Do not promise the patient which one from the picture.", ar: "افتح الصورة الثانية. يقول التعليق إن التعزز المتمدد قد يكون نكسًا أو نخرًا شعاعيًا. لا تعد المريض بأي منهما من الصورة." },
      { en: "A first seizure with a new headache is not a routine MRI slot.", ar: "الاختلاج الأول مع صداع جديد ليس موعد رنين روتينيًا." }
    ],
    report: {
      en: "AFIP teaching image: ring-enhancing mass with a dark centre, published as glioblastoma. Second AFIP teaching image: enhancement that the caption says is nonspecific and may be radionecrosis rather than recurrent tumour. These are not a BraTS volume and not one patient. Not a signed report.",
      ar: "صورة AFIP التعليمية: كتلة بتعزز حلقي ومركز معتم، منشورة كورم أرومي دبقي. صورة AFIP التعليمية الثانية: تعزز يقول التعليق إنه غير نوعي وقد يكون نخرًا شعاعيًا لا ورمًا ناكساً. ليستا حجم BraTS ولا مريضًا واحدًا. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "emergency",
      en: "Same-day emergency assessment. A first seizure plus headache and weakness is not outpatient imaging next month. Neurosurgery and oncology come after the hospital has imaged and stabilised the patient.",
      ar: "تقييم طارئ في اليوم نفسه. الاختلاج الأول مع الصداع والضعف ليس تصويرًا خارجيًا الشهر القادم. جراحة الأعصاب والأورام تأتي بعد أن يصوّر المستشفى ويستقر المريض."
    },
    questions: [
      {
        id: "ring",
        prompt: { en: "A ring of enhancement around a dark centre is:", ar: "حلقة تعزز حول مركز معتم هي:" },
        options: [
          { en: "The published look of this glioblastoma, and still not specific by itself", ar: "المظهر المنشور لهذا الورم الأرومي الدبقي، وما زالت غير نوعية بذاتها" },
          { en: "Proof of abscess only", ar: "دليلًا على الخراج فقط" },
          { en: "A normal choroid plexus", ar: "ضفيرة مشيمية طبيعية" }
        ],
        answer: 0,
        why: { en: "Abscess, metastasis, and other tumours can ring-enhance. This file is published as glioblastoma. The report should describe the look and not pretend the shape names the histology by itself.", ar: "الخراج والنقيلة وأورام أخرى قد تتعزز حلقيًا. هذا الملف منشور كورم أرومي دبقي. ينبغي أن يصف التقرير المظهر وألا يدّعي أن الشكل يسمّي النسيج وحده." }
      },
      {
        id: "brats",
        prompt: { en: "Is this a BraTS volume?", ar: "هل هذا حجم من BraTS؟" },
        options: [
          { en: "No. It is two public-domain AFIP images. A BraTS subject was not available without a login or a huge package", ar: "لا. هما صورتان من AFIP في الملك العام. لم يتوفر مشترك من BraTS بلا تسجيل دخول أو حزمة ضخمة" },
          { en: "Yes. BraTS is any brain picture", ar: "نعم. BraTS أي صورة دماغ" },
          { en: "Yes. The app painted a tumour onto the volunteer T1", ar: "نعم. رسم التطبيق ورمًا على T1 المتطوع" }
        ],
        answer: 0,
        why: { en: "BraTS remains out of this pack for the reasons on the Credits page. These AFIP images are what we can show, and they are labelled as such.", ar: "BraTS ما زال خارج هذه الحزمة للأسباب في صفحة الإسناد. صور AFIP هذه هي ما نستطيع عرضه، وهي معلّمة كذلك." }
      }
    ]
  },
  {
    id: "cord-tumour",
    region: "spine",
    study: "meningioma",
    seq: "pair",
    slice: 0,
    title: { en: "A sensory level and stiff legs", ar: "مستوى حسّي وساقان متيبستان" },
    kicker: { en: "Thoracic meningioma, not a metastasis and not a disc.", ar: "ورم سحائي صدري، ليس نقيلة وليس قرصًا." },
    vignette: {
      en: "A 60-year-old has a tight band around the chest, stiff legs, and a sensory level on examination. The published MRI is a thoracic meningioma: enhancing on post-contrast T1 and compressing the cord on T2.",
      ar: "شخص عمره ٦٠ سنة يشعر برباط ضاغط حول الصدر وتيبس في الساقين ومستوى حسّي في الفحص. الرنين المنشور ورم سحائي صدري: يتعزز على T1 بعد التباين ويضغط النخاع على T2."
    },
    look: [
      { en: "The left panel is post-contrast T1. The mass enhances. The right panel is T2 and shows the cord being compressed.", ar: "اللوحة اليسرى T1 بعد التباين. الكتلة تتعزز. اللوحة اليمنى T2 وتُظهر النخاع وهو يُضغط." },
      { en: "A sensory level is spinal cord until proved otherwise. Do not call this sciatica.", ar: "المستوى الحسّي نخاع شوكي حتى يثبت العكس. لا تسمِّ هذا عرق النسا." },
      { en: "The caption says meningioma. A vertebral metastasis would be a different picture, centred in bone. We do not have a redistributable metastasis MRI in this pack.", ar: "يقول التعليق ورمًا سحائيًا. النقيلة الفقرية صورة مختلفة، مركزها العظم. ليس لدينا رنين نقيلة يُسمح بإعادة نشره في هذه الحزمة." }
    ],
    report: {
      en: "As published: thoracic meningioma, enhancing on sagittal post-contrast T1, compressing the cord on coronal T2. Not a vertebral metastasis. Not a signed report.",
      ar: "كما نُشر: ورم سحائي صدري، متعزز على T1 السهمي بعد التباين، يضغط النخاع على T2 الإكليلي. ليست نقيلة فقرية. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "urgent",
      en: "Urgent spinal surgery pathway. Cord compression with a sensory level is not a routine outpatient MRI in six weeks. Same-day emergency care if he is losing the ability to walk or to pass urine.",
      ar: "مسار جراحة العمود العاجل. ضغط النخاع مع مستوى حسّي ليس رنينًا خارجيًا روتينيًا بعد ستة أسابيع. الطوارئ في اليوم نفسه إذا فقد القدرة على المشي أو التبوّل."
    },
    questions: [
      {
        id: "name",
        prompt: { en: "The published diagnosis is:", ar: "التشخيص المنشور هو:" },
        options: [
          { en: "Thoracic meningioma compressing the cord", ar: "ورم سحائي صدري يضغط النخاع" },
          { en: "L4–5 disc herniation", ar: "انفتاق القرص بين القطنية ٤ و٥" },
          { en: "Vertebral metastasis", ar: "نقيلة فقرية" }
        ],
        answer: 0,
        why: { en: "Read the caption. It is an intradural enhancing meningioma. Metastasis and disc disease are different, and this pack does not relabel the file to fill a gap.", ar: "اقرأ التعليق. إنه ورم سحائي متعزز داخل الجافية. النقيلة ومرض القرص مختلفان، وهذه الحزمة لا تعيد تسمية الملف لسد فجوة." }
      }
    ]
  },
  {
    id: "fibroids",
    region: "pelvis",
    study: "fibroid",
    seq: "ax",
    slice: 0,
    title: { en: "Heavy periods and a bulky uterus", ar: "دورات غزيرة ورحم ضخم" },
    kicker: { en: "Colourised fibroid MRI. Ultrasound comes first.", ar: "رنين ألياف ملوّن. الأمواج فوق الصوتية أولًا." },
    vignette: {
      en: "A 42-year-old has heavy periods and pressure symptoms. Examination and a pelvic ultrasound already show fibroids. She asks for an MRI “to be sure it is not cancer”. The picture is a colourised teaching MRI whose caption says uterine fibroids.",
      ar: "امرأة عمرها ٤٢ سنة تعاني دورات غزيرة وأعراض ضغط. الفحص والأمواج فوق الصوتية للحوض أظهرا أليافًا. تطلب رنينًا «لتتأكد أنه ليس سرطانًا». الصورة رنين تعليمي ملوّن يقول تعليقه أليافًا رحمية."
    },
    warning: {
      en: "The colour is in the source file. Do not learn what T1 or T2 looks like from these colours.",
      ar: "اللون في الملف الأصلي. لا تتعلم شكل T1 أو T2 من هذه الألوان."
    },
    look: [
      { en: "The uterus is enlarged and lobulated. That matches the caption. Ignore the colour map when you talk about sequence weighting.", ar: "الرحم متضخم ومفصص. ذلك يوافق التعليق. تجاهل خريطة اللون حين تتحدث عن ترجيح التسلسل." },
      { en: "Ultrasound is the first pelvic test. MRI is for planning surgery or embolisation, a very large uterus, or when ultrasound cannot tell fibroid from adenomyosis.", ar: "الأمواج فوق الصوتية أول فحص للحوض. الرنين لتخطيط الجراحة أو الإصمام، أو الرحم الكبير جدًا، أو حين لا تفرّق الأمواج بين الليف والعضال الغدي." },
      { en: "Post-menopausal bleeding, very rapid growth, or a suspicious ultrasound is a gynaecology-cancer pathway, not a routine fibroid leaflet.", ar: "النزف بعد انقطاع الطمث، أو النمو السريع جدًا، أو أمواج مريبة، مسار أورام نسائية، لا نشرة ألياف روتينية." }
    ],
    report: {
      en: "Colourised pelvic MRI, as published by Nevit Dilmen: uterine fibroids. The colour map is in the source and is not a clinical sequence. Not a signed report.",
      ar: "رنين حوض ملوّن كما نشره نيفيت ديلمن: ألياف رحمية. خريطة اللون في المصدر وليست تسلسلًا سريريًا. ليس تقريرًا موقّعًا."
    },
    referral: {
      level: "soon",
      en: "Gynaecology if bleeding or bulk symptoms affect life, or if she wants treatment. MRI is requested by that pathway when it will change the operation or the embolisation, not as the first test from clinic. Urgent referral if there are red flags for malignancy.",
      ar: "النسائية إذا أثر النزف أو أعراض الحجم في الحياة، أو إذا أرادت علاجًا. يطلب ذلك المسار الرنين حين سيغيّر العملية أو الإصمام، لا كفحص أول من العيادة. تحويل عاجل إذا كانت هناك علامات خطر للخباثة."
    },
    questions: [
      {
        id: "first",
        prompt: { en: "She has heavy periods and an ultrasound that already shows fibroids. First imaging test was:", ar: "لديها دورات غزيرة وأمواج فوق صوتية أظهرت الألياف. الفحص التصويري الأول كان:" },
        options: [
          { en: "Pelvic ultrasound, which has already been done", ar: "أمواج الحوض فوق الصوتية، وقد أُجريت" },
          { en: "MRI before any examination", ar: "الرنين قبل أي فحص" },
          { en: "CT of the pelvis as the routine first test", ar: "مقطعية الحوض كفحص أول روتيني" }
        ],
        answer: 0,
        why: { en: "Ultrasound answers the usual fibroid question. MRI is a planning test, and this colourised file is only a reminder of what a fibroid uterus can look like, not a template for sequence contrast.", ar: "الأمواج فوق الصوتية تجيب عن سؤال الليف المعتاد. الرنين فحص تخطيط، وهذا الملف الملوّن تذكير فقط بشكل الرحم ذي الألياف، لا قالبًا لتباين التسلسل." }
      }
    ]
  },
  {
    id: "bell",
    region: "brain",
    study: "brain",
    seq: "t1",
    title: { en: "A facial droop on waking", ar: "ارتخاء في الوجه عند الاستيقاظ" },
    kicker: { en: "Bell’s palsy context. This T1 is a normal volunteer, not an abnormal facial nerve.", ar: "سياق شلل بل. هذا T1 لمتطوع طبيعي، وليس عصبًا وجهيًا غير طبيعي." },
    vignette: {
      en: "A 38-year-old woke with a droop on one side of the face. The forehead is involved, the eye does not close, the ear has no vesicles, and no other cranial nerve is weak. The viewer shows a defaced volunteer T1 so you can see a normal brain. It does not show facial-nerve enhancement. We did not find a redistributable MRI of Bell’s palsy to ship.",
      ar: "شخص عمره ٣٨ سنة استيقظ بارتخاء في جهة من الوجه. الجبهة مصابة، والعين لا تُغلق، والأذن بلا حويصلات، ولا ضعف في عصب قحفي آخر. يعرض العارض T1 لمتطوع أُزيل وجهه لترى دماغًا طبيعيًا. لا يُظهر تعزز العصب الوجهي. لم نجد رنينًا لشلل بل يُسمح بإعادة نشره."
    },
    look: [
      { en: "Forehead involved means a lower-motor-neuron pattern, which is what Bell’s palsy is. A forehead that still wrinkles is an upper-motor-neuron lesion until proved otherwise, and that does need urgent imaging.", ar: "إصابة الجبهة تعني نمط عصبون حركي سفلي، وهو ما يكونه شلل بل. الجبهة التي ما زالت تتجعد آفة عصبون علوي حتى يثبت العكس، وتلك تحتاج تصويرًا عاجلًا." },
      { en: "Look at the ear for vesicles (zoster) and check the other cranial nerves. Typical isolated Bell’s palsy does not start with an MRI.", ar: "انظر إلى الأذن بحثًا عن حويصلات (هربس نطاقي) وافحص الأعصاب القحفية الأخرى. شلل بل المعزول النموذجي لا يبدأ بالرنين." },
      { en: "Protect the eye. Steroids are often used early; follow local guidance rather than a dose invented here.", ar: "احمِ العين. الستيرويد يُستخدم غالبًا باكرًا؛ اتبع الإرشاد المحلي لا جرعة تُختلق هنا." }
    ],
    report: {
      en: "No facial-nerve MRI is in this pack. The on-screen T1 is a defaced healthy volunteer and must not be reported as Bell’s palsy. The clinic note records forehead involvement, eye care, and why imaging was not requested.",
      ar: "لا رنين للعصب الوجهي في هذه الحزمة. صورة T1 على الشاشة لمتطوع سليم أُزيل وجهه ولا تُكتب كتقرير شلل بل. تسجّل ملاحظة العيادة إصابة الجبهة والعناية بالعين ولماذا لم يُطلب التصوير."
    },
    referral: {
      level: "none",
      en: "No MRI and no emergency referral for a typical isolated Bell’s palsy. Same-day primary care for eye protection and treatment. Urgent imaging and neurology or ENT if the forehead is spared, another cranial nerve is involved, it is bilateral, or there is no recovery over the following weeks.",
      ar: "لا رنين ولا تحويل طارئ لشلل بل المعزول النموذجي. رعاية أولية في اليوم نفسه لحماية العين والعلاج. تصوير وأعصاب أو أنف وأذن عاجلة إذا سُلمت الجبهة أو اشترك عصب قحفي آخر أو كان ثنائيًا أو لم يحدث تحسن خلال الأسابيع التالية."
    },
    questions: [
      {
        id: "forehead",
        prompt: { en: "The forehead is weak on the same side as the mouth. This pattern is:", ar: "الجبهة ضعيفة في الجهة نفسها للفم. هذا النمط:" },
        options: [
          { en: "Lower motor neuron, in keeping with Bell’s palsy if it is isolated", ar: "عصبون حركي سفلي، بما يوافق شلل بل إذا كان معزولًا" },
          { en: "Always a hemispheric stroke, so book a routine MRI", ar: "سكتة نصف كروية دائمًا، فاحجز رنينًا روتينيًا" },
          { en: "A reason to order MRI before you examine the ear", ar: "سببًا لطلب الرنين قبل أن تفحص الأذن" }
        ],
        answer: 0,
        why: { en: "The forehead is supplied in a way that a typical hemisphere stroke spares it. Involvement of the forehead points to the facial nerve. Sparing of the forehead is the pattern that must not be called Bell’s palsy.", ar: "تُعصَّب الجبهة بطريقة توفرها سكتة نصف الكرة المعتادة. إصابة الجبهة تشير إلى العصب الوجهي. سلامة الجبهة هي النمط الذي لا يجوز تسميته شلل بل." }
      },
      {
        id: "image",
        prompt: { en: "What is true of the brain image on screen during this case?", ar: "ما الصحيح عن صورة الدماغ على الشاشة في هذه الحالة؟" },
        options: [
          { en: "It is a defaced volunteer T1, not an MRI of facial-nerve enhancement", ar: "إنها T1 لمتطوع أُزيل وجهه، وليست رنين تعزز العصب الوجهي" },
          { en: "It proves enhancement of the facial nerve", ar: "تثبت تعزز العصب الوجهي" },
          { en: "It is a BraTS tumour", ar: "إنها ورم من BraTS" }
        ],
        answer: 0,
        why: { en: "We did not ship a Bell’s palsy MRI. Saying this volunteer scan shows nerve enhancement would be false. The decision is clinical.", ar: "لم نضمّن رنين شلل بل. القول إن فحص هذا المتطوع يُظهر تعزز العصب قول كاذب. القرار سريري." }
      }
    ]
  }
);

LEARN.push({
  id: "referrals",
  title: { en: "How fast to refer", ar: "ما سرعة التحويل" },
  blocks: [
    { type: "p", en: "Emergency, same hour: cauda equina features, a suspected epidural abscess with deficit or retention, sudden cerebellar symptoms on an anticoagulant, ongoing stroke symptoms, thunderclap headache. You transfer the patient. You do not book the MRI yourself for next week.", ar: "طوارئ، في الساعة نفسها: ملامح ذيل الفرس، اشتباه خراج فوق الجافية مع عجز أو احتباس، أعراض مخيخية مفاجئة على مضاد تخثر، أعراض سكتة مستمرة، صداع رعدي. تنقل المريض. لا تحجز الرنين بنفسك للأسبوع القادم." },
    { type: "p", en: "Urgent, this week and sometimes today: cord compression or myelopathy, discitis without collapse, a first seizure with headache, chiasm compression, a second neurological episode suggestive of demyelination, unilateral progressive hearing loss, confirmed femoral-head osteonecrosis.", ar: "عاجل، هذا الأسبوع وأحيانًا اليوم: ضغط النخاع أو اعتلاله، التهاب القرص بلا انهيار، اختلاج أول مع صداع، ضغط التصالب، نوبة عصبية ثانية توحي بإزالة الميالين، نقص سمع مترقٍ في جهة واحدة، نخر رأس الفخذ المؤكد." },
    { type: "p", en: "Outpatient, when the scan or the story will change a decision: sciatica that has not settled and matches a compressed root, neurogenic claudication from stenosis, a locked knee or an unstable ACL when surgery is realistic, a cuff tear with weakness that rehabilitation has not restored, fibroids when gynaecology is planning an operation.", ar: "خارجي، حين تغيّر الصورة أو القصة قرارًا: عرق نسا لم يهدأ ويوافق جذرًا مضغوطًا، عرج عصبي من تضيق، ركبة مقفلة أو رباط صليبي غير مستقر والجراحة واقعية، تمزق كفة مع ضعف لم يعده التأهيل، ألياف حين تخطّط النسائية لعملية." },
    { type: "p", en: "Usually no MRI from clinic: stable migraine, three weeks of non-specific back pain, a typical isolated Bell’s palsy, a Baker cyst with a calm calf, a sprain on day one. Say why you are not scanning.", ar: "عادة بلا رنين من العيادة: الشقيقة المستقرة، ثلاثة أسابيع من ألم ظهر غير نوعي، شلل بل المعزول النموذجي، كيسة بيكر مع ربلة هادئة، التواء في اليوم الأول. قل لماذا لا تصوّر." }
  ]
});
