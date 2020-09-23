var config = require('../config');

var files = [
  {
    expand: true,
    cwd: 'gmaps-repo/gmaps/examples',
    src: '**/*.html',
    dest: '_app/gmaps/_includes/examples/'
  }
];

config['gmaps'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'gmaps-repos/' + version + '/gmaps/examples',
    src: '**/*.html',
    dest:
      '<%= config.app %>/<%= config["gmaps"].path %>/' +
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
