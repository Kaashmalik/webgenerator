# 09. Demo patterns

What each demo teaches, where the code is, and when to use the idea. Tally and Mendwell are the mature references.

**Reuse the pattern, never the look.** Take the visitor problem, the control and the data contract. Write new layout, words and pictures. The [originality test](02-design-and-brand.md#originality-test) applies to every demo and every client site.

| | Tally Home Repair | Mendwell Appliance Repair | Dusk |
| --- | --- | --- | --- |
| Code | `apps/demo-punch-list` | `sites/demo-appliance` on `apps/site-template` | `apps/demo-dusk` |
| Built pages | 108 | 14 | 17 |
| Visitor says | "I have lots of small things" | "Something is wrong with my washer" | "What could my house look like?" |
| First screen | List beside a repair photo | Question over six appliance photos | Full-screen house the visitor darkens |
| Travels to the form | Jobs, and one job without a tick box | Symptoms, or the appliance alone | Service only |
| Remembers with | Address, session storage, tab fallback | Address and history entry | Address, for services |
| Family | Editorial craft | Diagnostic interface | Cinematic showcase |
| Status | Redesigned and live | Rebranded, photos and multi-symptom checker added | Live, redesign and owner approval open |

Page counts are HTML files in the build, including 404. Tally and Dusk also include an internal `/parts/` page.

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

**Careful:** repo and wrangler names still say Goodhum in places. The project name question is G11. The origin of the six main appliance photos is not recorded.

## Dusk: see the result first

**Status, 25 December 2026.** Read from the source and the live address:

- Built: home, services with six service pages, gallery, areas, light kit guide, questions, estimate, legal pages.
- Live at `dusk-lighting-demo.pages.dev`, `noindex`.
- The Dusk redesign and owner approval are open in the master plan. Treat it as a strong idea in an older visual state.
- The kit guide's opening line says "three makers"; the page compares three kits from two makers. Fix this in the redesign.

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
| A visual result | Dusk's preview | The scene, and carry the choice to the form |
| Urgent or scheduled visits | None. See the [HVAC example](examples/HVAC-SITE.md) | |
| Proof through projects | Tally's comparison only | Build a real project page |
| Advice or a meeting | None. See [other businesses](examples/OTHER-BUSINESSES.md) | |
