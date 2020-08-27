module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/CartoDB-SQL-API/tarball/<%= config["sql-api"].branch %> > test-sqlapi.tar.gz && mkdir -p sqlapi-repo && tar -xf test-sqlapi.tar.gz --strip-components=1 -C sqlapi-repo'
}