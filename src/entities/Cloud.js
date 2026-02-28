export default class Cloud {
  constructor(scene, x, y) {
    this.scene = scene;

    const emoji = "☁️";
    const size = Phaser.Math.Between(32, 64);

    this.text = scene.add.text(x, y, emoji, {
      fontSize: `${size}px`,
    });
    this.text.setOrigin(0.5, 0.5);
    this.text.setAlpha(0.6);
    this.text.setDepth(-1);

    this.speedMultiplier = Phaser.Math.FloatBetween(0.3, 0.7);
  }

  update(cameraScrollSpeed, delta) {
    this.text.x += cameraScrollSpeed * this.speedMultiplier * (delta / 1000);
  }

  destroy() {
    if (this.text) {
      this.text.destroy();
      this.text = null;
    }
  }

  getX() {
    return this.text ? this.text.x : 0;
  }

  isDestroyed() {
    return !this.text;
  }
}
