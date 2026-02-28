export default class EnemyBullet {
  constructor(scene, x, y, angle, source = "tank") {
    this.scene = scene;
    this.source = source;

    const graphics = scene.add.graphics();
    graphics.fillStyle(0xffcc00, 1);
    graphics.fillCircle(0, 0, 8);
    graphics.generateTexture("enemyBullet", 16, 16);
    graphics.destroy();

    this.sprite = scene.physics.add.sprite(x, y, "enemyBullet");
    this.sprite.setGravityY(0);

    const speed = 400;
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
