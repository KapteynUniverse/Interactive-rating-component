const form = document.querySelector("form");
const modal = document.querySelector(".modal");
const selectedRating = document.querySelector(".selected-rating");
const closeModal = document.querySelector(".close-modal");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const rating = form.elements.rating.value;

  selectedRating.textContent = rating;
  modal.showModal();
});

closeModal.addEventListener("click", () => {
  modal.close();
  form.reset();
});

modal.addEventListener("click", (e) => {
  const rect = modal.getBoundingClientRect();

  const isInDialog =
    rect.top <= e.clientY &&
    e.clientY <= rect.top + rect.height &&
    rect.left <= e.clientX &&
    e.clientX <= rect.left + rect.width;

  if (!isInDialog) {
    modal.close();
  }
});
