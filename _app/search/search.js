var idx = lunr(function () {
    this.ref('id')
    this.field('content')
    this.field('title')
    this.tokenizer.separator = /[\s\-\.\(\)]+/

    searchIndex.forEach(function (doc, iteration) {
        doc["id"]=iteration
        this.add(doc)
    }, this)
});

function search(searchTerm){
    if (!searchTerm)
        return []
    return idx.search(searchTerm);
}

function getElementByReference(ref){
    return searchIndex[ref]
}

function resultElementToData(resultElement){
    return getElementByReference(resultElement.ref)
}

function resultArrayToDataArray(resultArray){
    var result = []
    if(!resultArray)
        return result
    for (i=0; i<resultArray.length; i++){
        var resultElement = resultArray[i]
        result.push(resultElementToData(resultElement))
    }
    return result;
}

function searchQuery(){
    var items = location.search.substr(1).split("&");
    for(i=0; i<items.length; i++){
        getElement = items[i].split("=");
        if (getElement[0] == "query")
            return (decodeURIComponent(getElement[1]).split("+").join(" "))
    }
    return null;
}

function highlight(inputText, textToHighlight){
    var replace = "(" + textToHighlight + ")";
    var regex = new RegExp(replace, "gi");
    var result = inputText.replace(regex, '<em class="search-highlight">$1</em>');
    return result;
}

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}
