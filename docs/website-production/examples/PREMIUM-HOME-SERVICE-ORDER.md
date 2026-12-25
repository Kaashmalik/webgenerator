# Worked order: Quillbrook Fence & Deck

One home-service order through the whole workflow. **Everything here is made up**: the company, people, dates, results and findings. The name was not searched. Nothing was designed or built, and no test in this file was run. It shows what good records look like. Do not reuse the design.

Guide: [12 Team and delivery playbook](../12-team-and-delivery-playbook.md).

## 1. Quick brief

| Question | Answer |
| --- | --- |
| Business name | Quillbrook Fence & Deck |
| Industry | Fence and deck building and repair |
| Order type | Practice demo, treated here like a paid order |
| Main services | Wood fences, vinyl fences, gates, fence repair, decks, deck repair |
| Exclude | Farm fencing, retaining walls, pools |
| Area | Around Knoxville, Tennessee |
| Main action | Get estimate |
| Current website | One page, five years old |
| Package | "Recommend a package". We recommended **Premium**: six services and one area need at most 13 routes, not 26 |
| Goal | Fewer calls that start with "how much is a fence?", more requests with sizes in them |

**Approved for website:** name, services, exclusions, (865) 555-0127. **Private:** the owner's mobile, who receives requests, budget.

### Pending client answers

One batch of six questions, sent once:

| No. | Question | Affects | Until then |
| --- | --- | --- | --- |
| 1 | Which counties do you really visit? | Claims, area page | "Send your ZIP code" |
| 2 | Is the site visit free? | Claims, pricing page | Say nothing about cost |
| 3 | Do you hold a license for this work? Type, number, holder? | Claims | No license wording |
| 4 | Do you handle permits and homeowner association papers, or does the customer? | Service scope | "We tell you what to ask for" |
| 5 | Which finished jobs may we show, and who gave permission? | Design, proof | Direction B depends on it |
| 6 | How soon do you answer a request? | Confirmation message | "We call you back" |

## 2. Page plan

**Main friction:** the customer does not know what the company needs to know. They call, cannot say how long the fence is, and wait for a visit.
**Journey:** searches "fence estimate" → sees a yard plan → marks the sides, adds rough lengths and gates → sends → hears what happens at the visit.
**Signature feature:** the **yard plan**. Tap the sides of a simple yard that need a fence.

| Contract | |
| --- | --- |
| Carries | The job ID, such as `?jobs=wood-fence`. Sides, rough feet and gates go in the note through a `[data-note]` field |
| Fallback | Checkboxes named "Back", "Left", "Right" and "Front", and a number field. The drawing is decoration on top |
| Back and reload | Sides stay in the address |
| Wrong input | An unknown side is ignored. Zero or empty length is allowed: "Not sure" |
| Never | Shows a price, or treats the sketch as a survey or a property line |
| Test | Two sides and a gate reach the preview; Back; clear all; keyboard; 360 px |

