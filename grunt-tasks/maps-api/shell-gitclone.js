module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/Windshaft-cartodb/tarball/developer-center > test-mapsapi.tar.gz && mkdir mapsapi-repo && tar -xf test-mapsapi.tar.gz --strip-components=1 -C mapsapi-repo' 
}