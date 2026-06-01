const cards = Array.from(document.querySelectorAll("[data-card]"));
const nextButton = document.querySelector("[data-next]");
const prevButton = document.querySelector("[data-prev]");
const heartButton = document.querySelector(".heart-button");
let activeIndex = 0;

function showCard(index) {
  activeIndex = (index + cards.length) % cards.length;
  cards.forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === activeIndex);
  });
}

nextButton?.addEventListener("click", () => showCard(activeIndex + 1));
prevButton?.addEventListener("click", () => showCard(activeIndex - 1));

heartButton?.addEventListener("click", () => {
  heartButton.classList.toggle("is-on");
  heartButton.textContent = heartButton.classList.contains("is-on") ? "♥" : "♡";
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") showCard(activeIndex + 1);
  if (event.key === "ArrowLeft") showCard(activeIndex - 1);
});
