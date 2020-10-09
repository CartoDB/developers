var config = require('../config');
var cwd = '';

if (config['cartoframes'].tag) {
  cwd = 'cartoframes-docs-repos/' + config['cartoframes'].tag + '/docs';
} else {
  cwd = 'cartoframes-repo/docs';
}

var files = [{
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
    cwd: cwd + '/guides/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/img/'
  }, {
    expand: true,
    cwd: cwd + '/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/img/'
  }
];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/' + version + '/_data/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/guides/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/' + version + '/img/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/' + version + '/img/'
  })
});

module.exports = {
  files: files
}