var config = require('../config');

var installVersions = config['cartoframes']
  .autodoc_releases
  .map(function (version) {
    var folder = 'cartoframes-docs-repos/' + version;
    return 'jupyter nbconvert --output-dir="' + folder + '/examples/html" --to html --template basic ' + folder + '/examples/**/*.ipynb';
  })
  .join(' && ');


module.exports = {
  command: 'jupyter nbconvert --output-dir="cartoframes-docs-repo/examples/html" --to html --template basic cartoframes-docs-repo/examples/**/*.ipynb && ' + installVersions
}
