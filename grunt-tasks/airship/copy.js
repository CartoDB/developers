module.exports = {
  files: [{
      expand: true,
      cwd: 'airship-repo/docs/support',
      src: '**/*.md',
      dest: '<%= config.app %>/airship/_includes/support/imported_content/'
    }, {
      expand: true,
      cwd: 'airship-repo/examples/layouts/common',
      src: '**/*',
      dest: '<%= config.app %>/airship/reference/imported_content/examples/layouts/common'
    },
    {
      expand: true,
      cwd: 'airship-repo/examples',
      src: '*.json',
      dest: '<%= config.app %>/airship/_data'
    },
    {
      expand: true,
      cwd: 'airship-repo/examples/',
      src: '**',
      dest: '<%= config.app %>/airship/_includes/examples'
    },
    {
      expand: true,
      cwd: 'airship-repo/examples/',
      src: '**',
      dest: '<%= config.app %>/airship/examples/maps'
    }
  ]
};