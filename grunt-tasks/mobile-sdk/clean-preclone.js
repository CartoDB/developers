module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["mobile-sdk"].path %><%= config["mobile-sdk"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["mobile-sdk"].path %>/_includes/*/imported_content'        ]
    	}]
}