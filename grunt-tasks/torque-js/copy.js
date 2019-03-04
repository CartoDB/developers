module.exports = {
  files: [{
    expand: true,
    cwd: 'torquejs-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/torque-js/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/torque-js/guides/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/torque-js/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/docs/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/torque-js/reference/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/torque-js/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/data-services-api/img/'
  }, {
    expand: true,
    cwd: 'torquejs-repo/examples',
    src: '**/*.json',
    dest: '<%= config.app %>/torque-js/_data/'
  }]
}