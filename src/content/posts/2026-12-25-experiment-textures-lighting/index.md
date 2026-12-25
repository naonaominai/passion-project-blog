---
title: "Experiment: photo textures and lighting for a PS1 look"
date: 2026-12-25
phase: explore
category: making
outcomes: [OLR03-I-1, OLR03-I-2, OLR05-I-1, OLR10-I-1]
tags: [blender, ps1, texturing, lighting, experiment, eevee]
summary: "Testing Closest vs. Linear on a downscaled photo texture, and Workbench Flat vs. Eevee lighting, to find the base settings for my trailer."
draft: false
---

While following the [low-poly tutorials](/passion-project-blog/blog/2026-12-25-low-poly-tutorials/), two of the settings didn't sit right with the style I want for my trailer: **Closest** texture interpolation (made for pixel art, while I want photo textures) and **Flat** lighting (all light painted into the texture). So I tested both.

## Experiment 1: photo textures

### Setup

- A brick texture from [Poly Haven](https://polyhaven.com/textures) (only the colour map)
- Scaled down in Photoshop with **Bicubic (smoother gradients)**
- Four planes side by side, each with its own material:
  1. Full resolution, Closest
  2. 128 × 128, **Linear**
  3. 128 × 128, **Closest**
  4. 128 × 128 with only **16 colours** (Indexed Color, no dither), Closest
- Rendered with the same settings at 640 × 480

![Four brick walls side by side: full resolution, 128 px Linear, 128 px Closest, 128 px with 16 colours](texture-overview.png)

### Results

![Close-up: full resolution (left) vs. 128 px Linear (right)](texture-full-vs-linear.png)

- **Full resolution**
  - Sharp, clean, lots of small details (light mortar lines, little stains)
  - Looks like a modern game: too clean and detailed for a PS1 look
- **128 px Linear**
  - Blurry and smudgy, like it's out of focus
  - That's the N64 look, not the PS1 look

![Close-up: 128 px Closest (left) vs. 128 px with 16 colours (right)](texture-closest-vs-colors.png)

- **128 px Closest**
  - You can see the pixels, but the bricks are still clearly readable
  - This feels the most like a PS1 texture: a photo, but crunchy
- **128 px, 16 colours**
  - Hardly any difference with the normal 128 px version at this size, even with only 16 colours
  - The colours are just a bit flatter, with slightly less variation between the bricks

### Conclusion

- **128 px + Closest** is the base for my textures
  - The low resolution makes the look, Closest keeps it crunchy instead of blurry
- I should try **16 colours** on a few other textures to see the difference.

## Experiment 2: lighting

### Setup

- A simple room corner
  - Brick texture on the walls and floor, a wood texture on the crate (both 128 px, Closest)
- Four versions:
  1. **Workbench**, Flat lighting (the tutorial settings)
  2. **Eevee**, realistic: a warm point light, default settings
  3. **Eevee PS1-style without shadows**: Roughness 1, no specular, Filter Size 0, Standard view transform, light shadows off
  4. **Eevee PS1-style with shadows**: the same, with shadows on

### Results

![Workbench Flat: the room and crate evenly lit, no shadows](light-a-workbench.png)

- **Workbench Flat**
  - Everything is lit evenly, no shadows, no depth
  - The crate looks washed out and seems to float
  - No mood at all: it looks more like a texture preview than a scene from a horror game

![Eevee with realistic lighting: dark room, warm light from the top right, soft shadow under the crate](light-b-eevee.png)

- **Eevee realistic**
  - Right away much more atmosphere: a dark room, with warm light coming from one side
  - The shadow under the crate makes it actually stand on the floor
  - Looks good, but too modern for a PS1-style

![Eevee PS1-style without shadows: the light falls over the walls and floor, but the crate casts no shadow](light-c-ps1-no-shadow.png)

- **Eevee PS1-style without shadows**
  - This one feels the most like an actual PS1 game
  - The light still gives a gradient over the walls and floor, so there's mood, but it stays simple and a bit "wrong"
  - The crate doesn't cast a shadow, so it looks slightly pasted onto the floor
    - With one crate that's fine, but I'm not sure how it holds up in a bigger scene with lots of objects

![Eevee PS1-style with shadows: the crate casts a shadow on the floor](light-d-ps1-shadow.png)

- **Eevee PS1-style with shadows**
  - The crate stands on the floor again, and the dark corners feel creepier
  - But it's close to the realistic Eevee version: the soft shadow makes it look more modern

### Conclusion

- **Eevee instead of Workbench**: real lighting immediately gives the mood I want, and I don't have to paint any light into my textures
- **Shadows or no shadows: still in doubt**
  - No shadows feels more PS1, but could look wrong in a bigger scene
  - Shadows ground the objects, but look more modern

## My base setup for now

| | Setting |
|---|---|
| Textures | Photo textures, downscaled to 128 px with Bicubic, **Closest** |
| Render engine | **Eevee** |
| Materials | Roughness 1, Specular IOR Level 0 |
| Lights | Warm light, shadows **still to decide** |
| Film | Filter Size 0 |
| Colour management | Standard |
| Output | 640 × 480, dither 0 |