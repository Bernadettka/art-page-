// Overenie objednávkového formulára.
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
    const isJpgOrPng =
      photo.type === "image/jpeg" || photo.type === "image/png";
    const maxFileSize = 10 * 1024 * 1024;

    if (!isJpgOrPng || photo.size > maxFileSize) {
      alert("Vyber JPG alebo PNG fotografiu do 10 MB.");
      return;
    }

    window.location.href = "thank-you.html";
  });
}

// Obrázky, ktoré sa zobrazia v galérii na úvodnej stránke.
const galleryImages = [
  { src: "img/kresba1.jpg", name: "Hauko" },
  { src: "img/kresba2.jpg", name: "Bella" },
  { src: "img/kresba3.jpg", name: "Max" },
  { src: "img/kresba4.jpg", name: "Luna" },
  { src: "img/kresba5.jpg", name: "Charlie" },
  { src: "img/kresba6.jpg", name: "Daisy" },
];

const gallery = document.getElementById("home-gallery");

if (gallery) {
  const viewport = document.querySelector(".galeria-carousel-viewport");
  const previousButton = document.querySelector(".carousel-prev");
  const nextButton = document.querySelector(".carousel-next");

  // Vytvorenie jednej karty galérie pre každý obrázok v zozname.
  for (let i = 0; i < galleryImages.length; i++) {
    const imageInfo = galleryImages[i];
    const item = document.createElement("div");
    const image = document.createElement("img");
    const name = document.createElement("span");

    item.className = "galeria-item";
    image.src = imageInfo.src;
    image.alt = "Ručne kreslený portrét psa - " + imageInfo.name;
    image.className = "grid-item-galeria";
    name.className = "galeria-name";
    name.textContent = imageInfo.name;

    item.appendChild(image);
    item.appendChild(name);
    gallery.appendChild(item);
  }

  // Zapnutie a vypnutie šípok podľa pozície v galérii.
  function updateButtons() {
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;

    previousButton.disabled = viewport.scrollLeft <= 1;
    nextButton.disabled = viewport.scrollLeft >= maxScroll - 1;
  }

  // Posunutie galérie o jednu kartu doľava alebo doprava.
  function moveCarousel(direction) {
    const firstCard = gallery.firstElementChild;
    const galleryGap = parseFloat(getComputedStyle(gallery).gap) || 0;
    const scrollDistance = firstCard.offsetWidth + galleryGap;

    viewport.scrollBy({
      left: direction * scrollDistance,
      behavior: "smooth",
    });
  }

  previousButton.addEventListener("click", () => moveCarousel(-1));
  nextButton.addEventListener("click", () => moveCarousel(1));
  viewport.addEventListener("scroll", updateButtons);
  window.addEventListener("resize", updateButtons);
  updateButtons();
}
