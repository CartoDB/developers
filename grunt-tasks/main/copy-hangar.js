module.exports = {
	files: [{
          expand: true,
          cwd: 'node_modules/hangar-alpha/dist/data',
          src: '**/*.yml',
          dest: '<%= config.app %>/_data/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/dist/img',
          src: '**/*.svg',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }, {
          expand: true,
          cwd: 'node_modules/hangar-alpha/dist/scss',
          src: '**/*.scss',
          dest: '<%= config.tmp %><%= config.baseurl %>/sass/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/dist/js',
          src: '**/*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/dist/templates',
          src: '**/*.html',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }
    ]
}