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

Only CC BY, CC0, or public-domain data are included. Each file is named on the Credits page with its source, authors, and licence. Volumes were cropped or downsampled and, where noted, converted to 16-bit so the site stays small enough for a slow connection. The knee “tear” is a drawing, not a finding in the specimen.

A BraTS 2021 case from the TCIA CC BY 4.0 analysis result (DOI 10.7937/jc8x-9874) is not in this build. That release is a single 142 GB Aspera package, and one skull-stripped subject could not be fetched over HTTP. No CC BY-NC copy was substituted.

## Libraries

The viewer is [NiiVue](https://github.com/niivue/niivue) 0.55.0 (BSD-2-Clause), vendored under `assets/vendor/`. Fonts are SIL Open Font License 1.1. Full notices are on the Credits screen and in `assets/vendor/` and `assets/fonts/`.
