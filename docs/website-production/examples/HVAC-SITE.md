# Worked example: a new HVAC site

Fennimore Heating & Air is **made up**. The name was not searched, the facts are samples and nothing has been built. The filled examples in each [template](../README.md#templates) belong to this order.

**Do not reuse this design.** It counts as taken: the next HVAC client needs another hero, service page and look. See [a second HVAC client](#a-second-hvac-client).

## The order in one page

| Phase | Result |
| --- | --- |
| **A. Intake** | A family firm near Columbus, Ohio. Repairs, tune-ups, new systems. Four facts pending: area, after-hours, visit fee, license. The old site says "24/7", but nobody answers at night, so the claim is dropped until proven |
| **B. Discovery and structure** | Main friction: "Can somebody come this week, and will I pay for the visit?" Premium package, 12 contracted routes in one launch batch, none conditional. Feature: a short appointment request. One area hub, no city pages |
| **C. Brand and design** | Two directions: Day sheet and Quiet house. Day sheet chosen, because it answers the friction on the first screen |
| **D. Content and image production** | 10 pictures: four real ones from the client, six labelled illustrations. One is made again because of a wrong burner flame |
| **E. Build** | A separate app with its own layout. On this computer it uses the `preview` destination. A branded client preview waits for G2, G5 and G19 |
| **F. QA and release** | QA and corrections, then Gate 4. Requests by email, so Gates 5 and 6 are both needed before launch. No calendar, no chat |
| **G. Maintenance** | The office owns hours and prices. Tune-up copy is checked each spring and fall |

## First screen

Phone, 390 px:

```
+------------------------------+
| Fennimore     (614) 555-0136 |
+------------------------------+
| What's going on?             |
| ---------------------------- |
| AC isn't cooling           > |
| ---------------------------- |
| No heat                    > |
| ---------------------------- |
| Tune-up                    > |
| ---------------------------- |
| Price for a new system     > |
| ---------------------------- |
| We call to confirm the time. |
| [Visit fee, once confirmed]  |
+------------------------------+
```

Desktop: the same ruled rows in a narrow left column, like the top of a work order. On the right, one close photo of hands on a unit. Below: hours, area and the visit fee as three plain facts.

## Appointment journey

1. **Problem.** Tap a row. It opens `/estimate/?jobs=no-cooling`.
2. **When.** Preferred day, and morning or afternoon. One line below: "Is someone at home at risk from the heat or cold? Call us instead."
3. **Contact.** Name, phone or email, ZIP, note. Then "Request a visit".
4. **After.** "We have your request. The office calls to confirm a time." In preview, it shows what the business would receive.

**Safety comes first.** When "No heat" is chosen, this shows above the form: *"Smell gas, or is a carbon monoxide alarm sounding? Leave the house now. Call 911 or your gas company from outside."* The client's technician approves the words.

**Never:** a list of free slots, "booked", "same day" or a countdown. The day is a wish until the office confirms.

| Case | What happens |
| --- | --- |
| Back, then another problem | The new problem shows. An entered day may need to be chosen again |
| Reload | The problem stays, because it is in the address |
| Closed or past day | Refused, with the reason and open days |
| Unknown job in the link | Ignored. The four choices show |
| No JavaScript | Rows are links and still open the page. The form is off and shows the phone number |

**Data.** The problem travels as a job ID. Day and part of day go into the note through a `[data-note]` field, the way Tally's `VisitDetails.astro` does. The request rules do not change.

## How it differs from the demos

| | Fennimore | Tally | Mendwell | Dusk |
| --- | --- | --- | --- | --- |
| Structure code | H4 N4 S4 Q4 | H1 N1 S1 Q1 | H2 N2 S2 Q2 | H3 N3 S3 Q3 |
| First question | What's going on, and when? | Which repairs are on your list? | Which appliance, what symptoms? | How would it look at night? |
| First screen | Four ruled text rows | Checklist with a repair photo | Six photo cards | Full-screen house |
| Choice | One | Many | Many, for one appliance | A look |
| Before the form | Nothing. It *is* the form | A running total | Free checks | A preview |
| Middle step | Day and part of day | List check | Fault summary | Lights to pick |
| Navigation | Phone is the largest item | Services panel with rooms | Three links | Over the photo |
| Service page | One timeline: what we check, in order | Jobs, pairs, visit day | Three fault cards | Street drawing, scope |
| Look | Paper, rules, large numbers, one dark red | Wide type, green and yellow | Ivory, navy, brass | Indigo and lamp light |
| Motion | The chosen row becomes step 1 | A repair sweeps across | Panel changes | Evening falls |

**Why no symptom checker?** Safe checks for heating are few: thermostat, breaker, filter. They fit in one short list on the service page. A cold visitor wants a person.

## A second HVAC client

Same trade, same process, nothing shared that a visitor can see. For example, a heat pump installer in Oregon:

| | Fennimore | The installer |
| --- | --- | --- |
| Doubt | "Can somebody come?" | "Will a heat pump work in my old house?" |
| Structure | H4 N4 S4 Q4 | H5 N9 S7 Q5: one finished home, contents list, comparison of options, size then range |
| Pages | Repairs, tune-ups, visit costs | Finished homes, how sizing works, rebates with sources, living with it |
| Look | Paper, charcoal and dark red, condensed type | Deep blue-green ground, cream serif headings |
| Pictures | Gauges and hands | Whole rooms and the families, with permission |
| Appointment | Day and part of day | A home survey after a few questions |

## Build notes

- Config for both stages: [06](../06-architecture-and-build.md#configuration-examples).
- Gaps that touch this order: G1, G2, G4, G5 and G19 first, then G10, G13 and G15 before launch.
- New tests: each of the four rows reaches the preview; closed day; Back; safety message; keyboard; axe at 390 and 1440 px.
- Business type for structured data: `HVACBusiness`, once G4 is done.
