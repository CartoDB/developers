module.exports = {
  files: [{
    expand: true,
    cwd: 'onpremise-repo/doc/source/_static',
    src: '**/*.*',
    dest: '<%= config.app %>/on-premises/guides/img/'
  }]
}