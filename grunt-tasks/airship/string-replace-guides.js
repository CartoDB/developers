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
  }],
  options: {
    replacements: [{
      pattern: '%VERSION%',
      replacement: '<%= config["airship"].libVersion %>'
    }]
  }
}
