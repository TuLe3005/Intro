let targetRotateLeft = 180; // target rotation for the left page. 
let targetRotateRight = -180; // target rotation for the right page. 

function drawOutLeftPageFront() { // draw the front of the left page, which will be on top of the back of the left page when the page is open
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128; 

    let hingeX = -width / 4 + 28; 
    let hingeY = (-height /2) + 64; 

    push(); 
    translate(hingeX, hingeY, 1); 
    rotateY(rotateLeft); 

    beginShape(); 
    fill(254, 251, 244);
    stroke(0);
    strokeWeight(1);
    vertex(0,0,0); 
    vertex(-pageWidth, 0, 0); 
    vertex(-pageWidth, pageHeight, 0); 
    vertex(0, pageHeight, 0); 
    endShape(CLOSE);

    fill(30); 
    translate(0, 0, -2);
    noStroke(); 
    rect(-pageWidth - 4, -4, 8, 8); 
    rect(-pageWidth - 4, pageHeight -4, 8, 8);

    push(); 
    translate(-pageWidth-1, pageHeight-32, 0); 
    fill(30); 
    noStroke(); 
    rect(0, 0, pageWidth, 32);
    pop();

    drawLeftFrontContent(); 
}

function drawOutLeftPageBack() { // draw the back of the left page, which will be under the front of the left page when the page is open
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128; 

    let hingeX = -width / 4 + 28; 
    let hingeY = (-height /2) + 64; 

    push(); 
    translate(hingeX, hingeY, -0.5); 
    rotateY(rotateLeft); 

    beginShape(); 
    fill(65, 101, 228);
    stroke(0);
    strokeWeight(1);
    vertex(0,0,0); 
    vertex(-pageWidth, 0, 0); 
    vertex(-pageWidth, pageHeight, 0); 
    vertex(0, pageHeight, 0); 
    endShape(CLOSE);

    push(); 
    translate(1, 0, 2); 
    fill(65, 101, 228); 
    noStroke(); 
    rect(-pageWidth, 0, pageWidth, pageHeight);
    pop();

    push();
    fill(255); 
    noStroke();
    textFont(myFontBold);
    textSize(64);
    translate(-pageWidth+16, 0, 3); 
    textAlign(LEFT, TOP); 
    text('EDUCATIONAL\nROADMAP', 0, 0, pageWidth - 100);
    pop(); 

    pop();
}

function drawOutRightPageFront() { // draw the front of the right page, which will be on top of the back of the right page when the page is open
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128; 

    let hingeX = width / 4 - 28; 
    let hingeY = (-height /2) + 64; 

    push(); 
    translate(hingeX, hingeY, 1); 
    rotateY(rotateRight); 

    beginShape(); 
    fill(254, 251, 244);
    stroke(0);
    strokeWeight(1);
    vertex(0,0,0); 
    vertex(pageWidth, 0, 0); 
    vertex(pageWidth, pageHeight, 0); 
    vertex(0, pageHeight, 0); 
    endShape(CLOSE);

    push(); 
    translate(hingeX -4, 0, -1);
    fill(0); 
    noStroke(); 
    rect(-8, -4, 8, 8); 
    rect(-8, pageHeight -4, 8, 8);
    pop();

    push(); 
    translate(0, pageHeight-32, -1); 
    fill(30); 
    noStroke(); 
    rect(0, 0, pageWidth, 32);
    pop();
    
    drawRightFrontContent();
    pop(); 
}

function drawOutRightPageBack() { // draw the back of the right page, which will be under the front of the right page when the page is open
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128; 

    let hingeX = width / 4 - 28; 
    let hingeY = (-height /2) + 64; 

    push(); 
    translate(hingeX, hingeY, -0.5); 
    rotateY(rotateRight); 

    beginShape(); 
    fill(254, 251, 244);
    stroke(0);
    strokeWeight(1);
    vertex(0,0,0); 
    vertex(pageWidth, 0, 0); 
    vertex(pageWidth, pageHeight, 0); 
    vertex(0, pageHeight, 0); 
    endShape(CLOSE);

    push(); 
    translate(hingeX -4, 0, 0);
    fill(0); 
    noStroke(); 
    rect(-8, -4, 8, 8); 
    rect(-8, pageHeight -4, 8, 8);
    pop();

    push(); 
    translate(1, 0, 2); 
    fill(65, 101, 228); 
    noStroke(); 
    rect(-1, 0, pageWidth, pageHeight);
    pop();
    
    pop(); 
}

