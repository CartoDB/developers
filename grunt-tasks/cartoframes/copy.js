var config = require('../config');
var cwd = ''

if (config['cartoframes'].tag) {
  cwd = 'cartoframes-docs-repos/' + config['cartoframes'].tag + '/docs/developer-center'
  cwdExamples = 'cartoframes-docs-repos/' + config['cartoframes'].tag + '/examples/html'
} else {
  cwd = 'cartoframes-repo/docs/developer-center'
  cwdExamples = 'cartoframes-repo/examples/html'
}

var files = [{
    expand: true,
    cwd: cwd + '/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: cwd + '/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: cwd + '/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/examples/'
  }, {
    expand: true,
    cwd: cwd + '/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/_data/'
  }, {
    expand: true,
    cwd: cwd + '/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: cwd + '/images',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/img/'
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + 'docs/developer-center/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/developer-center/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/developer-center/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/developer-center/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/developer-center/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/' + version + '/_data/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/developer-center/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/' + version + '/img/'
  })
});

module.exports = {
  files: files
}