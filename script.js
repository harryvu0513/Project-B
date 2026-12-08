var mugNote = 'The tea goes cold before I finish the problem set. Every time.';
var plantNote = 'It leans toward the window. I turn it on Sundays and it forgets by Tuesday.';
var cardNote = 'Line 2 at rush hour: forty minutes of other people\'s elbows and one good song.';
var emptyNote = 'Something belongs here. It isn\'t online. It\'s sealed in a box.';

var glassX = 60;
var glassY = 40;
var glassW = 680;
var glassH = 430;
var bottom = glassY + glassH;

var night = false;
var fog;
var noteText;
var toggleButton;

var backHeights = [150, 200, 120, 230, 170, 140, 210, 180, 130, 220, 160, 190, 140, 200, 170];
var frontHeights = [100, 160, 220, 130, 180, 110, 250, 150, 200, 120, 170, 240, 140, 190, 130];

var starX = [];
var starY = [];
var rainX = [];
var rainY = [];
var trainX = glassX - 200;

var lastX = -1;
var lastY = -1;
var hasWiped = false;

function setup() {
  var holder = select('#holder');
  var scene = createCanvas(800, 500);

  var hour = new Date().getHours();
  if (hour >= 18 || hour < 6) {
    night = true;
  }

  for (var i = 0; i < 60; i++) {
    starX.push(glassX + random(glassW));
    starY.push(glassY + random(200));
  }
  for (var r = 0; r < 90; r++) {
    rainX.push(glassX + random(glassW));
    rainY.push(glassY + random(glassH));
  }

  fog = createGraphics(glassW, glassH);
  fog.background('#dee5f0');

  noteText = createP('Move across the glass to wipe off the fog.');
  noteText.id('note');

  toggleButton = createButton('');
  toggleButton.id('toggle');
  toggleButton.mousePressed(toggleDayNight);
  updateButton();

  var mugButton = createButton('The mug');
  mugButton.mousePressed(function () {
    showNote('mug');
  });
  var plantButton = createButton('The plant');
  plantButton.mousePressed(function () {
    showNote('plant');
  });
  var cardButton = createButton('The metro card');
  cardButton.mousePressed(function () {
    showNote('card');
  });
  var emptyButton = createButton('The empty spot');
  emptyButton.mousePressed(function () {
    showNote('empty');
  });

  if (holder) {
    scene.parent(holder);
    noteText.parent(holder);
    toggleButton.parent(holder);
    mugButton.parent(holder);
    plantButton.parent(holder);
    cardButton.parent(holder);
    emptyButton.parent(holder);
  }
}

function wipeFog(x, y) {
  fog.erase();
  fog.stroke(0);
  fog.strokeWeight(50);
  if (lastX < 0) {
    fog.line(x - glassX, y - glassY, x - glassX, y - glassY);
  } else {
    fog.line(lastX - glassX, lastY - glassY, x - glassX, y - glassY);
  }
  fog.noErase();
  lastX = x;
  lastY = y;

  if (!hasWiped) {
    hasWiped = true;
    noteText.html('Now click the sun or moon, or the things on the sill.');
  }
}

function growFog() {
  fog.noStroke();
  fog.fill(222, 229, 240, 5);
  fog.rect(0, 0, glassW, glassH);
}

function drawSky() {
  if (night) {
    fill('#141a45');
  } else {
    fill('#9fd0f5');
  }
  rect(glassX, glassY, glassW, glassH);

  if (night) {
    fill('white');
    for (var i = 0; i < starX.length; i++) {
      rect(starX[i], starY[i], 2, 2);
    }
    fill('#f5f0d7');
    circle(604, 115, 40);
  } else {
    fill('#ffe680');
    circle(604, 115, 48);
  }
}

function drawBuildings() {
  if (night) {
    fill('#232a5c');
  } else {
    fill('#9aaac8');
  }
  for (var i = 0; i < 15; i++) {
    rect(glassX + i * 45, bottom - backHeights[i], 40, backHeights[i]);
  }

  if (night) {
    fill('#0f1236');
  } else {
    fill('#5d6f93');
  }
  for (var j = 0; j < 15; j++) {
    rect(glassX + 20 + j * 45, bottom - frontHeights[j], 35, frontHeights[j]);
  }

  if (night) {
    fill('#ffd66e');
    for (var k = 0; k < 15; k++) {
      var bx = glassX + 20 + k * 45;
      for (var wy = bottom - frontHeights[k] + 12; wy < bottom - 10; wy += 20) {
        for (var wx = bx + 7; wx < bx + 28; wx += 12) {
          if ((k + round(wx) + round(wy)) % 3 == 0) {
            rect(wx, wy, 4, 6);
          }
        }
      }
    }
  }

  if (night) {
    fill('#ff78aa');
  } else {
    fill('#4b5878');
  }
  rect(458, bottom - 330, 6, 330);
  circle(461, bottom - 190, 44);
  circle(461, bottom - 300, 26);
}

