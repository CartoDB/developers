module.exports = {
	files: [{
		expand: true,
		cwd: 'cartodb/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/support/imported_content/'
    }]
}