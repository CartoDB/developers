module.exports = {
  dist: {
    src: [
      '<%= config.dist %><%= config.baseurl %>/js/{,*/}*.*',
      '<%= config.dist %><%= config.baseurl %>/css/{,*/}*.css',
      '<%= config.dist %><%= config.baseurl %>/img/**/*.*',
      '!<%= config.dist %><%= config.baseurl %>/img/icons/*.svg',
      '<%= config.dist %><%= config.baseurl %>/fonts/{,*/}*.*'
    ]
  }
}