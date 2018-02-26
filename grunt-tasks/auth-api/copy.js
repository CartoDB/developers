module.exports = {
    files: [{
		expand: true,
		cwd: 'authapi-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'authapi-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/auth-api/guides/'
    },{
		expand: true,
		cwd: 'authapi-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/reference/imported_content/'
	},{
		expand: true,
		cwd: 'authapi-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/auth-api/reference/'
    },{
		expand: true,
		cwd: 'authapi-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/support/imported_content/'
    }]
}