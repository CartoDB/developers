var config = require('../config');

var installVersions = config['cartoframes']
  .autodoc_releases
  .map(function (version) {
    return 'cd cartoframes-repos/' + version + '&& pip install . && pip install -r requirements.txt && cd docs && make json && cd ../../..';
  })
  .join(';');

module.exports = {
  command: 'cd cartoframes-repo && pip install . && pip install -r requirements.txt && cd docs && make json && cd ../..;' + installVersions
}
