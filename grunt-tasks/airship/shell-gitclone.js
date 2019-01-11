module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/airship/tarball/<%= config["carto-js"].tag || config["carto-js"].branch %> > test-airship.tar.gz && mkdir airship-repo && tar -xf test-airship.tar.gz --strip-components=1 -C airship-repo' 
}