module.exports = {
    files: [{
		expand: true,
		cwd: 'cartodb-repo/docs/cartocss/img/',
		src: '**/*.*',
		dest: '<%= config.app %>/styling/img/cartocss/'
	}]
}