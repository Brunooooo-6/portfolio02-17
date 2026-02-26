let font;
let vehicles = [];
const msg = "EVOLVE";
const fontSize = 150;

function preload() {
  // textToPoints requires an external font file (.ttf or .otf)
  font = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1250, 600);
  
  // 1. Calculate boundaries to center the text perfectly
  let bounds = font.textBounds(msg, 0, 0, fontSize);
  let x = width / 2 - (bounds.w / 2 + bounds.x);
  let y = height / 2 - (bounds.h / 2 + bounds.y);

  // 2. Get the points from the font
  // sampleFactor controls the density of points (0.1 is a good start)
  let pts = font.textToPoints(msg, x, y, fontSize, {
    sampleFactor: 0.1, 
    simplifyThreshold: 0
  });

  // 3. Create a Vehicle for every point found
  for (let i = 0; i < pts.length; i++) {
    vehicles.push(new Vehicle(pts[i].x, pts[i].y));
  }
}

function draw() {
  background(20);
  for (let v of vehicles) {
    v.behaviors();
    v.update();
    v.show();
  }
}

class Vehicle {
  constructor(x, y) {
    this.pos = createVector(random(width), random(height));
    this.target = createVector(x, y);
    this.vel = p5.Vector.random2D(); // Start with a little movement
    this.acc = createVector();
    this.maxspeed = 8; // Slightly faster for snappier movement
    this.maxforce = 0.3;
  }

  behaviors() {
    let arrive = this.arrive(this.target);
    let mouse = createVector(mouseX, mouseY);
    let flee = this.flee(mouse);

    this.applyForce(arrive);
    this.applyForce(flee);
  }

  applyForce(f) {
    this.acc.add(f);
  }

  update() {
    this.pos.add(this.vel);
    this.vel.add(this.acc);
    this.acc.mult(0);
    this.vel.mult(0.95); // Adds a bit of fluid drag
  }

  show() {
    // Keeping your purple color
    stroke(150, 100, 255);
    strokeWeight(4);
    point(this.pos.x, this.pos.y);
  }

  arrive(target) {
    let desired = p5.Vector.sub(target, this.pos);
    let d = desired.mag();
    let speed = this.maxspeed;
    if (d < 100) {
      speed = map(d, 0, 100, 0, this.maxspeed);
    }
    desired.setMag(speed);
    let steer = p5.Vector.sub(desired, this.vel);
    steer.limit(this.maxforce);
    return steer;
  }

  flee(target) {
    let desired = p5.Vector.sub(target, this.pos);
    let d = desired.mag();
    if (d < 50) {
      desired.setMag(this.maxspeed);
      desired.mult(-1);
      let steer = p5.Vector.sub(desired, this.vel);
      steer.limit(this.maxforce * 2);
      return steer;
    } else {
      return createVector(0, 0);
    }
  }
}