module.exports = {
  files: [{
    expand: true,
    cwd: 'mobilesdk-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/mobile-sdk/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/mobile-sdk/guides/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/mobile-sdk/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/mobile-sdk/reference/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/mobile-sdk/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/mobile-sdk/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'mobilesdk-repo/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/mobile-sdk/img/'
  }]
}