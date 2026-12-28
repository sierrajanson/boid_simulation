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