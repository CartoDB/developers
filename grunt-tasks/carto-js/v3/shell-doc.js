module.exports = {
	command: './node_modules/.bin/documentation build cartojsv3-repo/src/** -f json > <%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/autodoc.json'
}