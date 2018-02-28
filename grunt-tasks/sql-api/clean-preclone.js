module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["sql-api"].path %><%= config["sql-api"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["sql-api"].path %>/_includes/*/imported_content'        ]
    }]
}