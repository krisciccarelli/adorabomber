export default class Tank {
  constructor(scene, x, y) {
    this.scene = scene;
    this.isAlive = true;

    if (scene.textures.exists("tank")) {
      this.sprite = scene.add.sprite(x, y, "tank");
      this.sprite.setScale(0.1);
    } else {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0x4a4a4a, 1);
      graphics.fillRect(-20, -15, 40, 30);
      graphics.fillStyle(0x333333, 1);
      graphics.fillRect(-5, -25, 10, 15);
      graphics.generateTexture("tank-placeholder", 40, 40);
      graphics.destroy();

      this.sprite = scene.add.sprite(x, y, "tank-placeholder");
    }

    this.shootTimer = scene.time.addEvent({
      delay: 2000,
      callback: () => this.shoot(),
      loop: true,
    });
  }

  shoot() {
    if (!this.isAlive) return;

    const bulletX = this.sprite.x - 15;
    const bulletY = this.sprite.y - 15;
    const angle = -45;

    this.scene.events.emit("tankShoot", bulletX, bulletY, angle);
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
