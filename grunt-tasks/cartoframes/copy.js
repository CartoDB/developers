module.exports = {
    files: [{
		expand: true,
		cwd: 'cartoframes-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartoframes-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/cartoframes/guides/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/cartoframes/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'cartoframes-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/cartoframes/reference/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/cartoframes/_includes/support/imported_content/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/cartoframes/_includes/support/imported_content/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/img',
		src: '**/*.*',
		dest: '<%= config.app %>/cartoframes/img/'
    }]
}