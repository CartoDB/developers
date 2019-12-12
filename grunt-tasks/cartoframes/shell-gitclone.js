module.exports = {
	command: 'git clone -b <%= config["carto-js"].branch || config["carto-js"].tag %> https://github.com/CartoDB/cartoframes.git cartoframes-repo'
}
