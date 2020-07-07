
var config = require('../config');

var files = [{
  expand: true,
  cwd: 'dataobservatory-repo/docs/guides',
  src: '**/*.md',
  dest: '<%= config.app %>/data-observatory/_includes/guides/imported_content/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/guides',
  src: '**/*.html',
  dest: '<%= config.app %>/data-observatory/guides/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/reference',
  src: '**/*.md',
  dest: '<%= config.app %>/data-observatory/_includes/reference/imported_content/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/reference',
  src: '**/*.yaml',
  dest: '<%= config.app %>/data-observatory/reference/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/support',
  src: '**/*.md',
  dest: '<%= config.app %>/data-observatory/_includes/support/imported_content/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/img',
  src: '**/*.*',
  dest: '<%= config.app %>/data-observatory/img/'
}, {
  expand: true,
  cwd: 'dataobservatory-repo/docs/img',
  src: '**/*.*',
  dest: '<%= config.app %>/data-observatory/guides/img/'
}];

config['data-observatory'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/data-observatory/' + version + '/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/data-observatory/' + version + '/guides/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/data-observatory/' + version + '/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/data-observatory/' + version + '/reference/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/support',
    src: '**/*.md',
    dest: '<%= config.app %>/data-observatory/' + version + '/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/img',
    src: '**/*.*',
    dest: '<%= config.app %>/data-observatory/' + version + '/img/'
  }, {
    expand: true,
    cwd: 'dataobservatory-repo/docs/' + version + '/img',
    src: '**/*.*',
    dest: '<%= config.app %>/data-observatory/' + version + '/guides/img/'
  })
});

module.exports = {
  files: files
}
