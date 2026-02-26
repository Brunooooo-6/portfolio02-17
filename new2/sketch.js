let font;
let points = [];
let scanY = 0;
const msg = "NEW";
const fontSize = 450;

function preload() {
  // textToPoints requires an external font file
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);
  
  // 1. Center the text mathematically
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Get the points from the font
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.2, 
    simplifyThreshold: 0
  });

  // 3. Store these as simple objects
  for (let p of pts) {
    points.push({ x: p.x, y: p.y });
  }
}

function draw() {
  background(0, 25). // Ghosting/Trail effect
  
  // 4. Draw the Laser Line
  stroke(255, 0, 0); // Red laser as requested
  strokeWeight(2);
  line(0, scanY, width, scanY);
  
  // 5. Check points against the laser position
  for (let p of points) {
    // If the point is close to the laser's current Y position
    if (abs(p.y - scanY) < 3) {
      fill(255, 0, 0);
      noStroke();
      // Draw a "glitchy" rectangle at the point
      rect(p.x, p.y, 4, 4);
      
      // Optional: Add a spark/glow
      fill(255, 0, 0, 50);
      ellipse(p.x, p.y, 10, 10);
    }
  }
  
  // Move the laser
  if (mouseIsPressed) {
    scanY = mouseY;
  } else {
    scanY = (scanY + 3) % height;
  }
}