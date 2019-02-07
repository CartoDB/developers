module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/sql-api/_includes/reference',
    src: 'index.html',
    dest: '<%= config.app %>/sql-api/reference/'
  }],
  options: {
    replacements: [{
      pattern: /%REDOC_BRANCH%/g,
      replacement: '<%= config["redoc"].branch %>'
    }]
  }
}