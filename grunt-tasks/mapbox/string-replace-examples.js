var config = require('../config');

var files = [
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/examples',
    src: '**/*.html',
    dest: '_app/mapbox/_includes/examples/'
  }
];

config['mapbox'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'mapbox-repos/' + version + '/mapbox/examples',
    src: '**/*.html',
    dest:
      '<%= config.app %>/<%= config["mapbox"].path %>/' +
      version +
      '/_includes/examples/'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: []
  }
};
