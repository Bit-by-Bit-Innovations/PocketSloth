export const GAME_EVENTS = {
  // Scene events
  SCENE_READY: 'scene-ready',
  SCENE_TRANSITION: 'scene-transition',

  // Player events
  PLAYER_MOVE: 'player-move',
  PLAYER_ATTACK: 'player-attack',
  PLAYER_DAMAGE: 'player-damage',
  PLAYER_HEAL: 'player-heal',
  PLAYER_DEATH: 'player-death',
  PLAYER_LEVEL_UP: 'player-level-up',

  // Enemy events
  ENEMY_SPAWN: 'enemy-spawn',
  ENEMY_MOVE: 'enemy-move',
  ENEMY_ATTACK: 'enemy-attack',
  ENEMY_DAMAGE: 'enemy-damage',
  ENEMY_DEATH: 'enemy-death',

  // Item events
  ITEM_PICKUP: 'item-pickup',
  ITEM_USE: 'item-use',
  ITEM_DROP: 'item-drop',

  // Dungeon events
  DUNGEON_GENERATED: 'dungeon-generated',
  DUNGEON_ENTER: 'dungeon-enter',
  DUNGEON_COMPLETE: 'dungeon-complete',

  // UI events
  UI_UPDATE: 'ui-update',
  UI_SHOW: 'ui-show',
  UI_HIDE: 'ui-hide',

  // Game state events
  GAME_START: 'game-start',
  GAME_PAUSE: 'game-pause',
  GAME_RESUME: 'game-resume',
  GAME_OVER: 'game-over',
  GAME_WIN: 'game-win',
  GAME_RESTART: 'game-restart',
} as const;

export type GameEvent = (typeof GAME_EVENTS)[keyof typeof GAME_EVENTS];
