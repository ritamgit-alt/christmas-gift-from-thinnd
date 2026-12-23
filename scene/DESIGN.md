# The tree under the gift star

The five points of the gift star reappear at the top of the fir. The same crescent moon, village houses, lights and pawprints place the tree in the valley from the opening scene, later in the evening. Following the invitation keeps the personal greeting and wishes. The public route goes straight to the tree.

## Ideas behind the scene

| Reference | Observation | Choice for this tree |
| --- | --- | --- |
| [Until Dawn](https://raphaelameaume.com/work/until-dawn) | Procedural geometry gives the forest variety while distant trees use simpler representations. | Build the near fir from curved sprays with a repeatable random seed. Paint the distant village once per resize. |
| [Merry Wish](https://discourse.threejs.org/t/merry-wish-interactive-3d-christmas-wish-tree-3d-musical-holiday-cards-in-the-browser/98404) | A touch-controlled tree carries messages in ornaments. | Let the tree turn under a finger while the five parcels stay still and easy to tap. Each opens a wish. |
| [Elevate North](https://discourse.threejs.org/t/3d-interactive-christmas-tree-add-a-bouble-and-leave-a-message/98273) | Visitors hang baubles with short notes on a shared tree. | Keep the notes local to the card, with separate sets for the public and story routes. |
| [Interactive particle tree](https://github.com/HairuFan/interactive-xmas-tree) | Particles and hand gestures animate a luminous tree. | Reserve particles for snow, sparkles and fairy lights. Use touch, mouse and keyboard so the card needs no camera access. |
| [DecoMyTree3D](https://dev.to/mphyt101_d5ead108cad638b6/i-built-a-free-3d-christmas-tree-you-can-decorate-with-friends-no-login-pure-threejs-22n5) | Turning a decorated tree reveals ornaments from every angle. | Distribute baubles and bows around the whole circumference, with reflections that change as the tree turns. |

## Keeping the frame light

The evergreen uses a single vertex-colored mesh. The baubles share a sphere using [Three.js instancing](https://threejs.org/docs/pages/InstancedMesh.html). Grouping the cord, caps and foliage reduces work per frame. The [drawing buffer](https://threejs.org/manual/pages/responsive.html) has a pixel budget independent of CSS size and can step down further on slower devices.

Reduced motion pauses automatic rotation and falling snow. The arrow keys and drag still work. When WebGL 2 is unavailable the card uses a transparent render of this same tree. The music, star, gifts and personalized notes remain available.
