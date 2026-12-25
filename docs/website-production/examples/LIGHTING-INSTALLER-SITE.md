# Outdoor lighting installer: site guide

For a US business that **installs** outdoor lighting. It is a pattern for future orders, not an order, and nothing here is built. What we learned from Govee's website, and the links, are in one place: [the lighting reference](../09-demo-patterns.md#lighting-reference).

**Use it with** the normal phases. Every site still needs [its own design](../02-design-and-brand.md#originality-test), different from Dusk, from Govee and from other installers.

## The journey

| Step | Visitor thinks | Site gives |
| --- | --- | --- |
| 1. Sees an effect | "I'd like my house to look like that" | A true blue-hour picture, or a preview |
| 2. Finds the kind of work | "Is that permanent, seasonal or garden lighting?" | Three or four plain choices |
| 3. Checks fit | "Do they come here, and does it suit my house or my kit?" | Coverage, roofline limits, kit support |
| 4. Asks | "What would mine cost?" | An estimate request with the details already carried over |

Govee sells a box, so its pages end in a cart. An installer sells a visit. Do not copy sale banners, countdowns, discounts, star ratings or a grid of products with prices.

## Page modules

Choose for each order. **Start** belongs in the first build when the service is confirmed. **Later** suits an expanded package, or waits until the evidence exists.

| Module | Path (example) | Job, and what it must say | Needs from the client | When |
| --- | --- | --- | --- | --- |
| **Home** | `/` | Blue-hour picture, a clear installation offer, service groups, real projects if there are any, one quote button | Offer, area, one strong photo | Start |
| **Services hub** | `/services/` | Only confirmed offers: permanent, seasonal, landscape | Service list | Start |
| **Permanent lighting** | `/services/permanent-lighting/` | Which rooflines are covered, what the visit includes, what changes the estimate: length, height, roof edge, corners, power, controller place | Limits on height and roof type, who does electrical work | Start |
| **Seasonal lighting** | `/services/seasonal-lighting/` | Put up, take down, store: which of these | Season dates, who owns the lights | Start, if offered |
| **Landscape lighting** | `/services/landscape-lighting/` | Paths, trees, beds, and what is dug or surface laid | Scope, buried-line rules | Start, if offered |
| **Govee installation** | `/services/govee-installation/` | Which kits they install, who buys the kit, what is checked before a quote, whose warranty covers what | [Kit support](#kit-support), confirmed | Start, only if they really do it |
| **Compatibility guide** | `/guides/light-kits/` | Exact model, facts with a link and date. **Two separate parts:** what the maker says, and what we check at the house | Reviewer who knows the kits | Later. Start, if customers bring kits |
| **Projects** | `/projects/<name>/` | House type, scope, lighting category, day and night view | Real jobs with permission. Otherwise examples, labelled | Start with three real ones, else later |
| **Service areas** | `/service-areas/` | Confirmed coverage, and what to do if a ZIP is not listed | Town or ZIP list | Start |
| **Guides** | `/guides/<question>/` | Choosing lights, planning a roofline, preparing for the visit, using your own kit | Reviewer, sources | Later |
| **Estimate** | `/estimate/` | [Fields below](#estimate) | Who replies, and when | Start |

About, contact, privacy and terms follow [03](../03-page-and-feature-library.md#standard-pages).

**Packages.** These modules fill about 10 to 15 routes of a Premium site (up to 25). Growth (26 to 75) comes from real projects and guides. Enterprise (76 to 200 or more) needs that many confirmed, useful routes, from projects, guides or places. Several locations are common there, but not required. It follows [chapter 13](../13-enterprise-architecture.md). Govee having a page is never a reason for us to have one.

<a id="kit-support"></a>

## Kit support

Ask at intake. Until it is confirmed, the site does not mention a brand.

| Ask the installer | Why |
| --- | --- |
| Which exact models have you installed, and which do you refuse? | "Govee" is not one product |
| Who buys the kit? What if parts are missing or faulty? | Decides the quote and the blame |
| What do you guarantee: your work, the kit, both, neither? | Two different promises |
| Do you have a written agreement with the maker? | Without it, no "authorized", "certified" or "partner", and no maker's logo |
| What do you look at before quoting? | Length, height, edge, outlet, Wi-Fi, controller place |
| Who does electrical work that needs a license? | Must be said plainly |

**Safe wording, once confirmed:** "We install Govee permanent outdoor lights that you supply. We are not affiliated with Govee." Maker's name in plain text only.

**Not safe:** "Works with all Govee lights", "Govee-approved installer", "Your warranty is not affected".

### Product facts

- Take them from the maker's page or manual **for that model**, with the model number, link and date read. Read them again before launch and every six months, or when a model changes.
- Names are close and rules differ. On 25 December 2026 Govee's collection page said that Permanent Outdoor Lights 2 cannot be cut, and that Pro, 2 Pro and Prism can. The Pro page asked for a driver module past 150 ft, with 200 ft as the limit.
- The maker's page says what the **product** does. It does not say the product suits this house. Keep that in its own part: "We confirm this at the visit".
- The maker's feet-by-house-type advice is a rough buying guide. Never use it as our estimate.
- We did not find, and did not look for, a statement on how paid installation affects the maker's warranty. Send people to the maker, or say nothing.

## Estimate

| Field | Required | How it travels | Today |
| --- | --- | --- | --- |
| Lighting type | Yes, or a note | `?jobs=permanent` from the service page | **Exists** |
| ZIP | Yes | Form field. Format is checked, coverage is not | **Exists**; coverage check is Proposed |
| Do you already have the lights? No, yes, not sure | No | Line in the note, from a `[data-note]` field | Mechanism **exists**, in Tally's visit details. Field is Proposed |
| Product and model, shown after "yes" | No. "I don't know" is an answer | Same | Proposed |
| Floors, and rough length of roofline | No | Same | Proposed |
| Look they liked in the preview | No | Same. Dusk does not carry it yet | Proposed |
| Photos of the house | Only if the order supports it | **The form has no photo field.** Until one is built with storage, limits and deletion rules, say "We may ask for a photo when we reply" | Gap |

- Three short parts, one page. Ask about the kit in one question first, then show the rest.
- Changing "yes" to "no" removes the model from the note.
- A kit chosen on the kit page may arrive as `?kit=<our own ID>` (**Proposed**). Unknown IDs are ignored.
- Say "estimate after a visit" unless the client approved prices.

## Visual direction

Photo-led and calm. Light is the only effect.

- **Daylight first, night second.** Homeowners also live with the lights at noon. Show the roof edge in daylight, with the lights off.
- **Blue hour for heroes:** some light left in the sky, the house still readable. Not a black frame with glowing lines.
- **Warm white leads.** Strong color appears where it is the subject, such as holidays.
- **One roofline detail** close enough to see spacing, trim and how it is fixed.
- **Pairs** use the same house, camera and lens. Only the light changes.
- Avoid Govee's black pages, neon icons and product boxes. That is their shop. Avoid Dusk's indigo page and sunset story too.

**Preview:** add one only if two or three true choices help, such as warm white, cool white and one holiday look. Each choice is a real still image, so it works without JavaScript. Radio buttons for keyboard and touch, no autoplay, instant change with reduced motion. Say "Example, not your house". Rules are in [03](../03-page-and-feature-library.md#contract-for-every-feature).

## Shot list

Use [PROMPTS](../templates/PROMPTS.md) and the image pipeline in [05](../05-images-and-media.md#pipeline-exists). Ask for real jobs first. These three columns are added for lighting: **time of day**, **lighting type** and **real or concept**.

Every other value of the [image contract](../05-images-and-media.md#image-contract) is filled in per order. The extension is the real one: `.png` for generated pictures here, `.jpg` for the client's photos.

| No. | Original file | Route and slot | Desktop crop; mobile crop, focal point | Time of day | Lighting type | Real or concept |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `[site-id]-hero-blue-hour.png` | `/`, hero | 16:9; 4:5 on the gable, `55% 40%` | Blue hour, 20 minutes after sunset | Permanent, warm white | Concept until a real one exists |
| 02 | `[site-id]-hero-daylight.png` | `/services/permanent-lighting/`, "By day" | 16:9; 4:5, same point | Late morning, soft sun | Same lights, off | Same as 01 |
| 03 | `[site-id]-roofline-detail.png`, or `.jpg` if it is a real photo | `/services/permanent-lighting/`, "How it is fixed" | 3:2; 1:1 on the track, `50% 50%` | Overcast day | Permanent, off | Real strongly preferred |
| 04 | `[site-id]-path-blue-hour.png` | `/services/landscape-lighting/`, top | 3:2; 4:5 on the steps | Blue hour | Path lights, warm | Concept |
| 05 | `[site-id]-project-1-before.jpg`, `-after.jpg` | `/projects/<name>/`, pair | 3:2; 1:1, same point | Both at blue hour, off and on | As installed | **Real only** |

**01, `[site-id]-hero-blue-hour.png`, reference: none**

```
Realistic editorial photograph for an outdoor lighting installer: a modest two-story American home with a front gable, white fascia and gray siding, seen from the sidewalk at blue hour about 20 minutes after sunset. Small, evenly spaced warm white lights sit under the roof edge and wash softly down the siding, following the gable and the gutter line without gaps. Deep blue sky with a little light at the horizon, two windows lit, wet driveway with a faint reflection. 35mm lens, eye level, straight vertical lines, natural exposure, siding texture still visible. Landscape 16:9, house right of center, calm sky and lawn on the left, still clear when cropped to 4:5 on the gable. No people, no cars, no visible cables, no colored light, no logos, no product packaging, no readable text, no house number, no watermark.
```

**02, `[site-id]-hero-daylight.png`, reference: `[site-id]-hero-blue-hour.png`**

```
Edit the attached photo. Keep the house, camera, framing, lens and every object exactly the same. Change only the time: late morning with soft sun from the left, dry driveway, windows not lit. The lights under the roof edge are switched off and are visible only as a slim line close to the fascia color. No people, no logos, no text.
```

**03, `[site-id]-roofline-detail.png`, reference: none**

```
Realistic close editorial photograph of the underside of a white roof edge on an American home: a slim light track in matching white fixed along the soffit just behind the fascia, with small round lights at even spacing, all switched off. One neat corner joint, cable hidden. Overcast daylight, 50mm lens, camera on a ladder's height looking slightly up, shallow depth of field, natural colors. Landscape 3:2. No people, no hands, no loose wires, no logos, no readable text.
```

Label for concepts, beside the picture: "Example, not a job we did." A generated picture is never shown as a Govee product, or as an installed one. An installer checks 01 and 03 for a believable layout.

## Checks before release

| ID | Check | Pass |
| --- | --- | --- |
| LIGHT-1 | Phone menu at 360 and 390 px | Opens, closes, works by keyboard. Quote button reachable on every page |
| LIGHT-2 | Text over night photos, at all five widths and in every preview state | Contrast 4.5:1, or 3:1 for large text. Model: `tests/e2e/dusk-contrast.spec.ts` |
| LIGHT-3 | Preview by keyboard, touch, reduced motion and without JavaScript | A still picture always shows, and the choice is announced |
| LIGHT-4 | Service page → estimate → send | Preview shows that lighting type |
| LIGHT-5 | "I have a kit" with a model; then Back, reload, change to "no" | Details stay when they should. No old model is left in the note |
| LIGHT-6 | Unknown `?jobs=` or `?kit=` | Ignored, page works |
| LIGHT-7 | Each product claim | Model, maker's link, date, reader's name |
| LIGHT-8 | Search the built site for "authorized", "certified", "partner", "official", "all Govee" | None without a written source |
| LIGHT-9 | Each picture | Real with permission, or labelled as an example |
| LIGHT-10 | Service area and scope | Match the confirmed list, including what needs a licensed electrician |

They come on top of [07](../07-qa-release-and-maintenance.md#design-acceptance) and journeys J1 to J12. **None has been run:** there is no such site yet.
