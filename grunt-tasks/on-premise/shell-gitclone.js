module.exports = {
	// command: 'curl -L https://api.github.com/repos/CartoDB/onpremises/tarball/master > test-onpremise.tar.gz && mkdir onpremise-repo && tar -xf test-onpremise.tar.gz --strip-components=1 -C onpremise-repo' 
	// command: 'curl -H "Authorization: token ${GH_TOKEN}" https://api.github.com/repos/CartoDB/onpremises/tarball/master > test-onpremise.tar.gz && mkdir onpremise-repo && tar -xf test-onpremise.tar.gz --strip-components=1 -C onpremise-repo' 
	command: 'git clone https://${GH_TOKEN}@github.com/CartoDB/onpremises.git onpremise-repo'
}


