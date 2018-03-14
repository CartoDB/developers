module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/mobile-sdk/tarball/master > test-mobilesdk.tar.gz && mkdir mobilesdk-repo && tar -xf test-mobilesdk.tar.gz --strip-components=1 -C mobilesdk-repo' 
}