function updateCalendar() {
  const now = new Date();
  const day = now.getDate();
  const monthNames = [
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
  ];
  const month = monthNames[now.getMonth()];

  document.getElementById("day").textContent = day;
  document.getElementById("month").textContent = month;
}

updateCalendar();

const petalContainer = document.querySelector(".petals");

const petalImages = ["sakura.png"];

function createPetal() {
  const petal = document.createElement("div");
  petal.classList.add("petal");

  // Random horizontal start
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.opacity = "1";

  // Pick a random petal image
  const src = petalImages[Math.floor(Math.random() * petalImages.length)];
  petal.style.backgroundImage = `url(${src})`;
  petal.style.backgroundSize = "contain";
  petal.style.backgroundRepeat = "no-repeat";
  petal.style.backgroundColor = "transparent";

  // Size
  const size = Math.random() * 6 + 10; // 10–16px
  petal.style.width = size + "px";
  petal.style.height = size + "px";

  // Random starting rotation
  petal.style.transform = `rotate(${Math.random() * 360}deg)`;

  // Animation
  const duration = Math.random() * 7 + 8;
  const delay = Math.random() * 2;
  petal.style.animationName = "fall";
  petal.style.animationDuration = `${duration}s`;
  petal.style.animationDelay = `${delay}s`;
  petal.style.animationTimingFunction = "linear";
  petal.style.animationFillMode = "forwards";
  petal.style.animationIterationCount = "10";

  petalContainer.appendChild(petal);

  setTimeout(() => petal.remove(), (duration + delay) * 1000);
}

setInterval(createPetal, 300);
