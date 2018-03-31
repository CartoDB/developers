module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["on-premise"].path %><%= config["on-premise"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["on-premise"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["on-premise"].path %>/reference/*.yaml',
        ]
    }]
}