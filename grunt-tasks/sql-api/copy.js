module.exports = {
    files: [{
		expand: true,
		cwd: 'sqlapi-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/sql-api/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'sqlapi-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/sql-api/guides/'
    },{
		expand: true,
		cwd: 'sqlapi-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/sql-api/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'sqlapi-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/sql-api/reference/'
    },{
		expand: true,
		cwd: 'sqlapi-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/sql-api/_includes/support/imported_content/'
    }]
}