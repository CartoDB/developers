var files = [{
		expand: true,
		cwd: '<%= config.app %>/carto-vl/_includes/examples',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-vl/examples/maps'
	},
	{
		expand: true,
		cwd: '<%= config.app %>/carto-vl/_includes/examples',
		src: '*.css',
		dest: '<%= config.app %>/carto-vl/examples/maps'
	}, {
		expand: true,
		cwd: '<%= config.app %>/carto-vl/_includes/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/examples/maps'
	}
];

var versions = ['v0.9.0', 'v0.8.0']; // FIXME

versions.forEach(function (version) {
	files.push({
		expand: true,
		cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
	}, {
		expand: true,
		cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
		src: '*.css',
		dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
	}, {
		expand: true,
		cwd: '<%= config.app %>/carto-vl/' + version + '/_includes/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/' + version + '/examples/maps'
	})
});

module.exports = {
	files: files
}