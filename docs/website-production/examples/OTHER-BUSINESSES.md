# Adapting the process to other businesses

The phases, gates, fact rules, [originality test](../02-design-and-brand.md#originality-test) and release checks stay the same. Change these:

| Part | Home services | Local shop or studio | Professional service | B2B |
| --- | --- | --- | --- | --- |
| Main doubt | "Will you come, and what will it cost?" | "Is it open, and is it for me?" | "Do you handle cases like mine?" | "Can you do this at our size?" |
| Goal | Estimate or visit | Visit, order or booking | First meeting | Qualified enquiry |
| Service page | One job | One product or class | One client problem | One use, industry or capability |
| Proof | Jobs, license, team | Place, people, menu | Credentials, process, writing | Named cases with permission, specifications |
| Coverage | Towns served | Address, parking, hours | Where they may practise | Regions, shipping, languages |
| Feature | List, checker, appointment | What's on today, class finder | "Is this for me?" guide | Requirement builder |
| Never | Invented reviews | Old hours | Advice, or promised results | Logos without permission |
| Extra approval | Trade license | Health or permit rules | Professional body, lawyer | Client's legal and brand teams |

## Short example: a two-person accounting practice

Harrow & Finch is made up.

| Phase | Decision |
| --- | --- |
| **A. Intake** | Small companies, 1 to 20 people. No personal returns. Credentials seen on the state's public lookup. No client names may be used |
| **B. Discovery and structure** | Friction: "Am I too small, and what do I need to bring?" Premium package, 9 contracted routes in one launch batch, none conditional: home, services, three service pages, who we help, about, questions, book a call. Feature: "What to bring". Choose your situation (new company, behind on books, switching accountant) and get a short list, which opens the call request |
| **C. Brand and design** | `H13 N9 S6 Q9`: a letter from the two partners, a contents list, services as questions and answers, callback only. Serif headings, one narrow column. No other site has this structure |
| **D. Content and image production** | Two real portraits. No generated people |
| **E. Build** | Separate app, `trade: 'other'`. Situations become job IDs, such as `behind-on-books` |
| **F. QA and release** | The form tells people not to send tax numbers or documents |
| **G. Maintenance** | Dates and rules are read again before each tax season |

**What the code needs for this:**

- The trade list has `other`, so the config is accepted.
- The form always asks for a **US ZIP code**. Fine for a US practice. For a business that does not need one, or for other countries, `packages/site-schema/src/quote.ts` must change.
- Structured data would say `HomeAndConstructionBusiness`, which is wrong here. Fix G4 first.
- Button words come from the config, but some shared text is written for trades. Read the whole form.

Health, legal and financial sites need more: no medical or legal detail in a normal form, the client's own compliance review before Gate 1, and a "this is not advice" text from their adviser. If the form would collect health or payment data, stop and ask the project owner.
