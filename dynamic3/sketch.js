let font;
let particles = [];
const msg = "DYNAMIC";
const fontSize = 150;

function preload() {
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1050, 600);
  
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.15,
    simplifyThreshold: 0
  });

  for (let i = 0; i < pts.length; i++) {
    particles.push(new Mover(pts[i].x, pts[i].y));
  }
}

function draw() {
  background(0, 40); 

  for (let p of particles) {
    p.behaviors();
    p.update();
    p.show();
  }
}

function mousePressed() {
  for (let p of particles) {
    if (random(1) > 0.5) {
      p.drop();
    }
  }
}

class Mover {
  constructor(x, y) {
    this.target = createVector(x, y);
    this.pos = createVector(x + random(-50, 50), random(-800, -200));
    
    // 1. Give them a high initial downward velocity
    this.vel = createVector(0, random(10, 25)); 
    this.acc = createVector();
    
    // 2. Increase Max Speed for a faster drop
    this.maxSpeed = 20; 
    this.maxForce = 0.8; 
    this.isDropped = false;
  }

  drop() {
    this.isDropped = true;
  }

  behaviors() {
    if (!this.isDropped) return;

    let arrive = this.arrive(this.target);
    let mouse = createVector(mouseX, mouseY);
    let flee = this.flee(mouse);
    
    // 3. Add a strong gravity force to pull them down faster
    let gravity = createVector(0, 0.5); 

    this.applyForce(arrive);
    this.applyForce(flee);
    this.applyForce(gravity);
  }

  applyForce(f) {
    this.acc.add(f);
  }

  update() {
    if (!this.isDropped) return;

    this.pos.add(this.vel);
    this.vel.add(this.acc);
    this.acc.mult(0);
    this.vel.mult(0.97); // Slightly less friction so they don't lose speed
  }

  show() {
    if (!this.isDropped) return;

    stroke(255, 0, 0);
    strokeWeight(3);
    point(this.pos.x, this.pos.y);
    
    // Visual drip tail - elongated for speed
    if (this.vel.mag() > 3) {
      stroke(255, 0, 0, 80);
      line(this.pos.x, this.pos.y, this.pos.x, this.pos.y - 25);
    }
  }

  arrive(target) {
    let desired = p5.Vector.sub(target, this.pos);
    let d = desired.mag();
    
    // This allows the particle to stay at max speed until it is very close
    let speed = d < 50 ? map(d, 0, 50, 0, this.maxSpeed) : this.maxSpeed;
    
    desired.setMag(speed);
    let steer = p5.Vector.sub(desired, this.vel);
    steer.limit(this.maxForce);
    return steer;
  }

  flee(target) {
    let desired = p5.Vector.sub(target, this.pos);
    if (desired.mag() < 80) {
      desired.setMag(this.maxSpeed).mult(-1);
      let steer = p5.Vector.sub(desired, this.vel);
      steer.limit(this.maxForce * 2);
      return steer;
    }
    return createVector(0, 0);
  }
}