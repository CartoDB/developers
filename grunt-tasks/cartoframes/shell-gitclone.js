var config = require('../config');
var cmd = [];
var repo = config['cartoframes'].repo;
var branch = config['cartoframes'].branch || ('docs/' + config['cartoframes'].tag);

cmd.push('mkdir -p cartoframes-repo');
cmd.push('git clone ' + repo + ' -b ' + branch + ' cartoframes-repo --depth 1');

module.exports = {
	command: cmd.join(' && ')
}
