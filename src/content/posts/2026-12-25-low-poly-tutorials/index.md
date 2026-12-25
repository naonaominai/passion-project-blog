---
title: "Tutorials: low-poly modelling in Blender"
date: 2026-12-24
phase: explore
category: research
outcomes: [OLR03-I-1, OLR05-I-1, OLR07-I-2]
tags: [blender, low-poly, tutorial, ps1, texturing, rendering]
summary: "Following Illusion Of Mana's low-poly Blender tutorials to make a ramen cup: UV mapping a pixel texture, live texturing and render settings for a chunky retro look."
draft: false
---

To learn low-poly modelling, I followed the [Low Poly Tutorials](https://www.youtube.com/playlist?list=PLHx2VOHG43SrHKXAc1M3kEcwbhXpJChv7) playlist by **Illusion Of Mana**. In the series you make a cup of instant ramen with a lid and chopsticks, textured with a single pixel-art texture. I followed the first four videos and skipped the character modelling ones for now.

1. [Tutorial 1 - Modeling](https://www.youtube.com/watch?v=J7wvo6CKhL0)
2. [Tutorial 2 - UV and Texture Mapping](https://www.youtube.com/watch?v=ijiuszIJ1VA)
3. [Tutorial 3 - Pribambase Live Texture Drawing](https://www.youtube.com/watch?v=6ikqAwPJ8nQ)
4. [Tutorial 4 - Rendering](https://www.youtube.com/watch?v=rS8N0_UWJac)

![My ramen cup in Blender's UV Editing workspace: the texture with all the UV islands on the left, the cup, lid and chopsticks on the right](ramen-uv-editing.png)

## Modelling

- The cup, lid and chopsticks are built from simple shapes (cylinders and cubes) with very few faces
  - Low poly = you only use as many polygons as you need to read the shape
  - The detail doesn't come from the geometry but from the **texture** painted on top
  - That's exactly how PS1 games worked: the console could only draw a limited number of polygons per frame, so the texture had to do the heavy lifting

## UV and texture mapping

### Adding a material

- Open the **UV Editing** workspace
  - On the left you see the texture (2D), on the right the model (3D), so you can see straight away which part of the texture lands on which face
- Create a new material and give it a name like `Ramen_MAT`
  - `_MAT` so you know straight away it's a material
  - The first part is the name of the object it belongs to
  - Why bother? In a bigger scene you quickly end up with dozens of meshes, materials and textures that all have the same name (`Cube.003`, `Material.001`...). A naming convention keeps things findable.
- Click the little dot next to **Base Color** → **Image Texture** → load your texture
- Change the interpolation from **Linear** to **Closest**
  - Linear blends neighbouring pixels into each other when the texture is enlarged → a soft, blurry texture
  - Closest takes the nearest pixel → sharp, blocky pixels
  - This is the same nearest-neighbour sampling the PS1 used (see my [research on the PS1 look](/passion-project-blog/blog/2026-12-01-research-ps1-look/))
- Give every part of the object the same material: `Ramen_MAT`
  - So the cup, lid and chopsticks all share **one texture** (a texture atlas)
  - That's how it was done in the PS1 era too: texture memory was tiny, so as much as possible was packed into one image
  - It also keeps things simple: one material and one image to manage.

### Unwrapping

- Select everything and press **Tab** to go into edit mode → you now see all the UV parts on the texture
  - Then it's just a matter of selecting faces and fiddling with them until they sit on the right part of the texture
- Handy: **UV → Project from View**
  - It unwraps the selected faces exactly as you see them from where you're looking in the viewport
  - Great for flat faces you can look at straight on: what you see is what you get on the texture
  - Less good for round or angled shapes, because faces that are at an angle to the view get squashed
- Tip for the ramen lid: let the front and back take up **different parts** of the texture
  - A plane only has one face, so the top and bottom always show the same part of the texture
  - **Modifiers → Solidify** → adjust the thickness as needed → **Apply** → unwrap
  - Solidify gives the plane thickness, so it gets a separate top and bottom face (plus the edges).
  - You have to **apply** the modifier first, so it becomes a real mesh.

## Live texturing with Pribambase

- [Pribambase](https://github.com/lampysprites/pribambase) is a plugin that links Blender to **Aseprite**, so you can draw on the texture in Aseprite and see it update live on the model in Blender
  - That's really useful for pixel textures: you see straight away how a pixel looks on the 3D model, instead of saving, reloading and checking every time
- The plugin itself is free, but Aseprite costs money, so sadly I didn't try this one

## Rendering

The settings below give that chunky, retro low-poly look. Most of them come down to one thing: switching off everything that makes a modern render smooth and realistic.

### Render properties

- **Render engine: Workbench**
  - Workbench is the engine Blender uses for the viewport. It doesn't calculate light bouncing around like Eevee or Cycles
  - That makes it super fast and gives a simple, flat look that's much closer to how old hardware drew things
- **Sampling → Render & Viewport: No Anti-Aliasing**
  - Anti-aliasing smooths the jagged edges of polygons
  - Turning it off keeps hard, pixelated edges, just like on the PS1 (which had no anti-aliasing)
- **Lighting: Flat**
  - No shading at all: every face shows the texture colours exactly as they are painted
  - All the "light and shadow" is already in the pixel texture, so Blender's lighting would only get in the way
- **Color: Texture**
  - Workbench shows the image texture from the material instead of a single solid colour
- **Options → Backface Culling**
  - Faces seen from behind aren't drawn
  - The PS1 did this too, to save performance. It also stops you from seeing the inside of an object through its faces
- **Outline**
  - Workbench can draw an outline around objects, optional, depending on the look you want
- **Color Management → View Transform: Standard**
  - The default (AgX in newer Blender versions) is made for realistic renders: it compresses bright colours and makes them a bit duller
  - Standard shows the colours as they are in the texture, so the pixel art looks the way it was painted
- **Look: Medium High Contrast** or **Medium Contrast**

### Output properties

- **Resolution: 640 × 480**, for chunky pixels
  - That's a 4:3 TV resolution from the PS1 era (most PS1 games ran at 320 × 240)
  - A low resolution makes each pixel bigger on a modern screen, so the low-poly shapes and pixel textures really stand out
- **Frame rate: 24 fps**
- **File format**
  - In the video he recommends **AVI Raw** or **AVI JPEG**
    - I couldn't find those in Blender 5.2; newer versions no longer have them, so I'll go for FFmpeg video instead
  - For GIFs: render to **PNG** (an image sequence)
    - PNG is lossless, so the pixels stay perfectly sharp, and you can then turn the frames into a GIF
- **Encoding: MPEG-4**
  - The container for the video file (an `.mp4`), which plays pretty much everywhere
- **Video → Output Quality: Perceptually Lossless**
  - Compression normally blurs sharp edges and creates blocky artifacts, which you really notice with pixel art
  - Perceptually lossless compresses as little as possible, so you (almost) can't see the difference from the original
- **Post Processing → Dither: 0**
  - Dither adds a bit of noise to the image to hide banding in smooth colour gradients
  - With flat pixel colours, that noise only makes the pixels dirty, so setting it to 0 keeps every colour clean

## What I'd change for my own project

The tutorial is made for a cute pixel-art object. My trailer is going to be horror, with a style closer to photo textures, so I don't think every setting carries over.

### Closest vs. Linear

- The tutorial uses Closest because the texture is pixel art
- PS1 horror games like Silent Hill did use photo-based textures, they were just very small (often 64×64 to 256×256 px) with few colours
- → So photo textures and Closest go together fine. The low resolution is what makes the look, not the type of texture
  - Closest on a sharp, high-resolution photo would just look like a modern render
- To do: test the same photo texture at full resolution vs. scaled down, with Linear vs. Closest

### Lighting

- The tutorial uses **Flat** lighting: no shading, all light and shadow is painted into the texture
  - For my project that would mean painting the lighting into every texture myself, which is a lot of work
  - And it would be static: in my styleboard the only light is a warm light source like a lighter, which should be able to move and flicker
- Workbench can't use the lights in your scene at all (only Studio, MatCap or Flat)
- The PS1 did have real lighting, just a cheap version
  - Light was calculated per vertex (the corner points) and blended across the face (Gouraud shading)
  - No reflections, no real shadows, no bounce light
  - e.g. the flashlight in Silent Hill
- → So for my project I'd rather render with **Eevee**, but keep it lo-fi:
  - Real lights in the scene, e.g. one point light as the lighter, with a flickering strength
  - No reflections on the materials: Roughness 1 and Specular 0 (or a Diffuse BSDF)
  - Keep the rest of the tutorial's settings: Closest, low resolution, Standard view transform, dither 0
  - Film → Filter Size 0, to get as close as possible to no anti-aliasing
  - Fog and darkness to hide what's further away
- Photo textures help here too: a photo already has some of its own shading (dirt in corners, shadows in cracks), so I don't have to paint that myself
- To do: compare Workbench Flat vs. Eevee with full lighting vs. Eevee with PS1-style settings

## What I take away from this

This series was a good first step towards the PS1 look for my trailer. Many of the settings line up exactly with the hardware limitations I read about in my research: nearest-neighbour textures, no anti-aliasing, a low resolution and a single shared texture.