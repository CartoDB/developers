var config = require('../config');

var files = [];

if (config['cartoframes'].tag) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + config['cartoframes'].tag +'/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content'
  })
} else {
  files.push({
    expand: true,
    cwd: 'cartoframes-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  })
}

config['cartoframes'].releases.slice(0, -1).forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/guides',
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