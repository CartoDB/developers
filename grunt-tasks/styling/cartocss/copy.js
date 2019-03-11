module.exports = {
  files: [{
    expand: true,
    cwd: 'cartodb-repo/doc/developer-center/cartocss/img/',
    src: '**/*.*',
    dest: '<%= config.app %>/styling/img/cartocss/'
  }]
}