function drawTrain() {
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.rect(glassX, glassY, glassW, glassH);
  drawingContext.clip();

  var trackY = bottom - 70;

  if (night) {
    fill('#05061a');
  } else {
    fill('#3d4863');
  }
  rect(glassX, trackY, glassW, 5);

  fill('#e6e8f0');
  rect(trainX, trackY - 18, 180, 18);
  fill('#d94f6a');
  rect(trainX, trackY - 7, 180, 3);

  if (night) {
    fill('#ffe08c');
  } else {
    fill('#5a6a8a');
  }
  for (var i = 0; i < 9; i++) {
    rect(trainX + 8 + i * 19, trackY - 15, 11, 6);
  }

  drawingContext.restore();
}

function drawRain() {
  if (!night) {
    return;
  }
  stroke('rgba(200, 215, 255, 0.35)');
  strokeWeight(1);
  for (var i = 0; i < rainX.length; i++) {
    line(rainX[i], rainY[i], rainX[i] - 2, rainY[i] + 12);
  }
  noStroke();
}

function moveThings() {
  trainX = trainX + 1.5;
  if (trainX > glassX + glassW + 20) {
    trainX = glassX - 200;
  }
  for (var i = 0; i < rainY.length; i++) {
    rainY[i] = rainY[i] + 7;
    if (rainY[i] > bottom) {
      rainY[i] = glassY;
      rainX[i] = glassX + random(glassW);
    }
  }
}

function drawFrame() {
  noFill();
  stroke('#2a2a36');
  strokeWeight(24);
  rect(glassX - 12, glassY - 12, glassW + 24, glassH + 24);
  noStroke();
  fill('#2a2a36');
  rect(glassX + glassW / 2 - 3, glassY, 6, glassH);
}

function drawSill() {
  fill('#b8a38a');
  rect(glassX - 34, bottom, glassW + 68, 26);
  fill('#d2bfa6');
  rect(glassX - 34, bottom, glassW + 68, 4);

  fill('#f4f0e8');
  stroke('#5a4a3a');
  strokeWeight(2);
  rect(140, 432, 40, 38);
  noFill();
  arc(181, 450, 20, 20, -1.2, 1.2);
  noStroke();
  fill('#b4763c');
  rect(142, 434, 36, 5);

  fill('#c0714e');
  rect(262, 440, 40, 30);
  fill('#5e9a4c');
  ellipse(270, 424, 18, 34);
  ellipse(293, 422, 18, 34);
  ellipse(282, 410, 18, 34);

  fill('#4a7bd0');
  rect(380, 462, 76, 8);
  fill('white');
  rect(386, 465, 14, 2);

  noFill();
  stroke('white');
  strokeWeight(2);
  drawingContext.setLineDash([6, 5]);
  rect(596, 420, 88, 50);
  drawingContext.setLineDash([]);
  noStroke();
  fill('white');
  textSize(26);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('?', 640, 446);
}

function draw() {
  if (frameCount % 10 == 0) {
    growFog();
  }
  moveThings();

  noStroke();
  background('#25273b');

  drawSky();
  drawBuildings();
  drawTrain();
  drawRain();

  tint(255, 230);
  image(fog, glassX, glassY);
  noTint();

  drawFrame();
  drawSill();

  if (onSunMoon(mouseX, mouseY) || inside(mouseX, mouseY, 132, 418, 60, 54) || inside(mouseX, mouseY, 250, 400, 70, 72) ||
      inside(mouseX, mouseY, 372, 452, 92, 22) || inside(mouseX, mouseY, 590, 414, 100, 58)) {
    cursor(HAND);
  } else {
    cursor(CROSS);
  }
}

function updateButton() {
  if (night) {
    toggleButton.html('Switch to day');
  } else {
    toggleButton.html('Switch to night');
  }
}

function toggleDayNight() {
  night = !night;
  updateButton();
  if (night) {
    noteText.html('The lights come on across the street, and it starts to rain.');
  } else {
    noteText.html('Morning comes to the window.');
  }
}

function showNote(name) {
  if (name == 'mug') {
    noteText.html(mugNote);
  } else if (name == 'plant') {
    noteText.html(plantNote);
  } else if (name == 'card') {
    noteText.html(cardNote);
  } else if (name == 'empty') {
    noteText.html(emptyNote);
  }
}

function inside(x, y, left, top, width, height) {
  return x > left && x < left + width && y > top && y < top + height;
}

function onSunMoon(x, y) {
  return dist(x, y, 604, 115) < 36;
}

function mouseMoved() {
  if (inside(mouseX, mouseY, glassX, glassY, glassW, glassH)) {
    wipeFog(mouseX, mouseY);
  } else {
    lastX = -1;
  }
}

function mouseDragged() {
  mouseMoved();
}

function mousePressed() {
  if (onSunMoon(mouseX, mouseY)) {
    toggleDayNight();
  } else if (inside(mouseX, mouseY, 132, 418, 60, 54)) {
    showNote('mug');
  } else if (inside(mouseX, mouseY, 250, 400, 70, 72)) {
    showNote('plant');
  } else if (inside(mouseX, mouseY, 372, 452, 92, 22)) {
    showNote('card');
  } else if (inside(mouseX, mouseY, 590, 414, 100, 58)) {
    showNote('empty');
  }
}
