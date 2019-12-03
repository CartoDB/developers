var config = require('../config');

var installVersions = config['cartoframes']
  .autodoc_releases
  .map(function (version) {
    return 'cd cartoframes-repos/' + version + ' && jupyter nbconvert --output-dir="examples/html" --to html --template basic examples/**/*.ipynb && cd ../..';
  })
  .join(';');


module.exports = {
  command: 'cd cartoframes-repo && jupyter nbconvert --output-dir="examples/html" --to html --template basic examples/**/*.ipynb && cd ..;' + installVersions
}
