var config = require('../config');
var docs = [];
var repo = config['cartoframes'].repo;

config['cartoframes'].releases.forEach(function (version) {
  docs.push('git clone ' + repo + ' ' + version + ' -b ' + 'docs/' + version);
});

module.exports = {
	command: 'mkdir -p cartoframes-docs-repos && cd cartoframes-docs-repos && ' + docs.join(' && ') + ' && cd ..'
}
