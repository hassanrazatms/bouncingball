// Ball class representing each bouncing ball
class Ball {
  constructor(x, y, radius, color, velocityX, velocityY) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.color = color;
    this.velocityX = velocityX;
    this.velocityY = velocityY;
  }

  // Draw the ball using canvas context
  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  // Update position, check collision with walls and bounce
  update(canvas) {
    this.x += this.velocityX;
    this.y += this.velocityY;

    // Bounce off left or right walls
    if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
      this.velocityX = -this.velocityX;
      this.x = this.x + this.radius > canvas.width ? canvas.width - this.radius : this.radius;
    }

    // Bounce off top or bottom walls
    if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
      this.velocityY = -this.velocityY;
      this.y = this.y + this.radius > canvas.height ? canvas.height - this.radius : this.radius;
    }
  }
}

// Bonus: MovingBall extends Ball adding acceleration
class MovingBall extends Ball {
  constructor(x, y, radius, color, velocityX, velocityY, accelerationX = 0, accelerationY = 0) {
    super(x, y, radius, color, velocityX, velocityY);
    this.accelerationX = accelerationX;
    this.accelerationY = accelerationY;
  }

  update(canvas) {
    // Apply acceleration to velocity
    this.velocityX += this.accelerationX;
    this.velocityY += this.accelerationY;
    super.update(canvas);
  }
}

// Utility function to generate random color hex
function randomColor() {
  return '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
}

// Utility function to generate random number between min and max
function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

// Setup canvas and context
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 600;
canvas.height = 400;

// Array to hold balls
const balls = [];

// Initialize balls with random properties
const ballCountInitial = 15;

for (let i = 0; i < ballCountInitial; i++) {
  const radius = randomBetween(10, 20);
  const x = randomBetween(radius, canvas.width - radius);
  const y = randomBetween(radius, canvas.height - radius);
  const color = randomColor();
  const velocityX = randomBetween(-3, 3);
  const velocityY = randomBetween(-3, 3);
  balls.push(new Ball(x, y, radius, color, velocityX, velocityY));
}

// Update ball count display
function updateBallCount() {
  const ballCountDiv = document.getElementById('ballCount');
  ballCountDiv.textContent = `Balls: ${balls.length}`;
}
updateBallCount();

// Animation loop
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  balls.forEach(ball => {
    ball.update(canvas);
    ball.draw(ctx);
  });

  requestAnimationFrame(animate);
}

// Add new ball on canvas click (bonus)
canvas.addEventListener('click', function(event) {
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const radius = randomBetween(10, 20);
  const color = randomColor();
  const velocityX = randomBetween(-3, 3);
  const velocityY = randomBetween(-3, 3);
  balls.push(new Ball(x, y, radius, color, velocityX, velocityY));
  updateBallCount();
});

// Start animation
animate();
