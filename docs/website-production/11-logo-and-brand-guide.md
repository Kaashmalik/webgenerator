# 11. Logo and brand guide

Used in **C. Brand and design**. The logo is approved together with the direction at Gate 2, in [BRAND-APPROVAL](templates/BRAND-APPROVAL.md).

## First: does the client have a logo?

- **Yes:** use it. Ask for the vector file and permission to use it. Clean up spacing or make a small version only if they agree in writing. Never redraw it quietly.
- **Yes, but it fails the checks below:** show the failure in the real header and offer an adjusted version. The client decides.
- **No:** design one, as below. A full logo project with many rounds is quoted separately.

## What a good one has

1. **The real name, first.** A confident wordmark that is read before the symbol is noticed.
2. **The service, clear at a glance.** In the name, or as a second line such as "Heating & Air".
3. **One distinctive detail** from this business: a tool, a part, a habit, a place. One, not three.
4. **A symbol only if it adds recognition.** Simple shape, recognisable as a plain silhouette.
5. **Balanced space.** The gap between symbol and name relates to the letter size, and is the same everywhere.
6. **Its own idea.** Not a house outline, gear, swoosh, lightning bolt or water drop, unless the detail makes it new. Never close to another site of ours, or to a known brand.

Search the name and look at logos in the same trade and area first. That is not a trademark check. Tell the client so in writing.

### What the demos teach (Exists)

| | Tally | Mendwell |
| --- | --- | --- |
| Idea | House mark beside a wide wordmark | Appliance door with an M and a brass latch |
| One source | `apps/demo-punch-list/src/brand/mark.json` and the site font | `tools/brand-mendwell.mjs` and the site font |
| Files made from it | `design/brand/tally/`: full, compact and print, plus the icon | `design/brand/mendwell/`: light, dark, one color, icon |
| In the site | Live text beside the mark; phones show the short name | The same, through `Logo.astro` |
| Lesson | A long name needs a short version in the phone header | An outlined door was compared at small sizes and lost to the solid one |

Learn the method. Never reuse the drawings.

## Files

| File | Used in |
| --- | --- |
| Full, for light ground | Header, invoice |
| Full, for dark ground | Footer, dark header |
| Compact | Phone header |
| One color | Uniform, vehicle, stamp, fax-quality print |
| Icon | Favicon and profile picture |

**One source, every place.** After approval, draw the final SVG once and make every file from it, as `tools/brand-tally.mjs` does. Header, footer, favicon and branded pictures then cannot drift apart. In the site, keep the name as live text beside the mark. In files that leave the site, turn letters into outlines. Keep masters in `design/brand/<site-id>/`, once the repository is private.

**Favicon.** Every site serves `favicon.svg` (**Exists**). There is no PNG or ICO version (**Gap**), so check the tab icon in Safari on the release checklist, and add a 32 px PNG if it is missing.

## The logo sheet

One plain HTML page, shown to the client. It has the recommended logo:

1. inside the **actual** desktop header at 1440 px and phone header at 390 px
2. on the light ground and on the dark ground of this site
3. as a favicon at 16 px and 32 px, real size, beside the page title on a light and a dark tab
4. in one color, black on white and white on black
5. where relevant, on a shirt, a van or an invoice, marked **mockup**

Show an enlarged favicon as well, but judge the real size.

## Checks

| ID | Requirement | Inspect | Pass when |
| --- | --- | --- | --- |
| LOGO-1 | Name reads at a glance | Show the phone header for two seconds to a person who has not seen it | They say the name correctly |
| LOGO-2 | Service is clear | Ask the same person what the business does | They name the trade |
| LOGO-3 | Strong silhouette | Fill the symbol with one color | Still recognisable |
| LOGO-4 | Works small | 16 and 32 px at real size, light and dark tab | The shape is clear, no line disappears, not a gray blur |
| LOGO-5 | Fits the headers | Preview at 360, 390, 768, 1024 and 1440 px | One line per part, no clipping, menu and phone have room |
| LOGO-6 | Works on both grounds | Logo sheet, item 2, measured | Letters 4.5 to 1, symbol 3 to 1 |
| LOGO-7 | One distinctive detail | Finish the sentence "The detail is ..., because this business ..." | True for this client, and not for its competitors |
| LOGO-8 | Works in one color | Logo sheet, item 4 | No part depends on color |
| LOGO-9 | Same mark everywhere | Built header, footer, `favicon.svg` and share picture side by side; the shapes come from one file | No difference |
| LOGO-10 | Original | Beside every logo in the registry, and a web and image search | No close match found; search date recorded |
| LOGO-11 | Accessible | Read the header link with a screen reader or in the browser's accessibility panel | "[Name], home", once, and the symbol is silent |

LOGO-1 and LOGO-2 need a real person. If nobody was asked, write `not run`.

`tests/e2e/tally-brand.spec.ts` tests LOGO-5 and LOGO-11 for Tally at 360, 390, 1024 and 1440 px. Use it as the model for each new site.
