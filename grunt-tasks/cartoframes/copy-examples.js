var config = require('../config');

var files = [];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/examples/',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples'
  })
});

module.exports = {
  files: files
};