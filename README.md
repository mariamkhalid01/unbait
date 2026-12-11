# Unbait

<img src="extension/assets/wordmark.png" alt="Unbait" width="220">

## About

YouTube gives you a lot to react to before you’ve even picked a video. Unbait is a browser extension that lets you decide how much of that you want to see.

## Why I built Unbait

I have 2,223 videos in my Watch Later playlist.

Some are there because they genuinely interested me. Others are there because they had a cool thumbnail, millions of views or a catchy title. Sometimes a YouTuber changes a video's thumbnail, and suddenly I'm no longer interested in watching it. The video itself hasn't changed, so what was I actually interested in?

I often open YouTube wanting to watch something, only to find myself scrolling through an overwhelming number of options. All that effort to grab my attention leaves me with choice paralysis. I end up watching none of those videos and scrolling through reels on my phone instead.

I wanted to try experiencing YouTube without so many things competing for my attention. What would I choose if all I could see were video titles? Would I finally watch some of those 2,223 videos?

That's why I built Unbait. I want to reduce the amount of information I'm exposed to while browsing and be more intentional about what I consume.

## Choose what to enable

Switch between display modes anytime in the Unbait popup.

- **Text only** shows video titles without thumbnails or engagement counts.
- **Thumbnails & titles** shows clickable thumbnails and video titles while hiding views, likes, and other metadata.
- **Original** restores YouTube’s standard video display.

Choose **Original** to turn off Unbait’s display changes. Turn **Disable Shorts** on or off separately in any display mode.

## Set up in Chrome

1. [Download the repository ZIP](https://github.com/mariamkhalid01/unbait/archive/refs/heads/main.zip) and extract it.
2. In Chrome 123 or later, open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the extracted `extension` folder. That folder contains `manifest.json`.
4. Open YouTube or refresh an existing YouTube tab. Open **Unbait** from Chrome’s Extensions menu to choose a display mode or toggle **Disable Shorts**.

## Screenshots

The same YouTube search in all three display modes.

| Original | Text only | Thumbnails & titles |
| --- | --- | --- |
| ![YouTube search with thumbnails and video details](docs/screenshots/search-before.webp) | ![YouTube search showing video titles only](docs/screenshots/search-after.webp) | ![YouTube search showing thumbnails and titles without engagement counts](docs/screenshots/search-thumbnails.webp) |

Text-only recommendations on the watch page.

![YouTube watch page with a list of video titles beside the player](docs/screenshots/watch-after.webp)
