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
    cwd: 'airship-repo/docs/support',
    src: '**/*.md',
    dest: '<%= config.app %>/airship/_includes/support/imported_content/'
  },{
    expand: true,
    cwd: 'airship-repo/examples/layouts/common',
    src: '**/*',
    dest: '<%= config.app %>/airship/reference/imported_content/examples/layouts/common'
  }]
};
