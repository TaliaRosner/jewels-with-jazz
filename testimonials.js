document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".testimonial-carousel");
  if (!carousel) return;

  const slides = [...carousel.querySelectorAll(".testimonial-slide")];
  const dots = carousel.querySelector(".carousel-dots");
  const status = carousel.querySelector(".carousel-status");
  let current = 8;
  let touchStart = null;

  slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Show review ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dots.appendChild(dot);
  });

  function showSlide(index) {
    current = (index + slides.length) % slides.length;

    const prev = (current - 1 + slides.length) % slides.length;
    const next = (current + 1) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
      slide.classList.toggle("is-prev", i === prev);
      slide.classList.toggle("is-next", i === next);
    });

    [...dots.children].forEach((dot, i) => {
      dot.classList.toggle("is-active", i === current);
      dot.setAttribute("aria-current", i === current ? "true" : "false");
    });

    status.textContent = `Review ${current + 1} of ${slides.length}`;
  }

  carousel.querySelector(".carousel-prev")
    .addEventListener("click", () => showSlide(current - 1));

  carousel.querySelector(".carousel-next")
    .addEventListener("click", () => showSlide(current + 1));

  carousel.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(current - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(current + 1);
    }
  });

  carousel.addEventListener("touchstart", event => {
    touchStart = event.changedTouches[0].screenX;
  }, { passive: true });

  carousel.addEventListener("touchend", event => {
    if (touchStart === null) return;
    const distance = touchStart - event.changedTouches[0].screenX;
    if (distance > 50) showSlide(current + 1);
    if (distance < -50) showSlide(current - 1);
    touchStart = null;
  }, { passive: true });

  showSlide(current);
});