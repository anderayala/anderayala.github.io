# Your portfolio website

The folder contains:

- `index.html`: the website itself. You don't need to edit it.
- `projects.js`: **your content**: name, about text, links and the list of projects.
- `images/`: one image per project.

## Add, remove or reorder projects

1. Put the image in the `images` folder. Landscape works best (about 1600 × 1000 px, JPG under ~500 KB keeps the site fast). Use simple file names with no spaces, e.g. `fort-lillo.jpg`.
2. Open `projects.js` in any text editor (Notepad works, VS Code is nicer).
3. To add a project, copy a whole `{ ... },` block and change its text and `image:` path.
   To remove one, delete its block. Panels follow the order of the list.
4. Leave a field as `""` to hide it (for example `year: ""`).

The cards repeat automatically around the ring when you have only a few projects, so the circle is always full.

Also fill in `email` and your LinkedIn URL at the top of `projects.js`. Your email shows on the Contact page.

## Put it online for free (GitHub Pages)

You need a free GitHub account. There's no software to install.

1. Sign up at github.com. Your username becomes your address, e.g. `syprus` → `https://syprus.github.io`.
2. Click **+ → New repository**. Name it exactly `yourusername.github.io` and set it to **Public**. Then click **Create repository**.
3. On the next page, click **uploading an existing file**. Drag in `index.html`, `projects.js` and the `images` folder, then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, and click **Save**.
5. After a minute or two your site is live at `https://yourusername.github.io`.

### Updating later (all in the browser)

- **New image:** open the `images` folder on GitHub → **Add file → Upload files** → commit.
- **Edit text or the project list:** click `projects.js` → pencil icon (Edit) → make the change → **Commit changes**.
- The live site updates by itself within a minute or two. If you don't see the change, press Ctrl+F5 to refresh.

### Optional: your own domain

If you buy a domain later (e.g. `anderayala.be`, about €10 a year), add it under **Settings → Pages → Custom domain**. HTTPS is free.

## Previewing on your own computer

Browsers block 3D textures when you open `index.html` straight from a folder, so the panels show title cards instead of your images. To preview with your images, either upload to GitHub and check there, or use the "Live Server" extension in VS Code.

## Tweaking the motion

Near the top of the script in `index.html`:

