module.exports = {
	files: [{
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