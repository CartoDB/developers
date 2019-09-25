const { xsltProcess, xmlParse } = require('xslt-processor');
const fs = require('fs');
const config = require('../config');

function transformXML() {
  const xsltString = fs.readFileSync(process.cwd() + '/grunt-tasks/cartoframes/transform.xsl',"utf-8");
  let xmlString = fs.readFileSync(process.cwd() + '/cartoframes-repo/docs/build/xml/cartoframes.xml', 'utf-8');
  let outXmlString = xsltProcess(xmlParse(xmlString),xmlParse(xsltString));
  let dirName = process.cwd() + '/_app/cartoframes/_includes/reference/imported_content/';
  fs.mkdirSync(dirName);
  fs.writeFileSync(dirName + '/cartoframes.html', outXmlString);
}

module.exports = transformXML;