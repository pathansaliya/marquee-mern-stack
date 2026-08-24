AOS.init();
const card = document.querySelector(".card");
const page2 = document.querySelector(".page2");
let cardActive = true;
document.addEventListener("mousemove", (event) => {
    if (!card || !cardActive) return;
    const { clientX, clientY } = event;
    card.style.left = clientX + 10 + "px";
    card.style.top = clientY + 10 + "px";
    card.style.opacity = "1";
});
if (page2) {
        page2.addEventListener("mouseenter", () => {
        cardActive = false;
        card.style.opacity = "0";
    });
    page2.addEventListener("mouseleave", () => {
    cardActive = true;

    });

}
    const menu = document.getElementById("menu");

if (menu) {
    menu.addEventListener("mouseenter", () => {
    menu.textContent = "OPEN";
});
    menu.addEventListener("mouseleave", () => {
        menu.textContent = "MENU";
});

}
menu.addEventListener('click',()=>{
  if(menu.textContent==="OPEN"){
    window.location.href = "open.html";
    menu.textContent="CLOSE";
  }else{
    menu.textContent="OPEN";
    window.location.href = "home.html";
  }
})

const mode = document.getElementById("mode");

if (mode) {
    mode.addEventListener("click", () => {
    console.log("mode clicked");
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
            mode.textContent = "LIGHT MODE";
    } else {
        mode.textContent = "DARK MODE";
    }
});
}
