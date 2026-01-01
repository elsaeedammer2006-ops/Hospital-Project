const show_menu = document.getElementById("show_menu");
const menu = document.getElementById("menu");
const xmark = document.getElementById("xmark");

menu.addEventListener("click", () => {
  menu.classList.toggle("active");
  xmark.classList.toggle("active");
  show_menu.classList.toggle("active");
});
xmark.addEventListener("click", () => {
  menu.classList.toggle("active");
  xmark.classList.toggle("active");
  show_menu.classList.toggle("active");
});
