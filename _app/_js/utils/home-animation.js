var animationContainer = document.querySelector(".js-animation-container");
var animationTimer = null;
var isPaused = false;

var button = document.querySelector(".js-animation-button");

button.addEventListener("mouseenter", pauseAnimation);
button.addEventListener("mouseleave", resumeAnimation);

if (animationContainer) {
    startAnimation();
}

function pauseAnimation () {
    isPaused = true;
}

function resumeAnimation () {
    isPaused = false;
}

function getButtonIcon (element) {
    var iconElement = element.querySelector("template");
    var icon = null
    if (iconElement.innerHTML)
        icon = iconElement.innerHTML;
    return icon;
}

function changeButton (nextElement) {
    var button = document.querySelector(".js-animation-button");
    changeButtonColor(nextElement.dataset.color, button);
    var innerTag = button.querySelector("span");
    innerTag.classList.add("hide-text");
    setTimeout(function () {
        changeButtonText(nextElement.dataset.name, getButtonIcon(nextElement), button);
        changeButtonUrl(nextElement.dataset.url, button);
        innerTag.classList.remove("hide-text");
    }, 700);
}

function changeButtonText (newText, newIcon, button) {
    var innerTag = button.querySelector("span");
    innerTag.innerHTML = newIcon + newText;
}

function changeButtonUrl (newUrl, button) {
    button.href = newUrl;
}

function changeButtonColor (newColor, button) {
    button.style.backgroundColor = newColor;
}

function startAnimation () {
    animationTimer = window.setInterval(nextPresentation, 5000);
}

function nextPresentation () {
    console.log(isPaused);
    if (!isPaused) {
        var activeElement = animationContainer.querySelector(".js-animation-element.is-active");
        var nextElement = activeElement.nextElementSibling;
        if (!nextElement) {
            nextElement = animationContainer.firstElementChild;
        }
        activeElement.classList.remove("is-active");
        nextElement.classList.add("is-active");

        changeButton(nextElement)
    }
}