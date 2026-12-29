const ROT_SPEED = 0.03;
const AVG_SPEED_MODIFIER = 0.05;
const STEERING_SPEED_MODIFIER = 0.025;
const NEARNESS_THRESHOLD = 60;

class Boid {
  constructor(id, position, rotation, velocity, actualVelocity) {
    this.id = id;
    this.position = position;
    this.color = 'blue';
    this.rotation = rotation;
    this.length = 12;
    this.velocity = velocity; 
    this.actualVelocity = actualVelocity;
  }
  findDistanceVectorWithBoid(boid) {
    return Vector.sub(boid.position, this.position)
  }
  findDistanceWithBoid(boid) {
    const difference = this.findDistanceVectorWithBoid(boid)
    return difference.mag()
  }
  findDistanceVectorWithCursor(){
    return Vector.sub(new Vector(mouseX, mouseY), this.position)
  }
  findKClosestNeighbors(k, boids) {
    if (k >= boids.length) {throw new Error("Number of closest neighbors desired is larger than possible neighbor amount.")}
    const distances = {};
    for (const boid of boids) { // O(n)
        // implement chunking here
      if (this.id === boid.id) { continue }
        const distance = this.findDistanceWithBoid(boid)
        if (!(distance in distances)) {
          distances[distance] = [boid]
        } else {
          distances[distance].push(boid)
        }
    }
    const keysSorted = Object.keys(distances).sort((a,b) => a-b); // O(nlogn)
    
    let neighborsSorted = []
    for (let i = 0; i < k; i++) { // O(n) --> O(k)
      const key = keysSorted[i]
      neighborsSorted = neighborsSorted.concat(distances[key])
    }
    return neighborsSorted
  }
  findAverageLocalRotation(neighbors) {
    if (neighbors.length === 0 ) {
      return 0
    }
    const sumRotation = neighbors.reduce((acc, current) => Vector.add(acc, current.rotation), new Vector());
    
    // find a lerp between that target and our rotation
    const targetRotation = sumRotation.normalize()
    const gap = Vector.sub(targetRotation, this.rotation)
    const step = Vector.mult(gap, ROT_SPEED)
    this.rotation.add(step).normalize()
  }
  findAverageLocalSpeed(neighbors) {
    if (neighbors.length === 0 ) {
      return 0
    }
    const speedTotal = neighbors.reduce(
      (acc, current) => acc + current.velocity, 0)
    const speedAvg = speedTotal/(neighbors.length)
    return speedAvg - this.velocity // target vector
  }
  findSteerTowardsFriends(neighbors){
    if (neighbors.length === 0 ) {
      return 0
    }
    const positionTotal = neighbors.reduce(
      (acc, current) => Vector.add(acc, current.position), new Vector())
    const averagePosition = Vector.div(positionTotal, neighbors.length)
    const gap = Vector.sub(averagePosition, this.position)
    const step = Vector.mult(gap, 0.005)
    this.rotation.add(step).normalize()

  }
  findAverageLocalSteer(neighbors) {
    const cursorDistanceVector = this.findDistanceVectorWithCursor()
    if (cursorDistanceVector.mag() < 50) {
      const inverseDistanceVector = Vector.mult(cursorDistanceVector, -1).normalize();
       const distanceScalingFactor = (1/(cursorDistanceVector.mag() + 0.00001))**0.3 * 3
       const scaler = STEERING_SPEED_MODIFIER + distanceScalingFactor
      const step = Vector.mult(inverseDistanceVector, scaler)
      this.rotation.add(step).normalize()
      this.velocity += 0.05
    }
    if (neighbors.length === 0 ) {
      return 0
    }
   for (const boid of neighbors) {
     if (this.findDistanceWithBoid(boid) < NEARNESS_THRESHOLD) {
       const distanceVector = this.findDistanceVectorWithBoid(boid)
       const inverseDistanceVector = Vector.mult(distanceVector, -1).normalize();
       const distanceScalingFactor = (1/(distanceVector.mag() + 0.00001))**1.3 * 0.5
       const scaler = STEERING_SPEED_MODIFIER + distanceScalingFactor
        const step = Vector.mult(inverseDistanceVector, scaler)
        this.rotation.add(step).normalize()
     }
   }
   return 0 
  }
  updateVelocity(neighbors) {
    // velocity should update from alignment
    const target = this.findAverageLocalSpeed(neighbors);
    const stepFromAverage = target * AVG_SPEED_MODIFIER;

    // velocity should update from steering
    const steer = this.findAverageLocalSteer(neighbors);
    const stepFromSteering = steer * STEERING_SPEED_MODIFIER;
    // todo
    
    this.velocity += stepFromAverage;
    this.velocity += stepFromSteering;
  }
  updatePosition() {
    this.position.add(Vector.mult(this.rotation, this.velocity))
    // wrap around if out of bounds
    if (this.position.x > width + 5){
      this.position.x = -4
    } else if (this.position.x < -5) {
      this.position.x = width + 4
    }
    if (this.position.y > height + 5) {
      this.position.y = -4
    } else if (this.position.y < -5) {
      this.position.y = height + 4
    }
  }
  draw() {
    const endDirection = Vector.mult(this.rotation,this.length)
    drawArrow(this.position, endDirection, this.color);
  }
}