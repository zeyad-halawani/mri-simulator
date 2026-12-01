/* Teaching content. Original wording. Image findings follow the published grades and the volumes in this pack. */
const STUDIES = [
  {
    id: "spider",
    kind: "spine",
    plane: "sagittal",
    title: { en: "Lumbar spine · SPIDER study 12", ar: "العمود القطني · دراسة SPIDER رقم ١٢" },
    note: {
      en: "Sagittal T1 and T2 from one published low-back-pain study (male, 1.5T). The two series are not fused. Levels are counted from the lumbosacral junction on the midline slice. The L4–L5 disc is the coral label.",
      ar: "T1 وT2 سهميان من دراسة منشورة لألم أسفل الظهر (ذكر، ١٫٥ تسلا). السلسلتان غير مدمجتين. حُسبت المستويات من الوصل القطني العجزي في المقطع الناصف. القرص بين الفقرتين الرابعة والخامسة القطنيتين هو الوسم المرجاني."
    },
    sequences: [
      { id: "t2", name: { en: "T2", ar: "T2" }, url: "assets/volumes/spider-12-t2.nii.gz", cal: [0, 1500], labelUrl: "assets/volumes/spider-12-t2-labels.nii.gz" },
      { id: "t1", name: { en: "T1", ar: "T1" }, url: "assets/volumes/spider-12-t1.nii.gz", cal: [0, 1400] }
    ]
  },
  {
    id: "stroke",
    kind: "lesion",
    plane: "axial",
    title: { en: "Stroke MRI · ISLES sub-strokecase0062", ar: "رنين السكتة · ISLES الحالة 0062" },
    note: {
      en: "Skull-stripped FLAIR, DWI (b=1000) and ADC. FLAIR was resampled onto the DWI grid so the slices line up; it was not acquired that way. Red is the published expert infarct mask. It lies in the right cerebral hemisphere (RAS coordinates).",
      ar: "فلير وDWI‏ (b=1000) وADC بعد إزالة الجمجمة. أُعيد أخذ عينات فلير على شبكة DWI لتتحاذى المقاطع؛ لم يُلتقط هكذا. الأحمر قناع الاحتشاء الخبير المنشور. الآفة في نصف الكرة المخية الأيمن (إحداثيات RAS)."
    },
    sequences: [
      { id: "dwi", name: { en: "DWI", ar: "DWI" }, url: "assets/volumes/isles-0062-dwi.nii.gz", cal: [0, 3200], labelUrl: "assets/volumes/isles-0062-lesion.nii.gz" },
      { id: "adc", name: { en: "ADC", ar: "ADC" }, url: "assets/volumes/isles-0062-adc.nii.gz", cal: [400, 2800], labelUrl: "assets/volumes/isles-0062-lesion.nii.gz" },
      { id: "flair", name: { en: "FLAIR", ar: "FLAIR" }, url: "assets/volumes/isles-0062-flair.nii.gz", cal: [0, 3400], labelUrl: "assets/volumes/isles-0062-lesion.nii.gz" }
    ]
  },
  {
    id: "brain",
    kind: "none",
    plane: "axial",
    title: { en: "Defaced T1 · AOMIC-PIOP1 sub-0001", ar: "T1 بعد إزالة الوجه · AOMIC-PIOP1" },
    note: {
      en: "One defaced research T1 from a healthy-volunteer dataset. There is no T2 or FLAIR in this study. The face is not in the volume. Do not treat it as a clinical patient.",
      ar: "T1 بحثي واحد بعد إزالة الوجه من متطوعين أصحاء. لا يوجد T2 أو فلير في هذه الدراسة. الوجه غير موجود في الحجم. لا تتعامل معه كمريض سريري."
    },
    sequences: [
      { id: "t1", name: { en: "T1", ar: "T1" }, url: "assets/volumes/aomic-0001-t1.nii.gz", cal: [0, 3600] }
    ]
  },
  {
    id: "knee",
    kind: "knee",
    plane: "sagittal",
    title: { en: "Knee specimen · Open Knee(s) oks001", ar: "عينة ركبة · Open Knee(s) oks001" },
    note: {
      en: "Cadaveric right knee, proton-density turbo spin echo in three planes. Published donor description: 71-year-old male. Round objects at the edge are the project’s registration markers, not loose bodies. In-plane pixels were downsampled to about 1.4 mm. No clinical tear is present.",
      ar: "ركبة يمنى من جثة، كثافة بروتون بتوربو سبين إيكو في ثلاثة مستويات. وصف المتبرع المنشور: ذكر ٧١ سنة. الأجسام المستديرة على الحافة علامات تسجيل المشروع وليست أجسامًا حرة. خُفّضت البكسلات داخل المستوى إلى نحو ١٫٤ مم. لا يوجد تمزق سريري."
    },
    sequences: [
      { id: "sag", name: { en: "PD sagittal", ar: "PD سهمي" }, url: "assets/volumes/openknee-oks001-pd-sag.nii.gz", cal: [0, 3400] },
      { id: "ax", name: { en: "PD axial", ar: "PD محوري" }, url: "assets/volumes/openknee-oks001-pd-ax.nii.gz", cal: [0, 3400] },
      { id: "cor", name: { en: "PD coronal", ar: "PD إكليلي" }, url: "assets/volumes/openknee-oks001-pd-cor.nii.gz", cal: [0, 3400] }
    ]
  }
];

