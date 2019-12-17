module.exports = {
  files: [{
    expand: true,
    // TODO: use cartodb-repo folder when cartodb#federated-tables is merged into master
    cwd: 'cartodb-federated-tables-repo/doc/developer-center/federated-tables-api/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/_includes/guides/imported_content/'
  }, {
    expand: true,
    // TODO: use cartodb-repo folder when cartodb#federated-tables is merged into master
    cwd: 'cartodb-federated-tables-repo/doc/developer-center/federated-tables-api/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/federated-tables-api/guides/'
  }, {
    expand: true,
    // TODO: use cartodb-repo folder when cartodb#federated-tables is merged into master
    cwd: 'cartodb-federated-tables-repo/doc/developer-center/federated-tables-api/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/reference/imported_content/'
  }, {
    expand: true,
    // TODO: use cartodb-repo folder when cartodb#federated-tables is merged into master
    cwd: 'cartodb-federated-tables-repo/doc/developer-center/federated-tables-api/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/federated-tables-api/reference/'
  }, {
    expand: true,
    // TODO: use cartodb-repo folder when cartodb#federated-tables is merged into master
    cwd: 'cartodb-federated-tables-repo/doc/developer-center/federated-tables-api/support',
    src: '**/*.md',
    dest: '<%= config.app %>/federated-tables-api/_includes/support/imported_content/'
  }]
}
