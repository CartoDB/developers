const sass = require('node-sass');

module.exports = {
  options: {
    sourceMap: true,
    sourceMapEmbed: true,
    sourceMapContents: true,
    includePaths: ['node_modules/hangar-alpha/src/scss'],
    implementation: sass
  },
  dist: {
    files: [{
      expand: true,
      cwd: '<%= config.tmp %><%= config.baseurl %>/sass',
      src: ['*.scss'],
      dest: '<%= config.tmp %><%= config.baseurl %>/css',
      ext: '.css'
    }]
  },
  inline: {
    options: {
      outputStyle: 'compressed'
    },
    files: [{
      expand: true,
      cwd: '<%= config.app %>/_scss/inline/',
      src: ['*.scss'],
      dest: '<%= config.app %>/_includes/css',
      ext: '.css'
    }]
  }
}