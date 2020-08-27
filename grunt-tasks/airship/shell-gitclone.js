module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/airship/tarball/<%= config["airship"].tag || config["airship"].branch %> > test-airship.tar.gz && mkdir -p airship-repo && tar -xf test-airship.tar.gz --strip-components=1 -C airship-repo'
}