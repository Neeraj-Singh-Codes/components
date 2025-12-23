let letter = document.querySelector("h2");

window.addEventListener("keyup", (evt) => {
  console.log(evt.key);
  console.log(evt);
  letter.textContent = evt.key;
  letter.style.textTransform = 'Capitalize'
  if (evt.code === "Space") {
    letter.textContent = "space";
  }
});
