var config = require('../config');

var installVersions = config['cartoframes']
  .autodoc_releases
  .map(function (version) {
    return 'cd cartoframes-repos/' + version + '&& python3 -m pip install . && python3 -m pip install -r requirements.txt && cd docs && make json && cd ../../..';
  })
  .join(';');

module.exports = {
  command: 'cd cartoframes-repo && python3 -m pip install . && python3 -m pip install -r requirements.txt && cd docs && make json && cd ../..;' + installVersions
}
