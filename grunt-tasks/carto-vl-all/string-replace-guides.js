var files = [];

var versions = ['v0.8.0', 'v0.7.0'];

versions.forEach(function (version) {
    files.push({
        expand: true,
        cwd: 'cartovl-repos/' + version + '/docs/guides',
        src: '**/*.html',
        dest: '<%= config.app %>/<%= config["carto-vl"].path %>/' + version + '/_includes/guides/imported_content/'
    })
});


module.exports = {
	files: files
}

// FIXME add options
//     options: {
//         replacements: [{
//               pattern: '%VERSION%',
//               replacement: '<%= config["carto-vl"].tag %>'
//           }]
//     }
// }
