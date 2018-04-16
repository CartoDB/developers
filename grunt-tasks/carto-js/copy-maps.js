module.exports = {
	files: [{
		expand: true,
		cwd: '<%= config.app %>/carto-js/_includes/examples/public',
		src: '**/*.*',
		dest: '<%= config.app %>/carto-js/examples/maps/public'
    }]
}