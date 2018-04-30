//Navbar animation
var searchElements = document.getElementsByClassName("search-box");
for (var i = 0; i < searchElements.length; i++){
    searchElements[i].addEventListener("focus", hideElements);
    searchElements[i].addEventListener("focusout", showElements);
}

function hideElements(){
    var elements = document.getElementsByClassName("js-hide-on-focus");
    for(var i = 0; i < elements.length; i++){
        elements[i].classList.add("fucus-hide-with-animation");
    }
}

function showElements(){
    var elements = document.getElementsByClassName("js-hide-on-focus");
    for(var i = 0; i < elements.length; i++){
        elements[i].classList.remove("fucus-hide-with-animation");
    }
}