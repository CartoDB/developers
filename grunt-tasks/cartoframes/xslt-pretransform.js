const { xsltProcess, xmlParse } = require('xslt-processor');
const fs = require('fs');
const config = require('../config');

function transformXML() {
  const xsltString = fs.readFileSync(process.cwd() + '/grunt-tasks/cartoframes/pretransform.xsl',"utf-8");
  let xmlString = fs.readFileSync(process.cwd() + '/cartoframes-repo/docs/build/xml/cartoframes.xml', 'utf-8');
  let outXmlString = xsltProcess(xmlParse(xmlString),xmlParse(xsltString));
  fs.writeFileSync(process.cwd() + '/cartoframes-repo/docs/build/xml/cartoframes.xml', outXmlString);
}

module.exports = transformXML;