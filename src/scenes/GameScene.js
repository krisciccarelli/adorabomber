import Player from "../entities/Player.js";
import Bomb from "../entities/Bomb.js";
import Animal from "../entities/Animal.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: "GameScene" });
    this.bombs = [];
    this.animals = [];
    this.score = 0;
  }

  preload() {
    this.load.image("plane", "assets/plane.png");
  }

  create() {
    this.cameras.main.setBackgroundColor("#87CEEB");

    this.add.rectangle(0, 550, 800, 100, 0x90ee90).setOrigin(0, 0);

    this.player = new Player(this, 400, 500);

    this.spawnAnimals();

    this.events.on("dropBomb", (x, y) => {
      const bomb = new Bomb(this, x, y);
      this.bombs.push(bomb);
    });

    const controlsText = this.add.text(
      10,
      10,
      "Arrow Keys: Move | Spacebar: Drop Bomb",
      {
        fontSize: "16px",
        fill: "#ffffff",
        backgroundColor: "#000000",
        padding: { x: 10, y: 5 },
      },
    );
    controlsText.setScrollFactor(0);

    this.scoreText = this.add.text(10, 40, "Score: 0", {
      fontSize: "20px",
      fill: "#ffffff",
      backgroundColor: "#000000",
      padding: { x: 10, y: 5 },
    });
    this.scoreText.setScrollFactor(0);
  }

  spawnAnimals() {
    const groundY = 560;
    const spacing = 120;
    const startX = 80;

    for (let i = 0; i < 6; i++) {
      const x = startX + i * spacing;
      const animal = new Animal(this, x, groundY);
      this.animals.push(animal);
    }
  }

  checkCollisions() {
    for (let i = this.bombs.length - 1; i >= 0; i--) {
      const bomb = this.bombs[i];
      if (!bomb.sprite) continue;

      for (let j = this.animals.length - 1; j >= 0; j--) {
        const animal = this.animals[j];
        if (!animal.isAlive) continue;

        const distance = Phaser.Math.Distance.Between(
          bomb.sprite.x,
          bomb.sprite.y,
          animal.getSprite().x,
          animal.getSprite().y,
        );

        if (distance < 40) {
          animal.destroy();
          bomb.destroy();
          this.bombs.splice(i, 1);
          this.score += 10;
          this.scoreText.setText("Score: " + this.score);

          if (this.animals.every((a) => !a.isAlive)) {
            this.time.delayedCall(1000, () => {
              this.animals = [];
              this.spawnAnimals();
            });
          }
          break;
        }
      }
    }
  }

  update(time, delta) {
    this.player.update(time, delta);

    for (let i = this.bombs.length - 1; i >= 0; i--) {
      this.bombs[i].update();

      if (!this.bombs[i].sprite) {
        this.bombs.splice(i, 1);
      }
    }

    this.checkCollisions();
  }
}
