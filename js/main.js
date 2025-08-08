// main.js

// Scroll animation on load
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(".fade-in");
  animatedElements.forEach((el, index) => {
    setTimeout(() => {
      el.classList.add("animate");
    }, index * 150);
  });
});

// Navbar shrink on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 10) {
    navbar.classList.add("shadow", "bg-black");
  } else {
    navbar.classList.remove("shadow", "bg-black");
  }
});


// main.js

document.addEventListener("DOMContentLoaded", () => {
  // Animate fade-in for page content
  const content = document.querySelector(".container");
  if (content) {
    content.style.opacity = 0;
    content.style.transition = "opacity 0.5s ease-in";
    setTimeout(() => {
      content.style.opacity = 1;
    }, 100);
  }

  // Scroll to top on reload
  window.scrollTo({ top: 0, behavior: "smooth" });
});
