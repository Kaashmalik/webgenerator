# MTK Codex service page

Built in the agency project (`Documentations/mtkcodex`) on local branch `feat/home-service-websites`. Address: `/services/home-service-websites`.

- **Gallery:** both demos with real screenshots, labelled "Sample business". Buttons filter demos and industries together: all, skilled trades, outdoor, repairs and upkeep, home improvement.
- **Industries:** 18. Handyman and outdoor lighting say "Demo built"; the other 16 link to the contact page for a consultation. Moving and junk removal, and duct, vent and chimney care, were added from the [service expansion plan](MTK_Codex_Service_Expansion_Plan.md).
- **Consultation:** "Request a free consultation" in the hero and "Request a consultation" or "Pick a time" under the gallery. They use the existing contact and booking pages.
- **Prices:** a fixed quote after a free first call. No figures.

## When the demos are public

1. Set `DEMOS_LIVE = true` in `src/data/home-service-websites.ts`. Until then the cards offer a walkthrough, so nothing links to an address that does not exist.
2. Check both addresses there: `handyman-demo.mtkcodex.tech` and `lighting-demo.mtkcodex.tech`.
3. Run that project's checks again.

New screenshots go in `public/images/demos/`, 1440 × 900 WebP.