function mousePressed() {
    let mx = mouseX - width / 2; // move the origin from center to left 
    let my = mouseY - height / 2; // move the origin from center to top

    let pageWidth = width / 4 - 36;
    let pageHeight = height - 128;
    let hingeY = (-height / 2) + 64;

    let leftHingeX = -width / 4 + 28; // The x position of the left hinge (the point around which the left page rotates)
    let rightHingeX = width / 4 - 28; // The x position of the right hinge (the point around which the right page rotates)

    // --- LEFT PAGE LOGIC ---
    let leftIsFlippedRight = (targetRotateLeft === 180); // examine if the target rotation is 180 -> true -> the page is flipped to the right. If the target rotation is 0 -> false -> the page is not flipped to the right (it is either closed or flipped to the left)
    
    let leftMinX = leftIsFlippedRight ? leftHingeX : leftHingeX - pageWidth; // condition ? true : false -> if the page is flipped to the right, the left edge of the page is at the hinge (leftHingeX), if the page is not flipped to the right, the left edge of the page is at the hinge minus the page width (leftHingeX - pageWidth)
    let leftMaxX = leftIsFlippedRight ? leftHingeX + pageWidth : leftHingeX; // if the page is flipped to the right, the right edge of the page is at the hinge plus the page width (leftHingeX + pageWidth), if the page is not flipped to the right, the right edge of the page is at the hinge (leftHingeX)

    if (mx > leftMinX && mx < leftMaxX && my > hingeY && my < hingeY + pageHeight) { // if the mouse click is within the bounds of the left page
        frameRate(30); 
        targetRotateLeft = leftIsFlippedRight ? 0 : 180;
        console.log("Flipped Left Page");
        return; 
    }

    // --- RIGHT PAGE LOGIC ---
    let rightIsFlippedLeft = (targetRotateRight === -180); //examine page right is flipped left or not, if it is -180 -> true 
    
    let rightMinX = rightIsFlippedLeft ? rightHingeX - pageWidth : rightHingeX;
    let rightMaxX = rightIsFlippedLeft ? rightHingeX : rightHingeX + pageWidth;

    if (mx > rightMinX && mx < rightMaxX && my > hingeY && my < hingeY + pageHeight) { // the mouseX > left && mouseX < right ; mouseY > top && mouseY < bottom
        frameRate(30);
        targetRotateRight = rightIsFlippedLeft ? 0 : -180;
        console.log("Flipped Right Page");
    }
}
function drawLeftFrontContent() {
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128; 
    push(); 
    translate(1, 0, 3); 
    beginShape(); 
    stroke(0);
    strokeWeight(1);
    vertex(16, 0, 0);
    vertex(16, pageHeight, 0); 
    pop(); 

    push(); 
    push();
    textFont(myFontBold); 
    translate(-32, 64*2, -3); 
    textSize(64); 
    rotateY(180); 
    text('STARTING\nPOINT', 0, 0);
    pop(); 

    push();
    fill(30); 
    noStroke();
    textFont(myFontNormal);
    textSize(24);
    translate(-64 - 24, 0.33*(pageHeight-8), -5); 
    rotateY(180); 
    textAlign(LEFT, TOP); 
    text('Starting Condition:\nFamily resources', 0, 0, pageWidth - 100);
    textSize(12);
    text('What if this is where your educational journey begins?', 0, 72, pageWidth-100);
    pop();

    pop(); 

    push(); 
    translate(-320, 64*2 +24, -4); 
    image(myArrowLeft, 0, 0);
    myArrowLeft.resize(56, 56);
    pop(); 

    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(-64, 0.26*(pageHeight-8), -4); 
    vertex(0,0,0);
    vertex(0, 0.74*(pageHeight-8), 0)
    endShape(); 
    pop(); 

    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(-64, 4, -4); 
    vertex(0,0,0);
    vertex(0, 0.08*(pageHeight-8), 0)
    endShape(); 
    pop(); 

    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(-3, 0.3*(pageHeight-8), -4); 
    vertex(0,0,0);
    vertex(-pageWidth+3, 0, 0)
    endShape(); 
    pop(); 

    pop();
}

function drawRightFrontContent() {
    let pageWidth = width/4 - 36; 
    let pageHeight = height - 128;

    push(); 
    push();
    textFont(myFontBold); 
    fill(0);
    translate(32, 0.7*pageHeight, -3); 
    textSize(64); 
    rotateY(180); 
    textAlign(RIGHT, TOP); 
    text('DESTI-\nNATION', 0, 0);
    pop(); 

    push();
    fill(30); 
    noStroke();
    textFont(myFontNormal);
    textSize(24);
    translate(432, 0.5*(pageHeight-8), -5); 
    rotateY(180); 
    textAlign(RIGHT, TOP); 
    text('Academic Outcome:\nScore Reached', 0, 0, pageWidth - 100);
    textSize(12);
    text('What if this is how far your journey can go?', 0, 72, pageWidth-100);
    pop();

    pop(); 

    push(); 
    translate(320, 0.78*pageHeight, -4); 
    rotateX(-180);
    image(myArrowRight, 0, 0);
    myArrowRight.resize(56, 56);
    pop(); 

    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(64, 2, -4); 
    vertex(0,0,0);
    vertex(0, 0.70*(pageHeight-8), 0)
    endShape(); 
    pop(); 

    let lineY = 0.1*(pageHeight-8)
    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(64, pageHeight-lineY, -4); 
    vertex(0,0,0);
    vertex(0, lineY, 0)
    endShape(); 
    pop(); 

    push(); 
    beginShape(); 
    stroke(0);
    strokeWeight(0.2); 
    translate(pageWidth, 0.65*(pageHeight-8), -4); 
    vertex(0,0,0);
    vertex(-pageWidth+3, 0, 0)
    endShape(); 
    pop(); 

    pop();
}