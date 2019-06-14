var config = require('../config');

var files = [{
  expand: true,
  cwd: '<%= config.app %>/cartoframes/_includes/examples',
  src: '**/*.md',
  dest: '<%= config.app %>/cartoframes/examples'
}, {
  expand: true,
  cwd: '<%= config.app %>/cartoframes/_includes/examples',
  src: '**/*.md',
  dest: '<%= config.app %>/cartoframes/examples/included_content'
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/' + version + '/_includes/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples'
  }, {
    expand: true,
    cwd: '<%= config.app %>/cartoframes/' + version + '/_includes/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/examples/included_content'
  })
});

module.exports = {
  files: files
};