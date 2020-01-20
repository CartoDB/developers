var config = require('../config');

var generateGuides = config['cartoframes']
  .guides_releases
  .map(function (version) {
    var folder = 'cartoframes-docs-repos/' + version;
    return 'jupyter nbconvert --output-dir="' + folder + '/docs/developer-center/guides" --to markdown ' + folder + '/guides/*.ipynb';
  })
  .join(' && ');

module.exports = {
  command: 'jupyter nbconvert --output-dir="cartoframes-repo/docs/developer-center/guides" --to markdown cartoframes-repo/guides/*.ipynb;' + generateGuides
}
