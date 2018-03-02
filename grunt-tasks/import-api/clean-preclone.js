module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["import-api"].path %><%= config["import-api"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["import-api"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["import-api"].path %>/reference/*.yaml',
        ]
    }]
}