# The Planet Protectors — 3R Park Cleanup

An interactive browser-based recycling game created as an interactive activity for an **English Final Project** focused on sustainability, environmental awareness, and the **3 Rs** (*Recycle, Reuse, Reduce*).

## About the Project

**The Planet Protectors** challenges players to clean up a campus park by spotting **24 different waste materials** scattered across the grass, pathways, pond edge, and park benches, and dragging each one into the correct 3R bin.

Every sorting action provides immediate educational feedback in English, reinforcing sustainability vocabulary (such as *pollution, protection, prevention, preservation, improvement, helpful, harmful*) and conditional structures (*Zero Conditional* and *First Conditional*).

## Features

- **Illustrated Campus Park Scene**: Full-viewport SVG park environment with trees, benches, bushes, pathways, and a pond where items lie naturally scattered across the ground.
- **24 Unique Materials across the 3 Rs**:
  - **RECYCLE** (8 items): Plastic Bottle, Aluminum Can, Old Newspaper, Glass Soda Bottle, Flattened Cardboard, Campus Paper Flyer, Steel Food Tin, Clean Paper Carton.
  - **REUSE** (8 items): Mason Glass Jar, Cloth Tote Bag, Half-Used Notebook, Steel Water Flask, Ceramic Coffee Mug, Lunch Container, Sturdy Gift Bag, Sturdy Shoebox.
  - **REDUCE** (8 items): Plastic Straw, Styrofoam Cup, Used Paper Tissue, Greasy Pizza Box, Dead AA Battery, Broken Plastic Pen, Foil Snack Wrapper, Disposable Plastic Fork.
- **Drag-and-Drop & Click Support**: Smooth pointer-based dragging for desktop and touch devices, with animated bin lids that open on hover (plus click-to-select fallback).
- **Speed-Based Scoring System**: Starts with player name entry and a live stopwatch—faster sorting and streaks earn higher points, plus a completion speed bonus at the end.
- **Shareable Result Card (PNG)**: Generates and downloads a high-resolution summary card (`1200×800`) displaying the player's name, eco-rank, final score, time taken, correct sorts, mistakes, accuracy, and 3R breakdown.
- **Web Audio Sound Effects**: Synthesized pickup, correct, error, and completion sounds with a mute toggle—zero external audio assets required.

## Project Structure

```text
ecology/
├── index.html          # Main layout, SVG park backdrop, 3R bin station, and modals
├── css/
│   └── styles.css      # Custom responsive styling and animations
└── js/
    ├── data.js         # 24 waste items, custom SVG illustrations, and educational feedback
    ├── park.js         # Randomized scattered ground placement and visual particle effects
    ├── audio.js        # Web Audio API sound synthesizer
    ├── resultCard.js   # HTML5 Canvas PNG result card generator and downloader
    └── game.js         # Game state, stopwatch, drag-and-drop, scoring, and UI controls
```

## How to Run

This project is built with pure HTML, CSS, and vanilla JavaScript—no build tools or server setup required.

1. Download or clone the repository.
2. Open `index.html` directly in any modern web browser.
3. Enter your name, click **Start Game**, and drag all 24 items into the correct bin as fast as you can.
4. When finished, click **Download Result Image** to save and share your results.

## Tech Stack

- HTML5 & inline SVG illustrations
- Vanilla CSS3 (custom layout, animations, responsive design)
- Vanilla JavaScript (Pointer Events, HTML5 Canvas, Web Audio API)
