# 05. Images and media

Used in **D. Content and image production**. Fill in [PROMPTS](templates/PROMPTS.md) and [ASSET-REGISTER](templates/ASSET-REGISTER.md).

Existing packs to learn from: [Tally](../../media/incoming/tally/PROMPTS.md), a large family with one technician and matched pairs, and [Mendwell](../../media/incoming/goodhum/PROMPTS.md), a small set where every picture shows one exact detail.

## Order of preference

1. The client's own photos, with written permission.
2. Approved stock with a license that covers the use.
3. Approved generated pictures.
4. Drawings in code.

Real people, jobs and vans beat everything else. Ask for them first, and send the client a short list: the team, the van, three jobs before and after, tools, the shop.

**Rules that already bind us**

- The master plan's rule 6 says free images only: Unsplash, Pexels or drawn in code. Generated pictures supplied by the owner are allowed by decision 25. Paid stock or a paid image tool needs the owner's yes.
- **Client sites need more than the demos do.** Decision 27 lets the demos show generated pictures without captions, with a note on the Terms page. On a client site, a generated picture shown as an example is labelled where it appears: "Illustration" or "Example, not a job we did".
- A generated person is never presented as the client's staff. A generated result is never presented as finished work.

## Art direction

Write this once per order, before any prompt:

| Item | Decide |
| --- | --- |
| Subject | People, objects, place or detail |
| Light | One source and time of day for the whole set |
| Lens and height | For example 35 mm at eye level for people, 50 mm for detail |
| Color | Two or three colors that come from the brand and appear in clothes, walls or tools |
| Place | Region, age and size of home. Modest and lived-in, not a showroom |
| Clothing | One plain uniform, no logos |
| Never | Readable text, brands, house numbers, license plates, unsafe work |

## Shot list

Number every picture. The file name is the ID used everywhere else.

| Field | Example |
| --- | --- |
| No. and file name | 01, `fennimore-hvac-hero.jpg` |
| Route and placement | `/`, right of the request card |
| Aspect ratio | 4:5 on desktop |
| Mobile crop | 3:2, focus point `50% 30%`, face and gauge stay in view |
| Subject | Technician checking an outdoor unit |
| Lighting | Low morning sun from the left |
| Composition | Technician on the right third, calm wall on the left |
| Reference | None, this is the first picture of this person |
| Alt-text intent | Says who, doing what, to what |

**File names.** Lowercase words with hyphens. Start client files with the site ID, because all originals share one folder and IDs must be unique. Pairs end in `-before` and `-after`.

