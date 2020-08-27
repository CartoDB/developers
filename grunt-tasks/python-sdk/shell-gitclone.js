module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/carto-python/tarball/<%= config["python-sdk"].branch %> > test-pythonsdk.tar.gz && mkdir -p pythonsdk-repo && tar -xf test-pythonsdk.tar.gz --strip-components=1 -C pythonsdk-repo'
}