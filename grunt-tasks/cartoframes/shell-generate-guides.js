var config = require('../config');

var generateGuides = config['cartoframes']
  .releases.slice(0, -1)
  .map(function (version) {
    var folder = 'cartoframes-docs-repos/' + version;
    return 'jupyter nbconvert --output-dir="' + folder + '/docs/guides" --to markdown ' + folder + '/docs/guides/*.ipynb';
  })
  .join(' && ');

var generateMainGuides = 'jupyter nbconvert --output-dir="cartoframes-repo/docs/guides" --to markdown cartoframes-repo/docs/guides/*.ipynb;';

module.exports = {
  command:  generateMainGuides + generateGuides
}
