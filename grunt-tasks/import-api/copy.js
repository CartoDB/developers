module.exports = {
  files: [{
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/import-api/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/import-api/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/import-api/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/import-api/guides/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/import-api/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/import-api/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/import-api/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/import-api/reference/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/import-api/support',
    src: '**/*.md',
    dest: '<%= config.app %>/import-api/_includes/support/imported_content/'
  }]
}