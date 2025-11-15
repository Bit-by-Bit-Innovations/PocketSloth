# PocketSouls

A roguelike game built with Phaser 3, TypeScript, and Vite.

## Overview

PocketSouls is a browser-based roguelike game featuring procedural dungeon generation, turn-based combat, and permadeath mechanics. This project serves as the MVP foundation for a complete roguelike experience.

## Technology Stack

- **Phaser 3** - Game engine and rendering
- **TypeScript** - Type-safe JavaScript development
- **Vite** - Fast development server and build tool
- **ESLint** - Code linting and style enforcement
- **Prettier** - Code formatting

## Development Setup

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pocketsouls
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The game will open in your browser at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint to check code quality
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
src/
├── scenes/           # Phaser game scenes
│   ├── BootScene.ts      # Initial loading and setup
│   ├── PreloadScene.ts   # Asset preloading
│   └── GameScene.ts      # Main game scene
├── core/            # Core game systems
│   ├── GameConfig.ts     # Game configuration constants
│   ├── Events.ts         # Game event definitions
│   └── types/            # TypeScript type definitions
├── data/            # Game data and constants
│   └── constants.ts      # Game balance constants
└── main.ts          # Game entry point
```

```
public/assets/       # Static game assets
├── images/          # UI images and static graphics
├── sprites/         # Character and object sprites
├── audio/           # Sound effects and music
└── fonts/           # Custom font files
```

## Game Design

### Core Features (Planned)

- **Procedural Dungeon Generation**: Randomly generated dungeons with rooms, corridors, and varied layouts
- **Turn-Based Combat**: Strategic combat system with position-based tactics
- **Character Progression**: Level up, gain experience, and improve abilities
- **Item System**: Weapons, armor, potions, and magical items
- **Permadeath**: Death is permanent - start over with each run
- **Enemy AI**: Different enemy types with unique behaviors
- **Environmental Hazards**: Traps, obstacles, and interactive elements

### Game Mechanics

- Grid-based movement and positioning
- Line-of-sight and fog of war
- Inventory management
- Random item generation
- Risk/reward decision making
- High score tracking

## Development Workflow

### Code Style

The project uses ESLint and Prettier for consistent code formatting. All code should follow the established patterns:

- TypeScript for type safety
- Functional programming where appropriate
- Clear separation of concerns
- Comprehensive error handling
- Performance-conscious design

### Asset Pipeline

Assets are managed through Vite's static asset handling:

1. Place assets in `public/assets/`
2. Reference assets in code using absolute paths from `/assets/`
3. Optimize images and audio for web delivery
4. Use consistent naming conventions

### Testing

Currently, the project focuses on manual testing through the development server. Automated testing will be added as the game systems mature.

## MVP Status

The current MVP provides:

✅ **Foundation**: Complete project setup with tooling and configuration  
✅ **Scene System**: Boot, Preload, and Game scenes with transitions  
✅ **Asset Pipeline**: Working asset loading system  
✅ **Type Safety**: Comprehensive TypeScript setup  
✅ **Development Tools**: Linting, formatting, and build pipeline  

🚧 **In Progress**: Core game systems implementation  
🚧 **Planned**: Dungeon generation, combat, and progression systems  

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and formatting
5. Test thoroughly
6. Submit a pull request

## License

MIT License - see LICENSE file for details

## Roadmap

### Phase 1: Core Systems
- [ ] Dungeon generation algorithm
- [ ] Player movement and controls
- [ ] Basic enemy spawning
- [ ] Collision detection

### Phase 2: Combat System
- [ ] Turn-based combat mechanics
- [ ] Health and damage system
- [ ] Enemy AI behaviors
- [ ] Combat animations

### Phase 3: Progression
- [ ] Experience and leveling
- [ ] Item system
- [ ] Inventory management
- [ ] Equipment system

### Phase 4: Polish
- [ ] Sound effects and music
- [ ] Particle effects
- [ ] UI improvements
- [ ] Performance optimization

## Contact

For questions or contributions, please open an issue or submit a pull request.