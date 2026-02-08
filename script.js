const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close-btn");

// Select all amenity images
document.querySelectorAll(".amenity-item img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modalImg.src = img.src;
  });
});

// Close button
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

// Close on background click
modal.addEventListener("click", (e) => {
  if (e.target !== modalImg) {
    modal.style.display = "none";
  }
});

// Close on ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.style.display = "none";
  }
});
