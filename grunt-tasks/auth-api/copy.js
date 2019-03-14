module.exports = {
	files: [{
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/guides/imported_content/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/auth-api/guides/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/reference/imported_content/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/reference',
		src: '*.yaml',
		dest: '<%= config.app %>/auth-api/reference/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/support',
		src: '**/*.md',
		dest: '<%= config.app %>/auth-api/_includes/support/imported_content/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/img',
		src: '**/*.*',
		dest: '<%= config.app %>/auth-api/guides/img/'
	}, {
		expand: true,
		cwd: 'cartodb-repo/doc/developer-center/auth-api/img',
		src: '**/*.*',
		dest: '<%= config.app %>/auth-api/img/'
	}]
}