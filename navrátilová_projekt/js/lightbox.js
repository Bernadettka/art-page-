const galleryItems = Array.from(
  document.querySelectorAll(".gallery .galeria-item")
);
const lightbox = document.getElementById("gallery-lightbox");

if (lightbox && galleryItems.length > 0) {
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxName = lightbox.querySelector(".lightbox-name");
  const closeButton = lightbox.querySelector(".lightbox-close");
  const previousButton = lightbox.querySelector(".lightbox-prev");
  const nextButton = lightbox.querySelector(".lightbox-next");
  let currentIndex = 0;

  function showLightbox(index) {
    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];
    const image = item.querySelector("img");
    const name = item.querySelector(".galeria-name").textContent.trim();

    lightboxImage.src = image.src;
    lightboxImage.alt = `Zväčšený portrét psa ${name}`;
    lightboxName.textContent = name;

    if (!lightbox.open) {
      lightbox.showModal();
    }
  }

  galleryItems.forEach((item, index) => {
    const name = item.querySelector(".galeria-name").textContent.trim();
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.setAttribute("aria-label", `Zväčšiť portrét ${name}`);

    item.addEventListener("click", () => showLightbox(index));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showLightbox(index);
      }
    });
  });

  closeButton.addEventListener("click", () => lightbox.close());
  previousButton.addEventListener("click", () => showLightbox(currentIndex - 1));
  nextButton.addEventListener("click", () => showLightbox(currentIndex + 1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.open) return;
    if (event.key === "ArrowLeft") showLightbox(currentIndex - 1);
    if (event.key === "ArrowRight") showLightbox(currentIndex + 1);
  });
}
