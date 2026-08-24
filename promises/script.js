const div = document.querySelector("div");

div.addEventListener("click", function () {

    if (document.body.style.backgroundColor === "black") {
        document.body.style.backgroundColor = "white";
    } else {
        document.body.style.backgroundColor = "black";
    }

});


