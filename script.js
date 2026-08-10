const lampButton = document.getElementById("openlamp");
const lampScene = document.querySelector(".lamp-scene");
const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");

let lampIsOn = false;

lampButton.addEventListener("click", () => {
  lampIsOn = !lampIsOn;

  lampScene.classList.toggle("lamp-on", lampIsOn);
  statusDot.classList.toggle("status-on", lampIsOn);

  if (lampIsOn) {
    lampButton.textContent = "Turn Off Lamp";
    statusText.textContent = "Lamp is ON";
  } else {
    lampButton.textContent = "Turn On Lamp";
    statusText.textContent = "Lamp is OFF";
  }
});