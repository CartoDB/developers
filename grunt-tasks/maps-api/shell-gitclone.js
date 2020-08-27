module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/Windshaft-cartodb/tarball/<%= config["maps-api"].branch %> > test-mapsapi.tar.gz && mkdir -p mapsapi-repo && tar -xf test-mapsapi.tar.gz --strip-components=1 -C mapsapi-repo'
}