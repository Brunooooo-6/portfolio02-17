let font;
let particles = [];
let msg = "DYNAMIC";
let fontSize = 150;

function preload() {
  // Stable CDN link for SourceCodePro
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1050, 600); // Fixed size as requested
  
  if (font) {
    let options = { sampleFactor: 0.2 };
    
    // 1. Get the raw boundaries of the text
    let bounds = font.textBounds(msg, 0, 0, fontSize);
    
    // 2. Calculate the "True Center" 
    // We take the canvas center and subtract half the text width/height, 
    // then subtract the bounds.x/y to remove the font's internal padding.
    let x = width / 2 - (bounds.w / 2 + bounds.x);
    let y = height / 2 - (bounds.h / 2 + bounds.y);
    
    let pts = font.textToPoints(msg, x, y, fontSize, options);
    
    for (let p of pts) {
      particles.push(new Particle(p.x, p.y));
    }
  }
}

function draw() {
  background(0, 40); // Flowing trails
  for (let p of particles) {
    p.behaviors();
    p.update();
    p.show();
  }
}

class Particle {
  constructor(x, y) {
    // Start at random positions for a "gathering" effect
    this.pos = createVector(random(width), random(height));
    this.target = createVector(x, y);
    this.vel = p5.Vector.random2D();
    this.acc = createVector();
    this.maxspeed = 7;
    this.maxforce = 0.5;
  }

  behaviors() {
    let arrive = this.arrive(this.target);
    let mouse = createVector(mouseX, mouseY);
    let flee = this.flee(mouse);
    
    // Your requested "dropping" design
    let gravity = createVector(0, 0.12); 

    this.applyForce(arrive);
    this.applyForce(flee);
    this.applyForce(gravity);
  }

  applyForce(f) { this.acc.add(f); }

  update() {
    this.pos.add(this.vel);
    this.vel.add(this.acc);
    this.acc.mult(0);
    this.vel.mult(0.95); // Liquid friction
  }

  show() {
    stroke(0, 255, 255);
    strokeWeight(2);
    point(this.pos.x, this.pos.y);
  }

  arrive(target) {
    let desired = p5.Vector.sub(target, this.pos);
    let d = desired.mag();
    let speed = d < 100 ? map(d, 0, 100, 0, this.maxspeed) : this.maxspeed;
    desired.setMag(speed);
    return p5.Vector.sub(desired, this.vel).limit(this.maxforce);
  }

  flee(target) {
    let desired = p5.Vector.sub(target, this.pos);
    if (desired.mag() < 100) {
      desired.setMag(this.maxspeed).mult(-1);
      return p5.Vector.sub(desired, this.vel).limit(this.maxforce * 2);
    }
    return createVector(0, 0);
  }
}