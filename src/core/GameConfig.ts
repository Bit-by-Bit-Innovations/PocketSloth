export const GAME_CONFIG = {
  // Display settings
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 600,
  SCALE_MODE: Phaser.Scale.FIT,

  // Game settings
  TILE_SIZE: 32,
  GRID_WIDTH: 25,
  GRID_HEIGHT: 18,

  // Colors
  COLORS: {
    BACKGROUND: '#000000',
    UI_BACKGROUND: '#1a1a1a',
    TEXT_PRIMARY: '#ffffff',
    TEXT_SECONDARY: '#cccccc',
    ACCENT: '#00ff00',
    DANGER: '#ff0000',
    WARNING: '#ffaa00',
  },

  // Game mechanics
  DEFAULT_PLAYER_HEALTH: 100,
  DEFAULT_ENEMY_HEALTH: 50,

  // Asset paths
  ASSETS: {
    IMAGES: '/assets/images/',
    SPRITES: '/assets/sprites/',
    AUDIO: '/assets/audio/',
    FONTS: '/assets/fonts/',
  },
} as const;

export type GameConfig = typeof GAME_CONFIG;
