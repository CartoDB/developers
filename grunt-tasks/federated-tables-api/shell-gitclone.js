module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/cartodb/tarball/<%= config["federated-tables-api"].branch %> > federated-tables-cartodb.tar.gz && mkdir cartodb-federated-tables-repo && tar -xf federated-tables-cartodb.tar.gz --strip-components=1 -C cartodb-federated-tables-repo'
}
