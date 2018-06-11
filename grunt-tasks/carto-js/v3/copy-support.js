module.exports = {
	files: [{
		expand: true,
		cwd: 'cartojsv3-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/support/imported_content/'
    }]
}