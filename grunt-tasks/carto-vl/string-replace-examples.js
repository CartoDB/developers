module.exports = {
	files: [{
            expand: true,
            cwd: 'cartovl-repo/examples',
            src: '**/*.html',
            dest: '_app/carto-vl/_includes/examples/'
        }],
    options: {
        replacements: [{
            pattern: '<script src="../../dist/carto-vl.js"></script>',
            replacement: '<script src="https://cartodb.github.io/carto-vl/dist/carto-vl.js"></script>'
        }, {
            pattern: '<script src="../../vendor/mapbox-gl-dev.js"></script>',
            replacement: '<script src="https://cartodb.github.io/carto-vl/vendor/mapbox-gl-dev.js"></script>'
        },{
            pattern: '<link href="../../vendor/mapbox-gl-dev.css" rel="stylesheet" />',
            replacement: '<link href="https://cartodb.github.io/carto-vl/vendor/mapbox-gl-dev.css" rel="stylesheet" />',
        },{
            pattern: '<link href="../style.css" rel="stylesheet">',
            replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
        },{
            pattern: '<link rel="stylesheet" type="text/css" href="../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
        }]
    }
}

