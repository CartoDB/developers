var config = require('../config');

var files = [];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/docs/developer-center/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/guides/imported_content/'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /href\=\"\/developers\/cartoframes\/guides\//g,
      replacement: 'href="../'
    }, {
      pattern: /src\=\"img\//g,
      replacement: 'src="../../img/'
    }, {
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