module.exports = {
	files: [{
		expand: true,
		cwd: 'cartodb.js/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/support/imported_content/'
    }]
}