# AdoraBomber 🛩️💣

A 2D browser-based bomber game where you fly a plane and drop bombs on adorable animals!

## Tech Stack

- **Phaser.js 3** - 2D game engine
- **Vite** - Build tool and dev server
- **Vercel** - Deployment platform

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Game will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
vercel deploy
```

Or connect your GitHub repository to Vercel for automatic deployments.

## Controls

- **Arrow Keys** - Move plane in all directions
- **Spacebar** - Drop bombs

## Project Structure

```
adorabomber/
├── index.html           # Entry point
├── src/
│   ├── main.js          # Game initialization
│   ├── scenes/
│   │   └── GameScene.js # Main game scene
│   └── entities/
│       ├── Player.js    # Player plane logic
│       └── Bomb.js      # Bomb logic
└── assets/              # Game sprites (placeholder for now)
```

## Adding Custom Sprites

To replace placeholder graphics with AI-generated sprites:

1. Generate sprites using DALL-E, Midjourney, or Leonardo.ai
2. Save as PNG files (recommended: 64x64px for characters, 32x32px for bombs)
3. Place in `/assets` folder
4. Update asset paths in the respective entity files

## Development Roadmap

- [x] Phase 1: Basic flight mechanics
- [ ] Phase 2: Add adorable animal targets
- [ ] Phase 3: Enemy obstacles that shoot back
- [ ] Phase 4: Lives/health system
- [ ] Phase 5: Power-ups and weapon upgrades
- [ ] Phase 6: Scoring and game states
- [ ] Phase 7: Polish with custom sprites and effects
