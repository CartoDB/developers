module.exports = {
	files: [{
		expand: true,
		cwd: 'cartojsv3-repo/docs/img',
		src: '**.*',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/img/'
    }]
}