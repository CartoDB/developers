module.exports = {
	files: [{
		expand: true,
		cwd: '<%= config.app %>/carto-gl/_includes/examples',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-gl/examples/maps'
    }]
}