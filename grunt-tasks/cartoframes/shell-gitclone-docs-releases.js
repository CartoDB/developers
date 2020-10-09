var config = require('../config');
var cmd = [];
var repo = config['cartoframes'].repo;

cmd.push('mkdir -p cartoframes-docs-repos');
cmd.push('cd cartoframes-docs-repos');

config['cartoframes'].releases.forEach(function (version) {
  cmd.push('git clone ' + repo + ' ' + version + ' -b ' + 'docs/' + version);
});

cmd.push('cd ..');

module.exports = {
  command: cmd.join(' && ')
}
