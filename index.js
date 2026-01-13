const sircle = document.querySelector(".sircle");
const mashina = document.querySelector(".mashina_1");
const containerr = document.querySelector(".containerr");
const gameContainer = document.querySelector(".game-container");
const car = document.querySelector(".car");

let lane = 1;
const lanePositions = [260, 600, 970];
let size = 1.0;
let isMoving = false;

document.addEventListener("keydown", (e) => {
  if (e.key === "+" && size < 4) {
    sircle.style.transform = `scale(${(size += 0.1)})`;
  } else if (e.key === "-" && size > 0.1) {
    sircle.style.transform = `scale(${(size -= 0.1)})`;
  } else if (e.key === "s") {
    sircle.style.background = "yellow";
  } else if (e.key === "k") {
    sircle.style.background = "blue";
  }
  console.log(e);
});

document.addEventListener("keydown", (e) => {

  if (e.key === "r" && !isMoving) {
    isMoving = true;
    mashina.style.left = "0px";
    mashina.style.left = "1250px";
    setTimeout(() => {
      containerr.style.backgroundColor = "lightgreen";
      isMoving = false;
    }, 3100);
  }
});

car.style.left = `${lanePositions[lane]}px`;

let roadPosition = 0;
function animateRoad() {
  roadPosition += 5;
  gameContainer.style.backgroundPosition = `0 ${roadPosition}px`;
  requestAnimationFrame(animateRoad);
}
animateRoad();

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" && lane > 0) {
    lane--;
    car.style.left = `${lanePositions[lane]}px`;
  } else if (e.key === "ArrowRight" && lane < 2) {
    lane++;
    car.style.left = `${lanePositions[lane]}px`;
  }
});