module.exports = {
	options: {
        sourceMap: true,
        presets: ['es2015']
      },
      dist: {
        files: [{
          expand: true,
          cwd: '<%= config.tmp %><%= config.baseurl %>/_js',
          src: '{,*/}*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js',
          ext: '.js'
        }]
    }
}