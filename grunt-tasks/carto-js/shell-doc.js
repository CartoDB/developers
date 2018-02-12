module.exports = {
	command: './node_modules/.bin/documentation build cartodb.js/src/** -f json > <%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/autodoc.json'
}