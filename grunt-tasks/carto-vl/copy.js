module.exports = {
    files: [{
	// 	expand: true,
	// 	cwd: 'cartovl-repo/docs/guides',
	// 	src: '**/*.md',
	// 	dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
	// },{
	// 	expand: true,
	// 	cwd: 'cartovl-repo/docs/guides',
	// 	src: '**/*.html',
	// 	dest: '<%= config.app %>/carto-vl/guides/'
  //   },{
		expand: true,
		cwd: 'cartovl-repo/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'cartovl-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/carto-vl/reference/'
    },{
		expand: true,
		cwd: 'cartovl-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/_includes/support/imported_content/'
    },{
		expand: true,
		cwd: 'cartovl-repo/docs/images',
		src: '**/*.*',
		dest: '<%= config.app %>/carto-vl/img/'
    },{
    expand: true,
		cwd: 'cartovl-repo/examples',
		src: '*.json',
		dest: '<%= config.app %>/carto-vl/_data'
		},{
		expand: true,
		cwd: 'cartovl-repo/examples',
		src: '*.css',
		dest: '<%= config.app %>/carto-vl/_includes/examples/'
		},{
			expand: true,
			cwd: 'cartovl-repo/examples',
			src: '**/*.svg',
			dest: '<%= config.app %>/carto-vl/_includes/examples/'
		},{
			expand: true,
			cwd: 'cartovl-repo/examples',
			src: '**/*.svg',
			dest: '<%= config.app %>/carto-vl/_includes/examples/'
		}]
}
