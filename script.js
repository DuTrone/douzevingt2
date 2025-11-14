const toggleBtn = document.getElementById("menu-toggle");
const menu = document.getElementById("header-lien");
const closeBtn = document.getElementById("close-btn");

toggleBtn.addEventListener("click", () => {
  menu.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  menu.classList.remove("active");
});