const CASES = [
  {
    id: "back-pain",
    study: "spider",
    seq: "t2",
    title: { en: "Sciatica for ten weeks", ar: "عرق النسا منذ عشرة أسابيع" },
    kicker: { en: "Lumbar MRI · fictional vignette, real published images", ar: "رنين قطني · سيناريو خيالي وصور منشورة حقيقية" },
    vignette: {
      en: "A 48-year-old man has had pain from the right buttock to the top of the foot for 10 weeks. Straight-leg raise on the right reproduces the pain. Power, reflexes, and perineal sensation are normal, he passes urine normally, and he has no fever, cancer history, or night sweats. Analgesia and staying active have not been enough. He asks whether he needs a scan.",
      ar: "رجل عمره ٤٨ سنة يشكو ألمًا من الألية اليمنى إلى ظهر القدم منذ ١٠ أسابيع. رفع الساق مستقيمة على اليمين يعيد الألم. القوة والمنعكسات وحس العجان طبيعية، ويتبول بشكل طبيعي، ولا حمى ولا قصة سرطان ولا تعرق ليلي. المسكنات والحركة لم تكفِ. يسأل إن كان يحتاج صورة."
    },
    look: [
      { en: "Confirm you are looking at sagittal T2: fluid in the thecal sac is bright, and a healthy nucleus is brighter than the annulus.", ar: "تأكد أنك على T2 السهمي: السائل في الكيس السحائي لامع، والنواة السليمة ألمع من الحلقة." },
      { en: "Switch to T1. Marrow fat is bright and CSF is dark. Use T1 for anatomy and for marrow, not as the main disc sequence.", ar: "انتقل إلى T1. دهن النقي لامع والسائل الداكن. استخدم T1 للتشريح والنقي، لا كتسلسل الأقراص الرئيسي." },
      { en: "On this study the published grade at L4–L5 (coral disc) is herniation, narrowing, and Pfirrmann 4. That disc is much darker on T2 than the discs above it. L5–S1 is graded as a bulge only, Pfirrmann 2. Other discs are Pfirrmann 2.", ar: "في هذه الدراسة الدرجة المنشورة عند الفقرة القطنية ٤–٥ (القرص المرجاني) هي انفتاق وتضيق وبيرمان ٤. هذا القرص أعتم بكثير على T2 من الأقراص فوقه. القطنية ٥–العجزية ١ مصنّفة انتفاخًا فقط، بيرمان ٢. بقية الأقراص بيرمان ٢." },
      { en: "Scroll off the midline. A herniation is a contour, not a single pixel on one slice. This teaching pass is not a signed radiology report.", ar: "مرّر خارج الخط الناصف. الانفتاق محيط، وليس بكسلًا واحدًا في مقطع. هذه قراءة تعليمية وليست تقرير أشعة موقّعًا." }
    ],
    report: {
      en: "Sagittal T2-weighted images show marked loss of nuclear T2 signal at L4–L5, in keeping with the published grade of disc narrowing and herniation (Pfirrmann 4). L5–S1 is graded as a bulge with preserved signal (Pfirrmann 2). No cauda equina syndrome is diagnosed from this image set. Clinical correlation is required.",
      ar: "تظهر الصور السهمية بترجيح T2 فقدًا واضحًا لإشارة النواة عند القطنية ٤–٥، بما يوافق الدرجة المنشورة من تضيق القرص والانفتاق (بيرمان ٤). القطنية ٥–العجزية ١ مصنّفة انتفاخًا مع بقاء الإشارة (بيرمان ٢). لا تُشخَّص متلازمة ذيل الفرس من هذه الصور. يلزم الربط السريري."
    },
    questions: [
      {
        id: "when",
        prompt: { en: "Most appropriate imaging plan for this man?", ar: "أنسب خطة تصوير لهذا الرجل؟" },
        options: [
          { en: "Emergency MRI today, before any examination", ar: "رنين طارئ اليوم قبل أي فحص" },
          { en: "Outpatient lumbar MRI: radicular pain has lasted well beyond a few weeks and a scan may change the referral", ar: "رنين قطني غير عاجل: الألم الجذري تجاوز عدة أسابيع وقد تغيّر الصورة قرار التحويل" },
          { en: "MRI has no role once sciatica has lasted more than a week", ar: "لا دور للرنين إذا استمر عرق النسا أكثر من أسبوع" },
          { en: "Lumbar CT first, because CT shows discs better than MRI", ar: "أشعة مقطعية قطنية أولًا لأن المقطعية تُظهر الأقراص أفضل من الرنين" }
        ],
        answer: 1,
        why: { en: "Without red flags, early imaging rarely helps acute low back pain. Persisting radiculopathy after a real trial of conservative care is a usual reason for a non-urgent lumbar MRI. CT is not the first test for disc material. Same-day MRI is for cauda equina, suspected infection, cancer with deficit, or a worsening neurological deficit.", ar: "من دون علامات الخطر، التصوير المبكر نادرًا ما يفيد ألم الظهر الحاد. استمرار الألم الجذري بعد محاولة حقيقية للعلاج التحفظي سبب معتاد لرنين قطني غير عاجل. المقطعية ليست الفحص الأول لمادة القرص. الرنين في اليوم نفسه لمتلازمة ذيل الفرس أو الاشتباه بعدوى أو سرطان مع عجز أو عجز عصبي متفاقم." }
      },
      {
        id: "bright",
        prompt: { en: "On T2, cerebrospinal fluid in the thecal sac is usually:", ar: "في T2 يكون السائل الدماغي الشوكي داخل الكيس السحائي عادة:" },
        options: [
          { en: "Bright", ar: "لامعًا" },
          { en: "As dark as cortical bone", ar: "معتمًا كالعظم القشري" },
          { en: "The sequence does not show fluid", ar: "التسلسل لا يُظهر السائل" }
        ],
        answer: 0,
        why: { en: "T2 makes fluid bright. That is why the thecal sac and a hydrated disc nucleus stand out. On T1 the same fluid is dark and marrow fat is bright.", ar: "T2 يجعل السائل لامعًا. لذلك يبرز الكيس السحائي ونواة القرص المائية. في T1 السائل نفسه معتم ودهن النقي لامع." }
      },
      {
        id: "grade",
        prompt: { en: "What does the published grading record at L4–L5 in this study?", ar: "ماذا تسجّل الدرجة المنشورة عند القطنية ٤–٥ في هذه الدراسة؟" },
        options: [
          { en: "A normal disc", ar: "قرصًا طبيعيًا" },
          { en: "Herniation, narrowing, and Pfirrmann grade 4", ar: "انفتاقًا وتضيقًا ودرجة بيرمان ٤" },
          { en: "Only Modic type 3, with no disc grade", ar: "تغيّر موديك من النوع ٣ فقط بلا درجة للقرص" }
        ],
        answer: 1,
        why: { en: "SPIDER grades for study 12: IVD label 2 (the L4–L5 disc on this labelling) has herniation = 1, narrowing = 1, Pfirrmann 4, and no Modic change. The dark T2 disc is the finding you can see without guessing.", ar: "درجات SPIDER للدراسة ١٢: تسمية القرص ٢ (القطنية ٤–٥ في هذا الترقيم) انفتاق = ١، تضيق = ١، بيرمان ٤، وبلا تغيّر موديك. القرص المعتم على T2 هو ما تراه دون تخمين." }
      },
      {
        id: "refer",
        prompt: { en: "He has no red flags. What is a sound primary-care plan?", ar: "لا علامات خطر لديه. ما الخطة السليمة في الرعاية الأولية؟" },
        options: [
          { en: "Same-day emergency referral for decompression", ar: "تحويل طارئ في اليوم نفسه لتخفيف الضغط" },
          { en: "Explain the scan in clinic, keep him active, and refer to spine or pain services if function stays poor", ar: "اشرح الصورة في العيادة، أبقِه نشيطًا، وحوّله للعمود أو عيادة الألم إذا بقي الوظيفة ضعيفة" },
          { en: "A two-week course of high-dose oral steroids as routine sciatica treatment", ar: "كورس أسبوعين من الستيرويد الفموي بجرعة عالية كعلاج روتيني لعرق النسا" }
        ],
        answer: 1,
        why: { en: "A degenerative disc on MRI is common and is not itself an emergency. Emergency referral is for cauda equina, infection, or a progressive deficit. Many people improve with time, activity, and analgesia. Surgery is a later, shared decision when pain and function stay unacceptable.", ar: "القرص التنكسي في الرنين شائع وليس طارئًا بذاته. التحويل الطارئ لمتلازمة ذيل الفرس أو العدوى أو العجز المتفاقم. يتحسن كثير من الناس مع الوقت والحركة والمسكنات. الجراحة قرار لاحق ومشترك إذا بقي الألم والوظيفة غير مقبولين." }
      }
    ]
  },
  {
    id: "cauda",
    study: "spider",
    seq: "t2",
    title: { en: "Possible cauda equina", ar: "اشتباه متلازمة ذيل الفرس" },
    kicker: { en: "The decision is the vignette. This scan is not a cauda equina case.", ar: "القرار من السيناريو. هذا الفحص ليس حالة ذيل فرس." },
    vignette: {
      en: "A 36-year-old woman has had low back pain for two days. Since this morning she cannot pass urine, both legs feel weak, and the skin between her legs is numb. You are in a primary-care clinic with no MRI on site. The lumbar images in the viewer are the degenerative SPIDER study, shown only so you can see the thecal sac. They are not her scan, and they are not labelled as cauda equina.",
      ar: "امرأة عمرها ٣٦ سنة تعاني ألم أسفل الظهر منذ يومين. منذ الصباح لا تستطيع التبول، وتشعر بضعف في الساقين وتنميل في الجلد بين الفخذين. أنت في عيادة رعاية أولية بلا رنين. صور العمود في العارض هي دراسة SPIDER التنكسية، لترى الكيس السحائي فقط. ليست صورتها، وليست مصنّفة كمتلازمة ذيل فرس."
    },
    look: [
      { en: "Name the syndrome from the history: saddle sensory change, urinary retention, bilateral leg symptoms, and a short time course.", ar: "سمِّ المتلازمة من القصة: تغيّر حس السرج، احتباس البول، أعراض الساقين معًا، ومسار زمني قصير." },
      { en: "Do not wait for an outpatient MRI slot, and do not send her home with analgesia to “see how the night goes”.", ar: "لا تنتظر موعد رنين خارجي، ولا تصرفها بمسكّن لترى كيف يمر الليل." },
      { en: "On a real urgent MRI you would scroll the whole thecal sac, not one midline slice, looking for compression of the cauda equina roots.", ar: "في رنين عاجل حقيقي تمرّر على الكيس السحائي كله، لا مقطعًا ناصفًا واحدًا، بحثًا عن ضغط جذور ذيل الفرس." }
    ],
    report: {
      en: "Clinic note, not an imaging report: suspected cauda equina syndrome. Transferred to the emergency department for same-day assessment and urgent MRI through the surgical pathway. This teaching image is a different person’s degenerative study and must not be pasted into her record.",
      ar: "ملاحظة عيادة لا تقرير صورة: اشتباه متلازمة ذيل الفرس. حُوّلت للطوارئ للتقييم في اليوم نفسه ورنين عاجل عبر مسار الجراحة. الصورة التعليمية هنا دراسة تنكسية لشخص آخر ولا تُلصق في ملفها."
    },
    questions: [
      {
        id: "next",
        prompt: { en: "What do you do now?", ar: "ماذا تفعل الآن؟" },
        options: [
          { en: "Book a routine lumbar MRI and review her in two weeks", ar: "احجز رنينًا قطنيًا روتينيًا وراجعها بعد أسبوعين" },
          { en: "Send her to the emergency department now for urgent imaging and surgical review", ar: "أرسلها للطوارئ الآن لتصوير عاجل وتقييم جراحي" },
          { en: "Start antibiotics for presumed urine infection and reassure her", ar: "ابدأ مضادًا حيويًا لعدوى بول مفترضة وطمئنها" },
          { en: "Arrange plain radiographs of the lumbar spine today", ar: "رتّب أشعة عادية للعمود القطني اليوم" }
        ],
        answer: 1,
        why: { en: "Urinary retention, saddle numbness, and bilateral leg symptoms are a same-day emergency. The MRI is urgent and is organised by the emergency and spinal team, not as a routine outpatient request. Plain films do not show the cauda equina. Do not anchor on a urine dip.", ar: "احتباس البول وتنميل السرج وأعراض الساقين معًا طارئ في اليوم نفسه. الرنين عاجل وتنظّمه الطوارئ وفريق العمود، لا كطلب خارجي روتيني. الأشعة العادية لا تُظهر ذيل الفرس. لا ترسّخ قرارك على شريط البول." }
      },
      {
        id: "honest",
        prompt: { en: "What is true of the lumbar images on screen?", ar: "ما الصحيح عن صور العمود الظاهرة؟" },
        options: [
          { en: "They prove this woman has cauda equina compression", ar: "تثبت أن هذه المرأة لديها ضغط على ذيل الفرس" },
          { en: "They are a published degenerative study, not this patient’s scan and not a cauda equina label", ar: "هي دراسة تنكسية منشورة، ليست صورة هذه المريضة وليست وسم ذيل فرس" },
          { en: "They are a simulated disc drawn by the app", ar: "هي قرص مرسوم من التطبيق" }
        ],
        answer: 1,
        why: { en: "The picture and the emergency are different. Saying a teaching file is the patient’s scan would be a false record. The clinical decision stands on the history.", ar: "الصورة والطارئ شيئان مختلفان. القول إن ملفًا تعليميًا هو صورة المريضة سجل كاذب. القرار السريري يقوم على القصة." }
      }
    ]
  },
  {
    id: "stroke",
    study: "stroke",
    seq: "dwi",
    title: { en: "Sudden weakness, and the MRI already done", ar: "ضعف مفاجئ، والرنين أُجري" },
    kicker: { en: "ISLES expert mask · skull-stripped · fictional bedside story", ar: "قناع ISLES الخبير · بلا جمجمة · قصة سريرية خيالية" },
    vignette: {
      en: "You are reviewing a hospital MRI. The story you were given: sudden left-sided weakness. The volumes are skull-stripped research files, so you will not see the skull, orbits, or a full clinical field of view. FLAIR has been resampled onto the DWI slices for teaching.",
      ar: "تراجع رنينًا من المستشفى. القصة التي أُعطيت لك: ضعف مفاجئ في الجهة اليسرى. الأحجام ملفات بحثية بعد إزالة الجمجمة، فلن ترى الجمجمة ولا الحجاج ولا مجال رؤية سريريًا كاملًا. أُعيد أخذ عينات فلير على مقاطع DWI للتعليم."
    },
    look: [
      { en: "On DWI the masked region is much brighter than the opposite brain (about 2.3 times the reference signal in this file).", ar: "في DWI المنطقة المقنّعة ألمع بكثير من الدماغ المقابل (نحو ٢٫٣ ضعف الإشارة المرجعية في هذا الملف)." },
      { en: "On ADC the same region is darker (about half the reference). Bright DWI plus dark ADC is restricted diffusion, not T2 shine-through.", ar: "في ADC المنطقة نفسها أعتم (نحو نصف المرجع). DWI لامع مع ADC معتم هو انتشار مقيّد، لا لمعان T2 العابر." },
      { en: "On the resampled FLAIR the lesion is also brighter than the reference brain. This example is not a FLAIR-negative hyperacute infarct.", ar: "في فلير المعاد أخذ عيناته الآفة أيضًا ألمع من الدماغ المرجعي. هذا المثال ليس احتشاءً مفرط الحدة سلبي الفلير." },
      { en: "The mask centroid is on the patient’s right (positive x in RAS). A right-hemisphere motor lesion fits left-sided weakness, but do not invent an arterial territory from one teaching view.", ar: "مركز القناع في يمين المريض (x موجب في RAS). آفة حركية في نصف الكرة الأيمن تناسب ضعف الجهة اليسرى، لكن لا تخترع منطقة شريانية من مشهد تعليمي واحد." }
    ],
    report: {
      en: "DWI shows a large area of high signal in the right cerebral hemisphere with corresponding low signal on the ADC map, consistent with restricted diffusion. The published expert mask covers this region (about 25,000 voxels at 2 mm). Resampled FLAIR is also high there, so this is not described as a DWI–FLAIR mismatch. Skull has been removed for de-identification. Not a clinical report.",
      ar: "يُظهر DWI منطقة واسعة عالية الإشارة في نصف الكرة المخية الأيمن مع إشارة منخفضة مقابلة في خريطة ADC، بما يوافق الانتشار المقيّد. يغطي القناع الخبير المنشور هذه المنطقة (نحو ٢٥ ألف فوكسل عند ٢ مم). فلير المعاد أخذ عيناته مرتفع هناك أيضًا، فلا يُوصف هذا كعدم تطابق DWI–FLAIR. أُزيلت الجمجمة لإزالة الهوية. ليس تقريرًا سريريًا."
    },
    questions: [
      {
        id: "pattern",
        prompt: { en: "Which pattern is restricted diffusion?", ar: "أي نمط هو الانتشار المقيّد؟" },
        options: [
          { en: "Bright on DWI and bright on ADC", ar: "لامع في DWI ولامع في ADC" },
          { en: "Bright on DWI and dark on ADC", ar: "لامع في DWI ومعتم في ADC" },
          { en: "Dark on DWI and dark on FLAIR only", ar: "معتم في DWI ومعتم في فلير فقط" },
          { en: "Bright CSF on T1", ar: "سائل لامع في T1" }
        ],
        answer: 1,
        why: { en: "Acute infarcts restrict water motion: DWI high, ADC low. If both are high, think of T2 shine-through and read the ADC before you call it acute.", ar: "الاحتشاء الحاد يقيّد حركة الماء: DWI مرتفع وADC منخفض. إذا كان كلاهما مرتفعًا فكّر في لمعان T2 واقرأ ADC قبل أن تسميه حادًا." }
      },
      {
        id: "side",
        prompt: { en: "Where is the expert mask in this volume?", ar: "أين القناع الخبير في هذا الحجم؟" },
        options: [
          { en: "Right cerebral hemisphere", ar: "نصف الكرة المخية الأيمن" },
          { en: "Left cerebellar hemisphere", ar: "نصف المخيخ الأيسر" },
          { en: "It is an empty mask", ar: "القناع فارغ" }
        ],
        answer: 0,
        why: { en: "The mask centroid is about +29 mm on x in RAS, which is the patient’s right, and superior rather than in the posterior fossa. The image is skull-stripped, so do not use missing skull as a sign.", ar: "مركز القناع نحو +٢٩ مم على x في RAS، أي يمين المريض، وإلى الأعلى لا في الحفرة الخلفية. الصورة بلا جمجمة، فلا تستخدم غياب الجمجمة علامة." }
      },
      {
        id: "clinic",
        prompt: { en: "A different patient is in your clinic, onset of the same weakness 90 minutes ago, still present. What now?", ar: "مريض آخر في عيادتك، بدأ الضعف نفسه قبل ٩٠ دقيقة وما زال. ماذا الآن؟" },
        options: [
          { en: "Book an outpatient MRI for next week", ar: "احجز رنينًا خارجيًا للأسبوع القادم" },
          { en: "Emergency services now. Do not delay for an outpatient MRI", ar: "الإسعاف الآن. لا تؤخره من أجل رنين خارجي" },
          { en: "Start aspirin and review in the morning if he can walk", ar: "ابدأ الأسبرين وراجعه في الصباح إذا استطاع المشي" }
        ],
        answer: 1,
        why: { en: "Ongoing stroke symptoms are an emergency. The first scan in hospital is usually CT, to look for blood before any reperfusion decision. MRI is powerful later and for unclear cases. It is not what you wait for in the clinic while the clock runs.", ar: "أعراض السكتة المستمرة طارئ. الفحص الأول في المستشفى عادة الأشعة المقطعية للبحث عن الدم قبل قرار إعادة التروية. الرنين قوي لاحقًا وفي الحالات غير الواضحة. ليس ما تنتظره في العيادة والساعة تمضي." }
      },
      {
        id: "tia",
        prompt: { en: "Symptoms that fully resolved an hour ago are:", ar: "الأعراض التي زالت تمامًا قبل ساعة هي:" },
        options: [
          { en: "Safe to image routinely in one or two months", ar: "آمنة لتصوير روتيني بعد شهر أو شهرين" },
          { en: "Still a same-day TIA pathway: emergency or a same-day TIA clinic, not a routine slot", ar: "ما زالت مسار نوبة إقفارية في اليوم نفسه: الطوارئ أو عيادة النوبة في اليوم نفسه، لا موعدًا روتينيًا" },
          { en: "Never an indication for MRI", ar: "ليست أبدًا استطبابًا للرنين" }
        ],
        answer: 1,
        why: { en: "A resolved deficit can still be a high-risk TIA. Same-day assessment changes antiplatelet, statin, and carotid decisions. DWI often finds a small infarct after the symptoms have gone. That is a different use of MRI from the large lesion in this file, and it is still urgent.", ar: "العجز الذي زال قد يبقى نوبة إقفارية عالية الخطورة. التقييم في اليوم نفسه يغيّر قرار مضاد الصفيحات والستاتين والشريان السباتي. كثيرًا ما يجد DWI احتشاءً صغيرًا بعد زوال الأعراض. هذا استخدام مختلف للرنين عن الآفة الكبيرة في هذا الملف، وما زال عاجلًا." }
      }
    ]
  },
  {
    id: "headache",
    study: "brain",
    seq: "t1",
    title: { en: "Headache: who needs imaging", ar: "الصداع: من يحتاج التصوير" },
    kicker: { en: "Decisions from the story. The T1 is a defaced volunteer, not these patients.", ar: "القرارات من القصة. صورة T1 لمتطوع أُزيل وجهه، وليس هؤلاء المرضى." },
    vignette: {
      en: "Three people book with you the same morning. The viewer shows one defaced T1 from a healthy-volunteer study so you can see normal T1 contrast. It is not a scan of any of them.",
      ar: "ثلاثة أشخاص يحجزون عندك في الصباح نفسه. يعرض العارض T1 واحدًا بعد إزالة الوجه من دراسة متطوعين أصحاء لترى تباين T1 الطبيعي. ليست صورة لأي منهم."
    },
    look: [
      { en: "On this T1, CSF in the ventricles is dark, scalp fat is bright, and white matter is a little brighter than grey matter.", ar: "في T1 هذا، السائل في البطينات معتم، ودهن الفروة لامع، والمادة البيضاء ألمع قليلًا من الرمادية." },
      { en: "The front of the head is cut away because the dataset is defaced. That is privacy processing, not a surgical defect.", ar: "مقدمة الرأس مقطوعة لأن مجموعة البيانات أُزيل وجهها. هذه معالجة للخصوصية لا عيب جراحي." },
      { en: "Thunderclap headache is a CT-first emergency (acute blood). MRI is better when you are worried about a mass, the posterior fossa, or venous thrombosis, and it is still arranged urgently, not “when there is a slot”.", ar: "الصداع الرعدي طارئ يبدأ بالمقطعية (دم حاد). الرنين أفضل حين تقلق من كتلة أو الحفرة الخلفية أو خثار وريدي، ويُرتَّب عاجلًا أيضًا، لا حين يتوفر موعد." }
    ],
    report: {
      en: "No imaging report is written for these three vignettes. The note records the red flags you asked about, the examination, and the pathway: none, emergency CT, or same-day urgent imaging.",
      ar: "لا يُكتب تقرير صورة لهذه السيناريوهات الثلاثة. تسجّل الملاحظة علامات الخطر التي سألت عنها، والفحص، والمسار: لا تصوير، أو مقطعية طارئة، أو تصوير عاجل في اليوم نفسه."
    },
    questions: [
      {
        id: "migraine",
        prompt: { en: "32 years old, migraine since university, normal examination today, no change in pattern. Imaging?", ar: "عمره ٣٢، شقيقة منذ الجامعة، الفحص اليوم طبيعي، والنمط لم يتغير. التصوير؟" },
        options: [
          { en: "Usually not indicated", ar: "عادة غير مستطب" },
          { en: "MRI of the brain every year", ar: "رنين للدماغ كل سنة" },
          { en: "Same-day CT to rule out a tumour", ar: "مقطعية في اليوم نفسه لنفي ورم" }
        ],
        answer: 0,
        why: { en: "A stable long migraine with a normal examination does not need imaging to be safe. Order imaging when the story changes or a red flag appears, and explain why you are not scanning.", ar: "الشقيقة المستقرة الطويلة مع فحص طبيعي لا تحتاج تصويرًا لتكون آمنة. اطلب التصوير حين تتغير القصة أو تظهر علامة خطر، واشرح لماذا لا تصوّر." }
      },
      {
        id: "thunder",
        prompt: { en: "Thunderclap headache, worst at onset within a minute, vomiting, neck stiffness. First imaging step?", ar: "صداع رعدي، أقصاه عند البداية خلال دقيقة، مع قيء وتيبس الرقبة. أول خطوة تصوير؟" },
        options: [
          { en: "Emergency department, CT head first", ar: "الطوارئ، والأشعة المقطعية للرأس أولًا" },
          { en: "Routine MRI in six weeks", ar: "رنين روتيني بعد ستة أسابيع" },
          { en: "No imaging if the blood pressure is normal", ar: "لا تصوير إذا كان الضغط طبيعيًا" }
        ],
        answer: 0,
        why: { en: "This is a subarachnoid haemorrhage story until proved otherwise. CT is the first test because it is fast and sees acute blood. MRI is not the test you book for next month, and a normal blood pressure does not clear the story.", ar: "هذه قصة نزف تحت العنكبوتية حتى يثبت العكس. المقطعية الفحص الأول لأنها سريعة وترى الدم الحاد. الرنين ليس الفحص الذي تحجزه للشهر القادم، والضغط الطبيعي لا يبرّئ القصة." }
      },
      {
        id: "flag",
        prompt: { en: "62 years old, new headache for a month, wakes her, and she is unsteady. Pathway?", ar: "عمرها ٦٢، صداع جديد منذ شهر، يوقظها، وهي غير متزنة. المسار؟" },
        options: [
          { en: "Reassurance and a migraine leaflet", ar: "طمأنة ونشرة عن الشقيقة" },
          { en: "Same-day urgent imaging. MRI is often the better test when a mass or the posterior fossa is the worry", ar: "تصوير عاجل في اليوم نفسه. الرنين غالبًا أفضل حين يكون القلق كتلة أو الحفرة الخلفية" },
          { en: "Outpatient MRI in three months", ar: "رنين خارجي بعد ثلاثة أشهر" }
        ],
        answer: 1,
        why: { en: "New headache later in life, pain that wakes the patient, and a cerebellar symptom are red flags. This is not a routine slot. CT is acceptable if MRI will delay the emergency assessment; say what you are worried about in the request.", ar: "صداع جديد في عمر متأخر، وألم يوقظ المريضة، وعرض مخيخي، علامات خطر. هذا ليس موعدًا روتينيًا. المقطعية مقبولة إذا كان الرنين سيؤخر تقييم الطوارئ؛ اكتب ما يقلقك في الطلب." }
      }
    ]
  },
  {
    id: "knee",
    study: "knee",
    seq: "sag",
    title: { en: "Twisted knee, and a specimen MRI", ar: "التواء ركبة، ورنين عينة" },
    kicker: { en: "Open Knee(s) anatomy. Any tear you switch on is drawn, not imaged.", ar: "تشريح Open Knee(s). أي تمزق تفعّله مرسوم لا مصوَّر." },
    vignette: {
      en: "A 26-year-old twists a knee in a football game. He can walk four steps in clinic. The knee is swollen, the joint line is tender, and the radiographs you would request under the Ottawa knee rule are assumed negative for fracture. He wants an MRI today “to see the cartilage”. The viewer shows a cadaveric right knee (published donor: 71-year-old male), not this player.",
      ar: "شاب عمره ٢٦ سنة التوت ركبته في مباراة. يستطيع المشي أربع خطوات في العيادة. الركبة متورمة وخط المفصل مؤلم، ونفترض أن الأشعة التي تطلبها وفق قاعدة أوتاوا للركبة سلبية للكسر. يريد رنينًا اليوم «ليرى الغضروف». يعرض العارض ركبة يمنى من جثة (المتبرع المنشور: ذكر ٧١ سنة)، لا هذا اللاعب."
    },
    look: [
      { en: "On proton-density images the menisci and cortical bone are dark. Fluid is brighter. Scroll the sagittal stack for the intercondylar notch, then use axial and coronal as separate series, not as one fused volume.", ar: "في صور كثافة البروتون الهلالتان والعظم القشري معتمة. السائل ألمع. مرّر المجموعة السهمية للثلمة بين اللقمتين، ثم استخدم المحوري والإكليلي كسلاسل منفصلة لا كحجم مدمج." },
      { en: "Round markers at the edge of the specimen are registration markers from the biomechanics project. They are outside the joint. Do not call them loose bodies.", ar: "العلامات المستديرة على حافة العينة علامات تسجيل من مشروع الميكانيكا الحيوية. هي خارج المفصل. لا تسمّها أجسامًا حرة." },
      { en: "Turn on the illustrative tear only to practise the words. The line is not in the file. There is no permissive public clinical set of meniscus or ACL tears we can ship.", ar: "فعّل التمزق التوضيحي فقط لتتدرب على الكلمات. الخط ليس في الملف. لا توجد مجموعة سريرية عامة مسموحة لتمزق الهلالة أو الرباط الصليبي يمكننا تضمينها." }
    ],
    report: {
      en: "Do not write “ACL tear” or “bucket-handle tear” about this specimen. An honest line: proton-density MRI of a cadaveric right knee for anatomy; external markers are present; no clinical tear is identified in this teaching file. An illustrative overlay, if switched on, is a drawing.",
      ar: "لا تكتب «تمزق الرباط الصليبي» أو «تمزق مقبض الدلو» عن هذه العينة. سطر صادق: رنين كثافة بروتون لركبة يمنى من جثة للتشريح؛ توجد علامات خارجية؛ لا يُعرَف تمزق سريري في هذا الملف التعليمي. الطبقة التوضيحية، إن فُعّلت، رسم."
    },
    questions: [
      {
        id: "whenmri",
        prompt: { en: "Does this footballer need an MRI today?", ar: "هل يحتاج لاعب الكرة هذا رنينًا اليوم؟" },
        options: [
          { en: "Yes, MRI is the first test for every swollen knee", ar: "نعم، الرنين الفحص الأول لكل ركبة متورمة" },
          { en: "No. Radiographs if the Ottawa rule says so, then time, rehabilitation, and review. MRI if the knee locks or symptoms persist and surgery is being considered", ar: "لا. أشعة إذا قالت قاعدة أوتاوا ذلك، ثم وقت وتأهيل ومراجعة. الرنين إذا انقفلت الركبة أو استمرت الأعراض وجراحة قيد النظر" },
          { en: "Skip radiographs and book MRI because cartilage is invisible on X-ray", ar: "تجاوز الأشعة واحجز الرنين لأن الغضروف لا يُرى في الأشعة" }
        ],
        answer: 1,
        why: { en: "Fracture is the emergency imaging question, and that is a radiograph guided by the Ottawa knee rule. Most sprains are not scanned on day one. A locked knee, or a person who is not improving and for whom ligament reconstruction is a real option, is when MRI changes care.", ar: "الكسر هو سؤال التصوير الطارئ، وذلك أشعة موجهة بقاعدة أوتاوا للركبة. معظم الالتواءات لا تُصوَّر في اليوم الأول. الركبة المقفلة، أو من لا يتحسن والجراحة الرباطية خيار حقيقي، هي حين يغيّر الرنين الرعاية." }
      },
      {
        id: "dark",
        prompt: { en: "On these proton-density images, meniscus is usually:", ar: "في صور كثافة البروتون هذه، تكون الهلالة عادة:" },
        options: [
          { en: "Dark", ar: "معتمة" },
          { en: "Brighter than joint fluid", ar: "ألمع من سائل المفصل" },
          { en: "The same signal as subcutaneous fat", ar: "بنفس إشارة الدهن تحت الجلد" }
        ],
        answer: 0,
        why: { en: "Fibrocartilage of the meniscus, ligaments, and cortex are dark. Fluid is relatively bright. A bright line inside a dark meniscus is the sort of finding a tear can make, but you must not invent one on this specimen.", ar: "الغضروف الليفي للهلالة والأربطة والقشرة معتمة. السائل ألمع نسبيًا. خط لامع داخل هلالة معتمة من نوع ما قد يصنعه التمزق، لكن لا تخترع واحدًا على هذه العينة." }
      },
      {
        id: "sim",
        prompt: { en: "The red line labelled illustrative tear is:", ar: "الخط الأحمر المسمّى تمزقًا توضيحيًا هو:" },
        options: [
          { en: "A real tear in this donor’s knee", ar: "تمزق حقيقي في ركبة هذا المتبرع" },
          { en: "A drawing added by the simulator, not pixels from the scan", ar: "رسم أضافه المحاكي، وليس بكسلات من الفحص" },
          { en: "A registration marker", ar: "علامة تسجيل" }
        ],
        answer: 1,
        why: { en: "There is no licence-clear clinical dataset of ACL or meniscus tears we are allowed to ship. The overlay is explicitly simulated. The round markers are the project’s registration hardware, also not a tear.", ar: "لا توجد مجموعة سريرية واضحة الترخيص لتمزق الصليبي أو الهلالة يُسمح لنا بتضمينها. الطبقة محاكاة صريحة. العلامات المستديرة عتاد تسجيل المشروع، وليست تمزقًا أيضًا." }
      }
    ]
  }
];

