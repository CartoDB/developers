module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/torque/tarball/<%= config["torque-js"].branch %> > test-torquejs.tar.gz && mkdir -p torquejs-repo && tar -xf test-torquejs.tar.gz --strip-components=1 -C torquejs-repo'
}