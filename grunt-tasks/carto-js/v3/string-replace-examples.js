module.exports = {
	files: [{
            expand: true,
            cwd: 'cartojsv3-repo/examples/public',
            src: '**/*.html',
            dest: '_app<%= config["carto-js-v3"].path %>/_includes/examples/public/'
        }],
    options: {
        replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            replacement: '<script src="https://libs.cartocdn.com/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
        }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
        },{
            pattern: '<link href="../style.css" rel="stylesheet">',
            replacement: '<link href="https://carto.com/developers<%= config["carto-js-v3"].path %>/examples/maps/public/style.css" rel="stylesheet">'
        },{
            pattern: '<link rel="stylesheet" type="text/css" href="../style.css">',
            replacement: '<link href="https://carto.com/developers<%= config["carto-js-v3"].path %>/examples/maps/public/style.css" rel="stylesheet">'
        }]
    }
}