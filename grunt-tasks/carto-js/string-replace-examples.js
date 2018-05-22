module.exports = {
	files: [{
            expand: true,
            cwd: 'cartodb.js/examples/public',
            src: '**/*.html',
            dest: '_app/carto-js/_includes/examples/public/'
        }],
    options: {
        replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
        }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
        },{
            pattern: '<link href="../style.css" rel="stylesheet">',
            replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
        },{
            pattern: '<link rel="stylesheet" type="text/css" href="../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
        }]
    }
}