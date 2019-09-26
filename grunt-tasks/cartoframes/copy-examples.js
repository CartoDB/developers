var config = require('../config');

var files = [{
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
}, {
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/examples/notebooks',
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version +'/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples/notebooks'
  })
});

module.exports = {
  files: files
};