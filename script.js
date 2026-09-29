const yesButton = document.getElementById("yes-button");
const noButton = document.getElementById("no-button");
const invitationActions = document.getElementById("invitation-actions");
const invitationSuccess = document.getElementById("invitation-success");

// =========================
// YES BUTTON
// =========================

yesButton.addEventListener("click", () => {
  invitationActions.hidden = true;
  invitationSuccess.hidden = false;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  invitationSuccess.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
    block: "center"
  });
});


// =========================
// NO BUTTON
// =========================

let noAttempts = 0;

function moveNoButton() {
  noAttempts++;

  const isMobile = window.matchMedia(
    "(max-width: 480px)"
  ).matches;

  // Gerakan lebih kecil di HP
  const horizontalLimit = isMobile ? 45 : 90;
  const verticalLimit = isMobile ? 28 : 35;

  const randomX =
    Math.random() * horizontalLimit * 2 - horizontalLimit;

  const randomY =
    Math.random() * verticalLimit * 2 - verticalLimit;

  noButton.style.transform =
    `translate(${randomX}px, ${randomY}px)`;

  // Ganti teks setelah beberapa percobaan
  if (noAttempts === 3) {
    noButton.textContent = "Yakin?";
  }

  if (noAttempts === 5) {
    noButton.textContent = "Beneran?";
  }

  if (noAttempts >= 7) {
    noButton.textContent = "Hehe 😌";
  }
}


// Desktop
noButton.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse") {
    moveNoButton();
  }
});


// Mobile
noButton.addEventListener(
  "pointerdown",
  (event) => {
    if (event.pointerType === "touch") {
      event.preventDefault();
      moveNoButton();
    }
  },
  { passive: false }
);


// Kalau berhasil diklik
noButton.addEventListener("click", (event) => {
  event.preventDefault();
  moveNoButton();
});


// =========================
// SCROLL REVEAL
// =========================

const revealElements = document.querySelectorAll(
  ".section > .container"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        observerInstance.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}


// =========================
// IMAGE FALLBACK
// =========================

const images = document.querySelectorAll(".gallery img");

images.forEach((image) => {
  image.addEventListener("error", () => {
    image.style.display = "none";
    image.parentElement.classList.add("gallery__item--broken");
  });
});