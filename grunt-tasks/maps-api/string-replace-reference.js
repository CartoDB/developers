module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/maps-api/_includes/reference',
    src: 'index.html',
    dest: '<%= config.app %>/maps-api/reference/'
  }],
  options: {
    replacements: [{
      pattern: /%REDOC_BRANCH%/g,
      replacement: '<%= config["redoc"].branch %>'
    }]
  }
}