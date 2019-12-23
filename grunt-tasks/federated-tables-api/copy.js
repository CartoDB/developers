module.exports = {
  files: [{
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/federated-tables-api/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/federated-tables-api/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/federated-tables-api/guides/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/federated-tables-api/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/federated-tables-api/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/federated-tables-api/reference/'
  }, {
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/federated-tables-api/support',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/_includes/support/imported_content/'
  }]
}
