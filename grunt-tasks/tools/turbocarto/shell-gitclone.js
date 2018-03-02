module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/turbo-carto/tarball/developer-center > test-turbocarto.tar.gz && mkdir turbocarto-repo && tar -xf test-turbocarto.tar.gz --strip-components=1 -C turbocarto-repo' 
}