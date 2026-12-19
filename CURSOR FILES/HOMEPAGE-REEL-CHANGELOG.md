# Carbon Sense homepage · 17 December 2026

## Opening sequence
- EarthHero replaces HeroCentered on the homepage. The previous hero files retain their existing local edits and are outside the homepage import path.
- A 5.8-second forest-to-black curtain introduces the mark and Fraunces wordmark. Click, tap, scroll or use Escape to skip. Reduced motion and direct section links bypass the curtain.
- The full-bleed Earth loop uses its existing poster, metadata preload and muted inline playback. Replace public/hero/earth-hero.mp4 and public/hero/earth-poster.jpg together. Check the first frame, contrast at the edges and portrait crop after changing footage.
- The existing tagline and Read latest occupy the lower left. Navigation overlays the sky and returns to the shared header as the reader scrolls. Subscription stays in the closing section and mobile menu.

## Reading flow
- The full SignalPanel sits on paper below the reel. The dark articles band keeps equal-width cards and fine-pointer previews. Larger images and shorter section introductions reduce visual clutter.
- The homepage omits repeated heading and card entrance effects. The library keeps its original card behavior. The tagline still responds to scroll progress and portraits reveal color on hover or focus.
- Home styles use the existing palette and fonts, a shared timing curve, CSS scroll-driven video movement where supported and native pointer feedback. Existing navigation persists across pages. No new dependencies or custom cursor.
- The native hash offset applies only when Lenis is inactive, avoiding a double header gap.

## Review
Checked Chromium at 320, 390, 768 and 1440 CSS pixels, including reduced motion at 768, click skip, timed reveal, mobile navigation, hash landing and section layouts. A physical phone and the replacement footage still need a visual check.

## Second pass · supplied landscape reel

This pass supersedes the first opening sequence. The active files are public/hero/carbon-sense-hero-reel.mp4 and public/hero/carbon-sense-hero-poster.jpg. The supplied 13.5-second H.264 file is unchanged. Video pauses outside the viewport or in a hidden tab.

The wordmark travels from center to corners over 2.45 seconds. Its scale follows the film frame, while editorial headings stay within 72px. The mark shrinks into a pointer that follows the mouse and reacts to links and controls. Touch and reduced motion retain native behavior. The film navigation scrolls away with the reel, then a forest reading bar takes over once the hero clears the viewport.

The next section restores the editorial headline and description. Each of the three indicators now includes an expandable explanation and a related essay. The emissions estimate uses the existing fixed annual rate. The underlying climate numbers have not been independently updated.

Chromium checks covered intro movement, skip, hover, touch, reduced motion, the header boundary and Read latest. Desktop and mobile both landed at the 72px header offset. No new packages or deployment.

## Third pass · editorial interactions

- Swapped in the revised 15-second reel and matching poster. Media URLs use content versions to avoid stale browser caches.
- The standalone logo now contracts as green fills it from the center. Motion springs follow mouse movement. Links have a translucent hover state, with Read and Profile cues on the editorial features. Touch and reduced motion use native input.
- Recent pieces shows six essays in a full-width viewer with thumbnail selection, arrows, keyboard navigation and touch swipes. It stays on the reader’s selection.
- Who we are pairs a selectable directory with a large portrait, specialty and profile link. The existing library and profile routes are unchanged.
- Verified at 320, 390, 768 and 1440 pixels in Chromium. Tested touch swiping, arrow-key navigation, article wraparound and profile changes. No new dependencies.

## Portrait gallery and production release · 18 December 2026

All seven economists now appear together, with a moving forest background, full color for the selected portrait, a biography and a direct profile link. Keyboard arrows, tap, focus and mouse previews update the selection. Motion also drives essay transitions, the thumbnail indicator, the navigation entrance and the climate explanations. Reduced motion is respected.

Updated Next.js to 16.4.6 and refreshed compatible semver dependencies. The production dependency audit returned zero findings. The build generated 31 pages and the changed components passed lint. Verified the Vercel production alias carbonsense-web-tau.vercel.app and a profile navigation on desktop and mobile Chrome.

## Sitewide editorial redesign

- Shared the forest navigation, desktop pointer and square CTA treatment across routes. The pointer uses difference blending over the hero lettering. Home retains the intro, while internal page changes use a short Motion curtain.
- The archive uses a sticky image preview with focus and hover on desktop and a thumbnail index on small screens. All 14 essays have full-width covers. Three chart-led pieces use stills from the supplied reel, preserving the original article figures.
- Updated About, Support, Contact, profiles, legal pages, related articles and footer. Motion follows scroll on covers, section dividers and the closing wordmark. Reduced motion bypasses the curtain and scroll effects.
- Checked the production build, changed-file lint, keyboard-accessible archive links, desktop and mobile layouts, article navigation and tablet reduced motion. Search, filters and other new features remain deferred.
Verified all 14 essay covers at 360px and corrected the inline math delimiter rule so paired currency amounts remain readable as text.

## Recent pieces carousel
- The six latest articles now sit on an inward curve against white. Photographs alternate with green cards.
- Swipe, drag or use the circular controls and arrow keys to rotate through the stories. Each card links directly to its article. Reduced motion skips the spring transition.

## Article photography and accordion archive
- All six recent cards show their own article image. The archive pairs expandable photo strips with the selected article title, byline, date and summary.
- Hover, focus or tap to choose an article. The progress control pauses or resumes rotation. Reduced motion disables timed changes.

## Homepage continuity and article archive
- All homepage sections between the film and footer share a white background without divider rules.
- The archive uses one continuous accordion with a 56% sticky story panel, manual selection, reading times and an invitation to subscribe on Substack.

## Climate indicators
- Centered the introduction above three forest-green flip cards. Scroll progress controls the pinned desktop deal. Narrow screens reveal individual cards and reduced motion displays them immediately.
- Each card pairs an illustrative animation with the existing indicator and a link to a related essay on the reverse.

## Climate card footage
- Replaced illustrations with the three supplied clips and matching stills. Playback pauses offscreen and on the reverse side. The heading shares the tagline reveal and sits closer to the hero.


## Production assets

The opening uses the Carbon Sense reel and poster in `public/hero/`. The emissions, warming and pathway cards use the video and poster pairs in `public/indicators/`.
