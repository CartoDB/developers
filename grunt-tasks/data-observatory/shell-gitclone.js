module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/observatory-extension/tarball/<%= config["data-observatory"].branch %> > test-dataobservatory.tar.gz && mkdir -p dataobservatory-repo && tar -xf test-dataobservatory.tar.gz --strip-components=1 -C dataobservatory-repo'
}