const LEARN = [
  {
    id: "machine",
    title: { en: "What the pictures mean, without the physics degree", ar: "ماذا تعني الصور، بلا شهادة في الفيزياء" },
    blocks: [
      { type: "p", en: "MRI does not use X-rays. A strong magnet lines up hydrogen nuclei, mostly in water and fat. Radio pulses tip them, and the scanner listens to the signal as they relax. Two times matter in clinic: T1 (how fast longitudinal magnetisation returns) and T2 (how fast the spinning signal fades).", ar: "الرنين لا يستخدم الأشعة السينية. مغناطيس قوي يصفّ نوى الهيدروجين، وأكثرها في الماء والدهن. نبضات راديو تميلها، والماسح يسمع الإشارة وهي ترتخي. زمنان يهمان في العيادة: T1 (سرعة عودة المغنطة الطولية) وT2 (سرعة خفوت إشارة الدوران)." },
      { type: "p", en: "TR is how long you wait between pulses. TE is how long you wait before listening. A short TR and short TE emphasise T1. A long TR and long TE emphasise T2. Proton-density images use a long TR and a short TE, so contrast is mostly how many protons are there, not how they relax. The Sequences tab is a cartoon of that idea, not a Bloch simulator.", ar: "TR مدة الانتظار بين النبضات. TE مدة الانتظار قبل الاستماع. TR قصير وTE قصير يرجّحان T1. TR طويل وTE طويل يرجّحان T2. صور كثافة البروتون تستخدم TR طويلًا وTE قصيرًا، فالتباين أغلبه عدد البروتونات لا طريقة ارتخائها. تبويب التسلسلات رسم لهذه الفكرة، وليس محاكي بلوخ." },
      { type: "p", en: "FLAIR is a T2-weighted image with an extra inversion pulse timed so CSF gives almost no signal. Lesions that sit against CSF, such as many white-matter lesions, become easier to see. STIR uses an inversion time that nulls fat, so fluid and oedema stay bright and fat goes dark. It is common in the spine and in musculoskeletal work. This pack has no STIR volume; the explanation is the teaching, not a fake STIR image.", ar: "فلير صورة بترجيح T2 مع نبضة انعكاس إضافية تُوقَّت بحيث لا يكاد السائل يعطي إشارة. الآفات الملاصقة للسائل، مثل كثير من آفات المادة البيضاء، تصبح أسهل رؤية. ستير يستخدم زمن انعكاس يُلغي الدهن، فيبقى السائل والوذمة لامعين ويصير الدهن معتمًا. وهو شائع في العمود والجهاز العضلي الهيكلي. هذه الحزمة بلا حجم ستير؛ الشرح هو التعليم، لا صورة ستير مزيفة." },
      { type: "p", en: "DWI asks how freely water can move. In an acute infarct, cells swell and water is restricted, so DWI is bright and the ADC map is dark. If DWI is bright and ADC is also bright, the brightness may be T2 shine-through. Read both.", ar: "DWI يسأل عن حرية حركة الماء. في الاحتشاء الحاد تنتفخ الخلايا ويتقيّد الماء، فيكون DWI لامعًا وخريطة ADC معتمة. إذا كان DWI لامعًا وADC لامعًا أيضًا فقد يكون اللمعان من T2. اقرأ الاثنين." }
    ]
  },
  {
    id: "table",
    title: { en: "What is bright, what is dark", ar: "ما اللامع وما المعتم" },
    blocks: [
      { type: "p", en: "These are the usual patterns at clinical field strengths. Marrow, haemorrhage, and contrast change the rules. When a sentence and the slice disagree, believe the slice and ask for help.", ar: "هذه الأنماط المعتادة عند قوى الحقل السريرية. النقي والنزف والمادة الظليلة تغيّر القواعد. إذا خالفت جملةٌ المقطعَ فصدّق المقطع واطلب المساعدة." },
      { type: "table",
        headers: { en: ["", "T1", "T2", "FLAIR", "PD / knee", "DWI / ADC"], ar: ["", "T1", "T2", "FLAIR", "PD / ركبة", "DWI / ADC"] },
        rows: [
          [{ en: "Fat", ar: "الدهن" }, { en: "Bright", ar: "لامع" }, { en: "Bright to intermediate", ar: "لامع إلى متوسط" }, { en: "Bright", ar: "لامع" }, { en: "Bright, unless fat-suppressed", ar: "لامع ما لم يُكبح الدهن" }, { en: "Not the sequence for fat", ar: "ليس تسلسل الدهن" }],
          [{ en: "CSF / joint fluid", ar: "السائل / سائل المفصل" }, { en: "Dark", ar: "معتم" }, { en: "Bright", ar: "لامع" }, { en: "Dark", ar: "معتم" }, { en: "Bright", ar: "لامع" }, { en: "CSF can be bright on DWI from shine-through; check ADC", ar: "قد يلمع السائل في DWI من لمعان T2؛ راجع ADC" }],
          [{ en: "White vs grey matter", ar: "البيضاء مقابل الرمادية" }, { en: "White brighter than grey", ar: "البيضاء ألمع من الرمادية" }, { en: "Grey brighter than white", ar: "الرمادية ألمع من البيضاء" }, { en: "Grey brighter; CSF dark", ar: "الرمادية ألمع؛ السائل معتم" }, { en: "—", ar: "—" }, { en: "—", ar: "—" }],
          [{ en: "Healthy disc nucleus", ar: "نواة القرص السليمة" }, { en: "Intermediate", ar: "متوسطة" }, { en: "Bright", ar: "لامعة" }, { en: "—", ar: "—" }, { en: "—", ar: "—" }, { en: "—", ar: "—" }],
          [{ en: "Meniscus, ligament, cortex", ar: "هلالة، رباط، قشرة" }, { en: "Dark", ar: "معتمة" }, { en: "Dark", ar: "معتمة" }, { en: "—", ar: "—" }, { en: "Dark", ar: "معتمة" }, { en: "—", ar: "—" }],
          [{ en: "Acute infarct", ar: "احتشاء حاد" }, { en: "Often subtle", ar: "غالبًا خفي" }, { en: "Bright once oedema is there", ar: "لامع حين توجد الوذمة" }, { en: "May still be dark very early", ar: "قد يبقى معتمًا باكرًا جدًا" }, { en: "—", ar: "—" }, { en: "DWI bright, ADC dark", ar: "DWI لامع، ADC معتم" }],
          [{ en: "STIR (no volume here)", ar: "ستير (لا حجم هنا)" }, { en: "—", ar: "—" }, { en: "—", ar: "—" }, { en: "—", ar: "—" }, { en: "Fat dark, fluid bright", ar: "الدهن معتم والسائل لامع" }, { en: "—", ar: "—" }]
        ]
      }
    ]
  },
  {
    id: "method",
    title: { en: "A systematic pass you can finish", ar: "مرور منهجي تستطيع إكماله" },
    blocks: [
      { type: "p", en: "1. Name the person, the date, and the region before you interpret anything. On a teaching file, also name what was removed: skull, face, or nothing.", ar: "١. سمِّ الشخص والتاريخ والمنطقة قبل أي تفسير. في الملف التعليمي سمِّ أيضًا ما أُزيل: الجمجمة أو الوجه أو لا شيء." },
      { type: "p", en: "2. Name the sequence from the image, not from memory. Fluid bright and fat intermediate-bright suggests T2. Fluid dark and fat bright suggests T1. Fluid dark on an otherwise T2-looking brain suggests FLAIR. A grainy high-signal blob that is dark on the ADC map suggests restricted diffusion.", ar: "٢. سمِّ التسلسل من الصورة لا من الذاكرة. سائل لامع ودهن لامع إلى متوسط يوحي بـ T2. سائل معتم ودهن لامع يوحي بـ T1. سائل معتم في دماغ يبدو كـ T2 يوحي بفلير. كتلة حبيبية عالية الإشارة ومعتمة في خريطة ADC توحي بانتشار مقيّد." },
      { type: "p", en: "3. Name the plane. Sagittal, axial, and coronal answer different questions. Do not describe a side until you know whether the display is radiological (patient’s right on your left).", ar: "٣. سمِّ المستوى. السهمي والمحوري والإكليلي تجيب عن أسئلة مختلفة. لا تصف جهة قبل أن تعرف إن كان العرض شعاعيًا (يمين المريض على يسارك)." },
      { type: "p", en: "4. Scroll the entire stack, including the first and last slices. Then compare the second sequence before you commit to a sentence.", ar: "٤. مرّر المجموعة كلها، بما فيها المقطع الأول والأخير. ثم قارن التسلسل الثاني قبل أن تلتزم بجملة." },
      { type: "p", en: "5. Describe what you see, then the impression, then what it does not answer. “No cauda equina compression on this teaching review” is a different sentence from “the patient does not have cauda equina syndrome”.", ar: "٥. صف ما ترى، ثم الانطباع، ثم ما لا تجيب عنه الصورة. «لا ضغط على ذيل الفرس في هذه المراجعة التعليمية» جملة مختلفة عن «المريض ليس لديه متلازمة ذيل الفرس»." }
    ]
  },
  {
    id: "order",
    title: { en: "When a family physician orders MRI", ar: "متى يطلب طبيب الأسرة الرنين" },
    blocks: [
      { type: "p", en: "Low back pain. Most acute pain with no red flags does not need imaging in the first weeks. Persisting radicular pain, after a genuine trial of activity and analgesia, is a common reason for a non-urgent lumbar MRI, especially if you are considering referral for an injection or an opinion on surgery. MRI is preferred to CT for disc, infection, tumour, and the cauda equina. Plain films have a narrow role.", ar: "ألم أسفل الظهر. معظم الألم الحاد بلا علامات خطر لا يحتاج تصويرًا في الأسابيع الأولى. الألم الجذري المستمر، بعد محاولة حقيقية للحركة والمسكنات، سبب شائع لرنين قطني غير عاجل، خاصة إذا كنت تفكر في تحويل لحقن أو رأي جراحي. الرنين أفضل من المقطعية للقرص والعدوى والورم وذيل الفرس. للأشعة العادية دور ضيق." },
      { type: "p", en: "Cauda equina. Saddle sensory change, urinary retention, faecal incontinence, or bilateral progressive leg weakness is a same-day emergency. You do not book the MRI yourself for next week. You transfer the patient so that urgent MRI and a spinal surgeon happen on the emergency pathway.", ar: "ذيل الفرس. تغيّر حس السرج أو احتباس البول أو سلس الغائط أو ضعف الساقين المتفاقم في الجهتين طارئ في اليوم نفسه. لا تحجز الرنين بنفسك للأسبوع القادم. تنقل المريض ليتم الرنين العاجل وجراح العمود عبر مسار الطوارئ." },
      { type: "p", en: "Other back red flags that change speed, not always the modality: cancer history, unexplained weight loss, fever or intravenous drug use or immunosuppression (infection), significant trauma, and a progressive motor deficit. Say the worry in the request: “concern for discitis”, not “back pain, please scan”.", ar: "علامات خطر أخرى في الظهر تغيّر السرعة لا دائمًا نوع الصورة: قصة سرطان، نقص وزن غير مفسّر، حمى أو تعاطي وريدي أو كبت مناعة (عدوى)، رضّ مهم، وعجز حركي متفاقم. اكتب القلق في الطلب: «قلق من التهاب القرص»، لا «ألم ظهر، أرجو التصوير»." },
      { type: "p", en: "Knee. Radiographs first when the Ottawa knee rule says fracture is plausible. MRI is not the first test for a swollen knee that can bear weight. Consider MRI when the knee is truly locked, or when symptoms persist and a ligament or meniscus operation is a real option. A normal MRI does not replace rehabilitation.", ar: "الركبة. الأشعة أولًا حين تقول قاعدة أوتاوا إن الكسر محتمل. الرنين ليس الفحص الأول لركبة متورمة تستطيع حمل الوزن. فكّر في الرنين حين تنقفل الركبة فعلًا، أو حين تستمر الأعراض وجراحة الرباط أو الهلالة خيار حقيقي. الرنين الطبيعي لا يغني عن التأهيل." },
      { type: "p", en: "Stroke and TIA. Ongoing focal symptoms: emergency services, not an outpatient MRI. Hospital CT is usually first, to exclude haemorrhage. MRI with DWI is more sensitive for small infarcts and is used on the stroke and TIA pathway, including after symptoms have resolved. A routine MRI in six weeks is the wrong speed.", ar: "السكتة والنوبة الإقفارية. أعراض بؤرية مستمرة: الإسعاف، لا رنين خارجي. المقطعية في المستشفى عادة أولًا لنفي النزف. الرنين مع DWI أحسّ للاحتشاءات الصغيرة ويُستخدم في مسار السكتة والنوبة، بما في ذلك بعد زوال الأعراض. رنين روتيني بعد ستة أسابيع سرعة خاطئة." },
      { type: "p", en: "Headache. Stable migraine with a normal examination usually needs no imaging. Thunderclap pain is an emergency CT. New headache with cancer, immunosuppression, papilloedema, a seizure, a neurological deficit, or new headache later in life needs urgent imaging. MRI is often preferred for the posterior fossa and for a suspected mass; the urgency is in the pathway, not in the choice of letters.", ar: "الصداع. الشقيقة المستقرة مع فحص طبيعي عادة بلا تصوير. الألم الرعدي مقطعية طارئة. الصداع الجديد مع سرطان أو كبت مناعة أو وذمة حليمة أو اختلاج أو عجز عصبي، أو صداع جديد في عمر متأخر، يحتاج تصويرًا عاجلًا. الرنين غالبًا أفضل للحفرة الخلفية ولاشتباه الكتلة؛ العجلة في المسار لا في اختيار الحروف." }
    ]
  },
  {
    id: "words",
    title: { en: "Sentences that belong in a note", ar: "جمل تليق بالملاحظة" },
    blocks: [
      { type: "p", en: "Name the sequence and the plane in the same sentence as the finding. “Bright on T2” is meaningless if the reader does not know you mean the disc rather than the CSF.", ar: "سمِّ التسلسل والمستوى في الجملة نفسها مع الموجود. «لامع في T2» بلا معنى إذا لم يعرف القارئ أنك تقصد القرص لا السائل." },
      { type: "p", en: "Separate observation from advice. “Restricted diffusion in the right cerebral hemisphere” is an observation. “Thrombolysis is indicated” is not something this simulator, or a family-medicine teaching note, should pretend to decide from a skull-stripped file.", ar: "افصل الملاحظة عن النصيحة. «انتشار مقيّد في نصف الكرة المخية الأيمن» ملاحظة. «حالّ الخثرة مستطب» ليس ما ينبغي لهذا المحاكي، أو لملاحظة تعليم طب الأسرة، أن يدّعي تقريره من ملف بلا جمجمة." },
      { type: "p", en: "If the picture is a specimen, a defaced volunteer, a resampled series, or a drawing, say so in the sentence. A later reader must not promote it to a clinical report by accident.", ar: "إذا كانت الصورة عينة أو متطوعًا أُزيل وجهه أو سلسلة أُعيد أخذ عيناتها أو رسمًا، فقل ذلك في الجملة. يجب ألا يرقّيها قارئ لاحق إلى تقرير سريري بالخطأ." }
    ]
  }
];

