var animationContainer = document.querySelector(".js-animation-container");
var animationTimer = null;

console.log("Here");

if (animationContainer) {
    console.log("Starts timer");
    startAnimation();
    // var animationElements = animationContainer.querySelectorAll(".js-animation-element");
}

function startAnimation () {
    animationTimer = window.setInterval(nextPresentation, 5000);
}

function nextPresentation () {
    console.log("Next!");
    var activeElement = animationContainer.querySelector(".js-animation-element.is-active");
    var nextElement = activeElement.nextElementSibling;
    if (!nextElement) {
        nextElement = animationContainer.firstElementChild;
    }
    activeElement.classList.remove("is-active");
    nextElement.classList.add("is-active");
}