**Lighting jobs** add three columns: time of day, lighting type, and real or concept. See the [example list and prompts](examples/LIGHTING-INSTALLER-SITE.md#shot-list).

**Exception (G12):** the shared template looks for fixed names, `appliance-<drawing>.jpg`, `-card` and `-label`. Two template sites cannot have different photos until that is changed.

## Prompts

Fill in the brackets and keep the last lines. Ask for the largest real size the tool has, at least 1536 px on the long side. Keep words out of pictures; words belong in the HTML.

**Hero**

```
Realistic editorial photograph for the top of a [TRADE] website: [PERSON OR OBJECT] [ACTION] at [PLACE, REGION, AGE OF HOME]. [ONE TRUE DETAIL OF THE TRADE] is clearly visible. [LIGHT AND TIME OF DAY]. [LENS], [CAMERA HEIGHT], natural colors with [BRAND COLOR] in [WHERE]. [RATIO], main subject on the [SIDE] third, calm empty space on the [OTHER SIDE], still clear when cropped to 3:2. No logos, no brand names, no readable text, no house number, no watermark.
```

**Technician at work** (attach the portrait as reference)

```
Using the attached person as the same person: realistic editorial photograph of the technician in [UNIFORM], [EXACT TASK] with [CORRECT TOOL]. [SAFE POSITION AND PROTECTION]. [PLACE]. Concentrating on the job, not looking at the camera. [LIGHT], 35mm lens, eye level, natural colors. Landscape 3:2. Exactly two hands with natural fingers. No logos, no brand names, no readable text.
```

**Service detail**

```
Realistic close editorial photograph of [PART] being [ACTION] with [TOOL]. Correct parts: [LIST WHAT CONNECTS TO WHAT]. [LIGHT], shallow depth of field, natural colors. Landscape 3:2. [NUMBER OF HANDS, OR NO PEOPLE]. No [COMMON MISTAKES], no logos, no readable text.
```

**Room**

```
Realistic editorial interior photograph of a modest American [ROOM]. [THREE FIXTURES THAT MATTER TO THE SERVICE], [ONE LIVED-IN DETAIL]. [LIGHT FROM WHICH SIDE]. Eye-level camera, 28mm lens, straight vertical lines, natural colors. Landscape 3:2. No people, no logos, no readable text, no reflection of a camera.
```

**Team portrait** (an invented person, demos only. A client site uses real staff or none)

```
Realistic editorial portrait of [AGE, BUILD, HAIR, FEATURES], a [ROLE] wearing [UNIFORM]. Head and shoulders to mid-chest, body turned slightly, looking at the camera with a small natural smile. Plain [COLOR] wall, soft window light from the left. 85mm lens, eye level, natural skin texture. Portrait 4:5 with space above the head. An invented person who does not resemble any celebrity. No hat, no name badge, no logos, no text.
```

**Matched pair.** Make the "after" first, then edit it.

```
AFTER: Realistic photograph of [REPAIRED THING], [ANGLE AND CAMERA HEIGHT], [LIGHT], [WALL, FLOOR AND NEARBY OBJECTS]. Sharp detail, natural colors. Square 1:1. No people, no logos, no text.

BEFORE (attach the after): Edit the attached photo. Keep the camera, framing, light, materials and every nearby object exactly the same. Change only [THING]: it now [BELIEVABLE DAMAGE]. Realistic wear, not dramatic. No people, no logos, no text.
```

**Same person in several pictures:** make the portrait first and attach it to each later prompt.
**Same family of rooms:** make one, attach it to the rest, and add "Same house, same style, same light as the attached photo."

## Review

Look at 100% size, then at the size and crop used on the page. A person who knows the trade checks technique. Reject on any "no".

- [ ] Tools are real and held correctly; the technique would work
- [ ] Safe: gloves, eye protection, ladder set right, power off where it should be
- [ ] Hands have five natural fingers; nothing melts or joins wrongly
- [ ] Equipment is plausible: pipes, wires and fixings go somewhere
- [ ] The same technician looks like the same person, in the same uniform
- [ ] Phone and desktop crops keep the subject, with no cut faces or tools
- [ ] No readable or almost-readable text inside the picture
- [ ] No brand, house number, plate, screen content or stranger
- [ ] Pair: same angle, light, room and materials, and only the repair changed
- [ ] Alt text describes what is there, not what we wish were there

Record the decision: `approved`, `retouch`, `rejected`, with one line why.

## Record

| Field | Rule |
| --- | --- |
| Source | Client, stock link, or image tool |
| Permission | Who gave it, when, for which use. People and private homes need their own yes |
| Provenance | Photograph, generated, or edited, and by what |
| Illustrative | Yes or no. If yes, the label shown on the page |
| **Native size** | Pixels as first made |
| **Export size** | Pixels in use. If larger than native, write **upscaled** |

Never enter an enlarged export as the native size. Tally stores its pictures at the real 1536 px, not the enlarged 3840 px files.

## Pipeline (Exists)

1. Put the original in `design/directions/photos/`. It is never edited.
2. Add an entry to `media/manifest.json`.
3. Run `corepack pnpm images`. It stops on any used photo that is not `approved`, applies crop, retouch, brightness and brand marks, and writes a JPEG at quality 88 to the site's `src/assets/photos/`.
4. Pages show it through `packages/ui/src/Photo.astro`. Astro makes AVIF and WebP at several widths, and never wider than the source.
5. `corepack pnpm test:build` fails if a demo uses a photo that is not approved for it, or has an AVIF over 260 KB.

```json
{
  "id": "fennimore-hvac-hero",
  "file": "fennimore-hvac-hero.png",
  "photographer": "None. AI-generated, supplied by the owner",
  "source": "Supplied by the owner",
  "license": "AI-generated image, owner supplied",
  "downloaded": "2027-01-12",
  "status": "approved",
  "review": "Checked at 100%: no brands, five fingers, gauge hoses connect correctly. Illustration, never finished work. Native 1536 x 1920.",
  "usedBy": ["fennimore-hvac"],
  "crop": { "left": 0, "top": 120, "width": 1536, "height": 1800 }
}
```

Optional fields: `file`, `crop`, `retouch` (blur or clone), `gain`, `brand`. The manifest has no fields for native size or permission, so write them in `review` and in the order's register. `usedBy` is the app folder, or the folder in `sites/`.

**Public repository (G1):** originals are committed. No client photo goes in until the repository question is settled.

## Sizes and loading

| Item | Rule |
| --- | --- |
| Formats | AVIF and WebP from `Photo.astro`, quality 62 by default. The source is JPEG |
| `sizes` | The real width on screen. Wrong values make phones download too much |
| Hero | `priority`, one per page. Everything else loads lazily |
| Frame | Set by CSS aspect ratio, so nothing moves |
| Smallest native width | About twice the largest width on screen, when we have it. If not, show it smaller |
| Largest AVIF | 260 KB, set in `tools/check-build.mjs`. Raising it is a decision to record |
| Decoration | `alt=""` |
| Share picture | `public/og.jpg`, 1200 x 630. Retake it when the home page changes |

Originals stay outside `src/` and `public/`, so they never reach the browser. After a build, search `dist` for unexpected large files.

**Video:** poster first, no autoplay, controls visible, nothing downloaded before Play, self-hosted, under 4,000 KB. The build check enforces this for the demos.

## Done when

- [ ] Each placement in the inventory has an approved asset or a planned drawing.
- [ ] Every row has source, permission, provenance, native size and illustrative yes or no.
- [ ] Crops were checked on the real page at 390 and 1440 px.
- [ ] The client approved the set at Gate 3.
