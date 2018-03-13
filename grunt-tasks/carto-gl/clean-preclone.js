module.exports = {
	files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["carto-gl"].path %><%= config["carto-gl"].data %>/sidebar_*.yml',
            '<%= config.app %><%= config["carto-gl"].path %>/_includes/*/imported_content',
            '<%= config.app %><%= config["carto-gl"].path %><%= config["carto-gl"].data %>/examples.json',
            '<%= config.app %><%= config["carto-gl"].path %><%= config["carto-gl"].data %>/autodoc.json',
            ]
    	}]
}