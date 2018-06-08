module.exports = {
	files: [{
		expand: true,
		cwd: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples/public',
		src: '**/*.*',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/examples/maps/public'
    }]
}