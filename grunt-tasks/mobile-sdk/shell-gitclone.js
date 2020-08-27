module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/mobile-sdk/tarball/<%= config["mobile-sdk"].branch %> > test-mobilesdk.tar.gz && mkdir -p mobilesdk-repo && tar -xf test-mobilesdk.tar.gz --strip-components=1 -C mobilesdk-repo'
}