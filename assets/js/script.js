const charactersSection = document.querySelector(".characters");
const container = document.querySelector(".character-list");
const selectedSection = document.querySelector(".selected-character");
const nameEl = document.getElementById("character-name");
const descriptionEl = document.getElementById("character-description");

function slugify(text) {
  return text.trim().replace(/\s+/g, "-").toLowerCase();
}

function scrollToTopIfMobile() {
  if (window.innerWidth < 1100) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function showSections() {
  selectedSection.style.display = "block";
  charactersSection.style.display = "flex";
}

function createCharacterImage(name, altText, onLoadCallback) {
  const img = new Image();
  img.classList.add("large-character-image");
  img.src = `./assets/images/card-${name}.png`;
  img.alt = altText;
  img.onload = onLoadCallback;
  return img;
}

function updateCharacter(character) {
  const name = slugify(character.dataset.name);
  const description = character.dataset.description;

  const prevSelected = container.querySelector(".character.selected");
  if (prevSelected) prevSelected.classList.remove("selected");
  character.classList.add("selected");

  const oldImg = selectedSection.querySelector("img");
  if (oldImg) oldImg.remove();

  const img = createCharacterImage(name, character.dataset.name, () => {
    selectedSection.prepend(img);
    nameEl.textContent = character.dataset.name;
    descriptionEl.textContent = description;

    showSections();
    scrollToTopIfMobile();
  });
}

function handleCharacterClick(event) {
  const character = event.target.closest(".character");
  if (character && container.contains(character)) {
    updateCharacter(character);
  }
}

function init() {
  charactersSection.style.display = "none";
  selectedSection.style.display = "none";

  container.addEventListener("click", handleCharacterClick);

  const characters = container.querySelectorAll(".character");
  if (characters.length === 0) return;

  const randomIndex = Math.floor(Math.random() * characters.length);
  updateCharacter(characters[randomIndex]);
}

window.addEventListener("DOMContentLoaded", init);
