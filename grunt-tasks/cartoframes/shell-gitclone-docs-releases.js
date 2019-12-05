var config = require('../config');
var docs = [];
var repo = config['cartoframes'].docs_repo;

config['cartoframes'].releases.forEach(function (version) {
  docs.push('git clone ' + repo + ' ' + version + ' -b ' + version);
});

module.exports = {
	command: 'mkdir cartoframes-docs-repos && cd cartoframes-docs-repos && ' + docs.join(' && ') + '&& cd ..'
}
