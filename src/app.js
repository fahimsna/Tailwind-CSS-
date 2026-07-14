let mIcon = document.querySelector("#mIcon");
let navElement = document.querySelector("nav");

mIcon.addEventListener("click", () => {
  navElement.classList.toggle("left-[0px]");
});
