let rotateLeft = 180; // This variable is the current rotation of the left page. 
let rotateRight = -180; // This variable is the current rotation of the right page. 

function setup() {
    createCanvas(windowWidth, windowHeight, WEBGL);
    angleMode(DEGREES);
    
}

function preload() {
  myFontNormal = loadFont('../a2_assets/font/SpaceGrotesk-Regular.ttf');
  myFontBold = loadFont('../a2_assets/font/SpaceGrotesk-Bold.ttf');
  myArrowLeft = loadImage('../a2_assets/arrow-left.png');
  myArrowRight = loadImage('../a2_assets/arrow-right.png'); 
  mathTable = loadTable('../a2_assets/math.csv', 'csv', 'header'); 
}

function draw() {
    background(238, 235, 224); 

    rotateLeft = lerp(rotateLeft, targetRotateLeft, 0.1);
    rotateRight = lerp(rotateRight, targetRotateRight, 0.1);

    drawMiddlePage(); 

    drawOutLeftPageBack(); 
    drawOutRightPageBack(); 

    drawOutLeftPageFront();
    drawOutRightPageFront(); 
}

function drawMiddlePage() { // draw the middle page (one will not move)
    let pageWidth = (width /4 - 32) * 2 + 8; 
    let pageHeight = height - 128; 

    push(); 
    translate(-width /4 + 32 - 4, (-height / 2) + 64, -2); 

    beginShape();
    fill(205, 202, 191);
    stroke(0);
    strokeWeight(1);
    vertex(-1,-1.5,0); 
    vertex(pageWidth+1, -1.5, 0); 
    vertex(pageWidth+1, pageHeight+1.5, 0); 
    vertex(-1, pageHeight+1.5, 0); 
    endShape(CLOSE);
    pop();
}



