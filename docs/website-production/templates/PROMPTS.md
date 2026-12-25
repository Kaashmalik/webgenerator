# Image prompts and shot list: [BUSINESS NAME]

Phase D. Guide: [05](../05-images-and-media.md), with a base prompt for each kind of picture. **Its one job:** the numbered shot list and prompts. File values follow the [image contract](../05-images-and-media.md#image-contract).

**Drop folder:** `images/incoming/` in the private order folder: [full path].

## Art direction

Light, place, people and colors must differ from every other site's set. Never reuse another site's reference person or room.

| Item | Decision |
| --- | --- |
| Subject | |
| Light and time of day | |
| Lens and camera height | |
| Colors, and where they appear | |
| Place, region, age of home | |
| Clothing | |
| Never show | Brands, readable text, house numbers, plates, unsafe work, [ ] |

## Shot list

| No. | Original file, with extension | Export ID | Slot: route and section | Native size asked | Desktop crop | Mobile crop, focal point, keep in view | Subject, light, composition | Reference file | Alt-text intent | Source and page label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `[site-id]-hero.png` | `[site-id]-hero` | `/`, hero | | | | | none | | client, stock or generate; label |

Approval is recorded in the [ASSET-REGISTER](ASSET-REGISTER.md), under the same number.

## Rules for whoever makes the pictures

- Save under the exact file name in the drop folder, with the extension in the row. If your tool gives another type, keep the real extension and say so: the row is changed, not the file.
- Use the largest real size, 1536 px or more on the long side. Do not enlarge.
- Make portraits before work photos, and "after" before "before".
- Copy one block at a time. Attach the reference that is named.
- Make it again if you see bent fingers, melted tools, letters or logos.

## Prompts

### 01. `[original file with extension]` ([ratio], reference: [none, or file with extension])

Slot: `[route]`, [section]. Mobile crop: [ratio], focal point `[x% y%]`. Label: [words, or none].

```
[Prompt]
```

---

## Filled example (made up)

| Item | Decision |
| --- | --- |
| Subject | Equipment and hands first, people second |
| Light | Early morning, low sun from the left, in every picture |
| Lens | 50 mm for equipment, 35 mm for people |
| Colors | Warm white walls, galvanized metal, one dark red tool pouch |
| Place | Ohio suburb, homes from the 1970s to 1990s |

**Drop folder:** `mtk-orders/fennimore-hvac/images/incoming/`

| No. | Original file, with extension | Export ID | Slot: route and section | Native size asked | Desktop crop | Mobile crop, focal point, keep in view | Subject, light, composition | Reference file | Alt-text intent | Source and page label |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `fennimore-hvac-hero.png` | `fennimore-hvac-hero` | `/`, right of the request | 1536 x 1920 | 4:5 | 3:2, `50% 30%`, hands and gauge | Outdoor unit being checked; low sun, left; unit on the right third | none | Hands check pressure on an outdoor AC unit | generate; "Illustration, not a job we did." |
| 07 | `fennimore-hvac-filter-after.png` | `fennimore-hvac-filter-after` | `/services/tune-ups/`, pair | 1536 x 1536 | 1:1 | 1:1, `50% 50%`, whole filter | Clean filter in its slot; soft basement window; straight on | none | A clean filter fitted in a furnace | generate; same label |
| 08 | `fennimore-hvac-filter-before.png` | `fennimore-hvac-filter-before` | Same, pair | 1536 x 1536 | 1:1 | 1:1, `50% 50%`, whole filter | The same slot, clogged filter; same light and angle | `fennimore-hvac-filter-after.png` | The same filter slot with a filter gray with dust | generate; same label |

### 01. `fennimore-hvac-hero.png` (portrait 4:5, reference: none)

Slot: `/`, right of the request. Mobile crop: 3:2, focal point `50% 30%`. Label: "Illustration, not a job we did."

```
Realistic editorial photograph for the top of a heating and cooling repair website: two hands in thin work gloves connecting a manifold gauge set to the service ports of a residential outdoor AC unit beside a brick house in an Ohio suburb. Correct parts: two hoses, blue and red, run from the gauge to the two ports on the copper lines; the unit has a plain gray steel cabinet and a top fan guard. Early morning low sun from the left. 50mm lens, kneeling height, natural colors, a dark red canvas tool pouch on the ground. Portrait 4:5, the unit on the right third, calm brick on the left, still clear when cropped to 3:2. Exactly two hands with natural fingers. No faces, no logos, no brand names, no readable text or numbers, no house number, no watermark.
```

### 08. `fennimore-hvac-filter-before.png` (square 1:1, reference: `fennimore-hvac-filter-after.png`)

Slot: `/services/tune-ups/`, pair. Mobile crop: 1:1, focal point `50% 50%`. Label: "Illustration, not a job we did."

```
Edit the attached photo. Keep the camera, framing, light, furnace, wall and floor exactly the same. Change only the filter: it is now evenly gray with dust, and slightly bowed in the middle. Realistic wear, not dramatic. No people, no logos, no text.
```

**Page label for 01, 07 and 08:** "Illustration, not a job we did."

## Complete when

- [ ] Each asset in the page inventory has a number here.
- [ ] Each row has an original file with extension, an export ID, both crops, a focal point, an alt-text intent and a source.
- [ ] Each prompt heading repeats the file name of its row exactly.
- [ ] A person who knows the trade read the technical details.
- [ ] Real client photos were asked for before anything was generated.
