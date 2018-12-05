module.exports = {
    files: [{
        expand: true,
    		cwd: 'cartodb.js/docs/reference',
    		src: '**/*.md',
    		dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
    },{
        expand: true,
    		cwd: 'cartodb.js/docs/reference',
    		src: '**/*.html',
    		dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
    }],
    options: {
        replacements: [{
            pattern: '%CURRENT_VERSION%',
            replacement: '<%= config["carto-js"].tag %>'
        }]
    }
}
