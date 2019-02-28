module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/cartodb/tarball/537developers-update-default-branch > test-cartodb.tar.gz && mkdir cartodb-repo && tar -xf test-cartodb.tar.gz --strip-components=1 -C cartodb-repo'
}