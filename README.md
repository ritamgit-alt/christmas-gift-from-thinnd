<div align="center">

# 🎄 Christmas Gift From Thinnd

**A Christmas card, but it understood the assignment.**

One link. One very important question. Kisses. A star to tap. Then a whole 3D Christmas tree you can decorate, or blow up. No judgement.

### [✨ Open the card ✨](https://christmas-gift-from-thinnd.vercel.app/)

<sub>Backup link: [GitHub Pages](https://ritamgit-alt.github.io/christmas-gift-from-thinnd/)</sub>

<img src="assets/readme-preview.webp" width="820" alt="Three phone screens: Dudu asking Bubu a question, a star inside a heart of lights, and a decorated 3D Christmas tree with presents">

</div>

## The lore 🐻🐼

1. Dudu asks: **"Bubu, do you love Dudu?"**
2. Press **Yes, I do** for hugs and an unreasonable number of kisses.
3. Press **No…** and Dudu cries. That's on you. (There's a **Try again** button. Use it.)
4. Tap the glowing star three times.
5. The star flies up and the tree grows in under it. Cinema.

Refresh to watch it all again.

## Which link do I send? 💌

| Sending it to | Use | What they get |
| --- | --- | --- |
| Your Bubu | [the main link](https://christmas-gift-from-thinnd.vercel.app/) | The full story, then the tree |
| Literally anyone else | the main link + [`?to=Mum`](https://christmas-gift-from-thinnd.vercel.app/?to=Mum) | Just the tree, with their name on it |

Swap `Mum` for any name. Heads up: the story isn't locked, so anyone with the main link can watch it. Old `bubu.html` links still work.

## Things to do on the tree 🎁

| Do this | Get this |
| --- | --- |
| Drag it, or use the ← → keys | The tree turns. Press **R** to reset it |
| Tap a present | A random wish. You'll see all 12 before any repeat |
| Tap the big star three times | Shooting stars. Make a wish |
| Drag a bauble onto a branch | It hangs there and the tree lights up. 12 colours. On phones, tap **Decorate** first |
| Tap a bauble with a paper tag 🔍 (`?to=` links only) | You zoom right in and read the message somebody left on it |
| Hang your own bauble (`?to=` links only) | You zoom in and get a card to write on. Everyone gets 10 baubles |
| Open **Christmas messages** 💌 (`?to=` links only) | Every message on the tree, newest first. Tap one to fly to its bauble |
| Tap the music button | Jingle Bells, music box edition |
| Hit **Explode** 💥 | Branches and baubles everywhere. It puts itself back together in about 6 seconds. Iconic |

## Good to know 👀

- **Sound:** most browsers stay quiet until you tap something. On iPhones with iOS 16.4 or later, it's meant to play even on silent, so maybe not in a lecture.
- **Every `?to=` link opens the same tree.** Hang something from Mum's link and Dad sees it on his. New baubles show up within about a minute.
- **Messages are public, like actually public:** anyone with a link can read them, so no secrets, phone numbers or addresses. Max 140 characters, and swear words turn into `****`.
- **Only you can change yours.** Tap your bauble to edit the message or take it down. This works from the browser you hung it in, so clearing your browser data means you can't edit it any more.
- **Bubu's tree is separate.** No messages, no shared baubles, nothing sent anywhere. Colours added there stay in that browser, and the ending of the story is exactly how it was.
- **No app, no sign-up, no ads, no trackers.** Just vibes.
- **Reduced motion:** if your device asks for less movement, the card listens.
- **No 3D support?** You get a still version of the tree, and the gifts, music and colours still work.

## How it's made 🛠️

[Three.js](https://threejs.org/) for the 3D, [React](https://react.dev/) for the buttons and notes, and [esbuild](https://esbuild.github.io/) to bundle it. The shared messages run on one small [Vercel Function](https://vercel.com/docs/functions) that keeps them in a private [Vercel Blob](https://vercel.com/docs/vercel-blob) file. If that's ever down, the tree still works, just without messages.

The tree has up to 5,760 needle sprays and starts with 118 baubles. It gets built quietly in the background while you're busy tapping the star, so the big reveal doesn't lag.

<details>
<summary><b>Which file does what</b></summary>

<br>

| File | Job |
| --- | --- |
| `index.html` | The story, and the way into the tree |
| `winter.css` | Tree page layout |
| `winter.js` | The built tree. Don't edit this one by hand |
| `scene/card.jsx` | The card, the wishes and the buttons |
| `scene/fir.js` | Light spiral, sparkles and the star |
| `scene/foliage.js` | The evergreen branches |
| `scene/ornaments.js` | Where the baubles go |
| `scene/decorate.jsx` | Colour palette and dragging |
| `scene/notes.jsx` | The message card and the messages panel |
| `scene/board.js` | Keeps your tree in step with everyone else's |
| `api/notes.js` | Saves the shared baubles and messages |
| `scene/parcels.js` | The five presents and their ribbons |
| `scene/explosion.js` | The chaos |
| `scene/night.js` | Sky, northern lights and snow |
| `scene/music.js` | The music box |
| `scene/stage.js` | Screen fit, motion, touch and keyboard |
| `scene/prepare.js` | Splits the build across frames so nothing freezes |

**Running your own copy?** Connect a private Blob store to the Vercel project. To be able to take down anyone's message, add an `OWNER_KEY` environment variable with a long passphrase, then open `/?to=Me#owner=your-passphrase` once in your browser.

Want the full nerd version? [Design and rendering notes](scene/DESIGN.md).

</details>

## Run it yourself 💻

```sh
git clone https://github.com/ritamgit-alt/christmas-gift-from-thinnd.git
cd christmas-gift-from-thinnd
python3 -m http.server 8000
```

Then open [localhost:8000](http://localhost:8000/) for the whole card, or [localhost:8000/?to=Bestie](http://localhost:8000/?to=Bestie) for just the tree.

Changed something in `scene/`? Rebuild `winter.js` with Node.js 20 or newer:

```sh
cd scene
npm ci
npm run build
```

## License 📜

[MIT](LICENSE), so go make one for your own Bubu. The bits I borrowed are credited in the [dependency notices](scene/NOTICE.txt) and the font licenses in [`assets/`](assets).

<div align="center">

**Merry Christmas, bestie.** 🎅

</div>
