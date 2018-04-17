module.exports = {
    files: [{
            expand: true,
            cwd: '_site/developers/carto-js/examples/',
            src: '**/*.html',
            dest: '_site/developers/carto-js/examples/'
        }, {
            expand: true,
            cwd: '_site/developers/carto-js/guides/',
            src: '**/*.html',
            dest: '_site/developers/carto-js/guides/'
        }
    ],
    options: {
        replacements: [
            {
                pattern: '<script src="../../../dist/public/carto.js"></script>',
                replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
            },{
                pattern: '%VERSION%',
                replacement: '<%= config["carto-js"].tag %>'
            }
        ]
    }
}