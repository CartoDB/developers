var config = require('../config');

var files = [];

if (config['cartoframes'].tag) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + config['cartoframes'].tag +'/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
  })
} else {
  files.push({
    expand: true,
    cwd: 'cartoframes-repo/examples/html',
    src: '*.html',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
  })
}

config['cartoframes'].releases.slice(0, -1).forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version +'/examples/html',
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
      replacement: 'data-srcDoc'
    }, {
      pattern: /srcdoc/g,
      replacement: 'data-srcdoc'
    }]
  }
};
