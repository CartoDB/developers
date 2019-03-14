module.exports = {
  options: {
    interval: 1000
  },
  babel: {
    files: ['<%= config.app %>/_js/**/*.js'],
    tasks: ['copy:dist', 'babel:dist']
  },
  js: {
    files: ['<%= config.app %>/_js/**.*'],
    tasks: ['copy:dist']
  },
  gruntfile: {
    files: ['Gruntfile.js']
  },
  html: {
    files: [
      '<%= config.app %>/**/*.{html,md}',
      '<%= config.app %>/img/**/*.{gif,jpeg,jpg,png,svg}',
      '<%= config.app %>/img/**/*.{mp4,webm}',
      '<%= config.app %>/fonts/{,*/}*.{eot,woff,woff2,ttf,svg}'
    ],
    tasks: ['shell:development', 'concurrent:server', 'postcss']
  },
  sass: {
    files: ['<%= config.app %>/_sass/{,*/}*.scss'],
    tasks: ['copy:dist', 'sass']
  }
}