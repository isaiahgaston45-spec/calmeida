const gallerySlides = [
  {
    src: "images/IMG_0204 (1).jpeg",
    alt: "Jeep front interior",
    caption: "Jeep interior — front view"
  },
  {
    src: "images/IMG_0209.jpeg",
    alt: "Jeep rear seats",
    caption: "Jeep interior — rear seats"
  },
  {
    src: "images/IMG_0210 (1).jpeg",
    alt: "Jeep dashboard and front seats",
    caption: "Jeep dashboard and front seats"
  },
  {
    src: "images/IMG_3088.jpeg",
    alt: "Chevrolet Malibu interior",
    caption: "Chevrolet Malibu interior"
  },
  {
    src: "images/IMG_3116.JPG",
    alt: "Volkswagen interior",
    caption: "Volkswagen interior"
  }
];

let currentSlide = 0;

const galleryImage = document.getElementById("gallery-image");
const galleryCaption = document.getElementById("gallery-caption");
const slideCount = document.getElementById("slide-count");

function showSlide(index) {
  currentSlide = (index + gallerySlides.length) % gallerySlides.length;
  const slide = gallerySlides[currentSlide];

  galleryImage.src = slide.src;
  galleryImage.alt = slide.alt;
  galleryCaption.textContent = slide.caption;
  slideCount.textContent = `Photo ${currentSlide + 1} of ${gallerySlides.length}`;
}

document.getElementById("previous-slide").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});

document.getElementById("next-slide").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

document.getElementById("year").textContent = new Date().getFullYear();
