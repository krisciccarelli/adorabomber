import Player from "../entities/Player.js";
import Bomb from "../entities/Bomb.js";
import Animal from "../entities/Animal.js";
import Cloud from "../entities/Cloud.js";
import Bullet from "../entities/Bullet.js";
import Tank from "../entities/Tank.js";
import EnemyBullet from "../entities/EnemyBullet.js";
import SkunkPlane from "../entities/SkunkPlane.js";

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: "GameScene" });
    this.bombs = [];
    this.bullets = [];
    this.enemyBullets = [];
    this.animals = [];
    this.tanks = [];
    this.skunkPlanes = [];
    this.clouds = [];
    this.score = 0;
    this.lives = 3;
    this.nextAnimalSpawnX = 800;
    this.nextTankSpawnX = 1200;
    this.nextSkunkPlaneSpawnX = 1500;
    this.nextCloudSpawnX = 0;
    this.cameraScrollSpeed = 150;
    this.isPlayerDead = false;
  }

  preload() {
    this.load.image("plane", "assets/plane.png");
    this.load.image("tank", "assets/tank.png");
    this.load.image("skunkplane", "assets/skunkplane.png");
  }

  create() {
    this.cameras.main.setBackgroundColor("#87CEEB");
    this.cameras.main.setBounds(0, 0, 100000, 600);

    this.ground = this.add
      .rectangle(0, 550, 100000, 100, 0x90ee90)
      .setOrigin(0, 0);

    this.player = new Player(this, 200, 300);

    this.spawnInitialClouds();
    this.spawnAnimals();

    this.events.on("dropBomb", (x, y) => {
      const bomb = new Bomb(this, x, y);
      this.bombs.push(bomb);
    });

    this.events.on("shootBullet", (x, y, angle) => {
      const bullet = new Bullet(this, x, y, angle, "player");
      this.bullets.push(bullet);
    });

    this.events.on("tankShoot", (x, y, angle) => {
      const enemyBullet = new EnemyBullet(this, x, y, angle, "tank");
      this.enemyBullets.push(enemyBullet);
    });

    this.events.on("enemyPlaneShoot", (x, y, angle) => {
      const enemyBullet = new EnemyBullet(this, x, y, angle, "skunkplane");
      this.enemyBullets.push(enemyBullet);
    });

    const controlsText = this.add.text(
      10,
      10,
      "Arrow Keys: Move | Spacebar: Bomb | F: Shoot",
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

    this.livesText = this.add.text(10, 70, "Lives: 3", {
      fontSize: "20px",
      fill: "#ffffff",
      backgroundColor: "#000000",
      padding: { x: 10, y: 5 },
    });
    this.livesText.setScrollFactor(0);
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

  spawnNewAnimals() {
    const groundY = 560;
    const spacing = 150;
    const count = Phaser.Math.Between(3, 6);

    for (let i = 0; i < count; i++) {
      const x = this.nextAnimalSpawnX + i * spacing;
      const animal = new Animal(this, x, groundY);
      this.animals.push(animal);
    }

    this.nextAnimalSpawnX += count * spacing + 300;
  }

  spawnInitialClouds() {
    for (let i = 0; i < 15; i++) {
      const x = Phaser.Math.Between(0, 1200);
      const y = Phaser.Math.Between(50, 400);
      const cloud = new Cloud(this, x, y);
      this.clouds.push(cloud);
    }
    this.nextCloudSpawnX = 1200;
  }

  spawnNewCloud() {
    const y = Phaser.Math.Between(50, 400);
    const cloud = new Cloud(this, this.nextCloudSpawnX, y);
    this.clouds.push(cloud);
    this.nextCloudSpawnX += Phaser.Math.Between(200, 500);
  }

  spawnTank() {
    const groundY = 540;
    const tank = new Tank(this, this.nextTankSpawnX, groundY);
    this.tanks.push(tank);
    this.nextTankSpawnX += Phaser.Math.Between(800, 1500);
  }

  spawnSkunkPlane() {
    const y = Phaser.Math.Between(100, 500);
    const skunkPlane = new SkunkPlane(this, this.nextSkunkPlaneSpawnX, y);
    this.skunkPlanes.push(skunkPlane);
    this.nextSkunkPlaneSpawnX += Phaser.Math.Between(600, 1200);
  }

  checkCollisions() {
    if (this.isPlayerDead) return;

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

          this.animals = this.animals.filter((a) => a.isAlive);
          break;
        }
      }

      if (!bomb.sprite) continue;

      for (let j = this.tanks.length - 1; j >= 0; j--) {
        const tank = this.tanks[j];
        if (!tank.isAlive) continue;

        const distance = Phaser.Math.Distance.Between(
          bomb.sprite.x,
          bomb.sprite.y,
          tank.getSprite().x,
          tank.getSprite().y,
        );

        if (distance < 50) {
          tank.destroy();
          bomb.destroy();
          this.bombs.splice(i, 1);
          this.score += 50;
          this.scoreText.setText("Score: " + this.score);
          this.tanks = this.tanks.filter((t) => t.isAlive);
          break;
        }
      }

      if (!bomb.sprite) continue;

      for (let j = this.skunkPlanes.length - 1; j >= 0; j--) {
        const skunkPlane = this.skunkPlanes[j];
        if (!skunkPlane.isAlive) continue;

        const distance = Phaser.Math.Distance.Between(
          bomb.sprite.x,
          bomb.sprite.y,
          skunkPlane.getSprite().x,
          skunkPlane.getSprite().y,
        );

        if (distance < 50) {
          skunkPlane.destroy();
          bomb.destroy();
          this.bombs.splice(i, 1);
          this.score += 75;
          this.scoreText.setText("Score: " + this.score);
          this.skunkPlanes = this.skunkPlanes.filter((s) => s.isAlive);
          break;
        }
      }
    }

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const bullet = this.bullets[i];
      if (!bullet.sprite) continue;

      for (let j = this.tanks.length - 1; j >= 0; j--) {
        const tank = this.tanks[j];
        if (!tank.isAlive) continue;

        const distance = Phaser.Math.Distance.Between(
          bullet.sprite.x,
          bullet.sprite.y,
          tank.getSprite().x,
          tank.getSprite().y,
        );

        if (distance < 40) {
          tank.destroy();
          bullet.destroy();
          this.bullets.splice(i, 1);
          this.score += 50;
          this.scoreText.setText("Score: " + this.score);
          this.tanks = this.tanks.filter((t) => t.isAlive);
          break;
        }
      }

      if (!bullet.sprite) continue;

      for (let j = this.skunkPlanes.length - 1; j >= 0; j--) {
        const skunkPlane = this.skunkPlanes[j];
        if (!skunkPlane.isAlive) continue;

        const distance = Phaser.Math.Distance.Between(
          bullet.sprite.x,
          bullet.sprite.y,
          skunkPlane.getSprite().x,
          skunkPlane.getSprite().y,
        );

        if (distance < 40) {
          skunkPlane.destroy();
          bullet.destroy();
          this.bullets.splice(i, 1);
          this.score += 75;
          this.scoreText.setText("Score: " + this.score);
          this.skunkPlanes = this.skunkPlanes.filter((s) => s.isAlive);
          break;
        }
      }
    }

    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      const enemyBullet = this.enemyBullets[i];
      if (!enemyBullet.sprite) continue;

      const distance = Phaser.Math.Distance.Between(
        enemyBullet.sprite.x,
        enemyBullet.sprite.y,
        this.player.sprite.x,
        this.player.sprite.y,
      );

      if (distance < 30) {
        const cause =
          enemyBullet.source === "skunkplane" ? "skunkbullet" : "tankbullet";
        this.playerDeath(cause);
        break;
      }
    }

    if (this.player.sprite.y >= 540) {
      this.playerDeath("ground");
      return;
    }

    for (let i = this.tanks.length - 1; i >= 0; i--) {
      const tank = this.tanks[i];
      if (!tank.isAlive) continue;

      const distance = Phaser.Math.Distance.Between(
        this.player.sprite.x,
        this.player.sprite.y,
        tank.getSprite().x,
        tank.getSprite().y,
      );

      if (distance < 40) {
        this.playerDeath("tank");
        return;
      }
    }

    for (let i = this.animals.length - 1; i >= 0; i--) {
      const animal = this.animals[i];
      if (!animal.isAlive) continue;

      const distance = Phaser.Math.Distance.Between(
        this.player.sprite.x,
        this.player.sprite.y,
        animal.getSprite().x,
        animal.getSprite().y,
      );

      if (distance < 35) {
        this.playerDeath("animal");
        return;
      }
    }

    for (let i = this.skunkPlanes.length - 1; i >= 0; i--) {
      const skunkPlane = this.skunkPlanes[i];
      if (!skunkPlane.isAlive) continue;

      const distance = Phaser.Math.Distance.Between(
        this.player.sprite.x,
        this.player.sprite.y,
        skunkPlane.getSprite().x,
        skunkPlane.getSprite().y,
      );

      if (distance < 40) {
        this.playerDeath("skunkplane");
        return;
      }
    }
  }

  playerDeath(cause) {
    if (this.isPlayerDead) return;
    this.isPlayerDead = true;

    const messagesByType = {
      tankbullet: [
        "Shot down by woodland artillery!\nThose cute critters have deadly aim.",
        "A fluffy bunny's tank battalion got you!\nThose cotton-tailed commandos don't mess around.",
        "Taken down by a woodland creature!\nThat squirrel has better aim than you.",
        "Enemy fire claims another victim!\nMaybe invest in some armor?",
        "A chipmunk's military precision ended your flight!\nMaybe stick to paper airplanes?",
      ],
      skunkbullet: [
        "Shot down by a skunk plane!\nThose flying rodents have surprising aim.",
        "A skunk's aerial assault got you!\nYou've been skunked.",
        "Taken out by skunk fire!\nThe smell of defeat is in the air.",
        "A flying skunk outgunned you!\nHow embarrassing.",
        "Skunk plane bullets found their mark!\nYou smell like failure.",
      ],
      tank: [
        "You crashed into a tank!\nThat's not how you're supposed to destroy them.",
        "Kamikaze isn't a valid strategy!\nUse bombs next time.",
        "Face-planted into enemy armor!\nThe tank is fine. You're not.",
        "Tried to headbutt a tank!\nSpoiler: The tank won.",
        "Crashed into a bunny's war machine!\nThey didn't even feel it.",
      ],
      animal: [
        "Crashed into an adorable animal!\nHow do you feel about yourself now?",
        "A fluffy woodland creature ended your flight!\nIt didn't even notice.",
        "You just crashed into a bunny!\nIt's more embarrassed for you than hurt.",
        "Defeated by a cute forest dweller!\nYour pilot license is revoked.",
        "Ran into a chipmunk!\nIt's judging you right now.",
      ],
      skunkplane: [
        "Mid-air collision with a skunk plane!\nNow you both smell terrible.",
        "Crashed into enemy aircraft!\nThat's not how dogfighting works.",
        "A skunk pilot outmaneuvered you!\nAnd skunks can barely fly.",
        "Collided with a flying skunk!\nThe embarrassment is worse than the crash.",
        "You and a skunk plane had a disagreement!\nThe skunk won.",
      ],
      ground: [
        "You crashed into the ground!\nGravity: 1, You: 0.",
        "Lawn dart achievement unlocked!\nToo bad it's fatal.",
        "The ground came out of nowhere!\nOh wait, it was always there.",
        "Forgot how to fly up!\nThe earth remembers though.",
        "Became one with the terrain!\nPermanently.",
      ],
    };

    const messages = messagesByType[cause] || messagesByType.tankbullet;
    const message = Phaser.Math.RND.pick(messages);

    const explosion = this.add.text(
      this.player.sprite.x,
      this.player.sprite.y,
      "💥",
      { fontSize: "128px" },
    );
    explosion.setOrigin(0.5, 0.5);

    this.player.sprite.setVisible(false);

    this.tweens.add({
      targets: explosion,
      alpha: 0,
      scale: 2,
      duration: 1000,
      onComplete: () => {
        explosion.destroy();
        this.showDeathMessage(message);
      },
    });
  }

  showDeathMessage(message) {
    const bg = this.add.rectangle(600, 300, 800, 300, 0x000000, 0.9);
    bg.setScrollFactor(0);

    const text = this.add.text(600, 250, message, {
      fontSize: "24px",
      fill: "#ffffff",
      align: "center",
      wordWrap: { width: 700 },
    });
    text.setOrigin(0.5);
    text.setScrollFactor(0);

    const button = this.add.text(600, 380, "OK (Press Space)", {
      fontSize: "20px",
      fill: "#ffff00",
      backgroundColor: "#333333",
      padding: { x: 20, y: 10 },
    });
    button.setOrigin(0.5);
    button.setScrollFactor(0);

    const spaceKey = this.input.keyboard.addKey(
      Phaser.Input.Keyboard.KeyCodes.SPACE,
    );
    spaceKey.once("down", () => {
      bg.destroy();
      text.destroy();
      button.destroy();
      this.respawnPlayer();
    });
  }

  respawnPlayer() {
    this.lives--;
    this.livesText.setText("Lives: " + this.lives);

    if (this.lives <= 0) {
      this.gameOver();
    } else {
      this.player.sprite.setVisible(true);
      this.player.sprite.setPosition(this.cameras.main.scrollX + 200, 300);
      this.isPlayerDead = false;

      for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
        this.enemyBullets[i].destroy();
      }
      this.enemyBullets = [];
    }
  }

  gameOver() {
    const grades = [
      {
        min: 0,
        max: 50,
        grade: "F-",
        message: "Did you even try? A blind mole could do better.",
      },
      {
        min: 51,
        max: 100,
        grade: "F",
        message: "Pathetic. The animals are laughing at you.",
      },
      {
        min: 101,
        max: 200,
        grade: "D-",
        message: "Barely functional. Like a paper airplane in a hurricane.",
      },
      {
        min: 201,
        max: 300,
        grade: "D",
        message: "Mediocre at best. The bunnies send their regards.",
      },
      {
        min: 301,
        max: 500,
        grade: "C-",
        message: "Meh. You fly like a drunk pigeon.",
      },
      {
        min: 501,
        max: 700,
        grade: "C",
        message: "Average. Congrats on being forgettable.",
      },
      {
        min: 701,
        max: 1000,
        grade: "B-",
        message: "Not terrible, but still pretty bad.",
      },
      {
        min: 1001,
        max: 1500,
        grade: "B",
        message: "Decent, I guess. For an amateur.",
      },
      {
        min: 1501,
        max: 2000,
        grade: "A-",
        message: "Good job! Too bad the woodland creatures still won.",
      },
      {
        min: 2001,
        max: 99999,
        grade: "A",
        message: "Impressive! You still lost to cute animals though.",
      },
    ];

    const result = grades.find(
      (g) => this.score >= g.min && this.score <= g.max,
    );

    const bg = this.add.rectangle(600, 300, 900, 400, 0x000000, 0.95);
    bg.setScrollFactor(0);

    const title = this.add.text(600, 180, "GAME OVER", {
      fontSize: "48px",
      fill: "#ff0000",
      fontStyle: "bold",
    });
    title.setOrigin(0.5);
    title.setScrollFactor(0);

    const scoreText = this.add.text(600, 250, `Final Score: ${this.score}`, {
      fontSize: "32px",
      fill: "#ffffff",
    });
    scoreText.setOrigin(0.5);
    scoreText.setScrollFactor(0);

    const gradeText = this.add.text(600, 300, `Grade: ${result.grade}`, {
      fontSize: "36px",
      fill: "#ffff00",
      fontStyle: "bold",
    });
    gradeText.setOrigin(0.5);
    gradeText.setScrollFactor(0);

    const messageText = this.add.text(600, 360, result.message, {
      fontSize: "20px",
      fill: "#ffffff",
      align: "center",
      wordWrap: { width: 800 },
    });
    messageText.setOrigin(0.5);
    messageText.setScrollFactor(0);

    const restartText = this.add.text(600, 430, "Press R to Restart", {
      fontSize: "18px",
      fill: "#00ff00",
    });
    restartText.setOrigin(0.5);
    restartText.setScrollFactor(0);

    const rKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
    rKey.once("down", () => {
      this.scene.restart();
    });
  }

  update(time, delta) {
    this.player.update(time, delta);

    this.cameras.main.scrollX += this.cameraScrollSpeed * (delta / 1000);

    for (let i = this.clouds.length - 1; i >= 0; i--) {
      this.clouds[i].update(this.cameraScrollSpeed, delta);

      if (this.clouds[i].getX() < this.cameras.main.scrollX - 200) {
        this.clouds[i].destroy();
        this.clouds.splice(i, 1);
      }
    }

    if (this.cameras.main.scrollX + 1200 > this.nextCloudSpawnX) {
      this.spawnNewCloud();
    }

    for (let i = this.bombs.length - 1; i >= 0; i--) {
      this.bombs[i].update();

      if (!this.bombs[i].sprite) {
        this.bombs.splice(i, 1);
      }
    }

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      this.bullets[i].update();

      if (!this.bullets[i].sprite) {
        this.bullets.splice(i, 1);
      }
    }

    for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
      this.enemyBullets[i].update();

      if (!this.enemyBullets[i].sprite) {
        this.enemyBullets.splice(i, 1);
      }
    }

    this.checkCollisions();

    if (this.cameras.main.scrollX > this.nextAnimalSpawnX - 1000) {
      this.spawnNewAnimals();
    }

    if (this.cameras.main.scrollX > this.nextTankSpawnX - 1000) {
      this.spawnTank();
    }

    if (this.cameras.main.scrollX + 1200 > this.nextSkunkPlaneSpawnX) {
      this.spawnSkunkPlane();
    }
  }
}
