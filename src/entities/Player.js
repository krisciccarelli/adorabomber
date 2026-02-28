export default class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.speed = 300;

    let spriteKey = "player";

    if (scene.textures.exists("plane")) {
      spriteKey = "plane";
    } else {
      const graphics = scene.add.graphics();
      graphics.fillStyle(0x4a90e2, 1);
      graphics.fillTriangle(0, -20, -15, 15, 15, 15);
      graphics.generateTexture("player", 30, 35);
      graphics.destroy();
    }

    this.sprite = scene.physics.add.sprite(x, y, spriteKey);
    this.sprite.setCollideWorldBounds(true);

    if (spriteKey === "plane") {
      this.sprite.setScale(0.15);
    }

    this.cursors = scene.input.keyboard.createCursorKeys();
    this.spaceKey = scene.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    );

    this.canDropBomb = true;
    this.bombCooldown = 250;
  }

  update(time, delta) {
    this.sprite.setVelocity(0);
    let angle = null;

    if (this.cursors.left.isDown && this.cursors.up.isDown) {
      this.sprite.setVelocity(-this.speed * 0.707, -this.speed * 0.707);
      angle = -45;
    } else if (this.cursors.left.isDown && this.cursors.down.isDown) {
      this.sprite.setVelocity(-this.speed * 0.707, this.speed * 0.707);
      angle = -135;
    } else if (this.cursors.right.isDown && this.cursors.up.isDown) {
      this.sprite.setVelocity(this.speed * 0.707, -this.speed * 0.707);
      angle = 45;
    } else if (this.cursors.right.isDown && this.cursors.down.isDown) {
      this.sprite.setVelocity(this.speed * 0.707, this.speed * 0.707);
      angle = 135;
    } else if (this.cursors.left.isDown) {
      this.sprite.setVelocityX(-this.speed);
      angle = -90;
    } else if (this.cursors.right.isDown) {
      this.sprite.setVelocityX(this.speed);
      angle = 90;
    } else if (this.cursors.up.isDown) {
      this.sprite.setVelocityY(-this.speed);
      angle = 0;
    } else if (this.cursors.down.isDown) {
      this.sprite.setVelocityY(this.speed);
      angle = 180;
    }

    if (angle !== null) {
      this.sprite.setAngle(angle);
    }

    if (Phaser.Input.Keyboard.JustDown(this.spaceKey) && this.canDropBomb) {
      this.dropBomb();
    }
  }

  dropBomb() {
    this.canDropBomb = false;
    this.scene.events.emit("dropBomb", this.sprite.x, this.sprite.y + 20);

    this.scene.time.delayedCall(this.bombCooldown, () => {
      this.canDropBomb = true;
    });
  }

  getX() {
    return this.sprite.x;
  }

  getY() {
    return this.sprite.y;
  }
}
