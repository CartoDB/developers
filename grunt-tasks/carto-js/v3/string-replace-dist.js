module.exports = {
    files: [{
            expand: true,
            cwd: '_site/developers<%= config["carto-js-v3"].path %>/examples/',
            src: '**/*.html',
            dest: '_site/developers<%= config["carto-js-v3"].path %>/examples/'
        }, {
            expand: true,
            cwd: '_site/developers<%= config["carto-js-v3"].path %>/guides/',
            src: '**/*.html',
            dest: '_site/developers<%= config["carto-js-v3"].path %>/guides/'
        }
    ],
    options: {
        replacements: [
            {
                pattern: '<script src="../../../dist/public/carto.js"></script>',
                replacement: '<script src="https://libs.cartocdn.com/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
            },{
                pattern: '%VERSION%',
                replacement: '<%= config["carto-js"].tag %>'
            }
        ]
    }
}