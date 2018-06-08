module.exports ={
	files: [{
		expand: true,
		cwd: 'cartojsv3-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'cartojsv3-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %><%= config["carto-js-v3"].path %>/guides/'
    }]
}