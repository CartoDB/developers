var config = require('../config');

var installVersions = config['cartoframes']
  .releases.slice(0, -1)
  .map(function (version) {
    return 'cd cartoframes-docs-repos/' + version + '&& python3 -m pip install . && python3 -m pip install -r requirements.txt && cd docs && make json && cd ../../..';
  })
  .join(';');

module.exports = {
  command: 'cd cartoframes-repo && python3 -m pip install . && python3 -m pip install -r requirements.txt && cd docs && make json && cd ../..;' + installVersions
}
