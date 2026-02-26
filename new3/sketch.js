let font;
let particles = [];
const msg = "NEW";
const fontSize = 450;

function preload() {
  // textToPoints requires an external font file
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);
  
  // 1. Calculate boundaries to center the text
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Get points from the font
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.15, // Adjust this for more or fewer particles
    simplifyThreshold: 0
  });

  // 3. Create Particle objects from the points
  for (let i = 0; i < pts.length; i++) {
    particles.push(new Particle(pts[i].x, pts[i].y));
  }
}

function draw() {
  background(255);
  for (let p of particles) {
    p.update();
    p.show();
  }
}

function mousePressed() {
  for (let p of particles) p.reset();
}

class Particle {
  constructor(x, y) {
    this.target = createVector(x, y);
    this.reset();
  }
  
  reset() {
    this.pos = createVector(this.target.x, this.target.y);
    this.size = 0;
  }
  
  update() {
    // lerp creates that smooth "growing" animation
    this.size = lerp(this.size, 6, 0.05);
  }
  
  show() {
    noStroke();
    // Keeping your original blue color
    fill(0, 150, 255, 150);
    ellipse(this.pos.x, this.pos.y, this.size);
  }
}