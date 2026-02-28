export default class Player {
  constructor(scene, x, y) {
    this.scene = scene;
    this.speed = 300;
    this.autoScrollSpeed = 150;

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
    this.sprite.setCollideWorldBounds(false);

    if (spriteKey === "plane") {
      this.sprite.setScale(0.15);
    }

    this.cursors = scene.input.keyboard.createCursorKeys();
    this.spaceKey = scene.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    );
    this.fKey = scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);

    this.canDropBomb = true;
    this.bombCooldown = 250;
    this.canShoot = true;
    this.shootCooldown = 150;
    this.currentAngle = 90;
  }

  update(time, delta) {
    let velocityX = this.autoScrollSpeed;
    let velocityY = 0;
    let angle = 90;

    if (this.cursors.left.isDown) {
      velocityX = this.autoScrollSpeed - this.speed;
    } else if (this.cursors.right.isDown) {
      velocityX = this.autoScrollSpeed + this.speed;
    }

    if (this.cursors.up.isDown) {
      velocityY = -this.speed;
    } else if (this.cursors.down.isDown) {
      velocityY = this.speed;
    }

    if (this.cursors.up.isDown && this.cursors.left.isDown) {
      angle = -45;
    } else if (this.cursors.up.isDown && this.cursors.right.isDown) {
      angle = 45;
    } else if (this.cursors.down.isDown && this.cursors.left.isDown) {
      angle = -135;
    } else if (this.cursors.down.isDown && this.cursors.right.isDown) {
      angle = 135;
    } else if (this.cursors.left.isDown) {
      angle = -90;
    } else if (this.cursors.right.isDown) {
      angle = 90;
    } else if (this.cursors.up.isDown) {
      angle = 0;
    } else if (this.cursors.down.isDown) {
      angle = 180;
    }

    this.sprite.setVelocity(velocityX, velocityY);
    this.sprite.setAngle(angle);
    this.currentAngle = angle;

    const camera = this.scene.cameras.main;
    const gameWidth = this.scene.game.config.width;
    const gameHeight = this.scene.game.config.height;

    const leftBound = camera.scrollX;
    const rightBound = camera.scrollX + gameWidth;

    if (this.sprite.x < leftBound) {
      this.sprite.x = leftBound;
    } else if (this.sprite.x > rightBound) {
      this.sprite.x = rightBound;
    }

    if (this.sprite.y < 0) {
      this.sprite.y = 0;
    } else if (this.sprite.y > gameHeight) {
      this.sprite.y = gameHeight;
    }

    if (Phaser.Input.Keyboard.JustDown(this.spaceKey) && this.canDropBomb) {
      this.dropBomb();
    }

    if (Phaser.Input.Keyboard.JustDown(this.fKey) && this.canShoot) {
      this.shoot();
    }
  }

  dropBomb() {
    this.canDropBomb = false;
    this.scene.events.emit("dropBomb", this.sprite.x, this.sprite.y + 20);

    this.scene.time.delayedCall(this.bombCooldown, () => {
      this.canDropBomb = true;
    });
  }

  shoot() {
    this.canShoot = false;

    const offsetDistance = 30;
    const adjustedAngle = this.currentAngle - 90;
    const radians = Phaser.Math.DegToRad(adjustedAngle);
    const bulletX = this.sprite.x + Math.cos(radians) * offsetDistance;
    const bulletY = this.sprite.y + Math.sin(radians) * offsetDistance;

    this.scene.events.emit("shootBullet", bulletX, bulletY, this.currentAngle);

    this.scene.time.delayedCall(this.shootCooldown, () => {
      this.canShoot = true;
    });
  }

  getX() {
    return this.sprite.x;
  }

  getY() {
    return this.sprite.y;
  }
}
