/**
 * from claude; draw's boid arrow that will probably be replaced with art later
 */
function drawArrow(base, vec, myColor) {
  ctx.save();                          // push()
  ctx.strokeStyle = myColor;           // stroke(myColor)
  ctx.lineWidth = 3;                   // strokeWeight(3)
  ctx.fillStyle = myColor;             // fill(myColor)
  ctx.translate(base.x, base.y);       // translate(base.x, base.y)

  // line(0, 0, vec.x, vec.y)
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(vec.x, vec.y);
  ctx.stroke();

  ctx.rotate(Math.atan2(vec.y, vec.x)); // rotate(vec.heading())
  const arrowSize = 7;
  ctx.translate(Math.hypot(vec.x, vec.y) - arrowSize, 0); // translate(vec.mag() - arrowSize, 0)

  // triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0)
  ctx.beginPath();
  ctx.moveTo(0, arrowSize / 2);
  ctx.lineTo(0, -arrowSize / 2);
  ctx.lineTo(arrowSize, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();                       // pop()
}

const roundUpTo50 = (num) => Math.ceil(num / 50) * 50 // from gemini

function makeChunkGrid(chunkWidth=20) {
  const niceWidth = roundUpTo50(window.innerWidth)
  const niceHeight = roundUpTo50(window.innerHeight)
  const x_squares = Math.trunc(niceWidth/chunkWidth)
  const y_squares = Math.trunc(niceHeight/chunkWidth)
  return [niceWidth, niceHeight, x_squares, y_squares]

}

function findChunkId(xpos, ypos) {
  const [niceWidth, niceHeight, x_squares, y_squares] = makeChunkGrid()
  const chunk_x_id = Math.trunc(xpos/niceWidth * x_squares)
  const chunk_y_id = Math.trunc(ypos/niceHeight * y_squares)
  return `${chunk_x_id}_${chunk_y_id}`
}

function findCandidates(k, CHUNKS, BOIDS, chunk_id) {
  // find candidates (all boids with ids in CHUNKS[chunk_id])
  const id_list = CHUNKS[chunk_id]
  const boids_list = []
  for (let i = 0; i < id_list.length; i++) {
    boids_list.push(BOIDS[id_list[i]])
  }
  return boids_list
}