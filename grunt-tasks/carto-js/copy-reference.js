module.exports = {
	files: [{
		expand: true,
		cwd: 'cartodb.js/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
    }]
}