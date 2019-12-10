var config = require('../config');

var repo = config['cartoframes'].repo;

module.exports = {
	command: 'mkdir cartoframes-docs-repo && cd cartoframes-docs-repo && git clone '+ repo + ' . && cd ..'
}