const PHYSICS = {
  tissues: [
    { id: "fat", en: "Fat", ar: "دهن", t1: 260, t2: 80, pd: 1 },
    { id: "wm", en: "White matter", ar: "مادة بيضاء", t1: 790, t2: 90, pd: 0.7 },
    { id: "gm", en: "Grey matter", ar: "مادة رمادية", t1: 1300, t2: 100, pd: 0.85 },
    { id: "csf", en: "CSF", ar: "سائل", t1: 4200, t2: 2000, pd: 1 },
    { id: "edema", en: "Oedema", ar: "وذمة", t1: 1400, t2: 180, pd: 0.9 }
  ],
  presets: [
    { id: "t1", tr: 600, te: 12, key: "presetT1" },
    { id: "t2", tr: 4000, te: 100, key: "presetT2" },
    { id: "pd", tr: 2500, te: 15, key: "presetPD" }
  ],
  blurb: {
    en: "Spin-echo cartoon: signal ≈ proton density × (1 − e^(−TR/T1)) × e^(−TE/T2). Times are milliseconds and are round teaching numbers, not a scanner manual. FLAIR, STIR, and DWI are not this equation.",
    ar: "رسم سبين إيكو: الإشارة ≈ كثافة البروتون × (1 − e^(−TR/T1)) × e^(−TE/T2). الأزمنة بالملي ثانية وأرقام تعليمية تقريبية، لا دليل ماسح. فلير وستير وDWI ليست هذه المعادلة."
  }
};

