module.exports = {
    options: {
        map: true,
        processors: [
	        require('autoprefixer')({
	            browsers: ['> 1%', 'last 2 versions', 'Firefox ESR']
	        })
        ]
	},
	dist: {
	    files: [{
	        expand: true,
	        cwd: '<%= config.tmp %><%= config.baseurl %>/css/',
	        src: '{,*/}*.css',
	        dest: '<%= config.tmp %><%= config.baseurl %>/css/'
	    }]
	}
}