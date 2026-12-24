# The tree under the gift star

The five points of the gift star reappear at the top of the fir. A luminous full moon, distant ridges and a band of northern lights frame the tree. The blue spiral and the silver lights pick up the sky colours. The story and the tree share one page, and the story keeps its personal greeting and wishes. A link with someone's name goes straight to the tree.

## Ideas behind the scene

| Reference | Observation | Choice for this tree |
| --- | --- | --- |
| [Until Dawn](https://raphaelameaume.com/work/until-dawn) | Procedural geometry gives the forest variety while distant trees use simpler representations. | Build the near fir from curved sprays with a repeatable random seed. Draw the moonlit landscape from a few rows of repeatable random numbers. |
| [Merry Wish](https://discourse.threejs.org/t/merry-wish-interactive-3d-christmas-wish-tree-3d-musical-holiday-cards-in-the-browser/98404) | A touch-controlled tree carries messages in ornaments. | Let the tree turn under a finger while the five parcels stay in front and easy to tap. Each opens a wish. |
| [Elevate North](https://elevatenorth.studio/christmas-tree/) | Visitors hang baubles with short notes on a shared tree. | Let a drag carry the visitor around the tree, with the landscape sweeping past behind it. Offer a palette of twelve colours. Light up the fir when someone places a bauble. On the public tree, share the baubles, move in on one to read or write its message, and list every message in a folding panel. |
| [Interactive particle tree](https://github.com/HairuFan/interactive-xmas-tree) | Particles and hand gestures animate a luminous tree. | Reserve particles for snow, sparkles and fairy lights. Use touch, mouse and keyboard so the card needs no camera access. |
| [DecoMyTree3D](https://dev.to/mphyt101_d5ead108cad638b6/i-built-a-free-3d-christmas-tree-you-can-decorate-with-friends-no-login-pure-threejs-22n5) | Turning a decorated tree reveals ornaments from every angle. | Distribute baubles around the whole circumference, with reflections that change as the tree turns. |

## Shared messages

Only the public tree (`?to=Name`) has messages, and every public link shows the same one. Bubu's tree never opens the board, so it makes no requests, and `createStage` gets no `tapped` handler there. A tap on a bauble still just sparkles.

Tapping a bauble with a message, or hanging one, turns it to face the visitor and narrows the orthographic camera around it. The magnification grows exponentially so the approach feels even. The close-up borrows the padded full-screen buffer that the explosion uses. A present standing in front of the bauble shrinks aside until the camera pulls back. The message is a real dialog that hangs from the bauble on a thread, or beside it on short screens. Every way of closing it keeps the words. Reduced motion cuts straight to the close-up, and the still tree shows a drawn bauble instead. The messages panel stays up during a close-up on wide screens, so a visitor can hop from one message to the next.

`api/notes.js` keeps everything in one private JSON file. Each change re-reads the file and writes it back only if its ETag still matches, then tries again if someone else got in first. The service, not the page, enforces one bauble per place, ten per visitor, 140 characters and the word filter. A visitor is a random key kept in `localStorage`. The file stores only its hash, and replies never include it. Changes show at once and are undone with a short explanation if the service refuses them. Open pages look for news every 30 seconds while visible. Preview deployments use a separate file. A passphrase in `OWNER_KEY` lets the card's owner take down any message, but not rewrite it.

A plain white card marks each bauble that carries a message. So that a new tree doesn't look bare, `scene/wishes.js` hangs 40 wishes on the original baubles, spread out where neither a neighbour nor a present hides the tag. They are part of the page, are never sent to the service, say that they came with the card and stay out of the messages list. Each real message retires one. `tag` in `scene/ornaments.js` holds its measurements in bauble radii, for both the 3D tree and the still version.

## Fingers and small screens

A finger's click arrives after its `pointerup`. By then the note it opened is already under the finger, so the stage cancels that click. Otherwise the same tap closes the note again, or opens the keyboard. A white tag counts as its own target ahead of the bauble behind it, because it hangs over the next one down.

The side panels need a screen that is at least 930 by 610 pixels and clearly wider than it is tall. Anything else, including a large tablet held upright, gets the buttons along the bottom. Two fingers can pinch anywhere, so nobody gets stuck zoomed in.

A touch keyboard covers the page without resizing it, so the note moves up by whatever the keyboard hides. Phones can also take the 3D context away while the page is in the background. The still picture fills in, and the 3D tree returns as soon as the context does.

"Made by Thinnd" sits in the bottom left corner of every page. On wide screens it mirrors the Explode button. On phones it shrinks to two short lines beside the messages button. Taps pass straight through it.

## All the way round

A drag moves the visitor, not just the tree. Sideways, the forests, moon and northern lights sweep past behind it. Pulling down lifts the camera for a view over the hill, and pushing up lowers it until the sky opens. The arrow keys do the same in steps, and **R** glides back to the opening view. Left alone, the tree and the landscape turn together, once every 75 seconds. A drag stops them, and they set off again three seconds after it ends.

`scene/horizon.js` draws the landscape on its own canvas with one small shader and one batch of points. The treetops and the curtains of light are rows of numbers indexed by compass direction, so there is no picture to stretch or seam to hide. The snow is a real hill: the shader works out where each line of sight meets it. It is nearly always moving, so it is drawn at up to 1.6 pixels per CSS pixel, and fewer if the device can't keep up. With reduced motion it holds still and is drawn at full sharpness.

The light around the moon breathes. It swells for a little over two seconds and fades for three. The disc itself keeps its size and brightness. The painted sky does the same in CSS, and reduced motion turns both off.

The fir and the presents have no perspective, so that a tap always lands on what is drawn. They tip half as far as the landscape, which keeps the undersides of the presents hidden and their fronts clear of the buttons. The presents don't go around with the tree, because each one has to stay within reach. Their buttons, the star's button and the white tags all follow the tilt. A close-up levels the camera first and puts the tilt back afterwards. The moon dims when it passes behind the greeting. Big snowflakes slide one way and small ones the other, as things in front of the tree and behind it would.

Where WebGL 2 is missing, or while a phone has taken it away, `scene/night.js` paints the opening view instead and nothing behind the tree moves.

## The climbing light

The blue spiral starts dark. Once the tree is there, a spark comes out from under the branches and winds up to the star in 4.6 seconds, lighting the glass thread behind it. The fairy lights beside it wake as it passes, and frost shakes loose. The star flares when it arrives, a couple of seconds before the hint that says to start there. A softer glint makes the same trip every 11 seconds. After an explosion the thread goes dark and lights up again.

`scene/garland.js` cuts the thread off in its shader, by distance along the path, so no geometry changes while it grows. The frost is one draw call that reads the spark's position. Reduced motion shows the finished spiral, without the spark.

## Santa's flight

The fourth tap on the star, right after the shooting stars, sends Santa across the sky. He comes up from the far ridge, passes behind the star, which flares in answer, and leaves beside the moon. If the visitor has wandered off, the view swings back to the moon as he sets out. He belongs to the sky, so a drag during the flight moves him with it. The sky stops turning by itself until he has gone, or he would miss the star. The scale changes along the path, so he comes closer and then recedes. Wide screens get eight reindeer and Rudolph, and phones get four and Rudolph so that each stays readable. Taps on the star only ring until he has gone, and then the count starts again. Both trees have him.

`scene/santa.html` sculpts the reindeer and the sleigh from signed distance fields, lit to match the baubles. The page itself only loads two small sheets of pictures, `assets/reindeer.webp` (16 steps of a gallop) and `assets/santa.webp` (12 steps of a wave), and only after the first tap on the star. If they don't arrive, the shooting stars come back instead.

His light is what shows up the sky. Clouds and stars are already there but invisible, and appear where the glow reaches them. The glow runs from gold through rose to blue, because orange alone turns brown over a dark sky. It is drawn on a quarter-size canvas and stretched. The fir's rim light follows him too. Near the moon each reindeer fades in turn and comes apart as gold dust. Reduced motion shows the team at rest, fading in and out.

## Hints

Nothing on the page used to say that the star hides anything, so `hints` in `scene/card.jsx` holds three short pairs of lines: one a few seconds after the tree appears, one with the shooting stars, and one when Santa has gone. Only one line fits above the star on most screens, so the lines take turns with the name instead of sitting below it. They wait while a card is open or the tab is hidden. If Santa's pictures don't load, the last pair is left out. Bubu's lines speak to Bubu and don't mention the white tags. The star has no tooltip, which would spoil the surprise, but screen readers still get the full description.

## A note for one person

The middle present can hold a note and a photo for one person. `assets/gift.bin` is locked with AES-GCM, and its key travels only in the part of the link after `#`, which browsers keep to themselves. `scene/gift.jsx` unlocks it while the tree loads and unpacks the photo early, so the note opens complete. Only then does the present get its "open me" tag, which goes away once the note has been read. With no key or a wrong one, the present gives a wish like the other four.

## Sound

The music box in `scene/music.js` is built from oscillators. Presents and the star use five short recordings in `assets/sounds` (91 KB together), made with ElevenLabs, trimmed and filtered to remove hum. `tine` was recorded at B5 and `bell` at D#7. Changing their playback rate retunes them to notes that suit any bar of Jingle Bells. Each present has its own three notes, timed to land as its card opens. The star plays the same C major chord starting higher with each tap, and the third tap adds a cascade of chimes for the shooting stars. The fourth tap adds three more recordings, fetched after the first tap: `jingle`, `whoosh` and `hohoho`. The sleigh bells are single shakes placed on the tune's eighth notes, so they keep time with Jingle Bells when it is playing. They grow, pan across with him and fade, and the tune steps back while he speaks. If a recording doesn't load, the music box's voice plays the notes instead. Taps are heard before the music is ever started, but pausing the music silences them.

## Keeping the frame light

The evergreen uses 5,760 instances of one needle spray around a shaded core. Compact screens use 4,080 sprays with fewer needles. The 118 original baubles and the empty places between them have stable positions across screen sizes. The baubles share a sphere using [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html). Grouping the cord, caps and foliage reduces work per frame. The needles are a pure green with little blue in it, and each bauble glows faintly in its own colour, so neither turns grey against the blue night. The [drawing buffer](https://threejs.org/manual/pages/responsive.html) has a pixel budget independent of CSS size and can step down further on slower devices.

The invitation builds the landscape, geometry and shaders on detached canvases while the star game runs, in slices of about five milliseconds. It also draws every piece once so the buffers are on the GPU. After the third tap the finished canvases move into the page, and the star continues from where the invitation left it.

Reduced motion pauses automatic rotation and falling snow. The arrow keys and drag still work in 3D. Three taps on the star fade in a few stationary lights when reduced motion is enabled. When WebGL 2 is unavailable the card uses a transparent render of this same tree. That picture leaves out the white tags, which the page draws over it. The music, star, gifts and colour palette remain available.
