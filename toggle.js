const boutonTheme = document.getElementById("bouton-theme");

if (sessionStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-theme");
}

boutonTheme.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    sessionStorage.setItem("theme", "dark");
  } else {
    sessionStorage.setItem("theme", "light");
  }
});