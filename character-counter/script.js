let inp = document.querySelector("input");
let value = document.querySelector("span");

inp.addEventListener("input", (evt) => {
  console.log(evt.target.value.length);
  const char = 20 - evt.target.value.length;
  value.textContent = char;

  if (char < 0) {
    value.style.color = "red";
  } else {
    value.style.color = "white";
  }
});
