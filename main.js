// Elements
const counter = document.querySelector(".counter-text");
const btns = document.querySelectorAll(".btn");

// State
let count = Number(localStorage.getItem("counter")) || 0;

// Functions
const updateCounterColor = () => {
  counter.classList.remove("positive", "negative", "zero");

  if (count > 0) {
    counter.classList.add("positive");
  } else if (count < 0) {
    counter.classList.add("negative");
  } else {
    counter.classList.add("zero");
  }
};

const updateUI = () => {
  updateCounterColor();
  counter.textContent = count;
  localStorage.setItem("counter", count);
};

const animation = () => {
  counter.classList.remove("scale");
  // Force browser reflow to restart animation
  counter.offsetWidth;
  counter.classList.add("scale");
};

// Initialization
updateUI();

// Events
btns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const currentBtn = e.target.dataset.action;

    switch (currentBtn) {
      case "decrease":
        count--;
        break;

      case "increase":
        count++;
        break;

      case "reset":
        count = 0;
        break;
    }

    updateUI();
    animation();
  });
});

counter.addEventListener("animationend", () => {
  counter.classList.remove("scale");
});
