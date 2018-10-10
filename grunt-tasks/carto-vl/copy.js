module.exports = {
	files: [{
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
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/**/_includes/reference/imported_content/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/carto-vl/**/reference/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/**/_includes/support/imported_content/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/docs/images',
		src: '**/*.*',
		dest: '<%= config.app %>/carto-vl/**/img/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/examples',
		src: '*.json',
		dest: '<%= config.app %>/carto-vl/**/_data'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/examples',
		src: '*.css',
		dest: '<%= config.app %>/carto-vl/**/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/**/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/examples',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/**/_includes/examples/'
	}, {
		expand: true,
		cwd: 'cartovl-repos/**/src/renderer/viz/svgs',
		src: '**/*.svg',
		dest: '<%= config.app %>/carto-vl/**/img/icons/'
	},{
		expand: true,
		cwd: 'cartovl-repos/**/docs/guides',
		src: ['**/*.md', '!deprecated/*.md'],
		dest: '<%= config.app %>/<%= config["carto-vl"].path %>/**/_includes/guides/imported_content/'
	}]
}