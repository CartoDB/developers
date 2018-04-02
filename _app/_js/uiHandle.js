//Guides sidebar
function isGuide(){
    var guideElement = document.getElementsByClassName("content-guide");
    return (guideElement.length > 0);
}

function isSupport(){
    var supportElement = document.getElementsByClassName("docs-support");
    return (supportElement.length > 0);
}

function getSidebar(){
    var sidebar = document.getElementsByClassName("js-sidebar");
    return sidebar[0];
}

function getSelectedElement(){
    var selectedElement = getSidebar().getElementsByClassName("js-selectedElement");
    return selectedElement[0];
}

function createLinkElement(classes, linkURL, text){
    var element = document.createElement("A");
    element.className = classes;
    element.href = linkURL;
    element.title = text;
    var textNode = document.createTextNode(text);
    element.appendChild(textNode);
    return element;
}

function createListElement(child){
    var element = document.createElement("LI");
    element.classList.add("one-line--ellipsis")
    element.appendChild(child);
    return element;
}

function generateSubtitles(){
    var subtitles = document.getElementsByTagName("h3");
    var ulSubtitles = document.createElement("UL");
    for(i=0; i < subtitles.length; i++){
        var link = createLinkElement("text is-small is-txtBaseGrey u-lspace--20 js-listElement", "#" + subtitles[i].id, subtitles[i].textContent);
        var listElement = createListElement(link);
        ulSubtitles.appendChild(listElement);
    }
    return ulSubtitles;
}

function addSubelementsSideBar(){
    var subtitlesList = generateSubtitles();
    var list = getSelectedElement().parentElement;
    list.appendChild(subtitlesList);
}

function removeClassFromElements(elements, className){
    for(i = 0; i < elements.length; i++){
        elements[i].classList.remove(className);
    }
}

function currentSection(){
    var subtitles = document.getElementsByTagName("h3");
    var elem = null;
    for(i = 0; i < subtitles.length; i++){
        elem = subtitles[i];
        if(subtitles[i].getBoundingClientRect().top > 200){
            if(i > 0)
                elem = subtitles[i-1];
            else
                elem = subtitles[0];
            break;
        }
    }
    return elem;
}

function selectElement(){
    var section = currentSection();
    if(!section)
        return null;
    var elemToBold = document.querySelectorAll("a[href='#" + section.id + "']");
    if(!elemToBold[0])
        return null;
    if(!elemToBold[0].classList.contains("is-semibold")){
        elements = document.getElementsByClassName("js-listElement");
        removeClassFromElements(elements, "is-semibold");
    }
    elemToBold[0].classList.add("is-semibold");
}

//Fixed Sidebar
if (isGuide() || isSupport()){
    window.addEventListener('scroll', function(e) {
        var sidebar = getSidebar();
        selectElement();
        if(sidebar){
            var paddingTop = parseFloat(window.getComputedStyle(sidebar).getPropertyValue('padding-top'))
            if(sidebar.getBoundingClientRect().top < -paddingTop){
                sidebar.firstElementChild.classList.add("fixed-top");
                sidebar.firstElementChild.style.top = "0px";
                if(sidebar.getBoundingClientRect().bottom < window.innerHeight)
                    sidebar.firstElementChild.style.top = (sidebar.getBoundingClientRect().bottom - window.innerHeight) + "px";
            }
            else 
                sidebar.firstElementChild.classList.remove("fixed-top");
        }
    });
}

//Add tip classes
function getStrongElementsByText(text){
    var strong = document.getElementsByTagName("strong");
    var tipStrong = [];
    for(i = 0; i < strong.length; i++){
        if(strong[i].textContent == text){
            tipStrong.push(strong[i]);
        }
    }
    return tipStrong;
}

function addTipClass(strongElement, classToAdd){
    strongElement.parentElement.classList.add(classToAdd);
    strongElement.parentElement.removeChild(strongElement);
}

function addClassByText(textToFind, classToAdd){
    var tips = getStrongElementsByText(textToFind);
    for(i = 0; i < tips.length; i++){
        addTipClass(tips[i], classToAdd);
    }
}

if(isGuide() || isSupport()){
    addClassByText("Tip:", "Content-tip");
    addClassByText("Note:", "Content-note");
    addSubelementsSideBar();
}

//Examples selected item

function putActiveElement(){
    var selectedElement = document.querySelectorAll(".js-exampletab[href='" + window.location.hash + "']");
    if(selectedElement.length > 0)
        selectedElement[0].classList.add("is-semibold");
}

window.addEventListener("hashchange", function(e){
    var elements = document.getElementsByClassName("js-exampletab");
    removeClassFromElements(elements, "is-semibold");
    putActiveElement()
});

putActiveElement()

//Fixes tables

function addDivChildsWrapper(element){
    var kids = element.innerHTML;
    var wrapper = '<div class="u-horizontal-scroll">' + kids + "</div>";
    element.innerHTML = wrapper;
}

function wrapElementInDiv(element){
    var parent = element.parentElement;
    var newDiv = document.createElement("div");
    newDiv.classList.add("u-horizontal-scroll");
    var clone = element.cloneNode(true);
    newDiv.appendChild(clone);
    parent.insertBefore(newDiv, element);
    element.remove();
}

var isFirefox = navigator.userAgent.toLowerCase().indexOf('firefox') > -1;

if(isFirefox && isGuide()){
    var td = document.getElementsByTagName("td");
    for(i=0; i<td.length; i++){
        if(td[i].getElementsByTagName("code").length > 0)
            addDivChildsWrapper(td[i]);
    }
}

if(isGuide()){
    var tables = document.getElementsByTagName("table");
    for(i=0; i<tables.length; i++){
        wrapElementInDiv(tables[i]);
    }
}