module.exports = {
    files: [{
        expand: true,
		cwd: 'cartovl-repos/**/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-vl/v**/_includes/guides/imported_content/'
    }],
    options: {
        replacements: [{
              pattern: '%VERSION%',
              replacement: '<%= config["carto-vl"].tag %>'
          }]
    }
}
