# Crisp and 30-day retention

**Crisp is off for the first public release.** Demo settings have no chat, and `check-build.mjs` fails if chat code appears. Real sales enquiries go to the MTK Codex contact page through a link in each demo's footer and under the estimate preview.

## Setup, when it is approved

One separate workspace, "MTK Codex demos", for both demos. Each demo sends its name as a chat segment (`demo-punch-list` or `demo-dusk`), so the inbox can be filtered. A segment set in the browser can be faked, so it is a label and not proof.

## What Crisp says about deletion

Read on 22 December 2026. **Our own plan is not checked, because the workspace does not exist yet.**

| Question | Answer |
| --- | --- |
| Can chats be deleted automatically? | Yes, with Crisp's own [Auto-Delete](https://crisp.chat/en/integrations/auto-delete/) plugin |
| Can it be 30 days? | The period is [set in hours of inactivity](https://help.crisp.chat/en/article/how-to-be-legally-compliant-to-your-customers-with-crisp-1ih9v85/), so 720. No page states a maximum. **To confirm in the workspace** |
| Which plan? | Not stated on the plugin or [pricing](https://crisp.chat/en/pricing/) page, including for Free. **To confirm in the workspace** |
| Contact profiles? | Not removed with the chat. They need deleting separately |
| Can it be undone? | [No](https://help.crisp.chat/en/article/how-to-delete-a-conversation-1g04h7j/) |
| Copies in our CRM, exports, Crisp's backups? | Not covered. CRM copies and exports are ours to delete; Crisp says to ask dpo@crisp.chat about backups |

"Inactivity" means a new message restarts the 30 days. The privacy text must say "30 days after the last message".

## Manual process, needed at least for contact profiles

**Owner: not assigned.** Chat stays off until the owner names a person and a stand-in.

Every Monday:

1. In the Crisp inbox, select conversations whose last message is 23 or more days old. A weekly round then never leaves one past 30 days.
2. Delete them and confirm.
3. In Contacts, delete the matching profiles.
4. Delete any exported files, and the matching demo records in the CRM if those are ever connected.
5. Write down the date, the number deleted and who did it. No names of visitors.

Turn on "Prevent non-owner operators to remove data" if anyone besides the deletion owner has access.

## Before chat is switched on

- [ ] Someone is named to answer chats, with support hours.
- [ ] Workspace created; Auto-Delete found on its plan and set to 720 hours.
- [ ] A test chat is seen to disappear, using a short period first.
- [ ] Deletion owner and stand-in named; first manual round done.
- [ ] Privacy page says what is kept and for how long.
- [ ] Owner approves switching it on.
