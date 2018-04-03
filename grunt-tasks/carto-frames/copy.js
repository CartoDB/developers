module.exports = {
    files: [{
		expand: true,
		cwd: 'cartoframes-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-frames/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartoframes-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-frames/guides/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-frames/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'cartoframes-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/carto-frames/reference/'
    },{
		expand: true,
		cwd: 'cartoframes-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-frames/_includes/support/imported_content/'
    }]
}