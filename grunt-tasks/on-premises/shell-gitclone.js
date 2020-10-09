module.exports = {
	command: 'git clone --branch <%= config["on-premises"].branch %> https://${GH_TOKEN}@github.com/CartoDB/onpremises.git onpremise-repo --depth 1'
}


