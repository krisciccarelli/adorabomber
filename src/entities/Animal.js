export default class Animal {
  constructor(scene, x, y) {
    this.scene = scene;
    
    const animalEmojis = ['🐰', '🐿️', '🐹', '🐭', '🐻', '🦊', '🐨'];
    this.emoji = Phaser.Math.RND.pick(animalEmojis);
    
    this.text = scene.add.text(x, y, this.emoji, {
      fontSize: '48px'
    });
    this.text.setOrigin(0.5, 0.5);
    
    scene.physics.add.existing(this.text);
    this.text.body.setImmovable(true);
    this.text.body.setSize(40, 40);
    
    this.isAlive = true;
  }

  destroy() {
    if (this.text) {
      const explosion = this.scene.add.text(
        this.text.x, 
        this.text.y, 
        '💥', 
        { fontSize: '64px' }
      );
      explosion.setOrigin(0.5, 0.5);
      
      this.scene.tweens.add({
        targets: explosion,
        alpha: 0,
        scale: 1.5,
        duration: 500,
        onComplete: () => explosion.destroy()
      });
      
      this.text.destroy();
      this.text = null;
      this.isAlive = false;
    }
  }

  getSprite() {
    return this.text;
  }
}
