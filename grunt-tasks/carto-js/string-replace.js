module.exports = {
    files: [{
        expand: true,
		cwd: 'cartodb.js/docs/guides',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/guides/imported_content/'
    },{
        expand: true,
		cwd: 'cartodb.js/docs/guides',
		src: '**/*.html',
		dest: '<%= config.app %>/carto-js/_includes/guides/imported_content/'
    },{
        expand: true,
		cwd: 'cartodb.js/docs/reference',
		src: '**/*.md',
		dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
    }],
    options: {
        replacements: [{
              pattern: '%VERSION%',
              replacement: '<%= config["carto-js"].tag %>'
          },{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            replacement: '<script src="https://libs.cartocdn.com/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
        }]
    }
}