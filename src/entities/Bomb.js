export default class Bomb {
  constructor(scene, x, y) {
    this.scene = scene;
    
    const graphics = scene.add.graphics();
    graphics.fillStyle(0x000000, 1);
    graphics.fillCircle(0, 0, 8);
    graphics.generateTexture('bomb', 16, 16);
    graphics.destroy();
    
    this.sprite = scene.physics.add.sprite(x, y, 'bomb');
    this.sprite.setVelocityY(300);
  }

  update() {
    if (this.sprite.y > this.scene.game.config.height + 50) {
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
