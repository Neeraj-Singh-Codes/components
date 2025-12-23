let ball = document.querySelector("div");

window.addEventListener("mousemove", (e) => {
  console.log(e.layerX, e.layerY);
  ball.style.top = e.layerY + "px";
  ball.style.left = e.layerX + "px";
});
