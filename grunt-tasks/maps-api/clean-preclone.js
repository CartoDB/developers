module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["maps-api"].path %><%= config["maps-api"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["maps-api"].path %>/_includes/*/imported_content'        ]
    	}]
}