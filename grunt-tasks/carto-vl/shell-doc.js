module.exports = {
	command: './node_modules/.bin/documentation build cartovl-repo/src/** -f json --shallow > <%= config.app %><%= config["carto-vl"].path %><%= config["carto-vl"].data %>/autodoc.json'
}