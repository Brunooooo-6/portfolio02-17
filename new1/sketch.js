let font;
let points = [];
const msg = "NEW";
const fontSize = 450;

function preload() {
  // textToPoints requires a loaded font file.
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);

  // 1. Calculate center alignment
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Convert text to coordinate points
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.1, // Controls density of points
    simplifyThreshold: 0
  });

  // 3. Create a Mover for every point
  for (let p of pts) {
    points.push(new Mover(p.x, p.y));
  }
}

function draw() {
  background(255);

  for (let p of points) {
    p.update();
    p.show();
  }
}

class Mover {
  constructor(x, y) {
    this.pos = createVector(x, y);
    this.home = createVector(x, y);
  }

  update() {
    // We don't need complex physics here, just checking distance to mouse
    this.d = dist(mouseX, mouseY, this.pos.x, this.pos.y);
  }

  show() {
    push();
    translate(this.pos.x, this.pos.y);

    // If mouse is close, turn into a red line (matching your original logic)
    if (this.d < 120) {
      stroke(255, 0, 0); // Pure Red as requested
      strokeWeight(3);
      rotate(QUARTER_PI);
      line(-8, 0, 8, 0);
    } else {
      // Otherwise, stay as a light grey point
      stroke(200);
      strokeWeight(2);
      point(0, 0);
    }
    pop();
  }
}
