module.exports = {
	// command: 'git clone <%= config["carto-js"].repo %>'
	command: 'git clone git://github.com/CartoDB/cartodb.js.git -b <%= config["carto-js"].branch || config["carto-js"].tag %> --depth 1'
}
