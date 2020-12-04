var config = require('../config');

var generateExamples = config['cartoframes']
  .releases.slice(0, -1)
  .map(function (version) {
    var folder = 'cartoframes-repos/' + version;
    return 'jupyter nbconvert --output-dir="' + folder + '/examples/html" --to html --template basic ' + folder + '/docs/examples/**/*.ipynb ' + + folder + '/docs/examples/**/**/*.ipynb';
  })
  .join(' && ');

module.exports = {
  command: 'jupyter nbconvert --output-dir="cartoframes-repo/examples/html" --to html --template basic cartoframes-repo/docs/examples/**/*.ipynb cartoframes-repo/docs/examples/**/**/*.ipynb;' + generateExamples
}
