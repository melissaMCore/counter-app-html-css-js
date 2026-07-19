const counterText = document.querySelector(".counter-text");
const counterButtons = document.querySelectorAll(".btn");
let count = 0;
counterText.textContent = count;
counterButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const currentBtn = e.target.dataset.btn;
    if (currentBtn === "decrease") {
      count--;
    } else if (currentBtn === "increase") {
      count++;
    } else {
      count = 0;
    }

    counterText.textContent = count;

    // set color for text
    if (count > 0) {
      counterText.style.color = "#17ff06";
    } else if (count < 0) {
      counterText.style.color = "#ff0000";
    } else if (count === 0) {
      counterText.style.color = "#fff";
    }
  });
});
