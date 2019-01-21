var config = require('../config');

function versionFromPath(filePath) {
  var VERSION_REGEX = /\bv?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[\da-z-]+(?:\.[\da-z-]+)*)?(?:\+[\da-z-]+(?:\.[\da-z-]+)*)?\b/ig;
  var versions = VERSION_REGEX.exec(filePath);
  if (versions) {
    return versions[0];
  }
  return null;
}


function replaceExamplesCSS() {
  var fileName = arguments[9]; // <<
  var version = versionFromPath(fileName) || config['carto-vl'].tag;
  var versionPrefix = version ? version + '/' : '';

  return "<link href='https://carto.com/developers/carto-vl/" + versionPrefix + "examples/maps/style.css' rel='stylesheet'>";
}


module.exports = {
  versionFromPath: versionFromPath,
  replaceExamplesCSS: replaceExamplesCSS
};
