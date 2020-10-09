var config = require('../config');
var cmd = [];
var repo = config['cartoframes'].repo;
var releases = config['cartoframes'].releases;

cmd.push('mkdir -p cartoframes-repos');
releases.forEach(function (version) {
  cmd.push('git clone ' + repo + ' cartoframes-repos/' + version + ' -b docs/' + version + ' --depth 1');
});

module.exports = {
  command: cmd.join(' && ')
}
