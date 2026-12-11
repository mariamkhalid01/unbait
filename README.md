# Unbait

<img src="extension/assets/wordmark.png" alt="Unbait" width="220">

A browser extension for digital minimalism and intentional media consumption.

### How does the removal of visual and social engagement cues from YouTube's interface influence users' video selection decisions?

## About

Digital platforms expose us to an overwhelming amount of information, much of which is not necessarily relevant to what we initially intended to consume.

YouTube presents us with thumbnails, view counts, engagement metrics, recommendations and previews before we even decide what to watch.

Unbait turns YouTube video listings into a directory of titles you can choose from at your own pace.

## Why I built Unbait

I have 2,223 videos in my Watch Later playlist.

Some are there because they genuinely interested me. Others are there because they had a cool thumbnail, millions of views or a catchy title. Sometimes a YouTuber changes a video's thumbnail, and suddenly I'm no longer interested in watching it. The video itself hasn't changed, so what was I actually interested in?

I often open YouTube wanting to watch something, only to find myself scrolling through an overwhelming number of options. All that effort to grab my attention leaves me with choice paralysis. I end up watching none of those videos and scrolling through reels on my phone instead.

I wanted to try experiencing YouTube without so many things competing for my attention. What would I choose if all I could see were video titles? Would I finally watch some of those 2,223 videos?

That's why I built Unbait. I want to reduce the amount of information I'm exposed to while browsing and be more intentional about what I consume.

## What it does

- Shows clickable titles in supported YouTube video listings on Home, Search, Subscriptions and the watch page.
- Hides thumbnails, hover previews, listing metadata, Shorts shelves and identifiable sponsored placements.
- Hides comments and engagement counts on the watch page. The YouTube player, search and account controls stay available.
- Uses YouTube’s light and dark themes and preserves native title links and keyboard navigation.

## Screenshots

Live YouTube in Chromium Headless Shell with the shipped styles applied. See [testing](docs/testing.md) for the browser setup and coverage.

| YouTube search | Unbait enabled |
| --- | --- |
| ![YouTube search with thumbnails and metadata](docs/screenshots/search-before.webp) | ![The same YouTube search with title-only video listings](docs/screenshots/search-after.webp) |

![Unbait popup with text-only mode enabled](docs/screenshots/popup.webp)

[Watch page with text-only recommendations]· [Dark mode]

## Installation

1. Download and extract the extension ZIP. If you download the [repository ZIP](https://github.com/mariamkhalid01/unbait/archive/refs/heads/main.zip), use its `extension/` directory.
2. In Chrome 123 or newer, open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Visit `https://www.youtube.com/`. Refresh YouTube tabs that were already open when you installed Unbait.

## Usage

Unbait is enabled on first use. Open it from Chrome’s Extensions menu and switch **Text-only mode** off to restore YouTube immediately. The setting applies to all YouTube tabs in the current Chrome profile and persists across restarts.

## Technical overview

Unbait uses Manifest V3, vanilla JavaScript and CSS. Chrome injects the stylesheet at document start. The stylesheet transforms recognized YouTube renderers, including listings added during navigation or scrolling. A single attribute on the document root controls whether the rules apply. A short-lived observer handles root availability at startup. The content script listens for storage changes to update each tab in place.

## Privacy

Unbait stores one setting in `chrome.storage.local`. It does not collect or transmit browsing history, video selections or personal information. It has no analytics or backend. Its content script runs on `www.youtube.com`.

## Research

Alongside the development of Unbait, I am exploring how interface design influences human decision-making, particularly in the context of digital media consumption.

The research draws on existing literature in human-computer interaction, cognitive psychology, digital nudging and choice architecture.

Research notes and academic references will be documented in [research/](research/).

## Personal experience

I will use Unbait as part of my daily media consumption and document how the experience influences my browsing habits, video selection and interaction with YouTube in [experience/](experience/).

## Share your experience

A voluntary feedback form will be available following the initial release. The extension is designed not to collect browsing data or personal information.

## Article

Part of Queuerious: exploring questions through research, design and technology.

Article coming soon.

## Limitations

- Unbait changes how existing recommendations are presented. Video titles can still contain clickbait.
- YouTube experiments with markup. An unfamiliar listing or ad placement may still show extra information. Playlists, channel cards, watch-page descriptions and in-player ads fall outside the title-only listing rules.
- Native screen-reader labels may still announce duration on some title links.
- When mode is already disabled, the page may briefly use the title-only styling while Chrome reads the saved preference.
- The extension targets desktop YouTube at `www.youtube.com`. Mobile YouTube and embedded players are outside this release’s scope.

Personal observations and voluntary user feedback are exploratory and do not constitute a controlled scientific study.

## Project status

Version 0.1.0. See the [verification results and limitations](docs/testing.md).

## License

MIT
