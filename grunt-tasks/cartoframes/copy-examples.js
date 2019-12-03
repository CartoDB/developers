var config = require('../config');

var files = [{
  expand: true,
  cwd: '<%= config.app %>/cartoframes/_includes/examples/imported_content',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/examples/notebooks',
}];

config['cartoframes'].autodoc_releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples/notebooks'
  })
});

module.exports = {
  files: files
};