var config = require('../config');

var files = [];

if (config['cartoframes'].tag) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + config['cartoframes'].tag +'/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content'
  })
} else {
  files.push({
    expand: true,
    cwd: 'cartoframes-repo/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  })
}

config['cartoframes'].guides_releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/guides/imported_content/'
  });
})

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /src\=\"img\//g,
      replacement: 'src="../../img/'
    }, {
      pattern: /\]\(img\//g,
      replacement: '](../../img/'
    }]
  }
};