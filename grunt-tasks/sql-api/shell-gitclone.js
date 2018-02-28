module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/CartoDB-SQL-API/tarball/developer-center > test-sqlapi.tar.gz && mkdir sqlapi-repo && tar -xf test-sqlapi.tar.gz --strip-components=1 -C sqlapi-repo' 
}