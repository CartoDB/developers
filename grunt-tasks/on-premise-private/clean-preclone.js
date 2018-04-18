module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["on-premises-private"].path %><%= config["on-premises-private"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["on-premises-private"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["on-premises-private"].path %>/reference/*.yaml',
        ]
    }]
}
