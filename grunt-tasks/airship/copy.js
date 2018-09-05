module.exports = {
    files: [{
		expand: true,
		cwd: 'airship-repo/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/guides/imported_content/'
	},{
		expand: true,
		cwd: 'airship-repo/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/airship/guides/'
	},{
		expand: true,
		cwd: 'airship-repo/docs/reference',
		src: '**/*.yaml',
		dest: '<%= config.app %>/airship/reference/'
  },{
		expand: true,
		cwd: 'airship-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/support/imported_content/'
  }]
}