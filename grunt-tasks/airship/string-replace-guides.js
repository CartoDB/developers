module.exports = {
  files: [{
    expand: true,
    cwd: 'airship-repo/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/airship/_includes/guides/imported_content/'
  }, {
    expand: true,
    cwd: 'airship-repo/docs/guides',
    src: '**/*.html',
    dest: '<%= config.app %>/airship/guides/'
  }],
  options: {
    replacements: [{
      pattern: /%AS-VERSION%/g,
      replacement: '<%= config["airship"].libVersion %>'
    }, {
      pattern: /%JS-VERSION%/g,
      replacement: '<%= config["carto-js"].tag %>'
    }, {
      pattern: /%VL-VERSION%/g,
      replacement: '<%= config["carto-vl"].tag %>'
    }]
  }
}