const CREDITS = [
  {
    what: { en: "Teaching interface, vignettes, and sequence cartoon", ar: "واجهة التعليم والسيناريوهات ورسم التسلسل" },
    source: "Original work in this repository",
    url: "https://github.com/zeyad-halawani/mri-simulator",
    who: "Dr. Zeyad Halawani",
    licence: "Copyright Dr. Zeyad Halawani. Not a third-party dataset."
  },
  {
    what: { en: "NiiVue 0.55.0 viewer", ar: "عارض NiiVue 0.55.0" },
    source: "assets/vendor/niivue.umd.js",
    url: "https://github.com/niivue/niivue",
    who: "NiiVue authors",
    licence: "BSD-2-Clause"
  },
  {
    what: { en: "nifti-reader-js (bundled in NiiVue)", ar: "nifti-reader-js (ضمن NiiVue)" },
    source: "npm nifti-reader-js",
    url: "https://github.com/rii-mango/NIFTI-Reader-JS",
    who: "Michael Martinez",
    licence: "MIT"
  },
  {
    what: { en: "gl-matrix (bundled in NiiVue)", ar: "gl-matrix (ضمن NiiVue)" },
    source: "npm gl-matrix",
    url: "https://github.com/toji/gl-matrix",
    who: "Brandon Jones, Colin MacKenzie IV",
    licence: "MIT"
  },
  {
    what: { en: "fflate (bundled in NiiVue)", ar: "fflate (ضمن NiiVue)" },
    source: "npm fflate",
    url: "https://github.com/101arrowz/fflate",
    who: "Arjun Barrett",
    licence: "MIT"
  },
  {
    what: { en: "@lukeed/uuid (bundled in NiiVue)", ar: "@lukeed/uuid (ضمن NiiVue)" },
    source: "npm @lukeed/uuid",
    url: "https://github.com/lukeed/uuid",
    who: "Luke Edwards",
    licence: "MIT"
  },
  {
    what: { en: "@ungap/structured-clone (bundled in NiiVue)", ar: "@ungap/structured-clone (ضمن NiiVue)" },
    source: "npm @ungap/structured-clone",
    url: "https://github.com/ungap/structured-clone",
    who: "Andrea Giammarchi",
    licence: "ISC"
  },
  {
    what: { en: "array-equal (bundled in NiiVue)", ar: "array-equal (ضمن NiiVue)" },
    source: "npm array-equal",
    url: "https://github.com/sindresorhus/array-equal",
    who: "Sindre Sorhus",
    licence: "MIT"
  },
  {
    what: { en: "Lexend (headings)", ar: "Lexend (العناوين)" },
    source: "assets/fonts/lexend-latin.woff2",
    url: "https://github.com/googlefonts/lexend",
    who: "The Lexend Project Authors",
    licence: "SIL Open Font License 1.1"
  },
  {
    what: { en: "DM Sans (body)", ar: "DM Sans (النص)" },
    source: "assets/fonts/dm-sans-latin.woff2",
    url: "https://github.com/googlefonts/dm-fonts",
    who: "The DM Sans Project Authors",
    licence: "SIL Open Font License 1.1"
  },
  {
    what: { en: "IBM Plex Sans Arabic", ar: "IBM Plex Sans Arabic" },
    source: "assets/fonts/IBMPlexSansArabic-Regular.woff2",
    url: "https://github.com/ibm/plex",
    who: "IBM Corp.",
    licence: "SIL Open Font License 1.1"
  },
  {
    what: { en: "SPIDER lumbar MRI, study 12, sagittal T1 and T2 and the T2 labels", ar: "رنين SPIDER القطني، الدراسة ١٢، T1 وT2 السهميان وتسميات T2" },
    source: "assets/volumes/spider-12-t2.nii.gz and matching files",
    url: "https://doi.org/10.5281/zenodo.10159290",
    who: "van der Graaf JW, van Hooff ML, Buckens CFM, Rutten M, van Susante JLC, Kroeze RJ, de Kleuver M, van Ginneken B, Lessmann N",
    licence: "CC BY 4.0. Paper: van der Graaf et al., Scientific Data 2024, https://doi.org/10.1038/s41597-024-03090-w"
  },
  {
    what: { en: "ISLES 2022 sub-strokecase0062 FLAIR, DWI, ADC, and expert mask", ar: "ISLES 2022 الحالة 0062: فلير وDWI وADC والقناع الخبير" },
    source: "assets/volumes/isles-0062-dwi.nii.gz and matching files",
    url: "https://doi.org/10.5281/zenodo.7960856",
    who: "Hernandez Petzsche MR, de la Rosa E, Wiest R, Hanning U, Wiestler B, Kirschke JS, and the ISLES consortium",
    licence: "CC BY 4.0. Paper: Hernandez Petzsche et al., Scientific Data 2022, https://doi.org/10.1038/s41597-022-01875-5"
  },
  {
    what: { en: "AOMIC-PIOP1 sub-0001 defaced T1-weighted MRI", ar: "AOMIC-PIOP1 المشترك 0001، رنين T1 بعد إزالة الوجه" },
    source: "assets/volumes/aomic-0001-t1.nii.gz",
    url: "https://doi.org/10.18112/openneuro.ds002785.v2.0.0",
    who: "Lukas Snoek, Maite van der Miesen, Andries van der Leij, Tinka Beemsterboer, Annemarie Eigenhuis, Steven Scholte",
    licence: "CC0 1.0, as stated in dataset_description.json on OpenNeuro. Paper: Snoek et al. on the Amsterdam Open MRI Collection."
  },
  {
    what: { en: "Open Knee(s) specimen oks001, proton-density sagittal, axial, and coronal MRI", ar: "عينة Open Knee(s)‏ oks001، رنين كثافة البروتون السهمي والمحوري والإكليلي" },
    source: "assets/volumes/openknee-oks001-pd-sag.nii.gz and matching files",
    url: "https://simtk.org/projects/openknee",
    who: "Open Knee(s) Development Team, Cleveland Clinic (Ahmet Erdemir and colleagues). MRI licence file: http://archive.simtk.org/oks/MRI/license.txt",
    licence: "CC BY 4.0. NIH/NIGMS R01GM104139."
  }
];

