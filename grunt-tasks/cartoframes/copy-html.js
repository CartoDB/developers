const fs = require('fs');
const config = require('../config');

function copyHTMLFile() {
  const htmlSourceStrings = fs.readdirSync(process.cwd() + '/cartoframes-repo/docs/build/html/');

  htmlSourceStrings.forEach(function (fileName) {
    let fileNameSrc = process.cwd() + '/cartoframes-repo/docs/build/html/' + fileName;
    let fileNameDist = process.cwd() + '/_app/cartoframes/_includes/reference/imported_content/' + fileName;
    console.log(`${fileNameSrc} -> ${fileNameDist}`);

    fs.copyFileSync(fileNameSrc, fileNameDist);
  });
}

module.exports = copyHTMLFile;