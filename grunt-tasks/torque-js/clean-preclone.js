module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["torque-js"].path %><%= config["torque-js"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["torque-js"].path %>/_includes/*/imported_content'
        ]
    }]
}