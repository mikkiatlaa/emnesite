document.addEventListener("DOMContentLoaded", () => {
  const descriptionBox = document.getElementById("clubDescription");
  const mapFrame = document.getElementById("mapFrame");

  const buttons = document.querySelectorAll(".club-btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const description = button.dataset.description;
      const mapUrl = button.dataset.map;

      descriptionBox.textContent = description;
      mapFrame.src = mapUrl;
    });
  });
});
