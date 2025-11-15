// import { GAME_CONFIG } from '@/core/GameConfig' // Uncomment when needed

export const DUNGEON_CONSTANTS = {
  MIN_ROOM_SIZE: 5,
  MAX_ROOM_SIZE: 12,
  MIN_ROOMS: 5,
  MAX_ROOMS: 15,
  CORRIDOR_WIDTH: 1,

  // Generation chances
  ROOM_CHANCE: 0.6,
  CORRIDOR_CHANCE: 0.4,
  ENEMY_SPAWN_CHANCE: 0.3,
  ITEM_SPAWN_CHANCE: 0.2,
} as const;

export const COMBAT_CONSTANTS = {
  BASE_HIT_CHANCE: 0.8,
  CRITICAL_HIT_CHANCE: 0.1,
  CRITICAL_HIT_MULTIPLIER: 2.0,
  DODGE_CHANCE: 0.15,
} as const;

export const PLAYER_CONSTANTS = {
  STARTING_HEALTH: 100,
  STARTING_ATTACK: 10,
  STARTING_DEFENSE: 5,
  EXPERIENCE_PER_LEVEL: 100,
  HEALTH_PER_LEVEL: 10,
  ATTACK_PER_LEVEL: 2,
  DEFENSE_PER_LEVEL: 1,
} as const;

export const ENEMY_CONSTANTS = {
  // Enemy types with their stats
  SLIME: {
    health: 20,
    attack: 5,
    defense: 2,
    experience: 25,
    color: 0x00ff00,
  },
  GOBLIN: {
    health: 35,
    attack: 8,
    defense: 3,
    experience: 50,
    color: 0x00aa00,
  },
  SKELETON: {
    health: 50,
    attack: 12,
    defense: 5,
    experience: 75,
    color: 0xffffff,
  },
  ORC: {
    health: 80,
    attack: 15,
    defense: 8,
    experience: 100,
    color: 0x8b4513,
  },
} as const;

export const ITEM_CONSTANTS = {
  // Item rarities
  COMMON: { color: 0xffffff, chance: 0.6 },
  UNCOMMON: { color: 0x00ff00, chance: 0.25 },
  RARE: { color: 0x0088ff, chance: 0.1 },
  LEGENDARY: { color: 0xff8800, chance: 0.05 },

  // Item types
  POTION_HEALING: { healAmount: 30, value: 10 },
  POTION_MANA: { manaAmount: 20, value: 15 },
  SWORD_BASIC: { attackBonus: 5, value: 25 },
  ARMOR_BASIC: { defenseBonus: 3, value: 30 },
} as const;
