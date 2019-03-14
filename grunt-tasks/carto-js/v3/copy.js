module.exports = {
  files: [{
    expand: true,
    cwd: 'cartojsv3-repo/examples',
    src: '*.json',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_data'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/examples/',
    src: '*.css',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples/'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/examples',
    src: '**/*.*',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/examples',
    src: '**/*.*',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/examples/maps'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/reference/imported_content/'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/guides/'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/support/imported_content/'
  }, {
    expand: true,
    cwd: 'cartojsv3-repo/docs/img',
    src: '**.*',
    dest: '<%= config.app %><%= config["carto-js-v3"].path %>/img/'
  }]
}