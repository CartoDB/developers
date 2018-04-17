module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["on-premises"].path %><%= config["on-premises"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["on-premises"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["on-premises"].path %>/reference/*.yaml',
        ]
    }]
}