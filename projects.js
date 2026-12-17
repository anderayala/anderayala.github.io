/* ==========================================================================
   YOUR PORTFOLIO CONTENT — this is the only file you need to edit.

   ADD A PROJECT:    copy one { ... } block below, paste it where you want it
                     in the list, change the text, and put the image in the
                     "images" folder. The order here is the order of the panels.
   REMOVE A PROJECT: delete its { ... } block (including the comma after it).

   image:   the picture on the panel. JPG/PNG/WebP, landscape works best (about 1440 x 810 px, 16:9).
   gallery: everything shown in the project's information card, in order. Each entry is either
              "images/folder/01.jpg"                                   an image
              { video: "videos/clip.mp4", poster: "images/folder/01.jpg" }   a video file (an .mp4 in your site, or a link to one)
              { youtube: "VIDEO_ID", poster: "images/folder/01.jpg" }        a YouTube video (the ID is the part after watch?v=)
            Leave out "gallery" and the card simply shows the panel image.
   The panels crop the image to fit, so keep the subject near the centre.
   Leave a field as "" if you don't want it shown.
   ========================================================================== */

window.SITE = {
  name: "Ander Ayala",
  role: "Technical 3D Artist",
  intro: "Real-time 3D & XR in Unreal Engine and Unity, from heritage reconstructions to product visuals.",
  // The About page. Each string in "about" is a paragraph.
  about: [
    "I'm Ander, a 3D artist who builds worlds you can step into. Most of my work lives in real time: environments, " +
    "characters and interactive experiences in Unreal Engine and Unity, made for screens, VR headsets and everything in between.",

    "For the past eight years I've specialised in digital heritage: bringing places that no longer exist back to life. " +
    "A village around the year 1000, a Benedictine abbey in 1665, a castle as it stood in 1640, a 17th-century surveyor, " +
    "the coastal defences of the Great War. It's work that sits between art and research. Every wall and roof tile " +
    "starts from historical sources, and ends as something a visitor can walk through and understand at a glance.",

    "I like owning the whole road from idea to finished experience. Modelling, sculpting, texturing, lighting and " +
    "animation on the one hand; interactivity through visual scripting and optimising scenes until they run smoothly " +
    "on the hardware they're meant for on the other. I'm happy working independently, and just as happy in a team, " +
    "translating a brief from designers, developers and clients into something that actually works in production.",

    "I trained in audiovisual arts and multimedia design in Genk, and that background still shows: I care about " +
    "atmosphere, light and the story a space tells as much as about polycounts and draw calls. Outside client work " +
    "I keep experimenting with new tools, workflows and personal pieces, because this field never stands still."
  ],
  // "Projects I love" on the Contact page (leave "" to hide it).
  interests:
    "I'm drawn to projects where a place has a story to tell: lost buildings and landscapes rebuilt from archives " +
    "and excavations, museum and visitor experiences you can walk through, and immersive worlds in VR. I get just as " +
    "excited about product work: taking an object apart in 3D, rebuilding it cleanly and showing it off in a short film. " +
    "And I'm always curious about new tools and workflows that make good work faster.",
  // "How I can help" on the Contact page. Each entry is a small block (leave [] to hide the section).
  help: [
    { title: "Studios & companies",
      text: "Real-time production in Unreal Engine or Unity, as an extra pair of hands or as a lead: environments, assets, " +
            "lighting, interactivity and optimisation, delivered ready for production and running smoothly on the target hardware." },
    { title: "Museums & heritage",
      text: "Reconstructions grounded in historical sources and made for visitors: VR experiences, interactive applications, " +
            "films and stills that make the past easy to understand at a glance." },
    { title: "Brands & products",
      text: "Accurate, clean 3D models of your product with colourways, renders and short product films for web shops, " +
            "launches and social media." },
    { title: "Individuals",
      text: "Personal commissions: a model, a render or a short animation of something that matters to you, " +
            "explained in plain language from first sketch to final file." }
  ],
  // Short lists shown under the text on the About page (leave as [] to hide one).
  focus: ["Real-time environments", "VR & interactive experiences", "Digital heritage reconstruction",
          "Characters, props & assets", "Lighting & look development", "Optimisation & visual scripting"],
  tools: ["Unreal Engine", "Unity", "Blender", "ZBrush", "Substance Painter", "Marvelous Designer",
          "SpeedTree", "Gaea", "MetaHuman", "Photoshop", "DaVinci Resolve", "Premiere Pro"],
  photo: "images/about.webp",   // your portrait on the About page (leave "" to hide it)
  location: "Belgium",
  email: "anderayala29@hotmail.com",   // shown on the Contact page
  phone: "+32 472 45 10 31",           // shown on the Contact page (leave "" to hide it)
  links: [
    { label: "ArtStation", url: "https://www.artstation.com/syprus" },
    { label: "LinkedIn",   url: "https://www.linkedin.com/in/ander-ayala-b4a77b57/" }
  ]
};

