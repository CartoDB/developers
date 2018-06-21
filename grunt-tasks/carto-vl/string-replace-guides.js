module.exports = {
    files: [{
        expand: true,
        cwd: '_site/developers/carto-vl/guides/',
        src: '**/*.html',
        dest: '_site/developers/carto-vl/guides/'
    }],
    options: {
        replacements: [{
              pattern: '%VERSION%',
              replacement: '<%= config["carto-vl"].tag %>'
          }]
    }
}
