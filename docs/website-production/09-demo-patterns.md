# 09. Demo patterns

What each demo teaches, where the code is, and when to use the idea. Tally and Mendwell are the mature references.

**Reuse the pattern, never the look.** Take the visitor problem, the control and the data contract. Write new layout, words and pictures. The [originality test](02-design-and-brand.md#originality-test) applies to every demo and every client site.

| | Tally Home Repair | Mendwell Appliance Repair | Dusk |
| --- | --- | --- | --- |
| Code | `apps/demo-punch-list` | `sites/demo-appliance` on `apps/site-template` | `apps/demo-dusk` |
| Built HTML pages | 108 | 14 | 17 |
| Routes by the [counting rule](01-intake-and-scope.md#counting-rule) | 104 | 11 | 13 |
| Visitor says | "I have lots of small things" | "Something is wrong with my washer" | "What could my house look like?" |
| First screen | List beside a repair photo | Question over six appliance photos | Full-screen house the visitor darkens |
| Travels to the form | Jobs, and one job without a tick box | Symptoms, or the appliance alone | Service only |
| Remembers with | Address, session storage, tab fallback | Address and history entry | Address, for services |
| Family | Editorial craft | Diagnostic interface | Cinematic showcase |
| Status | Redesigned and live | Rebranded, photos and multi-symptom checker added | Live, redesign and owner approval open |

Built pages are HTML files in `dist`, including Privacy, Terms and 404. Tally and Dusk also include an internal `/parts/` page. The commercial count leaves all of those out.

## Tally: many repairs, one estimate

**Friction:** each job feels too small to call about, and nobody knows how long the list takes.

| Design decision | Why it works | Where |
| --- | --- | --- |
| The list is the hero | The visitor starts the task, not a tour | `components/repairs/PunchListHero.astro` |
| Ticking a job repairs its photo | The movement confirms the choice | `components/repairs/repair-photo.client.ts` |
| Viewing a photo never ticks the job | Curiosity is not an order | Same file |
| Time adds up, with "Assessment required" where nobody can know | Useful and still honest | `summarize()` in `packages/interactions/src/punch-list.ts` |
| A tape measure draws the list as a morning's work | Makes "one visit" visible | `components/Tape.astro` |
| Real checkboxes joined to the form | Works by keyboard, and submits natively | `components/jobs/JobList.astro` |
| The latest choice beats the link after the first visit | Back and reload never undo work | `resolveJobs()`, `jobStore()` |
| "Helpful to mention" follows the list | Better requests without more fields | `components/jobs/Mention.astro` |
| A job that cannot be ticked uses `?about=` | Rare jobs need no fake options | `pages/estimate.astro` |
| Phones show one bottom bar at a time | The total and the call button do not compete | `repair-photo.client.ts` |
| Each city page has its own facts | Local pages worth reading | `content/areas.ts` |

**Use the list when** customers often need three or more small things in one visit: handyman, landscaping care, cleaning extras, IT support.
**Do not use it when** there is one urgent problem, or the price depends on a site survey.
**Do not copy:** the house map, the tape, the wide green and yellow look, the Tally team.

**Careful:** the logic is shared, but the page script and markup are in the app. The storage key is `punch-list:jobs`. The Texas plumbing question is open. Before and after pairs are generated.

## Tally as the Enterprise example

**Description for our portfolio**

> Tally Home Repair is an Enterprise-scale demo with 108 built HTML pages, made with MTK Codex's webgenerator. It shows how a home-services business can organize a broad service catalog, project examples, and homeowner guides around an interactive repair list and estimate flow.

**It is a demo.** The business, team and phone number are made up, the before and after pairs are generated, and it is `noindex`. Keep the word "demo" wherever it is shown, and never call it a client or its pictures finished jobs.

**Two numbers, checked 25 December 2026.** `corepack pnpm --filter demo-punch-list run build` on commit `b632905` built **108 HTML pages**. Reported separately, the **commercial count is 104 routes** by the [counting rule](01-intake-and-scope.md#counting-rule): the 108 without Privacy, Terms, 404 and the internal `/parts/` page. Always say which number you mean, and build again before quoting it later. Older notes with 61 or 95 pages are milestones of 23 December 2026.

| Page type | Pages | Template |
| --- | --- | --- |
| Services | Hub and 37 | One shared template for the 37 |
| Guides | Hub and 14 | One shared |
| Blog | Hub and 12 | One shared |
| Rooms | Hub and 6 | One shared |
| Service areas | Hub and 6 | One shared |
| Team | Hub and 6 | One shared |
| Ready-made lists | Hub and 4 | One shared |
| Customer groups | Hub and 3 | One shared |
| Projects | 1 gallery with 11 before and after pairs | Own |
| Home, about, contact, estimate, FAQ, how it works, pricing | 7 | Own |
| Privacy, Terms, 404, `/parts/` | 4 | Own |

So 108 pages come from **28 page files**: 8 shared templates make 88 pages, and 20 pages have their own file. This is why routes and templates are [quoted separately](01-intake-and-scope.md#quote-five-parts-separately).

### How the pages work together

| Page | The visitor's question | What it does | Leads to |
| --- | --- | --- | --- |
| **Room**, such as `/rooms/kitchen/` | "What needs doing in here?" | Shows that room's jobs as tick boxes | The list, service pages, guides, estimate |
| **Service**, such as `/services/faucets/` | "Do you do this, and how does it go?" | Scope, visit steps, who comes. Where the job has a tick box, it can join the list | Related services, team, projects, areas, a guide, estimate |
| **Projects** `/projects/` | "What would it look like after?" | Before and after pairs | Estimate |
| **Guide**, such as `/guides/find-your-water-shutoff/` | "Can I sort this out, or do I need somebody?" | Useful alone, and honest about when to call | Service pages, other guides, estimate |
| **Estimate** `/estimate/` | "Can you do all of it in one visit?" | Collects everything ticked anywhere, editable, then the request | A preview of what the business would receive |

**One journey:** kitchen → tick "Dripping faucet" → open the faucet service page → read the shutoff guide → tick two more jobs → estimate shows all of them. The list follows the visitor for the whole tab. A job without a tick box travels as `?about=`.

**Do better for a client:** the project gallery links to the estimate, but not to each service. On a client site, every real project should link to its service, and to its area if there is a page for it.

## Mendwell: from symptom to request

**Friction:** people do not know the name of the fault, and fear paying for a visit they did not need.

| Design decision | Why it works | Where |
| --- | --- | --- |
| Two questions, in order: what thing, then what is happening | Each step is easy | `components/Finder.astro` |
| Photos of appliances as large radio buttons | Recognised faster than words | Same file |
| Several symptoms for one appliance | Real faults come in groups | `components/finder.client.ts` |
| Free checks come before the quote button | Trust first; those who still need help are ready | `units[].faults[].tryFirst` in `site.config.ts` |
| Every fault says when to stop | Safety is part of the content | `faults[].stop` |
| Tabs change what is read, not what is selected | Reading cannot damage the request | `finder.client.ts` |
| Changing appliance clears the symptoms | No impossible mix | Same file |
| The estimate folds the choice into a summary with Change and Remove | Visitors confirm instead of choosing again | `components/JobPicker.astro` |
| Bad links count as nothing picked | Never a wrong guess | `diagnosis.ts` |
| "Sometimes we'll tell you not to fix it" | Honesty answers the biggest doubt | `home.honest` |
| One config makes the site | Facts and words in one file, checked | `apps/site-template/src/config.ts` |

**Use the checker when** the visitor sees symptoms, the first checks are safe, and an expert has approved them: appliances, pools, irrigation, garage doors, computers.
**Do not use it when** a wrong check is dangerous (gas, live wiring, garage springs), when it looks like medical or legal advice, or when all answers lead to the same call.
**Do not copy:** the six-photo opening, the door logo, navy and brass.

**Careful:** some folder names and older notes still say Goodhum. For the hosting project name, see G11. The origin of the six main appliance photos is not recorded.

## Dusk: see the result first

**Status, 25 December 2026.** Read from the source and the live address:

- Built: home, services with six service pages, gallery, areas, light kit guide, questions, estimate, legal pages.
- Live at `dusk-lighting-demo.pages.dev`, `noindex`.
- The Dusk redesign and owner approval are open in the master plan. Treat it as a strong idea in an older visual state.
- **Open wording fault, checked in the source on 25 December 2026:** the kit guide's opening line says "what three makers say". The page compares **three kits from two makers**: two from Govee, one from eufy. The line is in `apps/demo-dusk/src/pages/guides/brands.astro`, so correcting it is a code change with its own approval. Until then, do not repeat "three makers".

**Friction:** outdoor lighting is hard to imagine in daylight, and it is bought with the eyes.

| Design decision | Why it works | Where |
| --- | --- | --- |
| One house photo, and a slider from 7:40 PM to 10:50 PM | The visitor makes evening happen | `components/evening/EveningHero.astro` |
| Five color choices, as radio buttons and CSS | Works without JavaScript | `ScenePicker.astro`, `scenes.ts` |
| Color never moves the time. A hint explains why nothing shows yet | The control does what was asked, no more | `duskReducer()`, `sceneHint()` in `packages/interactions/src/dusk.ts` |
| It starts at 9:30 PM with the lights on | The first view already shows the product | `DEFAULT_TIME` |
| The headline stays readable at each slider position, and a test proves it | Beauty does not cost legibility | `tests/e2e/dusk-contrast.spec.ts` |
| One color changes six houses in the gallery | Comparison in one tap | `pages/projects.astro` |
| Each product fact has a maker's link and a date | Compatibility claims stay checkable | `content/brands.ts` |
| Services travel in the address | Simple and shareable | `packages/ui/src/address-list.client.ts` |

**Not there:** the time and color chosen in the hero do not reach the estimate. The slider starts again on reload. A client version should carry the chosen look in the note, such as "Liked: warm white".

**Use a preview when** the result is visual and a few true options cover most jobs: lighting, paint, siding, garage door styles, fencing.
**Do not use it when** the picture would promise a result the business cannot match, or there is no good photo at the right time of day.
**Do not copy:** the sunset-to-sunrise page, the street under each title, indigo and lamp light.

<a id="lighting-reference"></a>

### Lighting reference: Govee US

The one entry for this reference. Other chapters link here.

| | Primary | Secondary |
| --- | --- | --- |
| **Name** | Govee US | Govee Smart Lighting Guides |
| **Address** | <https://us.govee.com/> | <https://us.govee.com/blogs/smart-lighting-guides> |
| **What it is** | Official manufacturer website. Product discovery | The same maker's article list |
| **Use it for** | How products are grouped, shown and compared; product facts, model by model | How homeowner guides are organized |
| **Applies to** | Dusk, and future US outdoor lighting installers | The same |

**Look at it, do not copy it.** Page structure, words, pictures and interactions on our sites are our own. We have no agreement with Govee.

**Read on 25 December 2026.** In a browser: the home page, the "Help Me Choose" quiz (first question only) and the comparison page. As saved HTML: the outdoor, permanent and yard collections, two product pages (Permanent Outdoor Lights Pro and 2), contact, the business program, the guides page and the installation tips list. Not read: carts, accounts, manuals, single articles, the phone layout. It was a sale day, so the home page was unusually full of offers.

| What Govee does | Question it answers | An installer's version | When |
| --- | --- | --- | --- |
| Main menu starts with Outdoor and Indoor, then "Shop By Room" | "Where do I look?" | Menu by kind of work: permanent, seasonal, landscape | Initial |
| Groups the same lights a second way, by place and occasion: yard, bedroom, holiday | "What suits this spot?" | Entry by part of the home: roofline, path, trees, patio | Initial |
| Category tiles with one picture and a short name | "Which of these is mine?" | Three or four service tiles with real photos | Initial |
| Yard page asks which moment you are lighting, with three scenes | "What mood do I want?" | Two or three looks in a [preview](03-page-and-feature-library.md#contract-for-every-feature), carried to the estimate | Expanded, or initial if it is the signature feature |
| Quiz: first question is indoor or outdoor, as two pictures with a progress bar | "I don't know where to start" | Two or three questions that end in an estimate, not a product | Expanded |
| Comparison page: a category, then up to three models side by side | "What is the difference?" | A short table of the kits the installer supports, with source and date | Expanded |
| Product page: what's in the box, specifications, manual, colors for light and dark eaves, feet by house type | "Will it fit my house?" | "What we check at your house": edge, height, corners, power | Initial, on the service page |
| Collection page ends with buyer questions: cutting, length, adding more later | "What should I know first?" | Questions about installation, on the service page | Initial |
| Guides split into lighting, room ideas, reviews, and installation and repair | "How do I do this?" | Four small groups: choose, plan, prepare, bring your own kit | Expanded |
| Support, contact form and chat on each page | "Who helps me?" | Phone and estimate on each page | Initial |

**Leave behind:** countdowns, discount pop-ups, carousels, star ratings we cannot source, and dark pages with neon icons.

**Dusk's kit guide** covers two Govee kits. On the day we read it, Govee's permanent lights collection showed four: Pro, 2 Pro, Prism and 2. Check all of them in the redesign.

How to turn this into an installer's site, with pages, estimate fields, shot list and checks: [the lighting installer guide](examples/LIGHTING-INSTALLER-SITE.md).

## Shared by all three

These are standards, not style:

- A plain promise and one main action
- Call and request always reachable on a phone
- Nothing chosen for the visitor
- What the business does not do, said openly
- One form: three numbered parts, one page, errors in a summary
- A preview that shows what would be received
- No invented reviews, licenses or prices

## Which one is closest?

| The new client | Start from | Then change first |
| --- | --- | --- |
| Many small jobs | Tally's list | Hero structure and how the total is shown |
| A thing with symptoms | Mendwell's checker | Order of questions and the choice style |
| A visual result | Dusk's preview. For lighting, also the [installer guide](examples/LIGHTING-INSTALLER-SITE.md) | The scene, and carry the choice to the form |
| Urgent or scheduled visits | None. See the [HVAC example](examples/HVAC-SITE.md) | |
| Proof through projects | Tally's comparison only | Build a real project page |
| Advice or a meeting | None. See [other businesses](examples/OTHER-BUSINESSES.md) | |
