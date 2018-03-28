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
            replacement: '<script src="https://cartodb.github.io/renderer-prototype/dist/carto-vl.js"></script>'
        }, {
            pattern: '<script src="../../vendor/mapbox-gl-dev.js"></script>',
            replacement: '<script src="https://cartodb.github.io/renderer-prototype/vendor/mapbox-gl-dev.js"></script>'
        },{
            pattern: '<link href="../../vendor/mapbox-gl-dev.css" rel="stylesheet" />',
            replacement: '<link href="https://cartodb.github.io/renderer-prototype/vendor/mapbox-gl-dev.css" rel="stylesheet" />',
        }]
    }
}