var config = require('../config');

var files = [];

files.push({
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
});

files.push({
  expand: true,
  cwd: 'cartoframes-repo/examples/html',
  src: '*.html',
  dest: '<%= config.app %>/cartoframes/examples/cf-sample'
});

config['cartoframes'].releases.slice(0, -1).forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /\<iframe/g,
      replacement: '<iframe class="no-lazy-loader"'
    }, {
      pattern: /srcDoc/g,
      replacement: 'srcdoc'
    }]
  }
};
