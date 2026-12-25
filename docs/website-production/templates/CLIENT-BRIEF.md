# Client brief

Phase A. Guide: [01 Intake and scope](../01-intake-and-scope.md). **Its one job:** the record of facts. Scope and approvals are in [SITE-SPEC](SITE-SPEC.md).

| Part | Who fills it in | Used for |
| --- | --- | --- |
| [1. Intake form](#intake-form) | You, with the client | What Claude returns for "webgenerator new order": this part only, blank |
| [2. Order record](#order-record) | Claude, from the form | Fact numbers, status and sources for every other template |

Filled copies go only in the confirmed private client workspace. This file stays blank.

<a id="intake-form"></a>

## Part 1. Intake form

Claude returns this whole block, unchanged.

```text
MTK CODEX: NEW WEBSITE ORDER

Section 1 is enough to begin. Everything after it is optional for now.
- Write "Pending" for anything you still need to ask. Blank also counts as Pending.
- Write "Approved for website" after each detail that may be shown to the public.
  Example: Public phone: (614) 555-0136, Approved for website
- Anything without that mark stays private until you approve it.
- Do not write passwords or keys here.


1. QUICK START: enough to begin discovery

Business name:
Industry or type of business:
   Example: heating and cooling repair
Order type (Real paid client / Practice demo):
Main services:
   Example: AC repair, furnace repair, tune-ups
Services or jobs to exclude:
   Example: commercial rooftop units
Cities or general service area:
Main website action (Call / Get estimate / Request appointment / Consultation):
Current website, if any:
Client's main goal for the new site:
   Example: more tune-up requests in spring and fall


2. BUSINESS FACTS AND CONTACT

Exact business name to display:
Public phone:
Public email:
Public address, if applicable:
   Leave out a home address unless customers visit it
Business hours and time zone:
   Example: Mon to Fri, 8 am to 5 pm, Eastern
Preferred contact channel:
How soon customers can expect a reply:
Languages supported:
Private project contact and final approver:
   Never shown on the website


3. SERVICES, COVERAGE, AND QUOTING

List each service, the common jobs it includes, and any exclusions:
   Example: AC repair | warm air, weak air, leaks | no window units
Priority services to promote:
Jobs that need an inspection or specialist:
Residential, commercial, or both:
Confirmed cities, ZIPs, or travel boundaries:
Do any areas have different fees or availability?
Pricing approach (Fixed / Starting price / Hourly / Custom estimate):
Approved prices, minimums, or visit fees:
After-hours or emergency service, if confirmed:
   Example: phone answered until 9 pm. Say who answers
Approved warranty, licensing, insurance, or certification claims:
   Example: license type, number, state, and holder


4. CUSTOMERS AND CONVERSION

Ideal customer:
Common problem that brings them to the site:
Top three questions customers ask before booking:
   1.
   2.
   3.
Secondary website action:
What should happen after a visitor calls or submits the form?
   Example: the office calls back to confirm a time
What details are essential to request a quote?
Any useful interactive feature, such as a repair list, symptom checker,
project comparison, or appointment request:
   "Not sure" is fine


5. BRAND, DESIGN, AND REFERENCES

Logo and brand files:
Preferred colors and fonts:
Desired feel, such as premium, friendly, technical, or editorial:
What makes this business different from others like it:
Reference websites and exactly what you like about each:
   Example: example.com | the prices are easy to find
Styles or layouts to avoid:
Preferred wording, tone, and tagline if supplied:


6. PAGES, CONTENT, AND EVIDENCE

Package (Premium / Growth / Enterprise / Recommend a package):
   Premium: up to 25 published pages. Growth: 26 to 75.
   Enterprise: 76 to 200 or more, exact count agreed per order
   Legal pages, error pages and redirects are not counted
   Not sure? Write "Recommend a package"
Required pages and services to feature:
Existing URLs or content to preserve:
Location pages requested and what is unique about each:
Existing FAQ, pricing, team, or about copy:
Approved reviews and where they came from:
   Include a link to each original review
Approved completed projects, with before/after photos if available:
Other business facts or documents that support public claims:


7. PHOTOS AND IMAGE GENERATION

Client photos available:
Permission to publish those photos:
   Who gave it, and when
Pages or sections that need new imagery:
Can generated images be used as clearly labeled examples?
Subjects that must use real photos, such as staff or completed jobs:
Required image model, reference photos, or visual restrictions:


8. TECHNICAL SETUP AND LAUNCH

Domain and who controls it:
New site or replacement of an existing site:
Required CRM, Crisp, booking, analytics, or other integrations:
Who should receive real inquiries?
Who needs access to the private preview?
Who approves the design, copy, and public release?
Budget:
Target date:
Anything outside scope:
```

<a id="order-record"></a>

## Part 2. Order record

Claude fills this in from the returned form, in the private workspace.

### Order

| Field | Fill in |
| --- | --- |
| Site ID (lowercase, hyphens, never changes) | |
| Order type: real client or practice demo | |
| Private workspace, who confirmed it, and when | |
| Project owner | |
| Client approver (private) | |
| Package, or "recommend"; budget; target date | |

### Facts

One row for each fact. Use its number in every other file. Add rows as needed.

- **Status:** `confirmed`, `pending`, `sample` or `declined`.
- **Website:** `approved`, `private` or `ask`. A public page needs `confirmed` **and** `approved`.

| No. | Fact | Form section | Value | Status | Website | Source and date | Who answers, by when |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | Business name, exact | 1, 2 | | | | | |
| F2 | Services offered | 1, 3 | | | | | |
| F3 | Services refused or sent elsewhere | 1, 3 | | | | | |
| F4 | Main customers | 4 | | | | | |
| F5 | Towns or ZIP codes really served | 1, 3 | | | | | |
| F6 | Public phone | 2 | | | | | |
| F7 | Who receives requests | 8 | | | private | | |
| F8 | Public address | 2 | | | | | |
| F9 | Hours, time zone, after-hours service | 2, 3 | | | | | |
| F10 | Pricing approach, fees and prices | 3 | | | | | |
| F11 | Licenses: type, number, state, holder | 3 | | | | | |
| F12 | Insurance, warranty and certifications | 3 | | | | | |
| F13 | Reviews, with links | 6 | | | | | |
| F14 | Reply time customers can expect | 2 | | | | | |
| F15 | Domain, registrar, DNS, email provider | 8 | | | private | | |
| F16 | Public email | 2 | | | | | |

### Conflicts and questions

| No. | Conflict or missing detail | Affects: scope, design, journey or claims | Answer, who, date |
| --- | --- | --- | --- |
| | | | |

### Discovery notes

| Field | Fill in |
| --- | --- |
| Ten questions customers ask before booking | |
| What stops people from booking today | |
| Integrations: needed, account owner, approval | |

---

## Filled example of Part 2 (made up)

| No. | Fact | Form section | Value | Status | Website | Source and date | Who answers, by when |
| --- | --- | --- | --- | --- | --- | --- | --- |
| F1 | Business name | 1, 2 | Fennimore Heating & Air | confirmed | approved | Form, 5 Jan 2027 | |
| F2 | Services | 1, 3 | AC repair, furnace repair, heat pumps, tune-ups, new systems | confirmed | approved | Form, 5 Jan 2027 | |
| F3 | Refused | 1, 3 | Commercial rooftop units, duct cleaning, gas line work | confirmed | approved | Form, 5 Jan 2027 | |
| F5 | Area | 1, 3 | Eight towns around Columbus, Ohio | pending | ask | Old website | Client, 9 Jan |
| F7 | Requests go to | 8 | The office manager's inbox | confirmed | private | Form, 5 Jan 2027 | |
| F9 | After hours | 2, 3 | "24/7" on the old site, 8 to 5 on the form | pending | ask | Conflict | Client, 9 Jan |
| F10 | Price policy | 3 | Visit fee, taken off the repair | confirmed | ask | Form, no approval mark | Client, 9 Jan |
| F11 | License | 3 | State HVAC contractor license | pending | ask | Number and holder needed | Client, 9 Jan |

| No. | Conflict or missing detail | Affects | Answer, who, date |
| --- | --- | --- | --- |
| 1 | The form says 8 to 5, the old site says 24/7. Which is true? | Claims, journey | |
| 2 | May the site show the visit fee? | Claims, pricing page | |

**Goal:** a visit request with the problem and a preferred day. **Main friction:** "Can somebody come this week, and will I be charged for the visit?"

## Complete when

**Ready to begin discovery:** the quick start is answered, or its gaps were asked once and marked pending.

**Phase A complete:**

- [ ] Every fact has a status, a website mark, a source and a date.
- [ ] Conflicts are settled, or marked pending with a person and a date.
- [ ] One action is named as the goal.
- [ ] License needs are checked for every service.
- [ ] Private contact details appear in no page, config, prompt or commit.
- [ ] The client confirmed the fact summary in writing: name, date. This is not a gate.
