export default class Bullet {
  constructor(scene, x, y, angle) {
    this.scene = scene;

    const graphics = scene.add.graphics();
    graphics.fillStyle(0xff0000, 1);
    graphics.fillCircle(0, 0, 6);
    graphics.generateTexture("bullet", 12, 12);
    graphics.destroy();

    this.sprite = scene.physics.add.sprite(x, y, "bullet");
    this.sprite.setGravityY(0);

    const speed = 800;
    const adjustedAngle = angle - 90;
    const radians = Phaser.Math.DegToRad(adjustedAngle);
    const velocityX = Math.cos(radians) * speed;
    const velocityY = Math.sin(radians) * speed;

    this.sprite.setVelocity(velocityX, velocityY);
    this.sprite.body.setAllowGravity(false);
  }

  update() {
    const camera = this.scene.cameras.main;
    const gameWidth = this.scene.game.config.width;
    const gameHeight = this.scene.game.config.height;

    if (
      this.sprite.x < camera.scrollX - 100 ||
      this.sprite.x > camera.scrollX + gameWidth + 100 ||
      this.sprite.y < -100 ||
      this.sprite.y > gameHeight + 100
    ) {
      this.destroy();
    }
  }

  destroy() {
    if (this.sprite) {
      this.sprite.destroy();
      this.sprite = null;
    }
  }
}
