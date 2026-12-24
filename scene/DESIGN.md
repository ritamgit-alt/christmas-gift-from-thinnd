# The tree under the gift star

The five points of the gift star reappear at the top of the fir. A luminous full moon, distant ridges and a band of northern lights frame the tree. The blue spiral and the silver lights pick up the sky colours. Following the invitation keeps the personal greeting and wishes. The public route goes straight to the tree.

## Ideas behind the scene

| Reference | Observation | Choice for this tree |
| --- | --- | --- |
| [Until Dawn](https://raphaelameaume.com/work/until-dawn) | Procedural geometry gives the forest variety while distant trees use simpler representations. | Build the near fir from curved sprays with a repeatable random seed. Paint the moonlit landscape once per resize. |
| [Merry Wish](https://discourse.threejs.org/t/merry-wish-interactive-3d-christmas-wish-tree-3d-musical-holiday-cards-in-the-browser/98404) | A touch-controlled tree carries messages in ornaments. | Let the tree turn under a finger while the five parcels stay still and easy to tap. Each opens a wish. |
| [Elevate North](https://elevatenorth.studio/christmas-tree/) | Visitors hang baubles with short notes on a shared tree. | Offer a palette of twelve colours, a burst effect and individually tagged messages. Keep notes local until someone copies a link. |
| [Interactive particle tree](https://github.com/HairuFan/interactive-xmas-tree) | Particles and hand gestures animate a luminous tree. | Reserve particles for snow, sparkles and fairy lights. Use touch, mouse and keyboard so the card needs no camera access. |
| [DecoMyTree3D](https://dev.to/mphyt101_d5ead108cad638b6/i-built-a-free-3d-christmas-tree-you-can-decorate-with-friends-no-login-pure-threejs-22n5) | Turning a decorated tree reveals ornaments from every angle. | Distribute baubles around the whole circumference, with reflections that change as the tree turns. |

## Keeping the frame light

The evergreen uses 5,760 instances of one needle spray around a shaded core. Compact screens use 4,080 sprays with fewer needles. The 118 baubles have stable placement across screen sizes, so a link opens the same note on a phone or desktop. The baubles share a sphere using [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html). Grouping the cord, caps and foliage reduces work per frame. The [drawing buffer](https://threejs.org/manual/pages/responsive.html) has a pixel budget independent of CSS size and can step down further on slower devices.

Reduced motion pauses automatic rotation and falling snow. The arrow keys and drag still work in 3D. A white tag can hold a note. Tap it to write one or open the saved message. When WebGL 2 is unavailable the card uses a transparent render of this same tree. The music, star, gifts and personalized notes remain available.
