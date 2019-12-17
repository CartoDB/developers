module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/federated-tables-api/_includes/reference',
    src: 'index.html',
    dest: '<%= config.app %>/federated-tables-api/reference/'
  }],
  options: {
    replacements: [{
      pattern: /%REDOC_BRANCH%/g,
      replacement: '<%= config["redoc"].branch %>'
    }]
  }
}