**Premium package.** Counted by the [counting rule](../01-intake-and-scope.md#counting-rule):

| Contracted | Launch batch 1 | Conditional | Tracked, not counted |
| --- | --- | --- | --- |
| **13** | **12** | **1** | Privacy, Terms, 404 |

- **Batch 1, 12 routes:** `/`, `/services/`, `/services/wood-fences/`, `/services/vinyl-fences/`, `/services/gates/`, `/services/fence-repair/`, `/services/decks/`, `/services/deck-repair/`, `/before-you-build/`, `/service-areas/`, `/about/`, `/estimate/`.
- **Conditional, 1 route:** `/projects/`.

| Conditional route | Built only if | Who decides | Decision date | Result |
| --- | --- | --- | --- | --- |
| `/projects/` | Question 5 gives three or more finished jobs with permission | Client gives the permissions, delivery lead decides | 26 February 2027 | Open. If yes, batch 2 with 1 route. If no, a change request removes it and the contract is 12 |

| Scope part | Included | Not included |
| --- | --- | --- |
| 1. Published routes | 13 contracted: 12 in batch 1, 1 conditional | City pages |
| 2. Layouts and templates | 7: home, services hub, service template for 6 pages, before you build, estimate and one shared text layout in batch 1, which is 6; projects, conditional | |
| 3. Copy and imagery | Copy for 12 routes, and for 1 more if `/projects/` is approved; 9 generated illustrations; client photos when permission arrives | Photo shoot |
| 4. Features and integrations | Yard plan; requests by email | CRM, chat, price calculator |
| 5. Launch and maintenance | Batch 1 at launch; batch 2 only if `/projects/` is approved; 30 days of defect fixes after each | Monthly care, quoted if wanted |

- `/before-you-build/` answers permits, homeowner associations, neighbors, and marking buried lines (811, the national call-before-you-dig number). Each local rule needs a source and a date.
- Until `/projects/` is approved, no menu, page or sitemap mentions it.
- No pricing page while question 2 is open. No city pages.

## 3. Two directions

Customers here choose by **knowing what they need**, with **checking past work** as runner-up.

| | A: Yard plan | B: Finished yards |
| --- | --- | --- |
| Idea | A plan on the kitchen table that you draw on | Walk along real fences and decks |
| First screen | The yard drawing, ready to mark. One line of text and the phone number | A mosaic of six real jobs, each with place and length |
| Hero | New option, proposed as **H14, a plan the visitor marks** | H11 |
| Navigation | N7, homeowners and property managers, then services | N5, projects first |
| Service page | S8, a labelled panel: post, rail, picket, gravel board | S11, before, during, after chapters |
| Quote journey | Q5, size first. It ends in a visit, not a price range | Q6, style, then survey |
| Grid | G8, off-center with a wide margin for notes | G7, tiles of mixed size |
| Type | Sturdy slab headings, plain sans | Light grotesque, small captions |
| Color | Chalk, slate blue, cedar red | White, black, moss |
| Photography | P8, from above | P5, pairs |
| Cards, rhythm | K3, R5 | K4, R2 |
| Action, motion | A5, stays in the side column. M6, the line draws itself along the chosen side | A4, after each project. M5 |
| Speed | Inline drawing, one photo | Six photos in the first view |
| Weak point | Shows less finished work | Needs photos we may never get |

**Recommendation: A.** It removes the exact friction in the brief, works without client photos, and is the lighter page. Finished jobs still get a place on the home page when permission arrives.

**Logo:** "Quillbrook" in slab letters, "Fence & Deck" below. The detail: the two l's stand like posts, joined by one rail. The compact form is the two posts and the rail.

### How it differs

| | Quillbrook | Tally | Mendwell | Dusk |
| --- | --- | --- | --- | --- |
| Structure | H14 N7 S8 Q5 | H1 N1 S1 Q1 | H2 N2 S2 Q2 | H3 N3 S3 Q3 |
| First question | Where does it go? | Which repairs? | What is wrong? | How would it look? |
| Visitor's move | Marks a plan | Ticks a list | Picks a thing, then symptoms | Moves the evening |
| Look | Chalk, slate, cedar, slab type | Green and yellow, wide type | Navy and brass | Indigo and lamp light |
| Pictures | From above | Repairs, before and after | Appliances | A house at dusk |
| Journey ends with | A site visit with sizes already known | One visit for many jobs | A visit for a known fault | A plan for the yard |

**Patterns used, not looks:** the note field from Tally's visit planner; the folded summary with Change and Remove from Mendwell; choices as radio buttons and checkboxes that work without JavaScript, from Dusk and Mendwell. It also shares no H, N, S or Q code with the [HVAC example](HVAC-SITE.md).

## 4. Home page copy outline

| Order | Section | Draft copy | Facts |
| --- | --- | --- | --- |
| 1 | Hero | **H1: Show us where the fence goes.** Tap the sides of your yard. Guess the length. We measure properly when we visit. Button: **Get estimate**. Also: Call (865) 555-0127 | F2, F6 |
| 2 | What we build | "Wood, vinyl, gates and decks. Repairs too, when the rest is still sound." | F2 |
| 3 | Inside a good fence | The labelled panel. "The part you never see decides how long it stands: the post in the ground." | Trade check by the client |
| 4 | Before you build | "Property line, permit, homeowner association, buried cables. Here is who to ask, and in what order." | Sources needed |
| 5 | Finished work | Three real jobs. **Hidden until question 5 is answered** | Pending |
| 6 | The visit | "We walk the line with you, measure, talk about gates and slopes, and write it down." | Client confirms |
| 7 | What we do not do | "No farm fencing, retaining walls or pools." | F3 |
| 8 | Questions | Old posts, slopes, dogs, digging near roots | Client's answers |
| 9 | Last call | "Not sure of the length? Send it anyway." Button: **Get estimate** | |

**After sending:** "We have your yard plan. We call you back to agree a time to measure." No time promise while question 6 is open.

## 5. Image prompts

Drop folder: `mtk-orders/quillbrook-fence/images/incoming/`. Label on the page: "Illustration, not a job we did." The three rows below follow the [image contract](../05-images-and-media.md#image-contract).

| No. | Original file | Export ID | Slot | Native size asked | Desktop crop | Mobile crop, focal point | Reference | Approval |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `quillbrook-fence-yard-from-above.png` | `quillbrook-fence-yard-from-above` | `/`, section 2 | 1536 x 1024 | 3:2 | 4:5, `60% 50%` | none | approved, client, 21 Jan |
| 02 | `quillbrook-fence-post-setting.png` | `quillbrook-fence-post-setting` | `/services/wood-fences/`, top | 1536 x 1024 | 3:2 | 1:1, `50% 60%` | none | rejected: readable brand on the level. Being made again |
| 03 | `quillbrook-fence-gate-before.png` | `quillbrook-fence-gate-before` | `/services/fence-repair/`, pair | 1536 x 1536 | 1:1 | 1:1, `50% 50%` | `quillbrook-fence-gate-after.png` | approved, client, 21 Jan |

Provenance for all three: generated.

### 01. `quillbrook-fence-yard-from-above.png` (landscape 3:2, reference: none)

Slot: `/`, section 2. Mobile crop: 4:5, focal point `60% 50%`.

```
Realistic aerial photograph, taken from about 40 feet up and looking down at a slight angle: the back yard of a modest single-family house in East Tennessee, with a new cedar privacy fence on the back and both sides and one gate beside the house. Straight fence line, evenly spaced posts, the fence follows a gentle slope in clean steps. Mown grass, two mature trees, a small patio. Soft morning light from the right, long gentle shadows, natural colors. Landscape 3:2, the fence corner on the right third, still clear when cropped to 4:5. No people, no vehicles, no house number, no logos, no readable text, no watermark.
```

### 02. `quillbrook-fence-post-setting.png` (landscape 3:2, reference: none)

Slot: `/services/wood-fences/`, top. Mobile crop: 1:1, focal point `50% 60%`.

```
Realistic close editorial photograph of a wooden fence post being set: one square pressure-treated post standing in a round dug hole, two gloved hands holding a level against its side, gravel visible at the bottom of the hole. The post is upright, a string line runs past it toward the next post. Overcast soft light, 50mm lens, low camera height, natural colors. Landscape 3:2. Exactly two hands with natural fingers inside plain work gloves. No face, no logos, no readable text, no watermark.
```

### 03. `quillbrook-fence-gate-before.png` (square 1:1, reference: `quillbrook-fence-gate-after.png`)

Slot: `/services/fence-repair/`, pair. Mobile crop: 1:1, focal point `50% 50%`. Make the "after" first.

```
Edit the attached photo. Keep the camera, framing, light, fence, grass and every nearby object exactly the same. Change only the gate: it now sags about two inches on the latch side, the latch no longer meets its catch, and the lower corner touches the grass. Realistic wear, not dramatic. No people, no logos, no text.
```

## 6. Delivery tracker

State on 29 January 2027.

| Role | Did the work | Reviewed the work |
| --- | --- | --- |
| Delivery lead, final acceptance | Project owner | |
| Planner, copywriter, designers, engineers, SEO | Claude, main session | Client for copy and design; project owner for the rest |
| Image producer | Claude for prompts, project owner for pictures | Client, for trade detail |
| Performance, accessibility, QA, security | Claude, fresh session of 28 January | Project owner read the findings |
| Release owner | Project owner | |

| No. | Phase | Deliverable | Owner | Due | Status | Gate, and its record | Blocker | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A. Intake | Order record, six questions | Delivery lead | 8 Jan | done | | | `CLIENT-BRIEF.md` |
| 2 | B. Discovery and structure | Journey, inventory v2 with 12 + 1 routes, yard plan contract | UX planner | 12 Jan | done | Gate 1, 14 Jan: `SITE-SPEC.md` v2 | | `PAGE-INVENTORY.md` v2 |
| 3 | C. Brand and design | Two directions, logo sheet | UI and brand designer | 13 Jan | done | Gate 2, 14 Jan: `BRAND-APPROVAL.md`, direction A v2, logo v3 | | `DESIGN-DIRECTION.md` |
| 4 | D. Content and image production | Copy for 12 routes, SEO map | Copywriter, SEO | 20 Jan | done | Gate 3, 21 Jan: `ACCEPTANCE-AND-RELEASE.md`, copy v3, deferred by name: pictures 02 and 06 | `/projects/` is conditional | `SEO-AND-LOCAL-SEO-MAP.md` |
| 5 | D. Content and image production | 9 pictures | Image producer | 22 Jan | waiting | Gate 3 covers 7 of 9 | Two being made again: 02 and 06 | `ASSET-REGISTER.md` |
| 6 | E. Build | Yard plan to estimate, baseline | Frontend | 20 Jan | done | | | Commit, test output |
| 7 | E. Build | Other routes, email path documented | Frontend, integration | 27 Jan | done | | | Commit |
| 8 | F. QA and release | Reviews, fixes and retests | QA reviewer | 30 Jan | in progress | | iPhone check | `SPECIALIST-REVIEW` files |
| 9 | F. QA and release | Private preview, then acceptance | Release owner | 1 Feb | not started | Gate 4: not yet | Preview access not proven | |
| 10 | F. QA and release | Rollback rehearsal, lead checks in staging | Release owner, integration | 2 Feb | not started | | Staging not set up | |
| 11 | F. QA and release | Release | Release owner | 4 Feb | not started | Gate 5 and Gate 6: not yet | Domain access | |
| 12 | G. Maintenance | Handoff | Release owner | 6 Feb | not started | | | |

| Handoff | From, to | Delivered, version | Missing | Accepted or sent back, date, reason |
| --- | --- | --- | --- | --- |
| 2 | Planner to designers | Inventory v1 | Exclusions | **Sent back**, 9 Jan: no page said what we do not build |
| 2 | Planner to designers | Inventory v2 | Permit answer | Accepted, 12 Jan |
| 3 | Designers to content | Direction A v2, logo v3 | Van mockup | Accepted, 14 Jan |
| 4 | Content to engineers | Copy v3, 7 pictures | 2 pictures, `/projects/` | Accepted, 21 Jan, with reserved frames |
| 5 | Engineers to QA | Release candidate 1 | 2 pictures | Accepted, 28 Jan |

**Worked in parallel:** while pictures were being made, the build used reserved 3:2 and 1:1 frames. Gates 1 and 2 were given in one meeting on 14 January, as two approvals in two files. While they were open, the old URL list was written. Nothing waited for the license answer, because no page mentions a license.

## 7. Audit findings

| No. | Area | Severity | What happened | Fix | Retested |
| --- | --- | --- | --- | --- | --- |
| 1 | QA | blocker | After Back, the request showed only the first of two sides | Sides are read from the address each time the page is shown | Passed, 29 Jan, new commit |
| 2 | Content | blocker | FAQ said "we pull the permit". Question 4 is open | Changed to "we tell you what to ask for" | Passed, 29 Jan |
| 3 | Accessibility | major | The drawing could be tapped, but keyboard focus was hidden behind it | Focus ring drawn on the chosen side | Passed by hand, 29 Jan |
| 4 | UI | major | At 1024 px the side column covered the end of the plan | The column moves below the plan under 1100 px | Passed at all five widths |
| 5 | Performance | minor | The slab font loaded four weights; two were used | Two removed. LCP on the home page 2.4 s to 1.9 s, same conditions | Passed, three runs |
| 6 | SEO | minor | Two service pages had the same description | Rewritten | Passed |
| 7 | Security | note | A private comment about the client was in a source file, not in the build | Removed | Passed, `dist` searched |
| 8 | Images | major | Picture 02 had a level with a readable brand | Being made again | **Open** |

After fixes 1 and 3, every journey was run again, not only the two that failed.

## 8. Launch checklist

| Item | State | Who, when |
| --- | --- | --- |
| Facts confirmed for every public claim | done | Delivery lead |
| Copy approved | done, v3 | Client, 21 Jan |
| Full check on the release commit | **pending**: runs again after picture 02 | Engineer |
| Chrome, Edge, Firefox, WebKit | done on candidate 1, **repeat** on the release commit | QA |
| iPhone with Safari | **pending**, not run | Project owner, 30 Jan |
| Android with Chrome | **pending**, not run | Project owner, 30 Jan |
| Five-second checks with a new person | **pending**, not run | Project owner |
| Pictures approved | **pending**, 7 of 9 | Image producer |
| PREVIEW-1 to PREVIEW-11, with invited and signed-out access | **pending** | Release owner |
| Preview accepted after corrections, Gate 4 | **pending** | Project owner, then client |
| Domain access | **pending** | Client |
| LEAD-1 to LEAD-6 in staging | **pending** | Integration engineer; the office confirms receipt |
| ROLL-1 to ROLL-4 on a private target | **pending** | Release owner |
| Way back for the first release | **pending**: the old site stays ready | Release owner |
| Publish, Gate 5 | **pending**. Contact path: form by email | Client and project owner |
| Live requests by email, Gate 6 | **pending**. The new site is not published before it, because its main button is the form. The old site stays up | Project owner and client |
| SEO-1 to SEO-7: 12 routes in the sitemap, one host, old addresses | **pending**: the artifact now, the deployed site after release | SEO, release owner |
| Real visitor speed data | **pending**, not enough visitors at first. Look again after 30 days | Maintenance owner |

**Decision on 29 January: not ready.** Next: pictures 02 and 06, the two phones, the preview checks, then Gate 4.

## What to learn from it

- Six questions went out once, and the work did not stop.
- An unproven claim was a blocker, exactly like a broken form.
- One handoff was sent back early, when it cost minutes.
- "Pending" stayed visible to the end. Nobody turned it into "done" to finish the list.
