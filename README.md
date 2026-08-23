# Lectio Divina — The Monastic Winemaker's Guide 🍇🍷

A guided Lectio Divina practice built with React + Vite + Tailwind CSS,
led by Brother Vintner through a sacred winemaking analogy.

## What is Lectio Divina?

Lectio Divina ("Divine Reading") is an ancient Christian practice of slow,
prayerful engagement with Scripture. This app frames its five movements as
the steps of winemaking, from vine to glass:

| Step | Latin | Winemaking | Duration |
|------|-------|------------|----------|
| 1. Sacred Reading | *Lectio* | Picking the grapes | 3 min |
| 2. Meditation | *Meditatio* | Pressing the grapes | 6 min |
| 3. Prayer | *Oratio* | Fermenting the juice | 5 min |
| 4. Contemplation | *Contemplatio* | Tasting the wine | 5 min |
| 5. Resolution | *Resolutio* | Bottling the wine | — |

## Features

- 15 curated passages, each with a daily rotation and a "vineyard" picker
  to choose any bottle (passage) directly
- Hebrew/Greek word study for each passage ("inspecting the grapes")
- Rich Catholic commentary (Church Fathers, Catechism, papal teaching) for
  Meditatio
- A full Oratio prayer weaving petition, intercession, adoration,
  thanksgiving, and praise
- A poetic Contemplatio "tasting" reflection
- A concrete Resolutio for living out the passage
- Countdown timer with circular progress ring for each step
- Per-step, per-passage journaling saved to `localStorage`
- Step navigation with completion tracking
- Warm, contemplative UI in Brother Vintner's voice

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
