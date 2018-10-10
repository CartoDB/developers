var config = require('../config');

var files = [{
    expand: true,
    cwd: 'cartovl-repo/examples',
    src: '**/*.html',
    dest: '_app/carto-vl/_includes/examples/'
}];

config['carto-vl'].releases.forEach(function (version) {
	files.push({
        expand: true,
        cwd: 'cartovl-repos/' + version + '/examples',
        src: '**/*.html',
        dest: '<%= config.app %>/<%= config["carto-vl"].path %>/' + version + '/_includes/examples/'
    })
});

module.exports = {
	files: files,
    options: {
        replacements: [{
            pattern: '<script src="../../dist/carto-vl.js"></script>',
            replacement: _replaceVersion
        }, {
            pattern: '<script src="../../../dist/carto-vl.js"></script>',
            replacement: _replaceVersion
        }, {
            pattern: '<script src="../../../../dist/carto-vl.js"></script>',
            replacement: _replaceVersion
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

function _replaceVersion () {
    var cdnVersion = '';
    if (config['carto-vl'].cdn) {
        cdnVersion = config['carto-vl'].cdn;
    } else {
        var VERSION_REGEX = /\bv?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[\da-z-]+(?:\.[\da-z-]+)*)?(?:\+[\da-z-]+(?:\.[\da-z-]+)*)?\b/ig;
        var fileName = arguments[3];
        var versions = VERSION_REGEX.exec(fileName);
    
        cdnVersion = versions ? versions[0] : config['carto-vl'].tag;
    }

    return '<script src="' + config['carto-vl'].cdnURL.replace('%CDN%', cdnVersion) + '"></script>';
}