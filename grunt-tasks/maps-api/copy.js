module.exports = {
    files: [{
		expand: true,
		cwd: 'mapsapi-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/maps-api/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'mapsapi-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/maps-api/guides/'
    },{
		expand: true,
		cwd: 'mapsapi-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/maps-api/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'mapsapi-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/maps-api/reference/'
    },{
		expand: true,
		cwd: 'mapsapi-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/maps-api/_includes/support/imported_content/'
    }]
}