# Photo uploads: separate scope

**Status:** left out of the first release. Owner decision, 22 December 2026.

**Recommendation: leave it out of the first release.** The demo's job is to show the list turning into a quote request. The business can ask for photos in its reply. Uploads bring private pictures, storage, moderation and deletion duties, for a feature a demo visitor rarely needs. No page currently promises a photo upload on the demo itself.

**If the answer is yes, it is its own piece of work:**

| Part | Rule |
| --- | --- |
| Files | Up to 5 photos, JPEG, PNG, WebP or HEIC, 10 MB each, checked by content and not by file name |
| Privacy | Location and camera data removed before saving |
| Storage | Private bucket, random names, short-lived links for staff only |
| Sending | The site server gives a one-time upload permission. Never a public bucket or a key in the page |
| Order | The quote is saved first. A failed photo never loses a lead |
| Deletion | Same day as the lead it belongs to; unused uploads after 24 hours |
| Tests | Wrong type, oversized, renamed file, lost connection, keyboard and screen reader use |

**Reconsider when** a paying client asks for it, or replies show that most quotes wait on a photo.
