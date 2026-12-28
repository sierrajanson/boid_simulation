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
 * shift over to VSC
 * then parallelize code
 */

// fireflies
const BOID_COUNT = 100;
const CLOSEST_NEIGHBORS = 15;
const BOIDS = [];

function setup() {
  createCanvas(windowWidth, windowHeight);

  // create BOIDS
  for (let i = 0; i < BOID_COUNT; i++) {
    const randomX = Math.random()*200 + 100;
    const randomY = Math.random()*200 + 100;
    const pos = createVector(randomX, randomY);
    const rotation = createVector(Math.random()*2 -1, Math.random()*2 -1).normalize();
    const velocity = Math.random()*5
    const actualVelocity = createVector(Math.random()*10 - 5, Math.random()*10 - 5)
    BOIDS.push(new Boid(i, pos, rotation, velocity, actualVelocity));
  }
  
}

function draw() {
  background(220);  
  for (let i = 0; i < BOID_COUNT; i++) {
    const closestNeighbors = BOIDS[i].findKClosestNeighbors(CLOSEST_NEIGHBORS,BOIDS)
    BOIDS[i].findAverageLocalRotation(closestNeighbors)
    BOIDS[i].updateVelocity(closestNeighbors)
    BOIDS[i].findSteerTowardsFriends(closestNeighbors)
    // BOIDS[i].findAverageLocalVelocityVector(closestNeighbors)
    // BOIDS[i].addRandomnessToVelocity()
    BOIDS[i].updatePosition()
    BOIDS[i].draw();
  }
}