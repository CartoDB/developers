module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/carto.js/tarball/<%= config["carto-js-v3"].branch %> > test-cartojsv3.tar.gz && mkdir -p cartojsv3-repo && tar -xf test-cartojsv3.tar.gz --strip-components=1 -C cartojsv3-repo'
}