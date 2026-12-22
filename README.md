# adityaphadnis.com

Plain HTML, CSS and JavaScript.

## Where things are
- `js/content.js`: **all the text, numbers and image lists.** This is the only file you normally edit.
- `index.html`: page skeleton (section order, meta tags).
- `css/style.css`: colors and layout. Colors are at the top (`--accent` is the cyan).
- `js/app.js`: builds the page from `content.js`. You shouldn't need to touch it.
- `assets/img/`: web images (WebP). `assets/img/covers/` holds the card covers.
- Old-site addresses (e.g. `/crash-test-analysis`) are small redirect folders. Leave them in place.

## Common edits
**After any content change, run `node build.mjs`, then commit.** It regenerates the 19 pages in `work/<id>/`, `sitemap.xml`, the name/tagline/About text written into `index.html`, and the old redirect folders, all from `js/content.js`. Never edit files in `work/` by hand.

**Change text or a number:** open `js/content.js`, find the project, edit the words between the quotes, save. Avoid em dashes.

**Add a photo to a project:**
1. Put the original in `photos/<project>/` (outside this folder).
2. From the parent folder run `python _working/build_images.py`. This creates `<name>.webp` and `<name>-sm.webp` in `site/assets/img/<project>/`.
3. In `content.js`, add to a section's `body`: `{ img: "<project>/<name>", cap: "Caption." }`
   (or `{ imgs: [ {img, cap}, {img, cap} ] }` for a side-by-side pair).

**Add a project:** copy an existing project block in `content.js` (from `{` to the matching `},`), give it a new `id` (this becomes the link, e.g. `adityaphadnis.com/#my-project`), a new `code`, and fill in the fields. For a cover image, add a line to `COVERS` in `_working/build_covers.py` and run it, or set `cover: "<project>/<image>"`.

**Skill filter:** a skill chip counts every item whose `tools` list contains exactly the same name (e.g. `"SolidWorks"`).

**Resume button:** save the PDF as `assets/Aditya_Phadnis_Resume.pdf`, then set `person.resume` in `content.js` to that path. The button appears automatically (nothing is requested while `person.resume` is empty).

**Portfolio button:** works the same way with `assets/Aditya_Phadnis_Portfolio.pdf` and `person.portfolio`. It sits right after Resume.

**Email:** change `person.email` in `content.js`. Every button, link and message reads it from there.

**Recommendations:** add real quotes to `recommendations` in `content.js` as `{ quote, name, title, relationship, link }`. While the list is empty, the section and its menu link stay hidden.

**Contact form:** messages go through Web3Forms to the inbox tied to `contact.web3formsKey`. Set the key to `""` to remove the form.

**Visitor counts:** see them at https://adityaphadnis.goatcounter.com (page views, plus events such as `open/<id>`, `click/email` and `form/sent`). Set `analytics.goatcounter` to `""` to turn counting off.

## Preview locally
In this folder: `python -m http.server 8000`, then open http://localhost:8000

## Publish
In this folder:
```
git add -A
git commit -m "Describe the change"
git push
```
GitHub Pages updates the live site in about a minute.

## Security notes
- `index.html` and `404.html` carry a Content Security Policy. Anything new loaded from another site (a font, script or image host) must be added to it, or the browser blocks it.
- Fonts (`assets/fonts/`) and the GoatCounter script (`js/count.js`, GoatCounter count.v5.js) are self-hosted, so no visitor data goes to Google.
- All content text is escaped before it is shown, so writing `<b>` in `content.js` shows the characters, not bold text.
