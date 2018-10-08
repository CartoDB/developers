var files = [{
	expand: true,
	cwd: 'cartovl-repo/docs/reference',
	src: '**/*.md',
	dest: '<%= config.app %>/carto-vl/_includes/reference/imported_content/'
}, {
	expand: true,
	cwd: 'cartovl-repo/docs/reference',
	src: '**/*.yaml',
	dest: '<%= config.app %>/carto-vl/reference/'
}, {
	expand: true,
	cwd: 'cartovl-repo/docs/support',
	src: '**/*.md',
	dest: '<%= config.app %>/carto-vl/_includes/support/imported_content/'
}, {
	expand: true,
	cwd: 'cartovl-repo/docs/images',
	src: '**/*.*',
	dest: '<%= config.app %>/carto-vl/img/'
}, {
	expand: true,
	cwd: 'cartovl-repo/examples',
	src: '*.json',
	dest: '<%= config.app %>/carto-vl/_data'
}, {
	expand: true,
	cwd: 'cartovl-repo/examples',
	src: '*.css',
	dest: '<%= config.app %>/carto-vl/_includes/examples/'
}, {
	expand: true,
	cwd: 'cartovl-repo/examples',
	src: '**/*.svg',
	dest: '<%= config.app %>/carto-vl/_includes/examples/'
}, {
	expand: true,
	cwd: 'cartovl-repo/examples',
	src: '**/*.svg',
	dest: '<%= config.app %>/carto-vl/_includes/examples/'
}, {
	expand: true,
	cwd: 'cartovl-repo/src/renderer/viz/svgs',
	src: '**/*.svg',
	dest: '<%= config.app %>/carto-vl/img/icons/'
}];

var versions = ['v0.8.0', 'v0.7.0']; // FIXME

versions.forEach(function (version) {
	files.push({
		expand: true,
		cwd: 'cartovl-repos/' + version + '/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/' + version + '/_includes/reference/imported_content/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/carto-vl/' + version + '/reference/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/' + version + '/_includes/support/imported_content/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/docs/images',
		src: '**/*.*',
		dest: '<%= config.app %>/carto-vl/' + version + '/img/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/examples',
		src: '*.json',
		dest: '<%= config.app %>/carto-vl/' + version + '/_data'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/examples',
		src: '*.css',
		dest: '<%= config.app %>/carto-vl/' + version + '/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/' + version + '/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/' + version + '/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/' + version + '/src/renderer/viz/svgs',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/' + version + '/img/icons/'
	})
});

module.exports = {
	files: files
}