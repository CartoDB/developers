module.exports ={
	files: [{
		expand: true,
		cwd: 'cartodb.js/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartodb.js/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-js/guides/'
    }]
}