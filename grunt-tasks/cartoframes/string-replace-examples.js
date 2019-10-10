var config = require('../config');

var files = [{
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version +'/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: '<link rel="stylesheet" href="custom.css">',
      replacement: '<link href="https://libs.cartocdn.com/developers/notebook.css" rel="stylesheet">'
    }]
  }
};

