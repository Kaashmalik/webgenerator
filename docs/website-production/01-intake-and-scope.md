# 01. Intake and scope

Covers **A. Intake** and the scope half of **B. Discovery and structure**. Fill in [CLIENT-BRIEF](templates/CLIENT-BRIEF.md) and [SITE-SPEC](templates/SITE-SPEC.md).

## Fact status

Every business claim has one status and one website mark. A public page may state it only when it is `confirmed` **and** `approved`.

| Status | Meaning | May be used in |
| --- | --- | --- |
| `confirmed` | The client said so in writing, or we saw the document. Source and date recorded | Everything, if its website mark is `approved` |
| `pending` | Asked, or found on the web, not confirmed | Private preview only, visibly marked |
| `sample` | Made up by us so a preview works | Private preview only, visibly marked |
| `declined` | The client does not want it published | Nowhere |

| Website mark | Meaning |
| --- | --- |
| `approved` | "Approved for website" was written beside it |
| `private` | For us only: project contact, approver, who receives requests, logins' owners, budget |
| `ask` | No mark was given. Treat it as private until answered |

The old website, a directory or an AI answer makes a fact `pending`, never `confirmed`.

## A. Intake: how it starts

The form in [CLIENT-BRIEF](templates/CLIENT-BRIEF.md#intake-form) comes first, and the [README](README.md#start-a-new-order) has the steps. Use the table below to choose the one focused batch of follow-up questions, not to interview the client again.

## A. Intake: what to ask

| Topic | Ask | Proof needed to publish |
| --- | --- | --- |
| Name | Legal name, trading name, exact spelling and punctuation | Client's written confirmation |
| Services | What do you do? What do you refuse? What do you send to another trade? | Service list signed off line by line |
| Audience | Homeowners, renters, landlords, offices? Which job pays best? Which wastes a trip? | None |
| Coverage | Towns and ZIP codes you visit every month. Any you refuse? | List from the client |
| Contact | Phone that gets answered, email, address, and whether the address is public | Call the number |
| Hours | Office hours, field hours, holidays, after-hours policy | Written |
| Price policy | Visit fee, free estimates, ranges, financing. What may be shown? | Written, with the date it was true |
| Credentials | License type, number, state and holder; insurance; certifications | Document seen, or the state's public lookup |
| Reviews | Where are they? May we quote them? | Link to each original |
| Images | Real photos of team, vans, jobs. Who took them? Are customers' homes shown? | Written permission |
| Goal | What should a visitor do: call, request a visit, book, send a list? | None |
| After the lead | Who replies, how fast, in which tool? | Named person |
| Integrations | CRM, booking tool, chat, analytics, call tracking | Access owner named |
| Domain | Where is it registered, who has the login, does email run on it? | DNS records noted before any change |
| Existing site | Address, pages with traffic, anything to keep | Export or crawl of its URLs |
| Budget and deadline | Amount, date, what drives the date | Signed order |

**Regulated trades.** HVAC, electrical, plumbing, gas, roofing, pest control and similar work has state or city rules. Record which licence covers which service. If a service needs one the client cannot show, the page waits. The [Texas plumbing question](../implementation/13-tally-local-and-blog.md) on Tally shows how a normal-sounding repair can need a licence. This is not legal advice; the client confirms with the licensing body.

**Stop and tell the project owner** if the client wants invented reviews, a licence they do not hold, a town they do not serve, or another company's text or photos.

## B. Discovery and structure: what to find out

1. **Questions.** List the ten things customers ask before booking. Take them from the client's calls and messages first, then from search results.
2. **Friction.** For each, write what stops a booking: price fear, not knowing the name of the fault, "is my job too small?", "do you come here?", "can I trust you in my house?"
3. **Journey.** One line for the main visitor: *arrives from → sees → decides → acts → is told what happens next*.
4. **Signature feature.** Pick one only if it removes the biggest friction. The choices and the test are in [03](03-page-and-feature-library.md#signature-features). "None" is a good answer.
5. **Pages.** One row each in [PAGE-INVENTORY](templates/PAGE-INVENTORY.md).
6. **Links.** Services → service → proof or area → estimate. Each page needs at least one useful link in and one out.

<a id="page-budget"></a>

## Packages

| Package | Published routes | Fits | Needs |
| --- | --- | --- | --- |
| **Premium** | Up to 25 | A focused business: its services, proof, coverage and one clear journey | Confirmed facts for every page, and real proof or good approved photography |
| **Growth** | 26 to 75 | A wider catalog, several customer groups, or towns that really differ | The same, plus a named person who keeps it current |
| **Enterprise** | 76 to 200 or more, exact scope agreed per order | A large confirmed catalog with projects, guides, people or many locations | The same, plus a client content owner, a rollout plan and [samples approved first](#enterprise-samples-first) |

<a id="counting-rule"></a>

### Counting rule

This is the only counting rule. Quotes, specs, inventories and examples all use it.

**Count each distinct, approved, public production route that serves content.** A public content page marked `noindex` counts too.

| Tracked separately, not counted | Examples |
| --- | --- |
| Legal | Privacy, Terms, other required legal pages |
| Error | 404 |
| Utility | Thank-you page, feed, internal parts page, `robots.txt`, `sitemap.xml` |
| Redirects and aliases | Old addresses, a second address for the same page |
| Preview-only | Drafts and anything that exists only in a preview |

**Show three numbers, never one:**

| Number | Meaning |
| --- | --- |
| **Contracted routes** | The ceiling the client approves at Gate 1. It decides the package |
| **Routes per launch batch** | Firm routes in each batch |
| **Conditional routes** | Contracted, but built only if a named condition is met. Each has an owner and a decision date |

`contracted = all launch batches + conditional`. When a conditional route is approved it moves into a batch. If its date passes without the condition, a change request extends it or removes it.

**At the edges:** 25 is Premium and 26 is Growth; 75 is Growth and 76 is Enterprise. Above 200, write the exact agreed number. The quote, SITE-SPEC and inventory must show the same three numbers.

- The package is a ceiling, not a target. Recommend the smallest one that answers the customer's questions, and say why. A 7-page site can be the right Premium site.
- A page earns its place with its own intent, its own facts and its own call to action. If two pages would share most of their words, make one.
- Crossing into the next package after Gate 1 is a [change request](#change-requests).
- [Tally](09-demo-patterns.md#tally-as-the-enterprise-example) shows Enterprise scale. It is a demo, not a target for a client.

### Quote five parts separately

A page count alone says little about the work. Every scope and quote lists these on their own lines, in [SITE-SPEC](templates/SITE-SPEC.md#scope-in-five-parts):

| Part | Write down |
| --- | --- |
| **1. Published routes** | Contracted, per launch batch and conditional, and how they split by page type |
| **2. Layouts and page templates** | Which pages have a layout of their own, and which types share one. 40 service pages on one template are 40 routes and 1 template |
| **3. Copy, photography and imagery** | How many of each: pages of original copy, client photos to edit, stock, generated pictures, and who supplies each |
| **4. Features and integrations** | Each one by name, with its preview behavior and its live path. "None" is an answer |
| **5. Launch phases and maintenance** | What goes live when, what the client can edit without us, defect fixes included, and what ongoing care covers and excludes |

Prices are set by the project owner. This handbook holds none.

### Enterprise: samples first

1. **List the major page types** at Gate 1, for example service, room, project, guide, location.
2. **Finish one real sample of each**, with final copy, pictures, links, metadata and phone layout. Choose a typical page, not the easiest.
3. **The client approves each sample** in writing, in the route inventory. It is not a gate: Gate 3 still approves each batch. No batch of a type starts before its sample is approved.
4. **Produce in batches** of one type, small enough to review properly. Ten to twenty pages is a good start (**Proposed**).
5. **Check each page in the batch:** its own useful content, confirmed facts and coverage, no paragraph copied from a sister page, own title and description, links in and out.
6. **QA each rollout** and keep the evidence: full build, links, duplicate titles, the journeys, the five widths on at least two pages of the type, the sample beside the finished pages. Gates 3 to 5 are given for each batch, and Gate 6 when a batch adds a live destination.
7. **If a sample or batch fails,** fix the template or the brief before writing more pages.

The structure, local pages and release steps are in [13](13-enterprise-architecture.md), which also applies to any order with more than one real location.

Growth orders use the same steps when one type has more than ten pages.

## Deliverables

What every package includes: responsive site, approved copy and images, a working and approved [contact path](07-qa-release-and-maintenance.md#contact-path), metadata, sitemap and robots file, launch checks, handover note, 30-day defect fix.

The contact path is normally a quote or request form. Launching with the phone only is a change of scope: a change request, and the new scope in SITE-SPEC.

Quoted separately: CRM work, online payment, live calendar booking, photo upload, paid ads, translations, ongoing content, professional photography, logo design from zero.

## Approvals

Gates, and the one record for each, are in the [README](README.md#gates). For each record: what, version or commit, who, date, and any condition.

| Client decides | Project owner decides | Claude decides |
| --- | --- | --- |
| Facts, prices, claims | Scope, price, deadline | Structure and code inside the approved scope |
| Direction, copy, photos | Deploy, DNS, integrations | Wording fixes that change no fact |
| Publication | Design exceptions, build route | Component choice, tests |

## Change requests

Anything after Gate 1 that adds a page, a feature, an integration or a new direction is a change request.

| Field | Example |
| --- | --- |
| Number, date, asked by | CR-02, 14 January 2027, client |
| Change | Add a page for duct cleaning |
| Why | New service from February |
| Facts and images needed | Scope, price policy, two photos |
| Effect | One page, one menu item, one job ID, sitemap |
| Cost and date | Set by the project owner |
| Decision | Approved, declined or later, with name and date |

Not a change request: fixing our defects, correcting a fact we got wrong, small wording edits inside the agreed review round.

## Done when

- [ ] Each fact in the brief has a status, a website mark, a source and a date.
- [ ] Each pending fact names who will answer and by when.
- [ ] The contracted number fits the agreed package, and batches plus conditional routes add up to it.
- [ ] Each conditional route has a condition, an owner and a date.
- [ ] The scope quotes the five parts separately.
- [ ] The journey and signature feature, or "none", are written with a reason.
- [ ] Gate 1 is approved in writing by the client and the project owner.
