module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["on-premise-private"].path %><%= config["on-premise-private"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["on-premise-private"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["on-premise-private"].path %>/reference/*.yaml',
        ]
    }]
}
