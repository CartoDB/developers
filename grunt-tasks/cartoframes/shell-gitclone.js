module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/cartoframes/tarball/<%= config["cartoframes"].branch || config["cartoframes"].tag %> > test-cartoframes.tar.gz && mkdir -p cartoframes-repo && tar -xf test-cartoframes.tar.gz --strip-components=1 -C cartoframes-repo'
}