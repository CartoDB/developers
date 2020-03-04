var config = require('../config');

var files = [];

if (config['cartoframes'].tag) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + config['cartoframes'].tag +'/docs/developer-center/guides',
    src: '*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  });
} else {
  files.push({
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/guides',
    src: '*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content'
  });
}

config['cartoframes'].guides_releases.forEach(function (version) {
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
      pattern: /src\=\"img\//g,
      replacement: 'src="../../img/guides/'
    }, {
      pattern: /\]\(img\//g,
      replacement: '](../../img/guides/'
    }, {
      pattern: /href\=\"\/developers\/cartoframes\/guides\//g,
      replacement: 'href="../'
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