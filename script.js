const navbarToggle = document.querySelector(".navbar-toggle");
const navbarMenu = document.querySelector(".navbar-menu");

navbarToggle.addEventListener("click", () => {
  navbarToggle.classList.toggle("active");
  navbarMenu.classList.toggle("active");
});

const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".content");

buttons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    buttons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    contents.forEach((c) => c.classList.remove("active"));
    document.getElementById(button.dataset.target).classList.add("active");
  });
});

// Animate elements on scroll
const animatedElements = document.querySelectorAll(
  ".fade-in, .slide-in-left, .slide-in-right, .zoom-in"
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

animatedElements.forEach((el) => observer.observe(el));
