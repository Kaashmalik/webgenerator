# New order prompt

## The short way

1. Type `webgenerator new order`. Claude returns the complete [intake form](templates/CLIENT-BRIEF.md#intake-form), blank and from Part 1 only, and waits.
2. Fill it in and send it back in the same session. Claude follows the rules on this page.

What happens at each step is in the [README](README.md#start-a-new-order).

**Design standards every order must meet:** [theme selector](10-theme-selector.md), [logo and brand guide](11-logo-and-brand-guide.md), [brand approval](templates/BRAND-APPROVAL.md) and [design acceptance](07-qa-release-and-maintenance.md#design-acceptance). They are ours to check; the client's intake form stays short.

**Roles and handoffs:** [playbook](12-team-and-delivery-playbook.md), with a [worked order](examples/PREMIUM-HOME-SERVICE-ORDER.md). **Enterprise and multi-location:** [chapter 13](13-enterprise-architecture.md).

## The full prompt

Use this in a new session, or when the brief is already filled in. Paste the brief at the top. It also continues an order: Claude reads the order folder and goes on from the first phase that is not complete.

```text
Run a client website order with the Website Production Handbook in docs/website-production/.

ORDER
- Completed brief (paste it here, or give its private path):
- Private client workspace, and "I confirm it is private":
- Already approved, by whom and when:

If there is no brief, return the complete intake form from Part 1 only of docs/website-production/templates/CLIENT-BRIEF.md, blank and unchanged. Add nothing to it, create no files, and wait for my answers.

READ FIRST
1. docs/website-production/README.md
2. "Rules for every phase" in docs/implementation/MASTER_IMPLEMENTATION_PLAN.md, and docs/implementation/DECISIONS.md
3. The order folder, if it has files
4. The handbook chapter for the current phase. Open the others when you reach them

THE FIRST RULE
This site must not look like any other site we have made. It needs its own structure, theme, page plan, type, color, images and quote journey, and a modern design that fits this one business. Compare it with every site in the registry and with Tally, Mendwell and Dusk, using all eight rules of the originality test in 02-design-and-brand.md. Changing the logo, colors or words of an existing layout is a failure. Reuse shared code only for things visitors cannot see. Do not use the shared template for a client while gap G3 is open.

BEFORE PHASE A
- Tell me which items in the README's "Before the first paid order" are still open.
- Save filled records only in the private client workspace I confirmed. Until I confirm it, keep everything in this conversation, create no order files, and tell me nothing is saved. Do not change the GitHub repository's visibility. I do that myself.
- Once it is confirmed, copy the twelve standard templates from docs/website-production/templates/ into it, and the two Enterprise templates if they apply.
- Check git status. Work on a new branch. Do not change the demos or other clients' sites.

WHEN I RETURN A BRIEF
1. Summarize the confirmed information and flag conflicting answers. Show two lists: approved for the website, and private. "Approved for website" must be written beside a detail before it goes into public copy. Keep private contact details out of pages, configs, image prompts and commits.
2. Ask one focused batch of follow-up questions, only for missing details that affect service scope, design, customer journey or public claims.
3. Mark every other unknown Pending and continue with what you have. Do not ask again until a gate needs it.
4. Then work through the phases. Show discovery, sitemap, page details and two design directions together.

PACKAGES
- Premium: up to 25 published routes. Growth: 26 to 75. Enterprise: 76 to 200 or more, exact scope agreed per order.
- Count with the counting rule in 01-intake-and-scope.md. Always show contracted routes, routes per launch batch and conditional routes separately.
- If the brief says "Recommend a package" or is blank, recommend the smallest one that answers the customer's questions, with the reason. The number is a ceiling, not a target.
- Scope five parts separately: published routes; layouts and page templates; original copy, photography and generated imagery; custom features and integrations; launch phases and maintenance. Leave prices to me.
- Enterprise: get one finished sample of each major page type approved before producing its batch. Every page needs its own useful content and confirmed facts and coverage. Keep QA evidence for each rollout.
- When Enterprise is chosen, or the order has more than one real location in any package, also follow 13-enterprise-architecture.md. Use ENTERPRISE-ROUTE-INVENTORY in phase B and ENTERPRISE-RELEASE-AND-SEO-QA for each batch in phase F. Decide page, merge, defer or not offered for each service and location pair. Never publish every combination.
- For an outdoor lighting installer, also read examples/LIGHTING-INSTALLER-SITE.md and the Govee US reference in 09-demo-patterns.md. Use them for organization and product facts only. Name no brand until the client confirms which models they install.

WORK THROUGH THE PHASES
A. Intake: turn the brief into the order record in CLIENT-BRIEF part 2. Give each claim a status, a website mark and a source.
B. Discovery and structure: customer questions, friction, journey, signature feature or "none", routes and internal links. Fill in SITE-SPEC, with the five scope parts, and PAGE-INVENTORY. Go straight on to C; Gate 1 may be given in the design review.
C. Brand and design: compare with the registry and the three demo reference designs in 02 first. Make two genuinely different directions, with the homepage and one service page at 390 and 1440 px. Use 10-theme-selector.md and 11-logo-and-brand-guide.md. Fill in DESIGN-DIRECTION, with fingerprint and originality results. Before any full build, show me BRAND-APPROVAL: the recommended logo in the real desktop and phone headers and at 16 and 32 px, both directions with realistic copy and crops, the main button, the photo direction, and a few sentences on usability, brand fit and speed. Stop here. One review can cover both, but ask me for two separate approvals: scope (Gate 1, in SITE-SPEC) and design (Gate 2, in BRAND-APPROVAL).
D. Content and image production, only after the design choice: page copy, SEO map, numbered shot list and prompts for my image model, with exact file names including the extension, and the folder to drop the results in. Follow the image contract in 05. Review each asset before you use it. Fill in PROMPTS, ASSET-REGISTER and SEO-AND-LOCAL-SEO-MAP. Ask for Gate 3. While you wait, build the shell, tokens, home page and one service page with draft copy and reserved image slots.
E. Build: choose the route in 06. Build shell and tokens, home, one service page, request journey, then the rest. Finish a page only when its copy and assets are approved. Run checks as you go, including this site's own checks. Record the Lighthouse baseline when the first complete journey works. Keep the form in preview mode. End with a release candidate commit and go on to QA.
F. QA and release: test the built site against every LOGO, THEME, USE, WIDTH and SPEED check in 07-qa-release-and-maintenance.md and fill in ACCEPTANCE-AND-RELEASE. Show me screenshots at 360, 390, 768, 1024 and 1440 px, the journey results, and Lighthouse baseline against final. Mark device tests and asset approvals that are not done as pending. Repeat the originality test on the real pages. Correct what you find and retest it. Then run the preview checks in 07 and stop at Gate 4: I accept first, then the client. Stop at Gate 5 before anything is published, and at Gate 6 before any live form, CRM or chat. They are two approvals. Never publish a site without a working, approved contact path, and show me rollback evidence for the real host first.
G. Maintenance: RELEASE-AND-HANDOFF, registry row with fingerprint, owners, monitored flows, 30-day check, handover.

ROLES AND HANDOFFS
- Follow 12-team-and-delivery-playbook.md. Keep ORDER-DELIVERY-TRACKER current, and record who really did and who really reviewed each piece of work.
- At each handoff write what is delivered, what is missing and what the next role decides. While an answer, picture or approval is pending, go on with the work the playbook allows.
- Before Gate 4, write a SPECIALIST-REVIEW for content, design, SEO, performance and accessibility, and QA and security. Close each finding only after a retest.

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
- [ ] All standard files, and the Enterprise ones if they apply, are in the confirmed private workspace, and nowhere else.
- [ ] Claude named the open decisions before starting.
- [ ] It stopped at each gate with one clear question.
- [ ] No other site of ours looks like the result.
