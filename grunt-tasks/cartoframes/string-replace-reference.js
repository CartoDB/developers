var config = require('../config');

var files = [];

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'cartoframes-repos/' + version + '/docs/developer-center/reference',
    src: '**/*.md',
    dest: 'cartoframes-repos/' + version + '/docs/developer-center/reference'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [{
      pattern: /stable/g,
      replacement: function () {
        var fileName = arguments[3];
        return _versionFromPath(fileName);
      }
    }]
  }
}

function _versionFromPath(filePath) {
  var VERSION_REGEX = /\bv?(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[\da-z-]+(?:\.[\da-z-]+)*)?(?:\+[\da-z-]+(?:\.[\da-z-]+)*)?\b/ig;
  var versions = VERSION_REGEX.exec(filePath);
  
  if (versions) {
    return versions[0];
  }
  return null;
}