# Unbait 0.1.0 testing

Tested on December 11, 2026 using Chrome for Testing 159 Headless Shell and live, signed-out YouTube. The browser harness applied the shipped stylesheet and ran the shipped content and popup scripts with a simulated Chrome Storage API. The screenshots show real YouTube pages and the shipped popup. The before-and-after search screenshots use the same page and viewport.

| Scenario | Result |
| --- | --- |
| Search results | Video cards displayed titles only. Thumbnails, descriptions, metadata and the observed Shorts shelf were hidden. The native search box, filters and Shorts navigation remained available. |
| Infinite scroll and dynamic listings | Scrolling loaded another batch of live search results. New cards inherited the styles. A separately inserted duplicate card also picked up the styles immediately. |
| Keyboard and single-page navigation | The native title link retained its URL and visible focus. Enter opened the watch page within the same document. |
| Watch recommendations | The observed modern lockups displayed title links only. The video element remained visible. |
| Player | Play was clickable and the settings menu opened. Media requests returned `net::ERR_FAILED` in the test environment. Playback advancement, captions, volume, fullscreen and quality changes remain unverified. |
| Toggle and restoration | Simulated storage events hid and restored live search thumbnails in place. The popup switch responded to Space. Script checks covered initial defaults, a disabled preference, late document root, two simulated tabs and a startup read racing a change event. |
| Light, dark and window sizes | Verified light search and watch views, readable watch titles with YouTube’s dark theme attribute, and search title layout at 650 and 1,280 CSS pixels. |
| Home and Subscriptions | Both pages opened and showed the standard signed-out prompts. Populated feeds require a separate signed-in check. |
| Links, package and errors | Verified native video navigation, popup destinations and the README’s About target. Checked the install ZIP structure and manifest references. The browser harness reported no uncaught page errors or console errors attributable to Unbait. |
| Native Chrome install, restart and multiple tabs | Pending. Full Chrome failed at startup because the workspace denied its process-singleton socket. Headless Shell rendered YouTube but did not provide the unpacked-extension API. Real Chrome Storage delivery and persistence remain unverified. |

## Installation smoke test

After loading the unpacked extension in Chrome, open two YouTube tabs on different supported pages. Flip the popup switch in one tab, check both tabs update, then restart Chrome and check the setting persists. While signed in, check Home and Subscriptions, scroll for a second batch, and open a video using the keyboard. Play the video and check captions, volume, quality and fullscreen.

## Watch Later in 0.1.1

The signed-out Watch Later page contained no entries. To exercise the styling in Chromium Headless Shell, the browser harness used live public playlist markup and substituted the Watch Later playlist ID in one row on the playlist page and one row in the watch-page queue. Both rows hid the thumbnail and secondary metadata, retained keyboard focus and the playlist URL, and restored the thumbnail when disabled. Rendered row menu containers retained their display styles. Signed-in Watch Later and actual add, remove and reorder operations remain unverified.

## Disable Shorts in 0.2.0

The popup's **Disable Shorts** switch is off by default. When enabled, it hides Shorts navigation, links and known shelves independently of text-only mode. Visits to YouTube's `/shorts` player paths go to YouTube Home. Regular `/watch` URLs remain available, including any Shorts YouTube serves through that route.

Chromium Headless Shell passed fixture checks for enabling the switch with text-only mode off, hiding Shorts without hiding regular video thumbnails, restoring links when disabled, redirecting direct and in-page Shorts navigation, and operating the popup switch. The harness simulated Chrome Storage and YouTube’s navigation event. Signed-in YouTube and a native Chrome installation remain unverified.

## Blocked Shorts feedback in 0.2.1

With **Disable Shorts** enabled, visible Shorts links are dimmed. Activating a link shows “Shorts are blocked by Unbait” on the current page. Direct visits and navigations without a link click still fall back to YouTube Home.

Chromium Headless Shell fixture checks covered pointer, keyboard and middle-click activation, staying on the current URL, restoring link behavior when disabled, direct navigation fallback, and regular video navigation. Chrome Storage was simulated.

## Shorts navigation in 0.2.2

Linkless sidebar controls labeled Shorts now dim and show the block notice. A browser navigation listener cancels cancellable Shorts navigations initiated by YouTube scripts, including history pushes. The existing redirect remains a fallback for uncancellable navigation and direct loads.

Chromium fixture checks covered anchor and linkless controls, a programmatic history push, the toast, and navigation with blocking off. Chrome Storage was simulated.

## Thumbnails-only display in 0.3.0

The popup offers **Text only**, **Thumbnails only**, and **Original**. Existing text-only and original preferences retain their meaning. **Disable Shorts** is still independent. Thumbnails-only mode keeps video thumbnail links visible in supported listings and hides titles, metadata, and duration overlays. Watch-page engagement stays hidden in both simplified modes.

## Thumbnails & titles in 0.3.1

The previous **Thumbnails only** mode now keeps video titles visible alongside thumbnails. It uses the same saved mode preference and continues to hide engagement counts and secondary metadata.
