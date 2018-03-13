module.exports = {
    files: [{
		expand: true,
		cwd: 'cartogl-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-gl/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartogl-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-gl/guides/'
    },{
		expand: true,
		cwd: 'cartogl-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-gl/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'cartogl-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/carto-gl/reference/'
    },{
		expand: true,
		cwd: 'cartogl-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-gl/_includes/support/imported_content/'
    },{
		expand: true,
		cwd: 'cartogl-repo/docs/images',
		src: '**/*.*',
		dest: '<%= config.app %>/carto-gl/_includes/img/'
    },{
    	expand: true,
        cwd: 'cartogl-repo/docs/examples',
        src: '*.json',
        dest: '<%= config.app %>/carto-gl/_data'

    }]
}