var config = require('../config');

var files = [{
    expand: true,
    cwd: 'cartovl-repo/docs/guides',
    src: ['**/*.md', '!deprecated/*.md'],
    dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
}];

config['carto-vl'].releases.forEach(function (version) {
	files.push({
        expand: true,
        cwd: 'cartovl-repos/' + version + '/docs/guides',
        src: ['**/*.md', '!deprecated/*.md'],
        dest: '<%= config.app %><%= config["carto-vl"].path %>/' + version + '/_includes/guides/imported_content/'
    });
});

module.exports = {
    files: files,
    options: {
        replacements: [{
            pattern: /%VERSION%/g,

            replacement: function () {
                var VERSION_REGEX = /\bv?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[\da-z-]+(?:\.[\da-z-]+)*)?(?:\+[\da-z-]+(?:\.[\da-z-]+)*)?\b/ig;
                var fileName = arguments[3];
                var versions = VERSION_REGEX.exec(fileName);
                return versions ? versions[0] : config['carto-vl'].tag;
            }
        },{
            pattern: '<link rel="stylesheet" type="text/css" href="../../style.css">',
            replacement: '<link href="https://carto.com/developers/carto-vl/examples/maps/style.css" rel="stylesheet">'
        }]
    }
}