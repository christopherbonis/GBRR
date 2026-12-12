# Greater Boston Relic Recovery — Virtual Relic Display

Plain files, no build step.

    index.html     page layout and styling
    museum.js      the 3D scene (rarely needs touching)
    catalogue.js   ALL labels and descriptions  <-- edit this one
    models/        3D scans (.glb)
    images/        your photos and reference images (.jpg)
    vendor/        three.js libraries (bundled)

## View it locally
Browsers block 3D models from a double-clicked file, so run a tiny server in this folder:
    python3 -m http.server 8000
then open http://localhost:8000

## Edit a label
Open catalogue.js in any text editor, change the text between the quote marks, save, refresh.
Keep every quote mark and comma. The comment at the top of the file explains each field.

## Add a find
1. Put the scan in models/ and photos in images/.
2. In catalogue.js copy an existing { ... } block to the end (add a comma after the previous one).
3. Change its text, "model", photo paths, and set "inches" to the real length of its longest edge.
4. Set "x" (left/right on the shelf, about -2 to 2) so objects don't overlap. Catalogue numbers follow list order.

## Prepare a scan from RealityScan
Crop away the surface the object sat on; export GLB if offered (or OBJ + textures).
Aim for roughly 60,000-70,000 triangles, a 2048 px colour texture and 1024 px normal map.
"exp" (about 0.4-0.6) dims scans, which already carry photographed lighting.
The scan's own orientation decides which side faces up; Claude can orient and pack scans for you.

## Put it online (free)
Netlify: Add new site > Deploy manually > drag this folder in.  GitHub Pages: upload to a repository, Settings > Pages.

## Show it on your Google Site
Insert > Embed > By URL, paste the https address of the hosted page. Add a link to the same address for a full-screen view.

## Credits
Each reference image has a "credit" in catalogue.js. Keep them accurate and only show images you have the right to use.
