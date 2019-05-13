module.exports = {
  files: [{
    expand: true,
    cwd: 'pythonsdk-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/python-sdk/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/python-sdk/guides/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/python-sdk/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/reference',
    src: '**/*.html',
    dest: '<%= config.app %>/python-sdk/reference/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/python-sdk/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/python-sdk/_includes/examples/imported_content/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/examples',
    src: '*.json',
    dest: '<%= config.app %>/python-sdk/_data'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/python-sdk/support',
    src: '**/*.md',
    dest: '<%= config.app %>/python-sdk/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'pythonsdk-repo/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/python-sdk/img/'
  }]
}
