# Manual acceptance tests (not yet executed)
- Home opens; bottom navigation and Create post work.
- Picture post: Next disabled initially; select/deselect photos and check count; Next opens confirmation; Cancel preserves selection; Proceed adds exactly one post and displays confirmation; profile grid includes new images; refresh retains post.
- Edit profile: change name, bio, location; toggle visibility on; save; confirmation appears; profile shows new values; refresh retains values.
- Toggle visibility off and save; bio and location are hidden in profile and location is hidden in feed.
- Cancel editing; previous saved values remain. Empty or whitespace-only name cannot be saved.
- Check keyboard navigation, focus outlines, dialog Escape behavior, narrow mobile viewport and desktop browser.
- Check all images load and no console errors occur.
- Record actual results and fix defects before submitting.

- Verify alerts are in the profile header, not bottom navigation; Edit Profile is prominent; active tab remains highlighted in child screens.
- Search for Alex or @sofiapark; check matching results and no-match feedback.

## Additional Phase 5 Test Cases

| Test case | Expected result | Result |
|---|---|---|
| Search by username | Matching account appears | Pending |
| Search by partial name | Relevant accounts appear | Pending |
| Search with different capitalization | Matching accounts appear | Pending |
| Search for nonexistent account | No matching accounts message | Pending |
| Clear search | Input and results are cleared | Pending |
| Select account | Correct profile and posts appear | Pass |
| Return to search | Previous query and results remain | Pending |
| View another profile | No profile editing option | Pending |
| Open story | Correct story content appears | Pending |
| Next and Previous | Correct story is displayed | Pending |
| First and last story | Unavailable navigation is disabled | Pending |
| Close story | Returns to Home | Pending |
| Viewed story | Story displays viewed status | Pending |
| Refresh application | Viewed status persists | Pending |
| Publish picture post | Post appears on Home | Pending |
| Cancel picture post | No new post is published | Pending |
| Edit profile | Changes are saved | Pending |
| Profile privacy | Visibility settings work correctly | Pending |
| Navigation | Existing navigation remains functional | Pending |
| Browser console | No JavaScript errors | Pending |
| Mobile layout | Interface remains readable and usable | Pending |