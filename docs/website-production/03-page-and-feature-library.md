# 03. Pages and features

Used in **B. Discovery and structure** and **E. Build**. Packages are in [01](01-intake-and-scope.md#packages), and what counts as a route is in the [counting rule](01-intake-and-scope.md#counting-rule).

## Route inventory

[PAGE-INVENTORY](templates/PAGE-INVENTORY.md) has one row for each route. A page is built only when its row is complete.

| Column | Rule |
| --- | --- |
| Path | Lowercase words with hyphens, ends in `/` |
| Batch | Launch batch number, `conditional` or `not counted` |
| User intent | The visitor's question, in their words |
| Owner | Who keeps it true after launch |
| Source facts | Fact numbers from the brief. All confirmed before Gate 3 |
| Assets | IDs from the asset register |
| CTA | One main action |
| Canonical | Normally itself |
| Index status | `index` or `noindex`, for the live site |
| Readiness | `planned`, `drafted`, `approved`, `built`, `tested` |

**Route rules in this repo (Exists):** `trailingSlash: 'always'`. Service pages live at `/services/<id>/`, the form at `/estimate/`. Tally's list script looks for links that start with `/estimate/`, so keep that path even when the button says "Request a visit".

**By package.** Premium lists each route in one table. Growth and Enterprise also list page types, templates and batches, and Enterprise marks one sample route for each major type: see [samples first](01-intake-and-scope.md#enterprise-samples-first).

## Standard pages

| Page | Job | Required content | Evidence | Photos | Main CTA | Links to | Metadata | Accept when |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Home** `/` | Say what, where, for whom, and start the main action | Service, area, main action, top services, how it works, proof, questions | Coverage, hours, any claim | One hero that shows this trade | The conversion goal | Services, areas, estimate | Brand plus main service. Town only if real | A stranger can say what the business does after five seconds |
| **Services** `/services/` | Get the visitor to the right service | Every service in plain words, what is not done | Approved service list | One for each group | Open a service | All service pages | Services plus area | Every real service is found in one step |
| **Service** `/services/<id>/` | Answer "do you do this, and what happens?" | Signs, what is included, what we confirm first, what we send elsewhere, visit steps, questions | Scope signed off, license if needed | The job or the equipment | Estimate with this job chosen | Related services, area, proof | One service per page | It holds facts no other page has |
| **About** `/about/` | Show who comes to the door | Real story, people, standards | Client's own account | Real team, or none | Estimate or call | Team, services | Brand plus trade | No claim without a source |
| **Contact and estimate** `/estimate/` | Take a request in under two minutes | Chosen jobs, contact, ZIP, note, consent, what happens next | Who replies, and when | Usually none | Send | Privacy, phone | Action plus brand | The journeys in [07](07-qa-release-and-maintenance.md) pass |
| **Privacy** `/privacy/` | Say what is collected, why and for how long | Matches the real form, chat and analytics | Real data flow | None | None | Contact | Plain | It matches what the site does on release day |
| **Terms** `/terms/` | Limits of site content, image notes | Quotes are not offers, pictures explained | Client approval | None | None | Contact | Plain | The client has read it |

Privacy and Terms are drafts for the client's own adviser. A contact page separate from the estimate is worth it only when there is a second reason to write, such as an office visit or a commercial account.

## Module pages

Choose these for each order. Default is no.

| Module | Add when | Leave out when | Evidence | Accept when |
| --- | --- | --- | --- | --- |
| **Areas hub** | The client travels to customers | One shop, customers come in | Confirmed town list | It says how a visit is confirmed |
| **City page** | It passes the [rule in 04](04-content-seo-and-local-seo.md#city-pages) | It would repeat the hub | Local jobs, homes, rules | It shares no paragraph with another city |
| **FAQ** | The same questions come up on calls | Answers already sit on the service pages | Client's answers | Useful without any search feature |
| **Projects** | Three or more real jobs with permission | Only illustrations exist | Photos, place, scope, permission | Each says what was done |
| **Team** | People agree to be shown | Staff change often | Written consent | Names and photos are real |
| **Pricing** | The client confirms a policy | "It depends" is all there is | Dated, approved figures or method | No number without a source |
| **How it works** | The process is unusual or worrying | The home page covers it | Client confirms each step | Matches what really happens |
| **Guides** | They answer a pre-booking question | They exist for search only | Checked sources, reviewer | Leads to a service page |
| **Blog** | A named person will write | Nobody owns it | Author, date | Not empty in month three |
| **Customer pages** `/for/<who>/` | A group books differently: landlords, offices | Only the noun changes | Client serves them | Its own process or terms |

## Adding a page later

1. Write the inventory row. If intent or facts are missing, stop.
2. Search the inventory for the same intent. If it exists, improve that page.
3. Change request, if the order is already approved.
4. Copy, image, metadata, links in, links out.
5. Add it to the tests, build, run the checks.
6. Changed or removed address: add a redirect and update every link.

## Signature features

One per site, if any. Use this test:

1. Which friction from discovery does it remove?
2. Does it produce something useful in the request, such as a job, a symptom or a time?
3. Is it quicker than typing one sentence or calling?
4. Can it work by keyboard and touch, and leave a usable page without JavaScript?
5. Are the facts behind it confirmed?

Any "no" means leave it out.

| Need | Feature | Seen in | Status |
| --- | --- | --- | --- |
| Many small jobs, one visit | Punch list with a running time | Tally | Exists, in the Tally app |
| "I don't know what is wrong" | Multi-symptom checker | Mendwell | Exists, in the shared template |
| "Show me the difference" | Before and after comparison | Tally | Exists, in the Tally app |
| "What would mine look like?" | Lighting preview | Dusk | Exists, in the Dusk app |
| "Can someone come soon?" | Short appointment request | [HVAC example](examples/HVAC-SITE.md) | Proposed |

### Contract for every feature

A feature is finished when all six are written down and tested: input, what it carries into the form, fallback, Back and reload, wrong input, and what it never does.

**Punch list**

| | |
| --- | --- |
| Carries | Job IDs in `?jobs=faucet,shelf`; also kept in session storage for the tab. A job without a tick box uses `?about=<page id>` |
| Fallback | Real checkboxes inside the form. Without JavaScript the jobs can be ticked, but the form stays off and shows the phone number |
| Back and reload | The latest choice wins, even an empty list. A shared link sets the list once |
| Wrong input | Unknown IDs are dropped |
| Never | Picks a job because someone read a page |
| Test | Link, edit, reload; clear, reload; estimate, Back; storage blocked; the shown list equals the payload. See `tests/e2e/job-list.spec.ts` |

**Multi-symptom checker**

| | |
| --- | --- |
| Carries | `?jobs=washer-shaking,washer-wet`, or `?appliance=washer` when no symptom is ticked |
| Fallback | Radio buttons and checkboxes with CSS. Without JavaScript, the advice for every ticked symptom shows, and the quote link carries only the appliance |
| Back and reload | Choices and the open advice are kept in the history entry; the estimate reads the address |
| Wrong input | A symptom of another appliance makes the link count as nothing picked. Changing appliance clears symptoms |
| Never | Changes the selection when a tab of advice is opened, or suggests an unsafe check |
| Test | `tests/e2e/appliance.spec.ts`, `tests/components/diagnosis.test.ts` |

**Before and after**

| | |
| --- | --- |
| Carries | Nothing. A nearby link can carry the job |
| Fallback | `Compare.astro` rests half and half, `BeforeAfter.astro` uses radio buttons; both work without JavaScript |
| Back and reload | Returns to the start. That is fine, nothing is lost |
| Wrong input | A missing pair stops the build |
| Never | Presents a generated pair as a customer's job |
| Test | Arrow keys move the line, nothing on the page moves, both pictures have alt text. See `tests/e2e/punch-list.spec.ts` |

**Lighting preview**

| | |
| --- | --- |
| Carries | On Dusk, **nothing**: the chosen time and color do not reach the form. The service choice does, as `?jobs=path,patio`. For a client, add the chosen look to the note |
| Fallback | Colors are radio buttons and CSS. Without JavaScript the slider is hidden and the house stays lit |
| Back and reload | The preview starts again; service choices stay in the address |
| Wrong input | Unknown lights are ignored |
| Never | Moves the time when a color is picked |
| Reference | [Govee US](09-demo-patterns.md#lighting-reference), for how looks and places are grouped |
| Test | `tests/e2e/dusk.spec.ts`, `dusk-pages.spec.ts`, `dusk-contrast.spec.ts` |

**Appointment request (Proposed)**

| | |
| --- | --- |
| Carries | The problem as `?jobs=no-cooling`. Preferred day and part of day go in the note through a `[data-note]` field, so no form rules change |
| Fallback | Links to the request page and a visible phone number |
| Back and reload | The problem stays in the address. The day is asked on the request page only, so it never has to travel |
| Wrong input | Past and closed days are refused with a reason |
| Never | Shows a free slot or says "booked". It is a preference until a person confirms |
| Test | Each problem from home to preview; a closed day; Back after editing; phone keyboard; the safety message shows without sending |
| Start from | `VisitDetails.astro` in Tally, which already does the day, the closed-day check and the note |

## By trade

A starting point for discovery, never a default.

| Trade | Usual friction | Possible feature | Careful with |
| --- | --- | --- | --- |
| Handyman | "Is my job too small?" | Punch list | Work that needs a licence |
| Appliance repair | "Is it worth fixing?" | Symptom checker | Gas, refrigerant, unsafe checks |
| HVAC | "Can someone come?" | Appointment request | Emergency and time promises, carbon monoxide |
| Plumbing | "How do I stop the water?" | Shutoff guide and call button | Licence, after-hours claims |
| Outdoor lighting | "What would mine look like, and will you fit my kit?" | Lighting preview, kit question. See the [installer guide](examples/LIGHTING-INSTALLER-SITE.md) | Brand claims, warranty, "works with all" |
| Electrical | "Is this dangerous?" | When-to-stop list and call button | Never do-it-yourself wiring |
| Garage doors | "What is broken?" | Symptom choices | Springs and cables |
| Cleaning | "What does it cost?" | Home size and frequency | Prices without approval |
| Landscaping, remodeling | "Have you done one like mine?" | Project filter | Permission for photos |
| Moving, junk removal | "How much will it be?" | Item list | Estimates that look binding |

Existing demo routes by service are in the [service map](../implementation/12-service-map.md).
