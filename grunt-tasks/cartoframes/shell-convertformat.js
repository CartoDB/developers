var config = require('../config');

var installVersions = config['cartoframes']
  .releases.slice(0, -1)
  .map(function (version) {
    return 'bundle exec ruby _app/_sphinx/generate_sphinx_reference.rb cartoframes/'+ version +' cartoframes-docs-repos/' + version + '/docs/build/json reference cartoframes';
  })
  .join(';');

module.exports = {
  command: 'bundle exec ruby _app/_sphinx/generate_sphinx_reference.rb cartoframes cartoframes-repo/docs/build/json reference cartoframes;' + installVersions
}
