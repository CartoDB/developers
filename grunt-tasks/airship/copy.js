module.exports = {
    files: [{
		expand: true,
		cwd: 'airship-repo/doc/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'airship/doc/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/airship/guides/'
	},{
		expand: true,
		cwd: 'airship/doc/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/airship/reference/'
  },{
		expand: true,
		cwd: 'airship/doc/support',
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/support/imported_content/'
  }]
}