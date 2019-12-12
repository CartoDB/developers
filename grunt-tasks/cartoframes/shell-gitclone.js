module.exports = {
	command: 'git clone git://github.com/CartoDB/cartoframes.git cartoframes-repo -b <%= config["carto-js"].branch || config["carto-js"].tag %>'
}