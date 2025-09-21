const menuBtn = document.querySelector(".ri-menu-line");
const navLinks = document.querySelector(".nav-part-1 ul");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
