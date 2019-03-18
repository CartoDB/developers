module.exports = {
  files: [{
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/cartoframes/reference/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/support',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/examples',
    src: '**/*.md',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/cartoframes/_includes/examples/imported_content/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/developer-center/examples',
    src: '*.json',
    dest: '<%= config.app %>/cartoframes/_data/'
  }, {
    expand: true,
    cwd: 'cartoframes-repo/docs/img',
    src: '**/*.*',
    dest: '<%= config.app %>/cartoframes/img/'
  }]
}
