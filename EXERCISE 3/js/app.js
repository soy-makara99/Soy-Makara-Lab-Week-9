const COLORS = ["red", "blue", "green", "yellow", "orange", "purple", "pink", "black", "white", "gray"];

// Get a random color among the list of available colors
function randomColor() {
  const randomIndex = Math.floor(Math.random() * COLORS.length);
  return COLORS[randomIndex];
}

function createCard() {
  const card = document.createElement("div");
  card.className = "card";
  const color = randomColor();
  card.style.backgroundColor = color;

  const text = document.createElement("p");
  text.textContent = "Description";
  if (color === "black" || color === "blue" || color === "purple" || color === "green") {
    text.style.color = "white";
  }
  card.appendChild(text);

  const footer = document.createElement("div");
  footer.className = "card-footer";
  card.appendChild(footer);

  const removeButton = document.createElement("button");
  removeButton.textContent = "Remove Card";
  footer.appendChild(removeButton);

  removeButton.addEventListener("click", function () {
    card.remove();
  });

  container.appendChild(card);
}

const container = document.querySelector(".container");
const btnCreate = document.querySelector("#create");
btnCreate.addEventListener("click", createCard);
