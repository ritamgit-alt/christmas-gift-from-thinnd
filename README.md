# Christmas Gift From Thinnd

A Christmas card with a 3D fir, five wrapped wishes and a star that carries the Bubu/Dudu story under the northern lights.

## Open the card

Everything is on one page: the Bubu/Dudu story, the star and the Christmas tree.

| | GitHub Pages | Vercel |
| --- | --- | --- |
| The whole card | [Open](https://ritamgit-alt.github.io/christmas-gift-from-thinnd/) | [Open](https://christmas-gift-from-thinnd.vercel.app/) |

- After the kisses, tap the glowing star three times. The 3D tree appears with five gift boxes. Refresh to replay the story.
- To send someone just the tree, add their name to the link: `?to=Name`. It greets them by name and skips the story.
- Older `bubu.html` links open the same page.
- Anyone with the main link can open the story.

## Explore the tree

Drag the tree or use the arrow keys to turn it. Press **R** to reset its angle. Tap the big star three times for a shower of shooting stars. Each gift opens a random wish. All twelve wishes appear before the set repeats. Press Escape to close an open card.

Open **Decorate** on a phone, or use the colours on the right on desktop. Drag a bauble onto a branch or tap a colour for automatic placement. Each placement lights up the tree. The browser remembers colours separately for the story's tree and for `?to=Name` trees.

**Explode** shakes the scene and sends branches and baubles tumbling onto the snow while the lights float overhead. The tree reassembles automatically in about 5.6 seconds with the decorations in place.

## Run locally

The site is static. Serve the repository with `python3 -m http.server 8000`, then open [the card](http://localhost:8000/) or [just the tree](http://localhost:8000/?to=Friend).

## Edit the scene

- `scene/card.jsx` contains the React card, gift notes and accessible controls.
- `scene/fir.js` generates the light spiral, sparkles and faceted star. `scene/foliage.js` builds the evergreen.
- `scene/ornaments.js` places the baubles. `scene/decorate.jsx` handles the colour palette and drag gestures.
- `scene/parcels.js` builds the five gifts and their ribbons.
- `scene/stage.js` fits the view to the screen and handles motion, touch and keyboard controls.
- `scene/night.js` paints the landscape. `scene/music.js` keeps the original music box.
- `index.html` contains the story, and `winter.css` lays out the tree. The page builds the tree in the background during the star game, and `scene/prepare.js` splits that work across frames.

To rebuild the committed `winter.js` after a source edit, use Node.js 20 or newer.

```sh
cd scene
npm ci
npm run build
```

[Design and rendering notes](scene/DESIGN.md)

## License

[MIT](LICENSE). See [dependency notices](scene/NOTICE.txt) and the font licenses in `assets/`.
