var config = require('../config');

var files = [];

config['cartoframes'].guides_releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/docs/developer-center/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/guides/imported_content/'
  });
})

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /src\=\"img\//g,
      replacement: 'src="../../img/guides/'
    }, {
      pattern: /\]\(img\//g,
      replacement: '](../../img/guides/'
    }]
  }
};