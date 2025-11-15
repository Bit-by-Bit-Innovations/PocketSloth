import { Scene } from 'phaser';

export class BootScene extends Scene {
  constructor() {
    super('BootScene');
  }

  preload(): void {
    // Create loading bar graphics
    const width = this.cameras.main.width;
    const height = this.cameras.main.height;

    const progressBar = this.add.graphics();
    const progressBox = this.add.graphics();

    progressBox.fillStyle(0x222222, 0.8);
    progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

    const loadingText = this.make.text({
      x: width / 2,
      y: height / 2 - 50,
      text: 'Loading PocketSouls...',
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

    // Load a simple placeholder asset to test the pipeline
    this.load.image('logo', '/assets/logo.svg');
  }

  create(): void {
    console.log('BootScene created');

    // Create a simple colored rectangle as a placeholder logo
    const graphics = this.add.graphics();
    graphics.fillStyle(0x00ff00);
    graphics.fillRect(300, 200, 200, 200);

    const text = this.add.text(400, 300, 'PocketSouls', {
      font: '32px Arial',
      color: '#ffffff',
    });
    text.setOrigin(0.5, 0.5);

    const subtitle = this.add.text(400, 340, 'Loading...', {
      font: '16px Arial',
      color: '#cccccc',
    });
    subtitle.setOrigin(0.5, 0.5);

    // After a short delay, move to preload scene
    this.time.delayedCall(2000, () => {
      this.scene.start('PreloadScene');
    });
  }
}
