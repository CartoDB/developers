module.exports = {
    files: [{
		expand: true,
		cwd: 'cartodb/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartodb/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/auth-api/guides/'
    }]

}