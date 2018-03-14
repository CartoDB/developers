module.exports = {
	files: [{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/data',
          src: '**/*.yml',
          dest: '<%= config.app %>/_data/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/img',
          src: '**/*.svg',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }, {
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/scss',
          src: '**/*.scss',
          dest: '<%= config.tmp %><%= config.baseurl %>/sass/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/js',
          src: '**/*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/templates',
          src: '**/*.html',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }
    ]
}