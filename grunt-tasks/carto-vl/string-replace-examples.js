module.exports = {
	files: [{
        expand: true,
        cwd: 'cartovl-repo/examples',
        src: '**/*.html',
        dest: '_app/carto-vl/_includes/examples/'
    },{
        expand: true,
        cwd: 'cartovl-repos/**/examples',
        src: '**/*.html',
        dest: '<%= config.app %>/<%= config["carto-vl"].path %>/**/_includes/examples/'
    }],
    options: {
        replacements: [{
            pattern: '<script src="../../dist/carto-vl.js"></script>',
            replacement: '<script src="https://libs.cartocdn.com/carto-vl/<%= config["carto-vl"].cdn || config["carto-vl"].tag %>/carto-vl.min.js"></script>'
        }, {
            pattern: '<script src="../../../dist/carto-vl.js"></script>',
            replacement: '<script src="https://libs.cartocdn.com/carto-vl/<%= config["carto-vl"].cdn || config["carto-vl"].tag %>/carto-vl.min.js"></script>'
        }, {
            pattern: '<script src="../../../../dist/carto-vl.js"></script>',
            replacement: '<script src="https://libs.cartocdn.com/carto-vl/<%= config["carto-vl"].cdn || config["carto-vl"].tag %>/carto-vl.min.js"></script>'
        }, {
            pattern: '<link href="../style.css" rel="stylesheet">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }, {
            pattern: '<link rel="stylesheet" type="text/css" href="../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }, {
            pattern: '<link rel="stylesheet" type="text/css" href="../../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }, {
            pattern: '<link rel="stylesheet" type="text/css" href="../../../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }, {
            pattern: '<link rel="stylesheet" type="text/css" href="../../../../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }]
    }
}
