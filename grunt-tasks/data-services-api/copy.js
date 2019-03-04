module.exports = {
  files: [{
    expand: true,
    cwd: 'dataservicesapi-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/data-services-api/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'dataservicesapi-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/data-services-api/guides/'
  }, {
    expand: true,
    cwd: 'dataservicesapi-repo/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/data-services-api/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'dataservicesapi-repo/docs/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/data-services-api/reference/'
  }, {
    expand: true,
    cwd: 'dataservicesapi-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/data-services-api/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'dataservicesapi-repo/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/data-services-api/img/'
  }]
}