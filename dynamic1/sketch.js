let particles = [];
let myFont;

function preload() {

  myFont = loadFont('https://cdnjs.cloudflare.com/ajax/libs/topcoat/0.8.0/font/SourceCodePro-Bold.otf');
}

function setup() {
  createCanvas(1300, 600);
  
  
  let points = myFont.textToPoints("DYNAMIC", width/2 - 350, height/2 + 40, 150, {
    sampleFactor: 0.15, // Higher number = more particles
    simplifyThreshold: 0
  });

  
  for (let i = 0; i < points.length; i++) {
    let p = points[i];
    particles.push(new Particle(p.x, p.y));
  }
}

function draw() {
  background(0, 50);
  
  // Map mouseX to the vibration intensity
  let intensity = map(mouseX, 0, width, 0, 15);
  
  // Update and display each Particle Object
  for (let p of particles) {
    let x = p.homeX + random(-intensity, intensity);
    let y = p.homeY + random(-intensity, intensity);
    stroke(0, 235, 200);
    strokeWeight(2); // Makes the points slightly more visible
    point(x, y);
  }
}

// The Particle Class (Requirement: Classes and Objects)
class Particle {
  constructor(x, y) {
    this.homeX = x;
    this.homeY = y;
  }
}