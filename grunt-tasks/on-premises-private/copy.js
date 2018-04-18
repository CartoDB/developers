module.exports = {
	files: [{
		expand: true,
		cwd: 'onpremise-repo-private/doc/source/_static',
		src: '**/*.*',
		dest: '<%= config.app %>/on-premises-private/img/'
	}]
}