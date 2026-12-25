# 10. Theme selector

Used in **C. Brand and design**, before drawing. It picks a *composition*, not a ready-made theme: there are none. Codes such as `H4` come from the [twelve choices](02-design-and-brand.md#twelve-choices).

## Step 1. How does this customer decide?

Take the answer from discovery. Pick the row that fits best, then one runner-up. They become directions A and B.

| The customer decides by | Typical business | First screen leads with | Hero and quote codes to consider | Needs | Not when |
| --- | --- | --- | --- | --- | --- |
| **Naming the job** | Handyman, cleaning extras | Service selection | H1, H8 · Q1, Q11 | A clear list of small jobs | There is one urgent problem |
| **Naming the fault** | Appliance, pool, garage door | What is wrong with it | H2, H9 · Q2, Q8 | Safe checks, approved by an expert | A wrong check is dangerous |
| **Getting somebody fast** | HVAC, plumbing, locks | The request and the phone | H4, H7 · Q4, Q9 | Confirmed hours and reply time | Nobody answers quickly |
| **Seeing the result** | Lighting, painting, siding | A scene or project showcase | H3, H10 · Q3, Q6 | One excellent picture, few options | The picture promises too much |
| **Checking past work** | Remodeling, roofing, landscaping | Project proof | H5, H11 · Q5, Q6 | Three or more real jobs, with permission | Only illustrations exist |
| **Knowing the price** | Cleaning, tune-ups, junk removal | Packages or ranges | H12 · Q5, Q10 | Approved prices, dated | "It depends" |
| **Trusting the person** | Accountant, consultant, small family firm | People and how they work | H6, H13 · Q9, Q12 | Real people who agree to be shown | Staff change often |

Then open the [registry](08-scaling-to-100-sites.md#registry). Cross out every option that the [originality test](02-design-and-brand.md#originality-test) closes. If nothing fits, invent a new option and add it to the list.

For outdoor lighting, read the [Govee US reference](09-demo-patterns.md#lighting-reference) first. It shows how to group and present, not how our site should look.

## Step 2. Give each direction one system

| Part | Decide and write down |
| --- | --- |
| **Grid** | Columns, gutter and outer margin at 390 and 1440 px |
| **Type scale** | Font pair, and the size of H1, H2, H3, body and small text at both widths. Body 17 px or larger |
| **Palette** | Ground, text, main action, accent, line, focus, error. Contrast ratio beside each text pair |
| **Photos** | Subject, light, crop shape, focus point on a phone |
| **Rhythm** | Space between sections, and which section is allowed to be loud |
| **Buttons** | **Primary:** one look, one action. **Secondary:** plainly quieter. **Text link:** for everything else. Show normal, hover, focus, pressed and busy |

## Step 3. Show it

For **each** direction, before the full build:

| Picture | 390 px | 1440 px |
| --- | --- | --- |
| Actual first screen of the home page | Required | Required |
| One key detail page | Required | Required |

- Use real headings and draft copy from confirmed facts. No "Lorem ipsum", no invented claims.
- Use real crops. If the final photo does not exist, use a free stock photo with the same subject, light and crop, marked **stand-in**. No gray boxes, and no photo from another of our sites.
- Show the menu, one selected state and the main button in place.
- Plain HTML is best, because it can be opened at any width.

## Step 4. Choose motion

Use motion only where it explains something. One or two per site is enough.

| Good use | What the visitor learns | With reduced motion |
| --- | --- | --- |
| A chosen card changes | "My choice counted" | The tick and border appear at once |
| Before and after | "This is what changes" | Same control, no sliding by itself |
| Quote summary updates | "This went into my request" | The number changes at once |
| Panel is replaced | "This answer belongs to that choice" | The new panel appears at once |

## Checks

| ID | Requirement | Inspect | Pass when |
| --- | --- | --- | --- |
| THEME-1 | Two distinct directions | Eight pictures side by side | They differ in H, N, S and three more choices |
| THEME-2 | Composition fits the decision | Step 1 row beside the first screen | The first screen leads with what that row says |
| THEME-3 | Coherent system | Step 2 table against the preview | No size, color or space that is missing from the table |
| THEME-4 | Button hierarchy | Blur the first screen, or view it at 25% | One button still stands out |
| THEME-5 | Realistic content | Read every heading, look at each crop | No filler text, no gray box, stand-ins marked |
| THEME-6 | Readable colors | Measure each text pair, and the brightest area behind text on a photo | 4.5 to 1 for text, 3 to 1 for large text and controls |
| THEME-7 | Original | [Eight rules](02-design-and-brand.md#originality-test) against every site | All pass, with screenshots |
| THEME-8 | Motion explains a change | Use the control, then again with reduced motion on | Same information both times, nothing moves the second time |

Keep the working concepts and the comparison in [DESIGN-DIRECTION](templates/DESIGN-DIRECTION.md). The client's decision is signed only in [BRAND-APPROVAL](templates/BRAND-APPROVAL.md).
