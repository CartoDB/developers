var config = require('../config');

var files = [{
    expand: true,
    cwd: 'cartoframes-docs-repo/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/examples/html',
    src: '**/*.html',
    dest: '<%= config.app %>/cartoframes/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/examples/html',
    src: ['**/*.md', '**/*.html'],
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/_data/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repo/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/img/'
}];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + 'guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/examples/html',
    src: '**/*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/examples/html',
    src: '**/*.html',
    dest: '<%= config.app %>/cartoframes/' + version + '/_includes/examples/imported_content'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/' + version + '/_data/'
  }, {
    expand: true,
    cwd: 'cartoframes-docs-repos/' + version + '/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/' + version + '/img/'
  })
});

module.exports = {
  files: files
}