module.exports = {
	files: [{
        expand: true,
        cwd: 'cartojsv3-repo/examples',
        src: '*.json',
        dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_data'
    },{
    	expand: true,
        cwd: 'cartojsv3-repo/examples/public',
        src: '*.css',
        dest: '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples/public'
    }]
}