window.PROJECTS = [
  {
    title: "SteelSeries Headset",
    year: "2026",
    category: "Product design · Blender, Substance Painter",
    image: "images/headset.jpg",
    gallery: [
      { video: "https://cdn.artstation.com/p/video_sources/003/612/959/7a519580bab1c8590eb1c46a34b94e41-headset-final2-comp.mp4", poster: "images/headset/02.jpg" },
      "images/headset/02.jpg",
      "images/headset/03.jpg",
      "images/headset/04.jpg",
      "images/headset/05.jpg",
      "images/headset/06.jpg",
      "images/headset/07.jpg",
      "images/headset/08.jpg"
    ],
    description: "A tribute to the headset I've spent countless working hours in. I remodelled it in Blender with clean quad topology and a simple rig for the headband, ear cups and retractable microphone, textured it in Substance Painter, and built six colourways on top of it, finished with a short product film.",
    link: "https://www.artstation.com/artwork/DYdqyo"
  },
  {
    title: "Ename 1290",
    year: "2026",
    category: "Medieval town reconstruction · Unreal Engine",
    image: "images/ename.jpg",
    gallery: [
      { youtube: "UI2JeKzPEuo", poster: "images/ename/01.jpg" },
      "images/ename/02.jpg",
      "images/ename/03.jpg",
      "images/ename/04.jpg",
      "images/ename/05.jpg",
      "images/ename/06.jpg",
      "images/ename/07.jpg",
      "images/ename/08.jpg",
      "images/ename/09.jpg",
      "images/ename/10.jpg",
      "images/ename/11.jpg",
      "images/ename/12.jpg",
      "images/ename/13.jpg",
      "images/ename/14.jpg",
      "images/ename/15.jpg",
      "images/ename/16.jpg",
      "images/ename/17.jpg",
      "images/ename/18.jpg",
      "images/ename/19.jpg",
      "images/ename/20.jpg",
      "images/ename/21.jpg",
      "images/ename/22.jpg",
      "images/ename/23.jpg",
      "images/ename/24.jpg",
      "images/ename/25.jpg"
    ],
    description: "A real-time reconstruction of the medieval town of Ename as it may have looked around 1290, built in Unreal Engine for Visual Dimension as an interactive experience for museums and guided tours. As the sole environment artist and developer, I created all of the visual content: architecture, props, materials, vegetation, landscapes, lighting and composition, with weather and day/night cycles.",
    link: "https://www.artstation.com/artwork/Ov21gy"
  },
  {
    title: "The Final Resting Place",
    year: "2026",
    category: "Environment · Blender",
    image: "images/ruin.jpg",
    gallery: [
      "images/ruin/01.jpg",
      "images/ruin/02.jpg",
      "images/ruin/03.jpg",
      "images/ruin/04.jpg",
      "images/ruin/05.jpg",
      "images/ruin/06.jpg"
    ],
    description: "A Blender study of atmosphere, lighting and environmental storytelling: nature reclaiming a forgotten structure. Volumetric light falling through the broken archway guides the eye from the gate to a lone sword in the ground.",
    link: "https://www.artstation.com/artwork/nJrEar"
  },
  {
    title: "Ashes of the Valley",
    year: "2026",
    category: "Environment & animation · Blender, Gaea",
    image: "images/dragon.jpg",
    gallery: [
      { video: "https://cdn.artstation.com/p/video_sources/003/152/797/dragon-gaea-comp.mp4", poster: "images/dragon/01.jpg" },
      "images/dragon/02.jpg",
      "images/dragon/03.jpg",
      "images/dragon/04.jpg",
      "images/dragon/05.jpg",
      "images/dragon/06.jpg",
      "images/dragon/07.jpg",
      "images/dragon/08.jpg",
      "images/dragon/09.jpg",
      "images/dragon/10.jpg",
      "images/dragon/11.jpg",
      "images/dragon/12.jpg",
      "images/dragon/13.jpg",
      "images/dragon/14.jpg"
    ],
    description: "An exploration of Gaea's terrain workflow: generating and shaping mountain ranges and refining their scale, colour and atmospheric depth. A kitbashed village sets the scene, brought to life with a rigged, flying dragon and fire simulations in Blender.",
    link: "https://www.artstation.com/artwork/y4gPr8"
  },
  {
    title: "The Default State",
    year: "2026",
    category: "Environment & lighting · Blender",
    image: "images/cube.jpg",
    gallery: [
      { video: "https://cdn.artstation.com/p/video_sources/003/117/278/the-cube-video2.mp4", poster: "images/cube/01.jpg" },
      "images/cube/02.jpg",
      "images/cube/03.jpg",
      "images/cube/04.jpg",
      "images/cube/05.jpg",
      "images/cube/06.jpg"
    ],
    description: "A scene built around the cube, the first primitive of every 3D project and the starting point before any transformation. Modelled in Blender with clean geometry and controlled scale, with restrained smoke simulations and cinematic lighting.",
    link: "https://www.artstation.com/artwork/XJK0dY"
  },
  {
    title: "Cyber Beetle RX-75",
    year: "2026",
    category: "Vehicle · Blender",
    image: "images/beetle.jpg",
    gallery: [
      "images/beetle/01.jpg",
      { video: "https://cdn.artstation.com/p/video_sources/003/093/395/video-beetle.mp4", poster: "images/beetle/01.jpg" },
      "images/beetle/03.jpg",
      "images/beetle/04.jpg",
      "images/beetle/05.jpg",
      "images/beetle/06.jpg",
      "images/beetle/07.jpg",
      "images/beetle/08.jpg",
      "images/beetle/09.jpg",
      "images/beetle/10.jpg"
    ],
    description: "A personal tribute to the Volkswagen Beetle, reimagined through a cyberpunk lens. The 75 marks Volkswagen's 75th anniversary. Started in 2024 and finished after other projects took priority.",
    link: "https://www.artstation.com/artwork/dy1XBX"
  },
  {
    title: "Stone Windmill",
    year: "2024",
    category: "Heritage reconstruction · Blender, Unity",
    image: "images/windmill.jpg",
    gallery: [
      "images/windmill/01.jpg",
      "images/windmill/02.jpg",
      "images/windmill/03.jpg",
      "images/windmill/04.jpg",
      "images/windmill/05.jpg",
      "images/windmill/06.jpg",
      "images/windmill/07.jpg",
      "images/windmill/08.jpg",
      "images/windmill/09.jpg",
      "images/windmill/10.jpg",
      "images/windmill/11.jpg",
      "images/windmill/12.jpg",
      "images/windmill/13.jpg",
      { video: "https://cdn.artstation.com/p/video_sources/001/985/269/video-windmill.mp4", poster: "images/windmill/01.jpg" }
    ],
    description: "A 3D recreation of a broken-down stone windmill, first made for a short video showing it restored. The model was later used in the TwinIt project and on a website with panoramic images, so anyone can explore it inside and out.",
    link: "https://www.artstation.com/artwork/lDBzza"
  },
  {
    title: "Rex",
    year: "2024",
    category: "Cinematic · Unreal Engine 5, Blender",
    image: "images/rex.jpg",
    gallery: [
      "images/rex/01.jpg",
      "images/rex/02.jpg",
      "images/rex/03.jpg",
      "images/rex/04.jpg",
      "images/rex/05.jpg",
      "images/rex/06.jpg",
      "images/rex/07.jpg",
      { video: "https://cdn.artstation.com/p/video_sources/001/985/043/rex-comp.mp4", poster: "images/rex/08.jpg" }
    ],
    description: "A short film made while learning UE5's PCG framework and Sequencer. The environment is Epic's Electric Dreams demo, not my own; I rigged and animated a dinosaur in Blender, brought it into Unreal and focused on cinematic camera work.",
    link: "https://www.artstation.com/artwork/QX1WyL"
  },
  {
    title: "Jan Bale – Ename",
    year: "2024",
    category: "Character · Unreal Engine, MetaHuman",
    image: "images/janbale.jpg",
    gallery: [
      { video: "https://cdn.artstation.com/p/video_sources/001/984/899/jan-bale-swan3-uplox-comp.mp4", poster: "images/janbale/04.jpg" },
      { video: "https://cdn.artstation.com/p/video_sources/001/984/859/jan-bale-drink-scene14-comp.mp4", poster: "images/janbale/04.jpg" },
      { youtube: "6LayIiVIN1Y", poster: "images/janbale/03.jpg" },
      "images/janbale/04.jpg",
      "images/janbale/05.jpg",
      "images/janbale/06.jpg",
      "images/janbale/07.jpg",
      "images/janbale/08.jpg",
      "images/janbale/09.jpg"
    ],
    description: "Bringing a historical character to life, starting from a MetaHuman. I learned new techniques in animation, motion capture, clothing and hair. The third environment is the Swan pub, part of a historical recreation of Ename.",
    link: "https://www.artstation.com/artwork/Ry8D6m"
  },
  {
    title: "Orion Space Station",
    year: "2023",
    category: "Personal project · Blender",
    image: "images/orion.jpg",
    gallery: [
      "images/orion/01.jpg",
      { video: "https://cdn.artstation.com/p/video_sources/001/281/935/space-station-video1.mp4", poster: "images/orion/02.jpg" }
    ],
    description: "A personal project rendered in Blender, with additional effects and visuals in Premiere Pro for the video version.",
    link: "https://www.artstation.com/artwork/n0JboK"
  }
];
