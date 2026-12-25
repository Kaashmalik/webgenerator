# Image prompts and shot list: [BUSINESS NAME]

Phase D. Guide: [05](../05-images-and-media.md), with a base prompt for each kind of picture.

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

| No. | File name | Route and placement | Ratio | Mobile crop and focus | Subject | Light | Composition | Reference | Alt-text intent | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `[site-id]-hero.jpg` | `/`, hero | | | | | | | | client, stock or generate |

## Rules for whoever makes the pictures

- Save under the exact file name. PNG, JPG or WebP.
- Use the largest real size, 1536 px or more on the long side. Do not enlarge.
- Make portraits before work photos, and "after" before "before".
- Copy one block at a time. Attach the reference that is named.
- Make it again if you see bent fingers, melted tools, letters or logos.

## Prompts

### 01. `[file name]` ([ratio], reference: [none or file])

Page: `[route]`. Place: [where].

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

| No. | File name | Route and placement | Ratio | Mobile crop and focus | Subject | Light | Composition | Reference | Alt-text intent | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `fennimore-hvac-hero.jpg` | `/`, beside the request | 4:5 | 3:2, `50% 30%` | Outdoor unit being checked | Low sun, left | Unit on the right third | None | Hands check pressure on an outdoor AC unit | generate |
| 07 | `fennimore-hvac-filter-after.jpg` | `/services/tune-ups/` | 1:1 | 1:1 | Clean filter in its slot | Soft, basement window | Straight on | None | A clean filter fitted in a furnace | generate |
| 08 | `fennimore-hvac-filter-before.jpg` | Same, pair | 1:1 | 1:1 | The same slot, clogged filter | Same | Same | 07 | The same filter slot with a filter gray with dust | generate |

### 01. `fennimore-hvac-hero` (portrait 4:5, reference: none)

Page: `/`. Place: right of the request.

```
Realistic editorial photograph for the top of a heating and cooling repair website: two hands in thin work gloves connecting a manifold gauge set to the service ports of a residential outdoor AC unit beside a brick house in an Ohio suburb. Correct parts: two hoses, blue and red, run from the gauge to the two ports on the copper lines; the unit has a plain gray steel cabinet and a top fan guard. Early morning low sun from the left. 50mm lens, kneeling height, natural colors, a dark red canvas tool pouch on the ground. Portrait 4:5, the unit on the right third, calm brick on the left, still clear when cropped to 3:2. Exactly two hands with natural fingers. No faces, no logos, no brand names, no readable text or numbers, no house number, no watermark.
```

### 08. `fennimore-hvac-filter-before` (square 1:1, reference: 07)

```
Edit the attached photo. Keep the camera, framing, light, furnace, wall and floor exactly the same. Change only the filter: it is now evenly gray with dust, and slightly bowed in the middle. Realistic wear, not dramatic. No people, no logos, no text.
```

**Page label for 01, 07 and 08:** "Illustration, not a job we did."

## Complete when

- [ ] Each asset in the page inventory has a number here.
- [ ] Each row has a crop, an alt-text intent and a source.
- [ ] A person who knows the trade read the technical details.
- [ ] Real client photos were asked for before anything was generated.
