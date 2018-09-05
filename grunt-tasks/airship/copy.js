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
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/reference/imported_content/'
	},{
		expand: true,
		cwd: 'airship-repo/docs/support',
		src: '**/*.md',
		dest: '<%= config.app %>/airship/_includes/support/imported_content/'
  }]
}