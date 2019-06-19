var config = require('../config');

var files = [{
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/examples/html',
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/examples/',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples'
  }, {
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples/html'
  })
});

module.exports = {
  files: files
};