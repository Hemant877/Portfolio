// Initialize Lucide icons
if (window.lucide) {
  lucide.createIcons();
}

// Navbar Scroll Effect
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header && header.classList.add("scrolled");
  } else {
    header && header.classList.remove("scrolled");
  }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId && targetId !== "#") {
      const targetElement = document.querySelector(targetId);
      targetElement &&
        targetElement.scrollIntoView({
          behavior: "smooth",
        });
    }
  });
});

// Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");

menuToggle &&
  menuToggle.addEventListener("click", () => {
    alert(
      "Mobile menu clicked! In a full implementation, this would open a sidebar overlay."
    );
  });

// Confirmation Log
console.log("Portfolio Interactive script loaded successfully.");
