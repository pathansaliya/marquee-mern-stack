const video = document.getElementById("introVideo");

if (video) {
  video.addEventListener("ended", () => {
    window.location.href = "home.html";
  });
}
const card = document.querySelector(".card");
document.addEventListener("mousemove", function (event) {
  const { clientX, clientY } = event;

  card.style.left = clientX + 10 + "px";
  card.style.top = clientY + 10 + "px";
  card.style.opacity = "1";
});

const menu = document.getElementById("menu");
menu.addEventListener("mousemove", function () {
  menu.textContent = "OPEN";
});

menu.addEventListener("mouseleave", function () {
  menu.textContent = "MENU";
});

const mode = document.getElementById("mode");
console.log(mode);

// mode.addEventListener("click",  () {
//   console.log("mode");

//   document.body.classList.toggle("dark");
//   if (document.body.classList.contains("dark")) {
//     mode.textContent = "LIGHT MODE";
//   } else {
//     mode.textContent = "DARK MODE";
//   }
// });

mode.addEventListener('mouseenter',(e)=>{
console.log("E");


})
