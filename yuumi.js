let yuumis = [];

function preload () {
    yuumi = loadImage("IMG_8480.png")
}

function setup () {
    createCanvas(2000,2000);
    imageMode (CENTER)
    background("rgb(220,246,255)");
    yuumi.resize(yuumi.width/10, yuumi.height/10)
}

function draw(){
    image(yuumi, mouseX, mouseY)
    // updateAndDrawYuumis();
}


function mousePressed() {
  let yuumi1 = createYuumi();
  yuumi1.x = mouseX; 
  yuumi1.y = mouseY;  
  yuumis.push(yuumi1);

}

function updateAndDrawYuumis() {
  for (let i = 0; i <= yuumis.length - 1; i++) {
    let yuumi = yuumis[i];
    drawYuumi(yuumi);
    yuumi.lifespan -= 1; 

    if (yuumi. lifespan <= 0) {
      yuumis.splice(i, 8); 
    }
  }
}

function yuumiPower(){
  for(let i = 0; i < 20; i++){
    let yuumi1 = createyuumi(random(2000), random(2000));
    append(yuumis, yuumi1);}
    
}

function createyuumi() {
  let yuumi = {
    x: random(20, 2000),
    y: random(20, 2000),
    size: random(10, 600),
    lifespan: random(20, 5000),
  };
  
  return yuumi;
}

function drawyuumi(yuumi) {
  noStroke();
  fill(yuumi.color);
  
  ellipse(yuumi.x, yuumi.y, yuumi.size / 2, yuumi.size);
  ellipse(yuumi.x, yuumi.y, yuumi.size, yuumi.size / 2);

  fill(255, 204, 0);
  circle(yuumi.x, yuumi.y, yuumi.size / 2);
  
  yuumi.size = yuumi.size * 0.99;
}
