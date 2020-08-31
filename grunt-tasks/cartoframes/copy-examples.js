var config = require('../config');
var files = []

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/docs/examples/',
    src: 'index.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples/'
  }, {
    expand: true,
    cwd: '<%= config.app %>/cartoframes/reference/',
    src: 'index.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/reference/'    
  })
});

module.exports = {
  files: files
};