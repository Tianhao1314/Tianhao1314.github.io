# Tianhao Wu · Research website

[English](https://tianhao1314.github.io/) · [简体中文](https://tianhao1314.github.io/cn.html)

My PhD interests are world models, 3D vision and embodied AI. I led the development of a point cloud color codec that achieved state-of-the-art (SOTA) rate–distortion performance in my 10-bit 8iVFB and Owlii tests. At matched YUV-PSNR, it saved 34.4% and 38.5% in attribute bitrate relative to MPEG G-PCC v23, respectively. [Compare the experiments](https://tianhao1314.github.io/#compression) or [read the study](https://github.com/Tianhao1314/Tianhao1314/blob/main/research/point-cloud-color.md). My [motion prediction study](https://tianhao1314.github.io/#dynamics) uses synthetic signals.

The [multimodal prediction note](https://tianhao1314.github.io/notes.html#multimodal) discusses the difference between rolling a model forward with supplied inputs and forecasting from past observations.

The pages use plain HTML, CSS and JavaScript. No build, third-party scripts or tracking are required.

## Explore the occupancy experiment

[Try the plot](https://tianhao1314.github.io/#experiment) or reproduce the two synthetic datasets with [pcc-corpus-probe](https://github.com/Tianhao1314/pcc-corpus-probe#install-and-run). The demo compares the occupied child count of each occupied parent voxel at seven octree levels. The bars use the full histograms from four clouds per group. The two small illustrations show samples of the input geometries.

To refresh the plot after running the example, use the JSON report and the first PLY file from each generated directory.

```bash
python tools/export_example.py report/shift.json demo/surfaces demo/scanlines > sample.js
python -m http.server 8000
```

The exporter uses Python and the public probe package. The browser only reads the small static export. It does not need the Python package.

## Pages

- `index.html` and `cn.html` contain the English and Chinese versions. The old `en.html` link still works.
- `style.css`, `sample.js` and `experiment.js` provide the layout, example data and interactive figure.
- [Earlier writing](https://tianhao1314.github.io/notes.html) collects independent simulation and robotics notes.
