module.exports = {
  dist: {
    options: {
      collapseBooleanAttributes: true,
      collapseWhitespace: true,
      conservativeCollapse: true,
      removeAttributeQuotes: true,
      removeCommentsFromCDATA: true,
      removeEmptyAttributes: true,
      removeOptionalTags: true,
      removeRedundantAttributes: true,
      useShortDoctype: true,
      removeComments: true,
      minifyJS: false,
      minifyCSS: true
    },
    files: [{
      expand: true,
      cwd: '<%= config.dist %><%= config.baseurl %>/cartoframes',
      src: ['**/*.html'],
      dest: '<%= config.dist %><%= config.baseurl %>/cartoframes'
    }]
  }
}
