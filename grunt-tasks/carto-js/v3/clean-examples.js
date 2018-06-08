module.exports = {
    files: [{
        dot: true,
        src: [
	        '<%= config.app %><%= config["carto-js-v3"].path %>/_data/examples.json',
	        '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples/*',
	        '<%= config.app %><%= config["carto-js-v3"].path %>/examples/maps/*'
        ]
    }]
}