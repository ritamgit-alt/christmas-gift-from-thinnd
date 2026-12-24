# Christmas Gift From Thinnd

A Christmas card with a 3D fir, five wrapped wishes and a star that carries the Bubu/Dudu story under the northern lights.

## Live links

| Experience | GitHub Pages | Vercel |
| --- | --- | --- |
| Public Christmas tree | [Open](https://ritamgit-alt.github.io/christmas-gift-from-thinnd/) | [Open](https://christmas-gift-from-thinnd.vercel.app/) |
| Bubu/Dudu journey | [Open](https://ritamgit-alt.github.io/christmas-gift-from-thinnd/bubu.html) | [Open](https://christmas-gift-from-thinnd.vercel.app/bubu.html) |

## Sharing

- Share the public tree link with anyone.
- Share the `bubu.html` link only with the intended recipient. After the kisses, tap the glowing star three times. The 3D tree appears on the same page with five personal wishes. Refresh to replay the story.

## Explore the tree

Drag the tree or use the arrow keys to turn it. Press **R** to reset its angle. Tap the star to send out sparks, tap a parcel to open its card, and use the music note for the music box. Press Escape to close an open card.

Open **Decorate** on a phone, or use the colours on the right on desktop. Tap a white tag to write directly on the tree. You can also drag a colour onto a branch or tap it for automatic placement. Add up to ten notes. Select a note from **Christmas messages** to edit or remove it. **Explode** sends branches and baubles tumbling onto the snow while the lights float overhead. The tree reassembles automatically in about 5.6 seconds with every note in place.

Ordinary visits store notes in this browser, separately for the public and story trees. Copying a link puts a snapshot of the notes into its URL fragment. Anyone with that link can read them. Edits to a shared tree update the current URL and do not change another person's copy. There is no public message database.

Append `?to=Name` to personalize the greeting. With `?to=Bubu&from=dudu`, the star rises from the invitation into the tree, and refreshing takes you back to the beginning of the story. Anyone with the invitation link can open it.

## Run locally

The site is static. Serve the repository with `python3 -m http.server 8000`, then open [the tree](http://localhost:8000/) or [the invitation](http://localhost:8000/bubu.html).

## Edit the scene

- `scene/card.jsx` contains the React card, gift notes and accessible controls.
- `scene/fir.js` generates the light spiral, sparkles and faceted star. `scene/foliage.js` builds the evergreen.
- `scene/ornaments.js` places the baubles. `scene/decorate.jsx` handles notes, sharing and decoration controls.
- `scene/parcels.js` builds the five gifts and their ribbons.
- `scene/stage.js` fits the view to the screen and handles motion, touch and keyboard controls.
- `scene/night.js` paints the landscape. `scene/music.js` keeps the original music box.
- `index.html` and `winter.css` provide the page and layout. `bubu.html` loads the same tree after the star game.

To rebuild the committed `winter.js` after a source edit, use Node.js 20 or newer.

```sh
cd scene
npm ci
npm run build
```

[Design and rendering notes](scene/DESIGN.md)

## License

[MIT](LICENSE). See [dependency notices](scene/NOTICE.txt) and the font licenses in `assets/`.
