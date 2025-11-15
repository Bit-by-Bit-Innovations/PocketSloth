// Basic game types that will be expanded as development progresses

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface GameObject extends Position, Size {
  id: string;
  type: string;
}

export interface Character extends GameObject {
  health: number;
  maxHealth: number;
  attack: number;
  defense: number;
}

export interface Player extends Character {
  level: number;
  experience: number;
  experienceToNext: number;
  inventory: Item[];
}

export interface Enemy extends Character {
  aiType: string;
  lootTable: string[];
}

export interface Item extends GameObject {
  name: string;
  description: string;
  value: number;
  stackable: boolean;
  quantity: number;
}

export interface Tile {
  x: number;
  y: number;
  walkable: boolean;
  type: 'floor' | 'wall' | 'door' | 'stairs';
  sprite?: string;
}

export interface Room {
  x: number;
  y: number;
  width: number;
  height: number;
  tiles: Tile[][];
}

export interface Dungeon {
  width: number;
  height: number;
  tiles: Tile[][];
  rooms: Room[];
  spawnPoint: Position;
  exitPoint: Position;
}

export interface GameState {
  currentDungeon: Dungeon | null;
  player: Player | null;
  enemies: Enemy[];
  items: Item[];
  turnCount: number;
  isGameOver: boolean;
  isPaused: boolean;
}
