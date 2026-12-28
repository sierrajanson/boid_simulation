/** 
 * design doc:
 * https://docs.google.com/document/d/1QeyG-8LBhwsaHp_810bZTDOD0OdMtNHvdzpX0lztkvE/edit?usp=sharing
 * 
 * boids
 * three laws of boids:
 *
 * 1. alignment (steer towards average velocity of nearby friends) ✓
 * 2. separation (don't hit friends) ✓ (kind of)
 * 3. cohesion (steer towards average position of friends) ✓
 * fireflies
 * move away from p5
 * then parallelize code
 */

const BOID_COUNT = 100;
const CLOSEST_NEIGHBORS = 60;
const BOIDS = [];

// ---- claude chunk to help convert from p5 to html5 ---- //
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let mouseX = 0;
let mouseY = 0;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});
// ---- end of claude chunk ---- //

// ---- claude chunk for fps counter ---- //
let frameCount = 0;
let fps = 0;
let lastFpsUpdate = performance.now();
//  ---- //


function setup() {
  resizeCanvas();

  // create BOIDS
  for (let i = 0; i < BOID_COUNT; i++) {
    const randomX = Math.random()*200 + 100;
    const randomY = Math.random()*200 + 100;
    const pos = new Vector(randomX, randomY);
    const rotation = new Vector(Math.random()*2 -1, Math.random()*2 -1).normalize();
    const velocity = Math.random()*5
    const actualVelocity = new Vector(Math.random()*10 - 5, Math.random()*10 - 5)
    BOIDS.push(new Boid(i, pos, rotation, velocity, actualVelocity));
  }
  
}

function draw() {
  // ---- claude chunk to replace background(220) ---- //
  ctx.fillStyle = "rgb(220, 220, 220)";
  ctx.fillRect(0, 0, width, height);
  // ---- //
  // const endDirection = Vector.mult(new Vector(1,2),12)
  // drawArrow(new Vector(100,300), endDirection, 'blue');

  for (let i = 0; i < BOID_COUNT; i++) {
    const closestNeighbors = BOIDS[i].findKClosestNeighbors(CLOSEST_NEIGHBORS,BOIDS)
    BOIDS[i].findAverageLocalRotation(closestNeighbors)
    BOIDS[i].updateVelocity(closestNeighbors)
    BOIDS[i].findSteerTowardsFriends(closestNeighbors)
    BOIDS[i].updatePosition()
    BOIDS[i].draw();
  }

  // ---- claude chunk for fps counter ---- //
  frameCount++;
  const now = performance.now();
  if (now - lastFpsUpdate >= 1000) {
    fps = frameCount;
    frameCount = 0;
    lastFpsUpdate = now;
  }

  ctx.fillStyle = "black";
  ctx.font = "16px monospace";
  ctx.textAlign = "right";
  ctx.textBaseline = "top";
  ctx.fillText(`${fps} fps`, width - 10, 10);
  // ---- //

  requestAnimationFrame(draw);
}

// ---- from claude ---- //
setup();
requestAnimationFrame(draw);
// ---- //
