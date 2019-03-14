var config = require('../config');

var files = [{
  expand: true,
  cwd: '<%= config.app %>/carto-vl/_includes/examples',
  src: '**/*.html',
  dest: '<%= config.app %>/carto-vl/examples/maps'
}, {
  expand: true,
  cwd: '<%= config.app %>/carto-vl/_includes/examples',
  src: '*.css',
  dest: '<%= config.app %>/carto-vl/examples/maps'
}, {
  expand: true,
  cwd: '<%= config.app %>/carto-vl/_includes/examples',
  src: '**/*.svg',
  dest: '<%= config.app %>/carto-vl/examples/maps'
}];

config['carto-vl'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
  }, {
    expand: true,
    cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
    src: '*.css',
    dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
  }, {
    expand: true,
    cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
    src: '**/*.svg',
    dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
  })
});

module.exports = {
  files: files
}