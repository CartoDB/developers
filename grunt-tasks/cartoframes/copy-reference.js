var config = require('../config');

var files = [{
  expand: true,
  cwd: '<%= config.app %>/cartoframes/_includes/reference',
  src: '**/*.md',
  dest: '<%= config.app %>/cartoframes/reference'
}, {
  expand: true,
  cwd: '<%= config.app %>/cartoframes/_includes/reference',
  src: '**/*.md',
  dest: '<%= config.app %>/cartoframes/reference/included_content'
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/cartoframes/' + version + '/_includes/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/reference'
  }, {
    expand: true,
    cwd: '<%= config.app %>/cartoframes/' + version + '/_includes/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/reference/included_content'
  })
});

module.exports = {
  files: files
};