# Discover Canada

An unofficial study app for the Canadian citizenship test, built with Vue 3 and Vite. It is an installable PWA that works on phones and desktops.
The content is based on the official guide, [Discover Canada](https://www.canada.ca/en/immigration-refugees-citizenship/corporate/publications-manuals/discover-canada.html).

> Status: all eight books of the guide are in the story format: 110 stories, about 1,050 slides and 216 quiz questions.

## How it works

- **Learn**: each book is split into chapters. Each chapter has story circles, like social media stories. Tap a circle and the story opens full screen.
  - Each story is a stack of short slides: one sentence each, with photos, simple infographics (big dates, numbered tiles), quotes, the oath video, official audio, a "Remember for the test" recap and a quick-check question.
  - Tap right to go forward and left to go back. Press and hold to pause. Swipe down to close. Swipe sideways to jump to the next or previous story. On desktop, the arrow keys work too.
  - Slides auto-play like social media stories. You can switch this off in the viewer ("Auto" / "Manual") or on the Me tab.
  - The app remembers where you stopped and marks a story finished when you reach its end. Finished circles turn grey with a check mark.
- **Quiz**: 10 questions per book, with an explanation after each one. 80% passes.
- **Practice**: *Cross-Canada journey* (20 questions in 30 minutes, 15 to pass, maple-leaf points and streak bonuses), *Lightning round* (60 seconds) and *Weak spots* (questions you missed).
- **Me**: your progress, settings, and a save file you can export or import to move progress between devices. No account is needed. Everything is stored in the browser's localStorage.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # static site + service worker in dist/
npm run preview   # serve the built site (PWA install works here)
```

## Host it

`dist/` is a fully static site. It uses hash URLs and relative paths, so it works on any static host and in any sub-folder.
A PWA needs HTTPS, which all of these hosts provide:

- **GitHub Pages**: copy `deploy/github-pages.yml` to `.github/workflows/deploy.yml`, push to `main`, then go to Settings > Pages and set the source to "GitHub Actions".
- **Netlify / Cloudflare Pages / Vercel**: build command `npm run build`, output folder `dist`.

## Install on a phone

- **iPhone**: open the site in Safari, tap Share, then "Add to Home Screen".
- **Android**: open the site in Chrome, then tap "Install app".

After the first visit, the app shell works offline. Story photos are cached after you have seen them once.

## Edit the content

| What | Where |
| --- | --- |
| Stories and slides, one file per book | `src/data/book1.js` to `src/data/book8.js` |
| Quiz questions, one file per book | `src/data/book1-questions.js` to `src/data/book8-questions.js` |
| Timeline years, events and people | `src/data/timeline.js` |
| Images (Wikimedia Commons file, author, licence) | `src/data/media.json` and `src/data/media.js` |
| Published books | `src/data/index.js` |
| Colours and type (Canada.ca-inspired, Lato) | `src/style.css` |
| Old draft text the stories were written from (not used by the app) | `content-drafts/` |

Slide types: `cover`, `text`, `big`, `list`, `image`, `quote`, `video`, `audio`, `remember`, `quiz`. Each one takes an optional `img` (a key in the media list), `tone` (`navy`, `red` or `light`) and `tag` (a small label).

## Credits

Content is retold from *Discover Canada: The Rights and Responsibilities of Citizenship* (IRCC). Images come from Wikimedia Commons under the licences listed in the app (Me > About and credits). The font is Lato (SIL Open Font License). This app is not affiliated with the Government of Canada.
