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
const openPage = document.getElementById("open-page");
const homePage = document.getElementById("home-page");
if (menu) {
    menu.addEventListener("mouseenter", () => {
    if (menu.textContent !== "CLOSE") {
            menu.textContent = "OPEN";
        }
     });
    menu.addEventListener("mouseleave", () => {
        if (menu.textContent !== "CLOSE") {
            menu.textContent = "MENU";
        }

    });
    menu.addEventListener("click", () => {
        if (menu.textContent === "OPEN") {
            homePage.style.display = "none";
            openPage.style.display = "block";
            menu.textContent = "CLOSE";
            card.style.opacity = "0";
            cardActive = false;
    }
    else if (menu.textContent === "CLOSE") {
            openPage.style.display = "none";
            homePage.style.display = "block";
            menu.textContent = "MENU";
            cardActive = true;
        }

    });

}
const mode = document.getElementById("mode");
if (mode) {
        mode.addEventListener("click", () => {
        document.body.classList.toggle("dark");
        if (document.body.classList.contains("dark")) { 
            mode.textContent = "LIGHT MODE";
        } else {
            mode.textContent = "DARK MODE";
        }
});
}
const contact1= document.getElementById("contact");

contact1.addEventListener("mouseenter", () => {
    if (contact1.textContent === "LET'S TALK!") {
        contact1.textContent = "CONTACT";
    }
});

contact.addEventListener("mouseleave", () => {
    if (contact.textContent === "CONTACT") {
        contact.textContent = "LET'S TALK!";
    }
});
const contact = document.getElementById("contact");
const close = document.getElementById("close");

const navPage = document.getElementById("nav-page");
const contactPage = document.getElementById("contact-page");
contact.addEventListener("click", () => {
    navPage.style.display = "none";
    contactPage.style.display = "block";

});
close.addEventListener("click", () => {
    contactPage.style.display = "none";
    navPage.style.display = "block";
});
let playgroundHeading = document.getElementById('playground-heading');
// let playgroundItem = ;


playgroundHeading.addEventListener('mousemove', (e) => {
  const { offsetX, offsetY } = e;
  console.log(`${offsetY}px`);

  // FIXME: Move Item
  document.getElementById('playground-item').style.top = `${offsetY}px`;
  document.getElementById('playground-item').style.left = `${offsetX}px`;
});

playgroundHeading.addEventListener('mouseleave', (e) => {
  document.getElementById('playground-item').style.display = 'none';
})

playgroundHeading.addEventListener('mouseenter', (e) => {
  document.getElementById('playground-item').style.display = 'block';
})






// PopUp Area
//TODO: Explanation PopOut Area

// const ImageTriggersBox = document.querySelectorAll('.highlight');

// ImageTriggersBox.forEach((element) => {
//   let interval;
//   let index = 0;
//   //NOTE: When Mouseenter
//   element.addEventListener('mouseenter', () => {
//     const images = element.querySelectorAll('.image-highlight');

//     // Start from the first image
//     index = 0;

//     images[index].style.opacity = '1';

//     interval = setInterval(() => {
//       // Hide current image
//       images[index].style.opacity = '0';

//       // TODO: Rotate

//       // if (index % 2 == 0) {
//       //   images[index].style.rotate = `${Math.random() * images.length}deg`;
//       //   images[index].style.bottom = `20px`;
//       // } else {
//       //   images[index].style.rotate = `-${Math.random() * images.length}deg`;
//       //   images[index].style.bottom = `20px`;
//       // }

//       // Move to next image
//       index++;

//       // Loop back to first image
//       if (index >= images.length) {
//         index = 0;
//       }

//       // Show next image
//       images[index].style.opacity = '1';
//     }, 300);
//   });

//   // NOTE: when mouseleave
//   element.addEventListener('mouseleave', () => {
//     // console.log(interval);

//     // Stop the loop
//     clearInterval(interval);

//     const images = element.querySelectorAll('.image-highlight');

//     // Hide all images
//     images.forEach((image) => {
//       image.style.opacity = '0';
//     });

//     index = 0;
//   });
// });