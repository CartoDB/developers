module.exports = {
  files: [{
    expand: true,
    cwd: '<%= config.app %>/auth-api/_includes/reference',
    src: 'index.html',
    dest: '<%= config.app %>/auth-api/reference/'
  }],
  options: {
    replacements: [{
      pattern: /%BRANCH%/g,
      replacement: '<%= config["redoc"].branch %>'
    }]
  }
}