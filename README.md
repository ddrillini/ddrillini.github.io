# DDRIllini

[ddrillini.club](https://ddrillini.club/) is a static GitHub Pages site. Run
`python3 -m http.server 4173 --bind 127.0.0.1` from this directory and open
[the local homepage](http://127.0.0.1:4173/). No build or package install is required.

## Updating the tournament archive

1. Edit the upcoming tournament in `index.html`. Check the date, venue and link against the [RIP site](https://rip.ddrillini.club/).
2. Add past events to `#editions` in descending date order. Use the existing list items as examples. Each item needs a four-digit `data-year`, title, date and primary link. Use the original announcement or results if no site survives. Label cancelled tournaments explicitly.
3. For an illustrated card, add a local image under `images/events/`. Give the title and the first action the same destination. Use the secondary action for a bracket, results or another primary source.
4. Test year selection, reversing the order, showing the full list and returning from an event. The year menu and total come from the HTML. The whole archive remains available without JavaScript.

## Tournament photos

The crowd panorama comes from [DDRIllini’s Bluesky profile](https://bsky.app/profile/ddrillini.bsky.social). Its date is unconfirmed. The nine other images are Mallow’s album cover thumbnails, linked to the public albums listed on the [RIP media page](https://rip.ddrillini.club/media). The club site stores only the banner and thumbnails. A larger preview loads from the album host when someone opens a photo.

To add an album, put the credited thumbnail in `images/photos/` and add a link inside `#albums`. Use the album URL for `href`, its public cover preview for `data-preview` and an ID such as `photo-rip-15`. Link the tournament’s Photos action to that ID. Without JavaScript, the action jumps to the cover and the cover links directly to the album.

## Sources and restoration notes

- The [RIP repository](https://github.com/ddrillini/rip-website) reuses the same domain across editions. Each local tournament homepage links to its exact source revision. The HTML copies preserve the event links and layout, with adjustments for mobile screens. Old registration, payments, empty buttons and travel pages have been omitted. External links inside the snapshots can expire.
- RIP 9 through Grumble in the Pasture use the original Skeleton-based HTML and shared styles. RIP 9.5 has a DDRCommunity event page and results. RIP 15 uses the prerendered homepage from revision [2102f90](https://github.com/ddrillini/rip-website/tree/2102f90), with side events pointing to their results. Art for the recent editions comes from the linked Start.gg events and the RIP repository. RIP 13.5 uses its event icon because it shared a banner with RIP 13.
- Earlier links come from the [club boards](https://ddruiuc.proboards.com/), [AIJ tournament announcements](http://aaronin.jp/boards/viewforum.php?f=12) and [DDRCommunity](https://ddrcommunity.com/). AIJ serves its archived threads over HTTP. Early campus events include tournaments hosted by the Union and the library.
- The [2009 homepage](archive/2009/) is an HTML transcription of the [September 3 screenshot](archive/2009/capture.png). The [Wayback record](https://web.archive.org/web/20090903100207/http://www.ddrillini.com:80/) identifies the capture. The reconstruction uses the screenshot for sponsor graphics, fixes overlapping text and updates navigation. The 2000–01 history reflects alumni recollections.
- Local fonts are distributed with their licenses under `fonts/`. The Discord mark comes from the RIP repository. The group photo, cabinet photo, club logo and poster materials came from this site.
