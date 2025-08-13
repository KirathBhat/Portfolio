document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".menu-toggle");
    const navLists = document.querySelectorAll("nav ul");

    toggle.addEventListener("click", () => {
      navLists.forEach(list => list.classList.toggle("active"));
    });
  });

const target = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 1) {
    target.classList.add('fixed');
  } else {
    target.classList.remove('fixed');
  }
});


