module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/turbo-carto/tarball/<%= config["turbocarto"].branch %> > test-turbocarto.tar.gz && mkdir -p turbocarto-repo && tar -xf test-turbocarto.tar.gz --strip-components=1 -C turbocarto-repo'
}