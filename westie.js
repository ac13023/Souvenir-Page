
function setup() {
  let canvas = createCanvas(240, 200);
  canvas.parent("westie");

  noStroke();
  noSmooth();
}

function draw() {
  clear();

  // Character colors
  let outline = "#857565";
  let fur = "#FAF7ED";
  let shadow = "#DDD5C7";
  let dark = "#514638";

  push();
  translate(20, 10);
  scale(5);

  // Ground shadow
  fill("#D8CFC1");
  rect(7, 32, 26, 2);

  // Body
  fill(outline);
  rect(10, 20, 22, 10);

  fill(fur);
  rect(11, 20, 20, 9);

  // Legs
  fill(outline);
  rect(11, 27, 5, 5);
  rect(25, 27, 5, 5);

  fill(fur);
  rect(12, 27, 3, 4);
  rect(26, 27, 3, 4);

  // Tail
  fill(outline);
  rect(30, 17, 3, 8);
  rect(33, 14, 2, 5);

  fill(fur);
  rect(31, 17, 2, 6);
  rect(34, 15, 1, 3);

  // Pointy ears
  fill(outline);

  // Left ear
  rect(6, 3, 2, 11);
  rect(8, 5, 2, 9);
  rect(10, 7, 2, 7);
  rect(12, 9, 2, 5);

  // Right ear
  rect(28, 3, 2, 11);
  rect(26, 5, 2, 9);
  rect(24, 7, 2, 7);
  rect(22, 9, 2, 5);

  // White fur inside ears
  fill(fur);

  rect(7, 5, 1, 8);
  rect(8, 6, 2, 7);
  rect(10, 8, 2, 5);
  rect(12, 10, 1, 3);

  rect(28, 5, 1, 8);
  rect(26, 6, 2, 7);
  rect(24, 8, 2, 5);
  rect(23, 10, 1, 3);

  // Pink inner ears
  fill("#C8B3A2");

  rect(8, 7, 1, 5);
  rect(9, 8, 1, 4);
  rect(10, 10, 1, 2);

  rect(27, 7, 1, 5);
  rect(26, 8, 1, 4);
  rect(25, 10, 1, 2);

  // Head
  fill(outline);
  rect(6, 11, 24, 10);
  rect(8, 9, 20, 14);

  fill(fur);
  rect(9, 10, 18, 12);
  rect(7, 12, 22, 8);

  // Chin
  fill(outline);
  rect(10, 21, 16, 3);

  fill(fur);
  rect(11, 20, 14, 3);

  // Fur shadows
  fill(shadow);
  rect(8, 18, 3, 3);
  rect(25, 18, 3, 3);

  // Blinking eyes
  fill(dark);

  if (frameCount % 220 > 209) {
    rect(12, 14, 2, 1);
    rect(22, 14, 2, 1);
  } else {
    rect(12, 14, 2, 3);
    rect(22, 14, 2, 3);

    fill("white");
    rect(12, 14, 1, 1);
    rect(22, 14, 1, 1);
  }

  // Nose and mouth
  fill(shadow);
  rect(15, 17, 6, 4);

  fill(dark);
  rect(16, 17, 4, 2);
  rect(17, 19, 2, 1);
  rect(15, 20, 2, 1);
  rect(19, 20, 2, 1);

  // Brown collar
  fill("#A08A70");
  rect(12, 24, 13, 2);

  // Name tag
  fill("#B9A078");
  rect(17, 26, 3, 3);

  fill("#E8D6B3");
  rect(18, 27, 1, 1);

  pop();
}
