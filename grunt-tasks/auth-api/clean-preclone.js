module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["auth-api"].path %><%= config["auth-api"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["auth-api"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["auth-api"].path %>/reference/*.yaml',
        ]
    }]
}