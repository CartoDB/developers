module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["airship"].path %><%= config["airship"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["airship"].path %>/_includes/*/imported_content'        ]
    	}]
}