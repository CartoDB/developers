module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["python-sdk"].path %><%= config["python-sdk"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["python-sdk"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["python-sdk"].path %>/reference/*.yaml',
        ]
    }]
}