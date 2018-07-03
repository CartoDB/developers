module.exports = {
	files: [{
		expand: true,
		cwd: 'cartojsv3-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/reference/imported_content/'
    }]
}