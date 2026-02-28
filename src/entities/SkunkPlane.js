export default class SkunkPlane {
  constructor(scene, x, y) {
    this.scene = scene;
    this.isAlive = true;

    if (scene.textures.exists("skunkplane")) {
      this.sprite = scene.add.sprite(x, y, "skunkplane");
      this.sprite.setScale(0.15);
    } else {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0x000000, 1);
      graphics.fillTriangle(0, -15, -20, 10, 20, 10);
      graphics.fillStyle(0xffffff, 1);
      graphics.fillRect(-8, -5, 16, 8);
      graphics.generateTexture("skunkplane-placeholder", 40, 30);
      graphics.destroy();

      this.sprite = scene.add.sprite(x, y, "skunkplane-placeholder");
      this.sprite.setFlipX(true);
    }

    this.shootTimer = scene.time.addEvent({
      delay: 1500,
      callback: () => this.shoot(),
      loop: true,
    });
  }

  shoot() {
    if (!this.isAlive) return;

    const bulletX = this.sprite.x - 20;
    const bulletY = this.sprite.y;
    const angle = -90;

    this.scene.events.emit("enemyPlaneShoot", bulletX, bulletY, angle);
  }

  destroy() {
    if (this.sprite) {
      const explosion = this.scene.add.text(
        this.sprite.x,
        this.sprite.y,
        "💥",
        { fontSize: "64px" },
      );
      explosion.setOrigin(0.5, 0.5);

      this.scene.tweens.add({
        targets: explosion,
        alpha: 0,
        scale: 1.5,
        duration: 500,
        onComplete: () => explosion.destroy(),
      });

      if (this.shootTimer) {
        this.shootTimer.remove();
      }

      this.sprite.destroy();
      this.sprite = null;
      this.isAlive = false;
    }
  }

  getSprite() {
    return this.sprite;
  }
}
