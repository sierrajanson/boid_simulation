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
 * then parallelize code
 */

const BOID_COUNT = 2000
const CLOSEST_NEIGHBORS = 15
const BOIDS = []
const CHUNKS = {}

// ---- claude chunk to help convert page setup from p5 to html5 ---- //
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let width = 0;
let height = 0;
let mouseX = 0;
let mouseY = 0;

// if the screen resizes we need to recalculate chunk grid!!!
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

  // setting up chunk manager
  const [w, h, x_squares, y_squares] = makeChunkGrid()
  for (let i = 0; i <= x_squares; i++) {
    for (let j = 0; j <= y_squares; j++) {
      CHUNKS[`${i}_${j}`] = []
    }
  }

  // create BOIDS
  for (let i = 0; i < BOID_COUNT; i++) {
    // * 0.6 to center the starting position
    const randomX = Math.random()*width*0.6 + width*0.5*0.6;
    const randomY = Math.random()*height*0.6 + height*0.5*0.6;
    
    const pos = new Vector(randomX, randomY);
    const rotation = new Vector(Math.random()*2 -1, Math.random()*2 -1).normalize();
    const velocity = Math.random()*5
    const actualVelocity = new Vector(Math.random()*10 - 5, Math.random()*10 - 5)

    const boid = new Boid(i, pos, rotation, velocity, actualVelocity)
    const chunk_id = findChunkId(randomX, randomY)

    CHUNKS[chunk_id].push(boid.id)
    BOIDS.push(boid);
  }


}
function draw() {
  // ---- claude chunk to replace background(220) ---- //
  ctx.fillStyle = "rgb(220, 220, 220)";
  ctx.fillRect(0, 0, width, height);
  // ---- //

  for (let i = 0; i < BOID_COUNT; i++) {
    const boid = BOIDS[i]
    const chunk_id = findChunkId(boid.position.x, boid.position.y)
    const candidateNeighbors = findCandidates(CLOSEST_NEIGHBORS, CHUNKS, BOIDS, chunk_id)
    const closestNeighbors = boid.findKClosestNeighbors((candidateNeighbors.length - 1) % CLOSEST_NEIGHBORS,candidateNeighbors)
    boid.findAverageLocalRotation(closestNeighbors)
    boid.updateVelocity(closestNeighbors)
    boid.findSteerTowardsFriends(closestNeighbors)
    boid.updatePosition()

    boid.draw();

    // update CHUNKS
    const new_chunk_id = findChunkId(boid.position.x, boid.position.y)
    if (new_chunk_id !== chunk_id) {
      CHUNKS[new_chunk_id].push(boid.id)
      CHUNKS[chunk_id] = CHUNKS[chunk_id].filter(item => item !== boid.id);
    }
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
const keys = Object.keys(CHUNKS)
requestAnimationFrame(draw);
// ---- //
