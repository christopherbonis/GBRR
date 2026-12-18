# Greater Boston Relic Recovery — Virtual Relic Display

Plain files, no build step. Everything lives in one flat folder (the repository root), with no subfolders.

```
index.html       page layout and styling
museum.js        the 3D scene (rarely needs touching)
catalogue.js     ALL labels, descriptions and placement  <-- edit this one
three.min.js, OrbitControls.js, GLTFLoader.js    3D libraries (bundled)
*.glb            3D models (scans or built models)
*.jpg / *.webp   your photos, cleaned cutouts and reference images
```

## View it locally
Browsers block 3D models from a double-clicked file, so run a tiny server in this folder:
`python3 -m http.server 8000`, then open http://localhost:8000

## Edit a label
Open `catalogue.js` in any text editor, change the text between the quote marks, save, refresh. Keep every quote mark and comma. The comment at the top of the file explains each field.

## Add a find
1. Put the model (.glb) and all photos in the same folder as `index.html`.
2. In `catalogue.js`, copy an existing `{ ... }` block to the end of the list (add a comma after the previous block) and change its text, file names and `"inches"` (the real length of its longest edge).
3. Placement:
   - small items: add `"tray": 1` and they go on the small-relics tray automatically (leave out `x` and `z`);
   - other floor items: set `"x"` (left/right, about -2 to 2) and `"z"` (0.15 = front row);
   - bulky items: `"back": 1` puts them on the raised back shelf; add `"lift"` to hang one on the back wall.
4. Catalogue numbers follow the order of the list, back row first, then the middle row, then the tray.

Objects that cannot be scanned use `"flat"`: a list of cleaned cutout photos shown in the close-up in place of a 3D model. The case itself shows a thin 3D version.

Photos conventions: as-found photos go in `"photos"` with `"full": 1`; reference images go in `"gal"` and always need a `"credit"`.

## Prepare a scan from RealityScan
Crop away the surface the object sat on and export GLB if offered (or OBJ plus textures). Aim for roughly 60,000 to 70,000 triangles, a 2048 px colour texture and a 1024 px normal map. `"exp"` (about 0.3 to 0.6) dims scans that already carry photographed lighting. The scan's own orientation decides which side faces up, and `"tilt"` and `"ry"` adjust how it sits.

## Put it online (free)
GitHub Pages: upload the files to a repository (Add file > Upload files), then Settings > Pages. After uploading changed files, hard-refresh the page (Ctrl+Shift+R).
Netlify also works: Add new site > Deploy manually > drag the folder in.

## Show it on your Google Site
Insert > Embed > By URL, paste the https address of the hosted page. Add a link to the same address for a full-screen view.

## Credits
Each reference image has a `"credit"` in `catalogue.js`. Credit the source only, and only show images you have the right to use. Your own photos are credited "Greater Boston Relic Recovery".
