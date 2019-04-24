var config = require('../config');

var files = [{
  expand: true,
  cwd: '<%= config.app %><%= config["carto-vl"].path %>/<%= config["carto-vl"].data %>/',
  src: ['autodoc.json'],
  dest: '<%= config.app %><%= config["carto-vl"].path %>/<%= config["carto-vl"].data %>/'
}];

config['carto-vl'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: '<%= config.app %><%= config["carto-vl"].path %>/' + version + '/<%= config["carto-vl"].data %>/',
    src: ['autodoc.json'],
    dest: '<%= config.app %><%= config["carto-vl"].path %>/' + version + '/<%= config["carto-vl"].data %>/'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /\\\\@/g,
      replacement: '@'
    }]
  }
}