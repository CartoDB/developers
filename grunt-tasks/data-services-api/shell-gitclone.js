module.exports = {
	command: 'curl -L https://api.github.com/repos/CartoDB/dataservices-api/tarball/<%= config["data-services-api"].branch %> > test-dataservicesapi.tar.gz && mkdir dataservicesapi-repo && tar -xf test-dataservicesapi.tar.gz --strip-components=1 -C dataservicesapi-repo' 
}