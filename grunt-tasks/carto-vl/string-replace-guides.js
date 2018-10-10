module.exports = {
    files: [{
        expand: true,
        cwd: 'cartovl-repo/docs/guides',
        src: ['**/*.md', '!deprecated/*.md'],
        dest: '<%= config.app %>/carto-vl/_includes/guides/imported_content/'
    }, {
        expand: true,
        cwd: 'cartovl-repos/**/docs/guides',
        src: '**/*.md',
        dest: '<%= config.app %>/<%= config["carto-vl"].path %>/**/_includes/guides/imported_content/'
    }],
    options: {
        replacements: [{
            pattern: '%VERSION%',
            replacement: '<%= config["carto-vl"].tag %>'
        }]
    }
}