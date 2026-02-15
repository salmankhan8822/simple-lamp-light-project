let openlamp = document.getElementById("openlamp");
let light = document.querySelector(".light");

openlamp.addEventListener("click", () => {
  if (light.style.opacity === "1") {
    light.style.opacity = "0";
    openlamp.textContent = "open lamp";
  } else {
    light.style.opacity = "1";
    openlamp.textContent = "close lamp";
  }
});
