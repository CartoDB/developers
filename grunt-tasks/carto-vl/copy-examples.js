module.exports = {
	files: [{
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
		}, {
			expand: true,
			cwd: '<%= config.app %>/carto-vl/**/_includes/examples',
			src: '**/*.html',
			dest: '<%= config.app %>/carto-vl/**/examples/maps'
		}, {
			expand: true,
			cwd: '<%= config.app %>/carto-vl/**/_includes/examples',
			src: '*.css',
			dest: '<%= config.app %>/carto-vl/**/examples/maps'
		}, {
			expand: true,
			cwd: '<%= config.app %>/carto-vl/**/_includes/examples',
			src: '**/*.svg',
			dest: '<%= config.app %>/carto-vl/**/examples/maps'
		}
	]
}