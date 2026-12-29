# bynikul.github.io

My engineering portfolio, live at https://bynikul.github.io. Plain HTML, CSS and JavaScript, no build step.

## Editing

- **Projects and research:** everything is in `data/data.js`. Each project is one entry; the Research section is the `RESEARCH` object at the bottom.
- **Thumbnails:** 800 x 450 WebP, saved as `assets/projects/<project>/thumbnail.webp`.
- **3D models:** use a `.glb` under about 2 MB with a still image: `{ type: "model", src, poster, size, label }`. The viewer loads only after a visitor clicks "View in 3D".
- **Files that aren't ready:** add `[Coming Soon]` to the attachment label and it shows without a link.

Preview locally with `python -m http.server`, then open http://localhost:8000.

3D viewer: [model-viewer](https://modelviewer.dev) 4.4.0 (Apache 2.0), in `assets/vendor/`.

Questions or suggestions: pnikul165@gmail.com
