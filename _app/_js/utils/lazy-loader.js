window.addEventListener("scroll", loadLazyElements);

var lazyElements = [];

initLazy();

function loadLazyElements() {
    for (var i = 0; i < lazyElements.length; i++){
        if ((lazyElements[i].getBoundingClientRect().top - window.innerHeight) <= 300) {
            lazyElements[i].src = lazyElements[i].dataset.src;
            lazyElements.splice(i, 1);
            i = i - 1;
        }
    }
}

function initLazy() {
    var iframes = document.getElementsByTagName("iframe");
    for (var i = 0; i < iframes.length; i++){
        if (!(iframes[i].getBoundingClientRect().top - window.innerHeight) <= 300) {
            iframes[i].dataset.src = iframes[i].src;
            iframes[i].src = "about:blank";
            lazyElements.push(iframes[i]);
        }
    }
}