module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/carto-vl/tarball/<%= config["carto-vl"].branch || config["carto-vl"].tag %> > test-cartovl.tar.gz && mkdir -p cartovl-repo && tar -xf test-cartovl.tar.gz --strip-components=1 -C cartovl-repo'
}
