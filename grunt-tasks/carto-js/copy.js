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
    },{
		expand: true,
		cwd: 'cartodb.js/docs/img',
		src: '**.*',
		dest: '<%= config.app %>/carto-js/img/'
    },{
		expand: true,
		cwd: 'cartodb.js/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
    },{
		expand: true,
		cwd: 'cartodb.js/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/support/imported_content/'
    },{
        expand: true,
        cwd: 'cartodb.js/examples',
        src: '*.json',
        dest: '<%= config.app %>/carto-js/_data'
    },{
    	expand: true,
        cwd: 'cartodb.js/examples/public',
        src: '*.css',
        dest: '<%= config.app %>/carto-js/_includes/examples/public'
    }]
}