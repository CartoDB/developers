module.exports = {
    files: [{
        expand: true,
        cwd: 'cartovl-repo/docs/guides',
        src: ['**/*.md', '!deprecated/*.md'],
        dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
    }],
    options: {
        replacements: [{
              pattern: '%VERSION%',
              replacement: '<%= config["carto-vl"].tag %>'
          }]
    }
}
