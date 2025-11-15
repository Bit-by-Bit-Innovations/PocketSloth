import { Scene } from 'phaser';

export class GameScene extends Scene {
  constructor() {
    super('GameScene');
  }

  create(): void {
    console.log('GameScene started');

    // Create a simple placeholder game world
    const { width, height } = this.cameras.main;

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x1a1a1a);

    // Title
    const title = this.add.text(width / 2, 100, 'PocketSouls MVP', {
      font: 'bold 48px Arial',
      color: '#ffffff',
    });
    title.setOrigin(0.5, 0.5);

    // Subtitle
    const subtitle = this.add.text(width / 2, 160, 'A Roguelike Adventure', {
      font: '24px Arial',
      color: '#cccccc',
    });
    subtitle.setOrigin(0.5, 0.5);

    // Instructions
    const instructions = [
      'Welcome to PocketSouls!',
      '',
      'This is the MVP foundation for a roguelike game.',
      'Game systems will be implemented in future iterations.',
      '',
      'Features to come:',
      '• Procedural dungeon generation',
      '• Turn-based combat',
      '• Character progression',
      '• Item system',
      '• Permadeath mechanics',
      '',
      'Press SPACE to restart demo',
    ];

    const instructionText = this.add.text(width / 2, 250, instructions.join('\n'), {
      font: '16px monospace',
      color: '#ffffff',
      align: 'center',
    });
    instructionText.setOrigin(0.5, 0.5);

    // Interactive element
    const button = this.add.rectangle(width / 2, height - 100, 200, 50, 0x00ff00);
    button.setInteractive();

    const buttonText = this.add.text(width / 2, height - 100, 'Click Me!', {
      font: '20px Arial',
      color: '#000000',
    });
    buttonText.setOrigin(0.5, 0.5);

    button.on('pointerdown', () => {
      buttonText.setText('Clicked!');
      this.tweens.add({
        targets: [button, buttonText],
        scaleX: 1.1,
        scaleY: 1.1,
        duration: 100,
        yoyo: true,
        onComplete: () => {
          buttonText.setText('Click Me!');
        },
      });
    });

    // Keyboard input
    const keyboard = this.input.keyboard;
    if (keyboard) {
      keyboard.on('keydown-SPACE', () => {
        this.scene.restart();
      });
    }

    console.log('GameScene setup complete');
  }
}
