module.exports = {
	command: './node_modules/.bin/documentation build cartovl-repos/**/src/** -f json > <%= config.app %><%= config["carto-vl"].path %>/**/<%= config["carto-vl"].data %>/autodoc.json'
}