const images = [
    "pinturas/pintura1.jpeg",
    "pinturas/pintura2.jpg",
    "pinturas/pintura3.png",
    "pinturas/pintura4.jpg"
];

let current = 0;

const painting = document.getElementById("painting");
const swipeHint =
document.getElementById("swipeHint");

let hasSwiped = false;

let startX = 0;
let endX = 0;

function changeImage(direction){

    painting.classList.add(
        direction === "right"
        ? "slide-right"
        : "slide-left"
    );

    setTimeout(() => {

        if(direction === "right"){

            current++;

            if(current >= images.length){
                current = 0;
            }

        }else{

            current--;

            if(current < 0){
                current = images.length - 1;
            }
        }

        painting.src = images[current];

        painting.classList.remove(
            "slide-left",
            "slide-right"
        );

    }, 250);
}

    function hideSwipeHint(){

    if(hasSwiped) return;

    hasSwiped = true;

    swipeHint.classList.add("hidden");

}

// Botones

document
.getElementById("next")
.addEventListener("click", () => {
    changeImage("right");
});

document
.getElementById("prev")
.addEventListener("click", () => {
    changeImage("left");
});

// Swipe para móvil

painting.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
});

painting.addEventListener("touchend", (e) => {

    endX = e.changedTouches[0].clientX;

    const distance = startX - endX;

    if(distance > 50){

    changeImage("left");
    hideSwipeHint();

    }

    if(distance < -50){

    changeImage("right");
    hideSwipeHint();

    }

});