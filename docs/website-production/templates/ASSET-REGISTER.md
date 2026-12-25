# Asset register: [BUSINESS NAME]

Phase D, kept for the life of the site. Guide: [05](../05-images-and-media.md). The build reads `media/manifest.json`. This register adds what the manifest cannot hold. **Its one job:** source, permission and decision for each asset. Gate 3, in [ACCEPTANCE-AND-RELEASE](ACCEPTANCE-AND-RELEASE.md), names its version: [ ].

Number, original file, crops and export ID are the same as in [PROMPTS](PROMPTS.md): see the [image contract](../05-images-and-media.md#image-contract).

**Decision:** `unreviewed`, `retouch`, `approved`, `rejected`. Only `approved` may be used.

## Images and video

| No. | Original file, with extension | Export ID | Source | Permission: who, when, for what | Provenance | Illustrative, and its label | Native size | Export size | Slot, mobile crop and focal point | Reviewer, date | Decision and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | |

If the export is larger than the native size, write **upscaled** beside it.

## Brand, fonts and icons

| Item | Source | License or owner | File | Note |
| --- | --- | --- | --- | --- |
| Logo | | | | |
| Heading font | | | | |
| Text font | | | | |
| Icons | | | | |
| Share picture, 1200 x 630 | | | | |

## People and places

| Who or what | Written consent | Covers | Ends | How to remove |
| --- | --- | --- | --- | --- |
| | | | | |

---

## Filled example (made up)

| No. | Original file, with extension | Export ID | Source | Permission | Provenance | Illustrative, and its label | Native size | Export size | Slot, mobile crop and focal point | Reviewer, date | Decision and reason |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `fennimore-hvac-hero.png` | `fennimore-hvac-hero` | Image tool | Project owner, 12 Jan 2027, this site | Generated | Yes: "Illustration, not a job we did." | 1536 x 1920 | 1536 x 1800 | `/`, right of the request; 3:2, `50% 30%` | Lead technician, 13 Jan | approved: hoses connect correctly |
| 02 | `fennimore-hvac-van.jpg` | `fennimore-hvac-van` | Client | Owner, email 8 Jan, website and social | Photograph, plate blurred | No | 4032 x 3024 | 2400 x 1800 | `/` and `/about/`; 4:3, `50% 50%` | Claude and client, 13 Jan | approved |
| 05 | `fennimore-hvac-burner.png` | `fennimore-hvac-burner` | Image tool | Project owner, 12 Jan | Generated | Yes: same label | 1536 x 1024 | none | none | Lead technician, 13 Jan | rejected: flame outside the burner. Making it again |
| 09 | `fennimore-hvac-team.jpg` | `fennimore-hvac-team` | Client | Four signed forms, 8 Jan | Photograph | No | 1100 x 733 | 1100 x 733 | `/about/`; 3:2, `50% 40%` | Client, 13 Jan | approved: shown at 550 px or less |

## Complete when

- [ ] No used asset is `unreviewed`, `retouch` or `rejected`.
- [ ] Each one has permission and provenance.
- [ ] Each illustrative picture has its label on the page.
- [ ] Native sizes were read from the original file.
- [ ] No picture is used on another site of ours.
- [ ] `media/manifest.json` agrees with this list: `id` is the export ID, `file` is the original with its extension.
- [ ] Gate 3 names this version.
