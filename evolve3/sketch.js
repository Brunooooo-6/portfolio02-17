let font;
let particles = [];
let evolved = false;
const msg = "EVOLVE";
const fontSize = 150;

function preload() {
  // textToPoints requires a loaded font file
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);
  
  // 1. Calculate boundaries to center the text exactly
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Generate points from font
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.1, // Adjust density of particles
    simplifyThreshold: 0
  });

  // 3. Create Mover objects
  for (let i = 0; i < pts.length; i++) {
    particles.push(new Mover(pts[i].x, pts[i].y));
  }
}

function draw() {
  background(255);
 

  for (let p of particles) {
    p.update();
    p.show();
  }
}

function keyPressed() {
  if (key === ' ') {
    evolved = !evolved;
  }
}

class Mover {
  constructor(x, y) {
    this.home = createVector(x, y);
    // Start at random positions on the canvas
    this.pos = createVector(random(width), random(height));
    // Create a random target for the "evolved" state
    this.randomTarget = createVector(random(width), random(height));
  }

  update() {
    // Determine the current target based on global state
    let target = evolved ? this.randomTarget : this.home;
    
    // Smooth movement toward target
    this.pos.x = lerp(this.pos.x, target.x, 0.08);
    this.pos.y = lerp(this.pos.y, target.y, 0.08);
  }

  show() {
    // Color logic: Orange if evolved, Black if word
    if (evolved) {
      stroke(255, 100, 0); 
    } else {
      stroke(0);
    }
    
    strokeWeight(4);
    point(this.pos.x, this.pos.y);
  }
}