module.exports = {
	files: [{
        expand: true,
        cwd: 'cartodb.js/examples',
        src: '*.json',
        dest: '<%= config.app %>/carto-js/_data'
    }]
}