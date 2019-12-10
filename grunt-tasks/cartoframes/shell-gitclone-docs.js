var config = require('../config');
var repo = config['cartoframes'].docs_repo;

// Option 1: Using Branches
module.exports = {
	command: 'mkdir cartoframes-docs-repo && cd cartoframes-docs-repo && git clone '+ repo + ' . && cd ..'
}