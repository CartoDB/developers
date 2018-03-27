module.exports = {
	command: './node_modules/.bin/documentation build cartogl-repo/src/** -f json > <%= config.app %><%= config["carto-gl"].path %><%= config["carto-gl"].data %>/autodoc.json'
}