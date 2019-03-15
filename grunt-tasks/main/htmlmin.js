module.exports = {
  dist: {
    options: {
      removeComments: true,
      collapseWhitespace: true,
      // collapseBooleanAttributes: true,
      // conservativeCollapse: true,
      // removeAttributeQuotes: true,
      // removeCommentsFromCDATA: true,
      // removeEmptyAttributes: true,
      // removeRedundantAttributes: false,
      // removeOptionalTags: false,
      // useShortDoctype: false,
      // minifyJS: false,
      // minifyCSS: false
    },
    files: [{
      expand: true,
      cwd: '<%= config.dist %><%= config.baseurl %>',
      src: '**/*.html',
      dest: '<%= config.dist %><%= config.baseurl %>'
    }]
  }
}