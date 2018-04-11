module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["carto-frames"].path %><%= config["carto-frames"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["carto-frames"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["carto-frames"].path %>/reference/*.yaml',
            'cartoframes-repo',
            'test-cartoframes.tar.gz',
        ]
    }]
}