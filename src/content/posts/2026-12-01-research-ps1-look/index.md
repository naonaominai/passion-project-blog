---
title: "Research: the PS1 look and horror"
date: 2026-12-01
phase: explore
category: research
outcomes: [OLR05-I-1]
tags: [research, ps1, horror]
summary: "Where the PS1 look comes from (hardware limitations) and why it works so well for horror."
draft: false
---

### [Why PlayStation graphics wobble, flicker and twitch](https://hackaday.com/2026/02/06/why-playstation-graphics-wobble-flicker-and-twitch/) (Hackaday)

- The article is based on a German-language video by LorD of Nerds
- The gist
  - The PS1 and the Nintendo 64 each had their own look
  - On the N64 that came mainly from a small texture memory → textures got stretched and blurry
  - On the PS1, developers had to use tricks to make 3D look as correct as possible
- Key points
  - **No real 3D chip**
    - The PS1's graphics chip could only draw flat 2D shapes and sprites on screen
    - Converting the 3D world into 2D shapes on screen had to be done by the main processor (with a helper chip)
    - There was no z-buffer
      - = a kind of memory that tracks, per pixel, how far something is from the camera
      - Developers had to draw what's far away first, then draw what's close on top
      - Sometimes that flipped
  - **Whole numbers only**
    - The GTE calculated with whole numbers instead of decimals
      - = the helper chip in the PS1 that did the 3D maths (where does each vertex land on screen?)
      - When the model or camera moves, vertices jump jerkily from pixel to pixel instead of moving smoothly → wobble / jitter
      - → That's why fixed camera angles were used to hide those errors
        - e.g. Resident Evil
  - **Affine texture mapping**
    - Modern computers account for things getting smaller the further away they are
    - The PS1 didn't ("affine" = without perspective correction)
      - It stretched a texture across e.g. a triangle
      - Lines bend and seem to swim and shift as you move
    - More polygons helped, but cost performance
  - **No mipmapping**
    - Caused flickering during camera moves
    - = making a smaller version of every texture
      - Objects further away → smaller version
    - The PS1 didn't have it → it used the large, detailed texture → details have to fit on a few pixels → with every move it picks a different pixel from the texture → flicker
  - **Nearest-neighbour sampling**
    - The N64 blended texture pixels smoothly, the PS1 didn't → edges shimmer and seem to change shape and colour
    - When you enlarge a small texture, the computer has to decide what the pixels in between look like
      - The N64 blended colours into each other → soft, blurry
      - The PS1 took the nearest pixel → sharp, blocky pixels
    - In Blender
      - "Closest" in the Image Texture node instead of "Linear"

### [How to make PS1 graphics](https://pikuma.com/blog/how-to-make-ps1-graphics) (Pikuma)

- The article links every visual quirk of the aesthetic to specific hardware and/or design limitations
- Symptoms and causes
  - **Jittering vertices**
    - Maths is done in whole numbers without subpixel precision, so vertices snap to the pixel grid and jump between frames
    - Vertex = a corner point of a 3D model
    - Subpixel precision = a point can sit between two pixels
    - The PS1 couldn't do that → every point has to land on a whole pixel (100 or 101)
    - Not all points jump at the same time → the model seems to tremble
    - In Blender
      - Vertex snapping
      - Vertex jitter
  - **Polygons that appear and disappear**
    - The PS1 calculates only one average depth per polygon, which causes "popping" when polygons overlap
  - **Gaps between polygons**
    - Large polygons close to the camera get subdivided
    - Rounding errors can open small cracks there
  - **Dithering**
    - The GPU automatically mixes colour patterns to simulate more shades
  - **No mipmapping**
    - Wipeout solved this itself by putting several texture resolutions on the disc

### [The resurgence of the lo-fi 3D style of the PS1 era](https://www.gamesradar.com/exploring-the-resurgence-of-the-low-fi-3d-visual-style-of-the-ps1-era/) (GamesRadar)

- Popularity
  - Pixel art and 16-bit games have gone mainstream
  - The low-poly PS1 look has stayed niche
    - Mostly on indie platforms like itch.io
- The author thinks the style has a lot of creative potential and artistic value
  - Especially for horror and atmosphere
- Why do developers choose this style?
  - **Nostalgia:** people who grew up with the PlayStation are now old enough to make games themselves
  - **Practical:** small dev teams can build worlds with it without photorealistic assets
  - **Artistic:** the style has something impressionistic about it: the rough polygons and low resolution suggest shapes
- Why does it work for horror?
  - Warped textures, jagged edges and vertex snapping → a feeling that the world is unstable
  - Fog and darkness hide what's ahead, and your imagination fills the gaps, often with something scarier than the maker could have shown
  - Comparable to grainy film, VHS and TV static → imperfect technologies that suggest a hidden reality

### [PlayStation-era graphics in indie horror](https://gamerant.com/playstation-era-graphics-indie-horror-games-limitations-uncanny-unsettling-quality/) (Game Rant)

- Console limitations + artistic choices
- Limited hardware
  - Couldn't process many polygons per frame
  - Textures couldn't be larger than 256×256 pixels
  - Couldn't handle edges or vertices that didn't fit perfectly on the pixel grid → they got snapped to the grid → "wobbly" polygons
- Rendering depth, because of a weak processor
  - Couldn't draw many polygons → at the cost of framerate
  - Warped textures
  - "Popping"
  - Wobbly texture mapping
  - e.g. the Silent Hill fog
- Modern interpretation
  - Most use 32-bit-style graphics → detailed enough that players understand what's happening, but vague and grainy enough to leave room for their imagination to fill in the gaps
  - Uncertainty adds to the unsettling effect

### [Silent Hill 2 players are modding away the fog](https://www.pcgamer.com/games/horror/silent-hill-2-players-are-modding-away-the-fog-and-freeing-the-camera-to-discover-hidden-detail-in-the-remake/) (PC Gamer)

- The Silent Hill fog came from a hardware limitation
  - The short draw distance of the original PlayStation, combined with a love for Stephen King's *The Mist*
  - Because of it, you heard monsters before you saw them
