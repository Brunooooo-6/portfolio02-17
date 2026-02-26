let font;
let particles = [];
const msg = "EVOLVE";
const fontSize = 150;

function preload() {
  // textToPoints requires an external font file
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);
  
  // 1. Calculate boundaries to center the text exactly
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Generate points from the font
  // sampleFactor 0.1 replaces the "spacing" from your old loop
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.1,
    simplifyThreshold: 0
  });

  // 3. Create Organism objects from the points
  for (let i = 0; i < pts.length; i++) {
    particles.push(new Organism(pts[i].x, pts[i].y));
  }
}

function draw() {
  background(20);
  for (let p of particles) {
    p.update();
    p.show();
  }
}

class Organism {
  constructor(x, y) {
    this.pos = createVector(random(width), random(height));
    this.target = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.acc = createVector();
    this.col = color(100, 255, 150);
  }

  update() {
    // Steer toward the target coordinate
    let steer = p5.Vector.sub(this.target, this.pos);
    steer.setMag(0.2);
    this.acc.add(steer);
    this.vel.add(this.acc);
    this.vel.limit(3);
    this.pos.add(this.vel);
    this.acc.mult(0);
    
    // Add a little friction to keep the organisms from shaking too much
    this.vel.mult(0.95);
  }

  show() {
    // Pulsing size animation
    let s = 4 + sin(frameCount * 0.1) * 2;
    noStroke();
    fill(this.col);
    ellipse(this.pos.x, this.pos.y, s);
  }
}