module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/renderer-prototype/tarball/master > test-cartogl.tar.gz && mkdir cartogl-repo && tar -xf test-cartogl.tar.gz --strip-components=1 -C cartogl-repo' 
}