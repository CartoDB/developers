var config = require('../config');

module.exports = {
  command: 'cd cartoframes-repo && jupyter nbconvert --output-dir="examples/html" --to html --template basic examples/**/*.ipynb && cd ..;' +
		'for version in <%= config["cartoframes"].autodoc_releases %>;' +
    'do $(cd cartoframes-repos/${version} && jupyter nbconvert --output-dir="examples/html" --to html --template basic examples/**/*.ipynb && cd ../..);' +
    'done;'
}
