# The tree under the gift star

The five points of the gift star reappear at the top of the fir. A luminous full moon, distant ridges and a band of northern lights frame the tree. The blue spiral and the silver lights pick up the sky colours. The story and the tree share one page, and the story keeps its personal greeting and wishes. A link with someone's name goes straight to the tree.

## Ideas behind the scene

| Reference | Observation | Choice for this tree |
| --- | --- | --- |
| [Until Dawn](https://raphaelameaume.com/work/until-dawn) | Procedural geometry gives the forest variety while distant trees use simpler representations. | Build the near fir from curved sprays with a repeatable random seed. Paint the moonlit landscape once per resize. |
| [Merry Wish](https://discourse.threejs.org/t/merry-wish-interactive-3d-christmas-wish-tree-3d-musical-holiday-cards-in-the-browser/98404) | A touch-controlled tree carries messages in ornaments. | Let the tree turn under a finger while the five parcels stay still and easy to tap. Each opens a wish. |
| [Elevate North](https://elevatenorth.studio/christmas-tree/) | Visitors hang baubles with short notes on a shared tree. | Offer a palette of twelve colours. Light up the fir when someone places a bauble. On the public tree, move in on a bauble to write a note that stays in that browser. |
| [Interactive particle tree](https://github.com/HairuFan/interactive-xmas-tree) | Particles and hand gestures animate a luminous tree. | Reserve particles for snow, sparkles and fairy lights. Use touch, mouse and keyboard so the card needs no camera access. |
| [DecoMyTree3D](https://dev.to/mphyt101_d5ead108cad638b6/i-built-a-free-3d-christmas-tree-you-can-decorate-with-friends-no-login-pure-threejs-22n5) | Turning a decorated tree reveals ornaments from every angle. | Distribute baubles around the whole circumference, with reflections that change as the tree turns. |

## Bauble notes

Only the public tree (`?to=Name`) has notes. Bubu's tree never reads or writes them, and `createStage` gets no `tapped` handler there, so a tap on a bauble still just sparkles.

Tapping a bauble, or hanging one, turns it to face the visitor and narrows the orthographic camera around it. The magnification grows exponentially so the approach feels even. The close-up borrows the padded full-screen buffer that the explosion uses. The note is a real dialog that hangs from the bauble on a thread, or beside it on short screens. Every way of closing it keeps the words, and clearing them removes the tag. Notes sit in `localStorage` and never enter the link or the network. Reduced motion cuts straight to the close-up, and the still tree shows a drawn bauble instead.

## Keeping the frame light

The evergreen uses 5,760 instances of one needle spray around a shaded core. Compact screens use 4,080 sprays with fewer needles. The 118 original baubles and the empty places between them have stable positions across screen sizes. The baubles share a sphere using [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html). Grouping the cord, caps and foliage reduces work per frame. The [drawing buffer](https://threejs.org/manual/pages/responsive.html) has a pixel budget independent of CSS size and can step down further on slower devices.

The invitation builds the landscape, geometry and shaders on detached canvases while the star game runs, in slices of about five milliseconds. It also draws every piece once so the buffers are on the GPU. After the third tap the finished canvases move into the page, and the star continues from where the invitation left it.

Reduced motion pauses automatic rotation and falling snow. The arrow keys and drag still work in 3D. Three taps on the star fade in a few stationary lights when reduced motion is enabled. When WebGL 2 is unavailable the card uses a transparent render of this same tree. The music, star, gifts and colour palette remain available.
