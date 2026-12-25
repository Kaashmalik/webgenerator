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

The form in [CLIENT-BRIEF](templates/CLIENT-BRIEF.md#intake-form) comes first, and the [README](README.md#start-a-new-order) has the steps. Use the table below to choose the one batch of follow-up questions, not to interview the client again.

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

## Page budget

Planning bands, always subject to confirmed scope. Count indexable content pages. Do not count 404, Privacy, Terms or an internal parts page.

| Band | Pages | Fits | Needs |
| --- | --- | --- | --- |
| **Core** | 6 to 12 | A focused business with a few services | Confirmed facts for every page |
| **Premium** | 12 to 25 | Distinct service pages, trust, coverage, supporting content | The same, plus real proof or good approved photography |
| **Expanded** | 25 to 50 or more | A larger confirmed catalog, or towns that really differ | The same, plus a named person who keeps it current |

- Start from the smallest band that answers the ten questions.
- A page earns its place with its own intent, its own facts and its own call to action. If two pages would share most of their words, make one.
- Tally's 108 built pages show range for a demo. They are not a target for a client.

## Deliverables

Standard: responsive site, approved copy and images, working quote or request form, metadata, sitemap and robots file, launch checks, handover note, 30-day defect fix.

Quoted separately: CRM work, online payment, live calendar booking, photo upload, paid ads, translations, ongoing content, professional photography, logo design from zero.

## Approvals

Gates are listed in the [README](README.md#workflow). For each record: what, version or commit, who, date, and any condition.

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
- [ ] The inventory fits the paid band.
- [ ] The journey and signature feature, or "none", are written with a reason.
- [ ] Gate 1 is approved in writing by the client and the project owner.