- `AUTO_SPEED`: how fast the panels drift on their own
- `IDLE_MS`: how long to wait after the last scroll before drifting (2500 = 2.5 s)
- `SCROLL_POWER`: how far one scroll tick turns the ring
- `SMOOTHING`: how softly the motion settles (higher = softer)
- `STEP_OUT` and `FOCUS_GROW`: how far the centre card steps out of the ring and how much it grows
- `HOVER_GROW` and `HOVER_LIFT`: how much a card grows and rises under the mouse. Above 0.12 it may touch its neighbours.
- `BLOOM_STRENGTH`, `BLOOM_RADIUS`, `BLOOM_THRESHOLD`: the glow on the metal edges. `BLOOM_PHONE` is the strength on phones. Set them to 0 to turn the glow off.
- `PANEL_SOFT`: 0 (now) gives each image solid, clean edges. Above 0, each image instead dissolves into the darkness at its edges, irregular like the edge of a cloud and slowly breathing (e.g. 0.09; larger = dreamier).
- `PANEL_CLOUD`, `PANEL_CLOUD_SIZE`: a dark, soft cloud behind every image, billowing out past its edges, with slow drifting puffs and a faint silver lining when the vortex's lights pass. `PANEL_CLOUD` is how dense it is (0 = no cloud; it thins towards the back of the ring), `PANEL_CLOUD_SIZE` how far it billows out around the image.
- `PANEL_LIGHT`, `PANEL_GLASS`, `PANEL_DEPTH`: how the panels sit in the scene. The vortex's drifting lights light the panels' smoked-glass frames (`PANEL_LIGHT`) and glint as soft reflections gliding over each image's glass surface (`PANEL_GLASS`); panels further back take on the scene's cool navy (`PANEL_DEPTH`). 0 turns each off; the front card always keeps its true colours.
- `FISH`, `FISH_SCHOOLS`, `FISH_PER_SCHOOL`, `FISH_EVERY`, `FISH_SIZE`, `FISH_ALPHA`: now and then a single fish, a pair or a small school sweeps in from out of view, curve around the vortex with its flow (swept along when you scroll) and swim off again, each fish following the one ahead so the school stretches and bends like a real school. Like the shark they're never drawn directly: their shapes form as faint, slightly lighter wisps in the background smoke, softly blurred, visible without needing a light. `FISH_ALPHA` is how visible they are (lower = more subtle), `FISH_SCHOOLS` how many groups can be around at once, `FISH_PER_SCHOOL` the most fish in a school, `FISH_EVERY` the wait between visits (seconds), `FISH_SIZE` their size. `FISH = false` turns them off.
- `SMOKE_WALL`, `SHARK`, `SHARK_FIRST`, `SHARK_EVERY`, `SHARK_SPEED`, `SHARK_GLOW`, `SHARK_CLOSE`: far behind the ring there's a barely visible wall of dark smoke in two layers (a thin veil in front, a deeper backdrop behind) that slide at different speeds as the ring turns and the mouse moves, for a parallax effect (`SMOKE_WALL` = how visible, 0 = none). Now and then a shark swims behind the veil. It is never drawn directly: its shape only darkens the smoke very slightly where a faint light behind it glows, with edges blurred and eaten away by the billowing smoke, like a creature formed out of the clouds. `SHARK_FIRST` is the wait before its first appearance and `SHARK_EVERY` between later ones (seconds, random between the two numbers); `SHARK_GLOW` how bright its light is; `SHARK_CLOSE` (0 now) the chance of a closer pass beneath the ring. `SHARK = false` turns it off.
- `VORTEX` (true/false): the vortex through the middle of the ring, lit by a glowing core just above the ring: dark glassy fluid that catches the light on its edges, and dark smoky bubbles (mostly silhouettes with a cool blue-teal-violet sheen, crisp highlights and a subtle wobble, emerging only where the lights catch them) that blur like a lens when nearer or further than the ring. `VORTEX_COLORS` are its three blues (deep, mid, light), `VORTEX_ACCENT` the odd gold bead, `VORTEX_GLOW` how strongly the fluid shows, `VORTEX_SPEED` how fast it swirls, `VORTEX_BEADS` how many beads (0 = none).
- `VORTEX_LIGHTS`, `VORTEX_LIGHT_LOOP`: the glowing lights that drift slowly down through the vortex, spiralling with the beads and starting again at the top once they leave the screen. They're spaced evenly so the top and bottom are never unlit. `VORTEX_LIGHTS` lists their sizes (e.g. `[1.0, 0.55]`; add or remove numbers for more or fewer lights), `VORTEX_LIGHT_LOOP` how many seconds one trip takes (lower = faster).
- `VORTEX_REACT`, `VORTEX_REACT_MAX`: scrolling or dragging the panels stirs the vortex: the bubbles swirl faster in the direction you scroll and fall faster, and the fluid swirls along, easing back to calm when you stop. `VORTEX_REACT` is how strongly it reacts (0 = not at all), `VORTEX_REACT_MAX` the most it can speed up.
- `POP_TIME`: how long a clicked card pops before the project opens
- `LAYOUTS`: ring size and camera position, with `wide` for computer screens and `tall` for phones
- In `LAYOUTS`, `spacing`, `min`, `lean` and `margin` control how the cards are fanned, separately for computers (`wide`) and phones (`tall`). These were tuned so the cards never touch. Change them only a little at a time, and check the result.


## Phones and tablets
On phones and tablets the site switches to a lighter version automatically (`LITE` at the top of `index.html`): a slightly lower render resolution, simpler cloud and fluid shaders, one fluid layer instead of three, fewer bubbles, and no clouds or glass glints on the cards at the back of the ring. The cards also drift downwards there.


## The About page
Edit it in `projects.js` under `window.SITE`: `about` is a list of paragraphs (each string is one paragraph), `focus` the "What I do" tags and `tools` the tool tags. Leave `focus` or `tools` as `[]` to hide that list. `photo` is your round portrait (`images/about.webp`); to change it, put a square picture in `images` and point `photo` at it (it's shown as a circle), or set it to "" to hide it.
