const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const keys = {
  left:false,
  right:false
};

let cameraX = 0;

const car = {
  x:200,
  y:300,
  speed:0,
  rotation:0
};

const terrain = [];

for(let i=0;i<500;i++){

  terrain.push(
    Math.sin(i * 0.3) * 60 +
    Math.sin(i * 0.1) * 40 +
    canvas.height - 180
  );

}

function getTerrainY(x){

  const index = Math.floor(x / 20);

  return terrain[index] || canvas.height;
}

function drawTerrain(){

  ctx.beginPath();

  ctx.moveTo(0, canvas.height);

  for(let i=0;i<terrain.length;i++){

    ctx.lineTo(i * 20 - cameraX, terrain[i]);

  }

  ctx.lineTo(canvas.width, canvas.height);

  ctx.fillStyle = "#5f9f3f";

  ctx.fill();
}

function drawCar(){

  const frontWheelX = car.x + 70;
  const backWheelX = car.x + 20;

  const frontY = getTerrainY(frontWheelX + cameraX);
  const backY = getTerrainY(backWheelX + cameraX);

  const angle = Math.atan2(frontY - backY, 50);

  car.rotation = angle;

  car.y = Math.min(frontY, backY) - 25;

  ctx.save();

  ctx.translate(car.x, car.y);

  ctx.rotate(angle);

  // CAR BODY
  ctx.fillStyle = "#ff3b30";
  ctx.fillRect(0,-35,90,30);

  // CAR TOP
  ctx.fillStyle = "#ff9500";
  ctx.fillRect(20,-55,40,25);

  // WHEELS
  ctx.beginPath();

  ctx.arc(20,0,18,0,Math.PI*2);
  ctx.arc(70,0,18,0,Math.PI*2);

  ctx.fillStyle = "#222";

  ctx.fill();

  // INNER WHEELS
  ctx.beginPath();

  ctx.arc(20,0,8,0,Math.PI*2);
  ctx.arc(70,0,8,0,Math.PI*2);

  ctx.fillStyle = "#999";

  ctx.fill();

  ctx.restore();
}

function drawSky(){

  // SUN
  ctx.beginPath();

  ctx.arc(150,100,50,0,Math.PI*2);

  ctx.fillStyle = "yellow";

  ctx.fill();

  // CLOUDS
  for(let i=0;i<5;i++){

    const x = (i * 300 - cameraX * 0.2) % 1800;

    ctx.fillStyle = "white";

    ctx.beginPath();

    ctx.arc(x + 80,120,30,0,Math.PI*2);
    ctx.arc(x + 120,120,40,0,Math.PI*2);
    ctx.arc(x + 160,120,30,0,Math.PI*2);

    ctx.fill();
  }
}

function update(){

  // GAS
  if(keys.right){

    car.speed += 0.08;
  }

  // BRAKE
  if(keys.left){

    car.speed -= 0.08;
  }

  // FRICTION
  car.speed *= 0.99;

  // LIMIT SPEED
  if(car.speed > 8){

    car.speed = 8;
  }

  if(car.speed < -4){

    car.speed = -4;
  }

  cameraX += car.speed * 3;

  document.getElementById("distance").innerText =
  Math.floor(cameraX / 10);
}

function gameLoop(){

  ctx.clearRect(0,0,canvas.width,canvas.height);

  drawSky();

  update();

  drawTerrain();

  drawCar();

  requestAnimationFrame(gameLoop);
}

gameLoop();

// KEYBOARD CONTROLS
window.addEventListener("keydown",(e)=>{

  if(e.key === "ArrowRight"){

    keys.right = true;
  }

  if(e.key === "ArrowLeft"){

    keys.left = true;
  }
});

window.addEventListener("keyup",(e)=>{

  if(e.key === "ArrowRight"){

    keys.right = false;
  }

  if(e.key === "ArrowLeft"){

    keys.left = false;
  }
});