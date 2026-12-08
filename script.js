
const moodSettings = {
  happy: {
    message: "Your garden feels happy! Let your joy bloom.",
    flowers: ["🌼", "🌻", "🌷"],
  },
  sad: {
    message: "It's okay to feel sad. Give yourself time to bloom.",
    flowers: ["💙", "🪻", "🌸"],
  },
  calm: {
    message: "Your garden feels peaceful. Take a gentle breath.",
    flowers: ["🌿", "🤍", "🌷"],
  },
  anxious: {
    message: "Take a slow breath. One little step at a time.",
    flowers: ["🪷", "🌱", "🌸"],
  },
  excited: {
    message: "Your garden is full of energy and excitement!",
    flowers: ["🌺", "🌻", "🌹"],
  },
};

const flowerLayer = document.getElementById("flower-layer");
const moodName = document.getElementById("mood-name");
const flowerCount = document.getElementById("flower-count");
const moodMessage = document.getElementById("mood-message");
const statusMessage = document.getElementById("status-message");
const growButton = document.getElementById("grow-button");
const resetButton = document.getElementById("reset-button");
const moodButtons = document.querySelectorAll("[data-mood-choice]");

let currentMood = "calm";
let flowers = [];
let nextFlowerId = 1;

function updateCount() {
  flowerCount.textContent = flowers.length;
}

function announce(message) {
  if (statusMessage) {
    statusMessage.textContent = message;
  }
}

function createFlower() {
  if (flowers.length >= 24) {
    announce("Your garden is full! Reset it to grow more flowers.");
    return;
  }

  const settings = moodSettings[currentMood];
  const flower = {
    id: nextFlowerId++,
    symbol: settings.flowers[
      Math.floor(Math.random() * settings.flowers.length)
    ],
    left: 8 + Math.random() * 84,
    top: 15 + Math.random() * 70,
    caredFor: false,
  };

  flowers.push(flower);
  renderFlowers();
  updateCount();
  announce("A new flower has bloomed!");
}

function nurtureFlower(id) {
  const flower = flowers.find((item) => item.id === id);

  if (!flower) return;

  if (flower.caredFor) {
    announce("You already cared for this flower. Keep it growing!");
    return;
  }

  flower.caredFor = true;
  renderFlowers();
  announce("You nurtured a flower. Keep spreading kindness!");
}

function renderFlowers() {
  flowerLayer.innerHTML = "";

  flowers.forEach((flower) => {
    const flowerButton = document.createElement("button");

    flowerButton.type = "button";
    flowerButton.className = "flower";
    flowerButton.textContent = flower.symbol;
    flowerButton.style.left = `${flower.left}%`;
    flowerButton.style.top = `${flower.top}%`;

    if (flower.caredFor) {
      flowerButton.classList.add("cared-for");
    }

    flowerButton.setAttribute(
      "aria-label",
      flower.caredFor
        ? "Flower nurtured"
        : "Nurture this flower"
    );

    flowerButton.addEventListener("click", () => {
      nurtureFlower(flower.id);
    });

    flowerLayer.appendChild(flowerButton);
  });
}

function changeMood(mood) {
  if (!moodSettings[mood]) return;

  currentMood = mood;

  document.body.dataset.mood = mood;
  moodName.textContent = mood;
  moodMessage.textContent = moodSettings[mood].message;

  moodButtons.forEach((button) => {
    const selected = button.dataset.moodChoice === mood;
    button.setAttribute("aria-pressed", String(selected));
  });

  renderFlowers();
  announce(`Your garden mood is now ${mood}.`);
}

function resetGarden() {
  flowers = [];
  nextFlowerId = 1;

  for (let i = 0; i < 3; i++) {
    createFlower();
  }

  announce("Your garden has been reset with three new flowers.");
}

moodButtons.forEach((button) => {
  button.addEventListener("click", () => {
    changeMood(button.dataset.moodChoice);
  });
});

growButton.addEventListener("click", createFlower);
resetButton.addEventListener("click", resetGarden);

// Start the garden with three flowers.
changeMood("calm");

for (let i = 0; i < 3; i++) {
  createFlower();
}
