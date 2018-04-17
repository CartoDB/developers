module.exports ={
	files: [{
		expand: true,
		cwd: 'cartoframes/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/cartoframes/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartoframes/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/cartoframes/guides/'
    }]
}
