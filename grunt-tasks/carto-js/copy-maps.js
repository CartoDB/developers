module.exports = {
	files: [{
		expand: true,
		cwd: '<%= config.app %>/carto-js/_includes/examples/public',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-js/examples/maps/public'
    }]
}