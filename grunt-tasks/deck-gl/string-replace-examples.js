var config = require('../config');

var files = [
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/examples',
    src: '**/*.html',
    dest: '_app/deck-gl/_includes/examples/'
  }
];

config['deck-gl'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'deck-gl-repos/' + version + '/deck.gl/examples',
    src: '**/*.html',
    dest:
      '<%= config.app %>/<%= config["deck-gl"].path %>/' +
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
