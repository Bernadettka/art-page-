const form = document.querySelector(".form-grid");

if (form) {
  const nameInput = document.getElementById("customer-name");
  const emailInput = document.getElementById("customer-email");
  const photoInput = document.getElementById("customer-photo");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    nameInput.value = nameInput.value.trim();
    emailInput.value = emailInput.value.trim();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const photo = photoInput.files[0];
    const allowedType = ["image/jpeg", "image/png"].includes(photo.type);
    const maxSize = 10 * 1024 * 1024;

    if (!allowedType || photo.size > maxSize) {
      alert("Vyber JPG alebo PNG fotografiu do 10 MB.");
      return;
    }

    window.location.href = "thank-you.html";
  });
}

const galleryImages = [
  { src: "images/kresba1.jpg", name: "Hauko" },
  { src: "images/kresba2.jpg", name: "Bella" },
  { src: "images/kresba3.jpg", name: "Max" },
  { src: "images/kresba4.jpg", name: "Luna" },
  { src: "images/kresba5.jpg", name: "Charlie" },
  { src: "images/kresba6.jpg", name: "Daisy" },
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


