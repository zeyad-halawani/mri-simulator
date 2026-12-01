# MRI Simulator

Offline, bilingual MRI teaching simulator for family medicine and primary care. Educational use only. Not for diagnosis.

Created by Dr. Zeyad Halawani.

Open `index.html` with any static host. GitHub Pages can serve this repository from the root of `main`. This project does not change repository settings.

After the first visit the service worker keeps the app and the imaging volumes on the device. Progress stays in `localStorage` on that browser.

## What you can do

- Scroll slices with the wheel, a vertical drag, or the slider. Change window, zoom, and pan.
- Switch axial, sagittal, coronal, and a three-plane view when the volume supports it.
- Compare two sequences side by side.
- Turn segmentation labels on and off (lumbar discs and canal; stroke mask).
- Read when a family physician should order MRI, and work through scored cases in English or Arabic.

## Images

The site is for non-commercial educational use. CC BY, CC0, and public-domain volumes from v1 are still here. v2 adds Wikimedia Commons photographs under CC BY, CC BY-SA, CC0, and public domain: a 12-slice lumbar T2 stack and key images for disc herniation with root compression, stenosis, discitis, cauda equina compression, cervical cord compression, meniscal tear, ACL rupture, Baker cyst, rotator cuff tear, femoral-head osteonecrosis, multiple sclerosis, pituitary macroadenoma, vestibular schwannoma, haemorrhage, glioblastoma, thoracic meningioma, and fibroids. Each file is on the Credits screen and in `assets/licence-manifest.json`, with author, source URL, and licence. Share-alike files carry a badge and `stripForCommercial: true`, so they can be removed before any commercial release. This build does not include a CC BY-NC file. Radiopaedia could not be fetched through the bot check, and no other CC BY-NC file was substituted.

The knee specimen is still anatomy only. The drawn tear has been removed. Real meniscus and ACL images are separate cases. Arrows that remain were already on the source file.

Not included, on purpose: fastMRI, OASIS, MRNet, OAI, SKM-TEA, and anything that needs a data-use agreement. A BraTS subject is still absent: the TCIA package is 142 GB, and the CC BY-NC copies need a login. A Commons glioblastoma cine was left out because the frames showed a date of birth. Vertebral metastasis, an osteoporotic compression fracture, and a bone bruise were not shipped; no redistributable MRI of those three was both clearly captioned and free of a data-use agreement. The pituitary image had its header cropped because that header contained a date of birth.

Key images were downscaled to a long side of at most 960 pixels. The new JPEG teaching set is about 2 MB. The whole `assets/` tree stays under 10 MB.

## Libraries

The viewer is [NiiVue](https://github.com/niivue/niivue) 0.55.0 (BSD-2-Clause), vendored under `assets/vendor/`. Fonts are SIL Open Font License 1.1. Full notices are on the Credits screen and in `assets/vendor/` and `assets/fonts/`.
