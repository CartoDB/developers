const { xsltProcess, xmlParse } = require('xslt-processor');
const fs = require('fs');
const config = require('../config');

function transformXML() {
//  const xmlSourceStrings = fs.readdirSync(process.cwd() + '/cartoframes-repo/docs/build/xml/');
  const xsltString = fs.readFileSync(process.cwd() + '/grunt-tasks/cartoframes/pretransform.xsl',"utf-8");
const fileName = "cartoframes.auth.xml";
//  xmlSourceStrings.forEach(function (fileName) {
    console.log(fileName)
    let xmlString = fs.readFileSync(process.cwd() + '/cartoframes-repo/docs/build/xml/' + fileName, 'utf-8');
    let outXmlString = xsltProcess(xmlParse(xmlString),xmlParse(xsltString));
    fs.writeFileSync(process.cwd() + '/cartoframes-repo/docs/build/xml/' + fileName, outXmlString);
//  });
}

module.exports = transformXML;