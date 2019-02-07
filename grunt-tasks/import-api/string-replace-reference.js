module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/import-api/_includes/reference',
    src: 'index.html',
    dest: '<%= config.app %>/import-api/reference/'
  }],
  options: {
    replacements: [{
      pattern: /%REDOC_BRANCH%/g,
      replacement: '<%= config["redoc"].branch %>'
    }]
  }
}