module.exports = {
  files: [{
    expand: true,
    cwd: 'onpremise-repo-private/doc/source/_static',
    src: '**/*.*',
    dest: '<%= config.app %>/on-premises-private/img/'
  }, {
    expand: true,
    cwd: 'onpremise-repo/doc/source/_static',
    src: '**/*.*',
    dest: '<%= config.app %>/on-premises-private/guides/img/'
  }, {
    expand: true,
    cwd: '<%= config.app %>/on-premises/_includes/guides/imported_content',
    src: '**/*.*',
    dest: '<%= config.app %>/on-premises-private/_includes/guides/imported_content'
  }, {
    expand: true,
    cwd: '<%= config.app %>/on-premises/_includes/support/imported_content',
    src: '**/*.*',
    dest: '<%= config.app %>/on-premises-private/_includes/support/imported_content'
  }]
}