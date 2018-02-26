module.exports = {
	// command: 'git clone <%= config["auth-api"].repo %> -b <%= config["auth-api"].branch %>'
	command: 'curl -L https://api.github.com/repos/CartoDB/cartodb/tarball/<%= config["auth-api"].branch %> > test-authapi.tar.gz && mkdir authapi-repo && tar -xf test-authapi.tar.gz --strip-components=1 -C authapi-repo' 
}