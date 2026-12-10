const galleryImages = [
  { src: "assets/images/kresba1.jpg", name: "Hauko" },
  { src: "assets/images/kresba2.jpg", name: "Bella" },
  { src: "assets/images/kresba3.jpg", name: "Max" },
  { src: "assets/images/kresba4.jpg", name: "Luna" },
  { src: "assets/images/kresba5.jpg", name: "Charlie" },
  { src: "assets/images/kresba6.jpg", name: "Daisy" },
];

const gallery = document.getElementById("home-gallery");

if (gallery) {
  const viewport = document.querySelector(".galeria-carousel-viewport");
  const previousButton = document.querySelector(".carousel-prev");
  const nextButton = document.querySelector(".carousel-next");

  galleryImages.forEach(function (image) {
    gallery.insertAdjacentHTML(
      "beforeend",
      `<div class="galeria-item">
        <img src="${image.src}" alt="Ručne kreslený portrét psa - ${image.name}" class="grid-item-galeria">
        <span class="galeria-name">${image.name}</span>
      </div>`
    );
  });

  function updateButtons() {
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    previousButton.disabled = viewport.scrollLeft <= 1;
    nextButton.disabled = viewport.scrollLeft >= maxScroll - 1;
  }

  function moveCarousel(direction) {
    const card = gallery.firstElementChild;
    const gap = parseFloat(getComputedStyle(gallery).gap) || 0;

    viewport.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  }

  previousButton.addEventListener("click", () => moveCarousel(-1));
  nextButton.addEventListener("click", () => moveCarousel(1));
  viewport.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  updateButtons();
}