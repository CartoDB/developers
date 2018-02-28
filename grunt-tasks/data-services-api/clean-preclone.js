module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["data-services-api"].path %><%= config["data-services-api"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["data-services-api"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["data-services-api"].path %>/reference/*.yaml',
        ]
    }]
}