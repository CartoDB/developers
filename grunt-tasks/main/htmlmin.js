module.exports = {
    dist: {
        options: {
        collapseBooleanAttributes: true,
        collapseWhitespace: true,
        conservativeCollapse: true,
        removeAttributeQuotes: true,
        removeCommentsFromCDATA: true,
        removeEmptyAttributes: true,
        removeRedundantAttributes: false,
        removeOptionalTags: true,
        useShortDoctype: true,
        minifyJS: true,
        minifyCSS: true
    },
    files: [{
            expand: true,
            cwd: '<%= config.dist %><%= config.baseurl %>',
            src: '**/*.html',
            dest: '<%= config.dist %><%= config.baseurl %>'
        }]
    }
  }