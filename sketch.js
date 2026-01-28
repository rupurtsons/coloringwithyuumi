let s = function(p) {}
new p5(s);

let flowers = []; 

function setup() {
  createCanvas(2000,2000);
  
}

function draw() {
  background("rgb(220,246,255)");
  updateAndDrawFlowers();
}

function mousePressed() {
  let flower1 = createFlower();
  flower1.x = mouseX;  
  flowers.push(flower1);
  
   let flower2 = createFlower();
  flower2.y = mouseY; 
  flowers.push(flower2);
}

function updateAndDrawFlowers() {
  for (let i = 0; i <= flowers.length - 1; i++) {
    let flower = flowers[i];
    drawFlower(flower);
    flower.lifespan -= 1; 

    if (flower. lifespan <= 0) {
      flowers.splice(i, 8); 
    }
  }
}

function flowerPower(){
  for(let i = 0; i < 20; i++){
    let flower1 = createFlower(random(2000), random(2000));
    append(flowers, flower1);}
    
    for(let i = 0; i < 20; i++){
    let flower2 = createFlower(random(2000), random(2000));
    append(flowers, flower2);
    
  }
}

function createFlower() {
  let flower = {
    x: random(20, 2000),
    y: random(20, 2000),
    size: random(10, 600),
    lifespan: random(20, 5000),
    color: color(random(255), random(255), random(255))
  };
  
  return flower;
}

function drawFlower(flower) {
  noStroke();
  fill(flower.color);
  
  ellipse(flower.x, flower.y, flower.size / 2, flower.size);
  ellipse(flower.x, flower.y, flower.size, flower.size / 2);

  fill(255, 204, 0);
  circle(flower.x, flower.y, flower.size / 2);
  
  flower.size = flower.size * 0.99;
}


  
//   // background
//   background(185, 183,164);
  
//    //ellipse 
//   noStroke()
//   fill(250, 200, 200, 200)
//   ellipse(mouseY, 50, 50, 50);
  
//   //rectangle 
//   noStroke()
//   fill(200, 200, 200, 200);
//   rect(400, mouseX, 50, 50);
  
//   noStroke( );
//   fill(shapecolor);
//   ellipse(width/2, height/2, 200, 200);
// }

// function mousePressed() {
//    shapeColor = color(random(255), random(255), random(255))
  
// }
