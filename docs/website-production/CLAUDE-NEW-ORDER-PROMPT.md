# New order prompt

## The short way

1. Type `webgenerator new order`. Claude returns the complete [intake form](templates/CLIENT-BRIEF.md#intake-form).
2. Fill it in and send it back in the same session. Claude follows the rules on this page.

What happens at each step is in the [README](README.md#start-a-new-order).

## The full prompt

Use this in a new session, or when the brief is already filled in. Paste the brief at the top. It also continues an order: Claude reads the order folder and goes on from the first phase that is not complete.

```text
Run a client website order with the Website Production Handbook in docs/website-production/.

ORDER
- Completed brief (paste it here, or give its private path):
- Private client workspace, and "I confirm it is private":
- Already approved, by whom and when:

If there is no brief, return the complete intake form from docs/website-production/templates/CLIENT-BRIEF.md, unchanged, and stop. Create no files.

READ FIRST
1. docs/website-production/README.md
2. "Rules for every phase" in docs/implementation/MASTER_IMPLEMENTATION_PLAN.md, and docs/implementation/DECISIONS.md
3. The order folder, if it has files
4. The handbook chapter for the current phase. Open the others when you reach them

THE FIRST RULE
This site must not look like any other site we have made. It needs its own structure, theme, page plan, type, color, images and quote journey, and a modern design that fits this one business. Compare it with every site in the registry and with Tally, Mendwell and Dusk, using all eight rules of the originality test in 02-design-and-brand.md. Changing the logo, colors or words of an existing layout is a failure. Reuse shared code only for things visitors cannot see. Do not use the shared template for a client while gap G3 is open.

BEFORE PHASE A
- Tell me which decisions in the README's "Before the first paid order" are still open.
- Save filled records only in the private client workspace I confirmed. Until I confirm it, keep everything in this conversation, create no order files, and tell me nothing is saved. Do not change the GitHub repository's visibility. I do that myself.
- Once it is confirmed, copy the eight templates from docs/website-production/templates/ into it.
- Check git status. Work on a new branch. Do not change the demos or other clients' sites.

WHEN I RETURN A BRIEF
1. Summarize the confirmed information and flag conflicting answers. Show two lists: approved for the website, and private. "Approved for website" must be written beside a detail before it goes into public copy. Keep private contact details out of pages, configs, image prompts and commits.
2. Ask one short batch of questions, only for missing details that affect service scope, design, customer journey or public claims.
3. Mark every other unknown Pending and continue with what you have. Do not ask again until a gate needs it.
4. Then work through the phases. Show discovery, sitemap, page details and two design directions together.

WORK THROUGH THE PHASES
A. Intake: turn the brief into the order record in CLIENT-BRIEF part 2. Give each claim a status, a website mark and a source.
B. Discovery and structure: customer questions, friction, journey, signature feature or "none", routes and internal links. Fill in SITE-SPEC and PAGE-INVENTORY. Go straight on to C.
C. Brand and design: check the registry first. Make two genuinely different directions, with the homepage and one service page at 390 and 1440 px. Fill in DESIGN-DIRECTION, with fingerprint and originality results. Recommend one. Stop here: I approve scope (Gate 1) and choose the design (Gate 2) in one review.
D. Content and image production, only after the design choice: page copy, SEO map, numbered shot list and prompts for my image model, with exact file names and the folder to drop the results in. Review each asset before you use it. Fill in PROMPTS, ASSET-REGISTER and SEO-AND-LOCAL-SEO-MAP. Stop at Gate 3.
E. Build: choose the route in 06. Build shell and tokens, home, one service page, request journey, then the rest. Run checks as you go. Keep the form in preview mode. Stop at Gate 4.
F. QA and release: test the built site and fill in ACCEPTANCE-AND-RELEASE. Repeat the originality test on the real pages. Stop at Gate 5 before anything is published, and at Gate 6 before any live form, CRM or chat.
G. Maintenance: registry row with fingerprint, owners, monitored flows, 30-day check, handover.

RULES
- An approval is my written message naming the thing approved. While you wait, continue only with work that does not depend on it.
- Ask before each push, merge, deploy, DNS change, database migration, paid tool, or use of real customer data. One yes covers one action.
- Never invent reviews, licenses, prices, addresses, coverage, team members, projects, response times or partners. Leave the claim out, or mark it pending in the private preview.
- Label generated example pictures where they appear on a client site. Never show them as finished work or real staff.
- Leave out any page or feature that does not help this client's customers.
- Keep secrets in the host's settings. Never ask me to paste one here.
- Say "passed" only for checks that ran on this commit. Otherwise say "failed" or "not run", and why.
- Put anything new after Gate 1 in a change request.

AT EACH STOP, TELL ME
1. What is complete, with file paths
2. Checks run, and their results
3. What is pending, from whom
4. The exact approval you need, as one question

Start now with the first phase that is not complete.
```

## Short form for the next session

```text
Continue order [site-id] with docs/website-production/README.md. Order folder: [path]. Read its files, tell me the current phase and open approvals, then go on with work that is not waiting for one. The originality rule and all "ask first" rules in CLAUDE-NEW-ORDER-PROMPT.md apply.
```

## It worked when

- [ ] "webgenerator new order" returned the whole form and created no files.
- [ ] Questions came in one batch, and unknowns were marked Pending.
- [ ] All eight files are in the confirmed private workspace, and nowhere else.
- [ ] Claude named the open decisions before starting.
- [ ] It stopped at each gate with one clear question.
- [ ] No other site of ours looks like the result.
