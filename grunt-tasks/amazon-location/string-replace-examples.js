var config = require('../config');

var files = [
  {
    expand: true,
    cwd: 'amazon-location-repo/amazon-location/examples',
    src: '**/*.html',
    dest: '_app/amazon-location/_includes/examples/'
  }
];

config['amazonLocation'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'amazon-location-repos/' + version + '/amazon-location/examples',
    src: '**/*.html',
    dest:
      '<%= config.app %>/<%= config["amazonLocation"].path %>/' +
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
