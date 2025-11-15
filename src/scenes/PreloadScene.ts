import { Scene } from 'phaser';

export class PreloadScene extends Scene {
  constructor() {
    super('PreloadScene');
  }

  preload(): void {
    console.log('PreloadScene: Loading game assets');

    // Create loading bar
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    const progressBar = this.add.graphics();
    const progressBox = this.add.graphics();

    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

    const loadingText = this.make.text({
      x: width / 2,
      y: height / 2 - 50,
      text: 'Preloading Assets...',
      style: {
        font: '20px monospace',
        color: '#ffffff',
      },
    });
    loadingText.setOrigin(0.5, 0.5);

    const percentText = this.make.text({
      x: width / 2,
      y: height / 2 - 5,
      text: '0%',
      style: {
        font: '18px monospace',
        color: '#ffffff',
      },
    });
    percentText.setOrigin(0.5, 0.5);

    this.load.on('progress', (value: number) => {
      percentText.setText(`${Math.floor(value * 100)}%`);
      progressBar.clear();
      progressBar.fillStyle(0x00ff00, 1);
      progressBar.fillRect(width / 2 - 150, height / 2 - 15, 300 * value, 30);
    });

    this.load.on('complete', () => {
      progressBar.destroy();
      progressBox.destroy();
      loadingText.destroy();
      percentText.destroy();
    });

    // Placeholder for future asset loading
    // this.load.image('player', '/assets/sprites/player.png')
    // this.load.image('enemy', '/assets/sprites/enemy.png')
    // this.load.audio('background-music', '/assets/audio/background.mp3')

    // Load a simple test asset to confirm pipeline works
    this.load.image('test-asset', '/assets/test.svg');
  }

  create(): void {
    console.log('PreloadScene completed');

    // Show a quick confirmation that assets loaded
    const text = this.add.text(400, 300, 'Assets Loaded!', {
      font: '24px Arial',
      color: '#00ff00',
    });
    text.setOrigin(0.5, 0.5);

    // Move to main game scene after a short delay
    this.time.delayedCall(1500, () => {
      this.scene.start('GameScene');
    });
  }
}
