const header = document.querySelector(".site-header");

if (header) {
  let previousScrollY = window.scrollY;
  let scheduled = false;

  const updateHeader = () => {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > previousScrollY;
    const hasFocusedNavigation = header.contains(document.activeElement);

    if (currentScrollY < 40 || !scrollingDown || hasFocusedNavigation) {
      header.classList.remove("is-hidden");
    } else if (currentScrollY > 100) {
      header.classList.add("is-hidden");
    }

    previousScrollY = currentScrollY;
    scheduled = false;
  };

  window.addEventListener("scroll", () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });

  header.addEventListener("focusin", () => {
    header.classList.remove("is-hidden");
  });
}

const slideshow = document.querySelector("[data-image-slideshow]");

if (slideshow) {
  const slides = Array.from(slideshow.querySelectorAll(".slideshow-slide"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let intervalId = 0;

  const showSlide = (nextIndex) => {
    activeIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.classList.toggle("is-active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
  };

  const stop = () => {
    if (!intervalId) return;
    window.clearInterval(intervalId);
    intervalId = 0;
  };

  const start = () => {
    if (
      intervalId ||
      document.hidden ||
      reducedMotion.matches ||
      slides.length < 2
    ) return;

    intervalId = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 8000);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) stop();
    else start();
  });

  start();
}
