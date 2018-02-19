module.exports = {
	files: [{
		expand: true,
		cwd: 'cartodb.js/docs/img',
		src: '**.*',
		dest: '<%= config.app %>/carto-js/img/'
    }]
}