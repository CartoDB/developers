var config = require('../config');

var files = [
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/docs/guides',
    src: ['**/*.md'],
    dest: '<%= config.app %>/deck-gl/_includes/guides/imported_content/'
  }
];

config['deck-gl'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd: 'deck-gl-repos/' + version + '/deck.gl/docs/guides',
    src: ['**/*.md'],
    dest:
      '<%= config.app %><%= config["deck-gl"].path %>/' +
      version +
      '/_includes/guides/imported_content/'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: []
  }
};