const NOT_BUNDLED = {
  en: "Not included: a BraTS 2021 glioma case from the TCIA CC BY 4.0 analysis result (DOI 10.7937/jc8x-9874). That release is one 142 GB Aspera package, and a single skull-stripped subject could not be retrieved over HTTP. No Synapse, Kaggle, or other CC BY-NC copy was used. Sequence contrast is taught here with the OpenNeuro T1, the lumbar T1/T2 pair, and the ISLES FLAIR/DWI/ADC trio.",
  ar: "غير مضمّن: حالة ورم من BraTS 2021 في نتيجة تحليل TCIA بترخيص CC BY 4.0 (DOI 10.7937/jc8x-9874). النشر حزمة Aspera واحدة بحجم ١٤٢ غيغابايت، وتعذّر جلب حالة واحدة بلا جمجمة عبر HTTP. لم تُستخدم نسخة Synapse أو Kaggle أو أي نسخة CC BY-NC. يُدرَّس تباين التسلسل هنا بصورة T1 من OpenNeuro، وزوج T1/T2 القطني، وثلاثي فلير/DWI/ADC من ISLES."
};

const PROCESSING = {
  en: "Changes made to the files in this app, which CC BY requires us to indicate: lumbar series were cropped to the labelled anatomy and downsampled in plane; float volumes (stroke, brain, knee) were scaled to 16-bit using the 0.5th–99.5th percentile of nonzero voxels; ISLES FLAIR was resampled onto the DWI grid with linear interpolation; knee in-plane pixels were averaged down to about 1.4 mm. Masks used nearest-neighbour resampling. No voxels were painted to invent a herniation, an infarct, or a tear. The knee tear overlay is a vector drawing in the page, not a change to the NIfTI.",
  ar: "التعديلات على الملفات في هذا التطبيق، والتي يوجب CC BY بيانها: قُصّت سلاسل العمود على التشريح الموسوم وخُفّضت داخل المستوى؛ قُيست الأحجام العشرية (السكتة والدماغ والركبة) إلى ١٦ بت باستخدام المئين ٠٫٥ إلى ٩٩٫٥ للبكسلات غير الصفرية؛ أُعيد أخذ عينات فلير من ISLES على شبكة DWI باستيفاء خطي؛ خُفّضت بكسلات الركبة داخل المستوى إلى نحو ١٫٤ مم. استُخدم أقرب جار للأقنعة. لم تُلوَّن فوكسلات لاختراع انفتاق أو احتشاء أو تمزق. طبقة تمزق الركبة رسم متجه في الصفحة، لا تعديل على ملف NIfTI."
};
