var idx = lunr(function () {
    this.ref('id')
    this.field('content')
    this.field('title')
  
    searchIndex.forEach(function (doc, iteration) {
        doc["id"]=iteration
        this.add(doc)
    }, this)
});

function search(searchTerm){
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
    for (i=0; i<resultArray.length; i++){
        var resultElement = resultArray[i]
        result.push(resultElementToData(resultElement))
    }
    return result;
}