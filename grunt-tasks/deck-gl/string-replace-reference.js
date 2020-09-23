var config = require('../config');

var files = [
  {
    expand: true,
    cwd:
      '<%= config.app %><%= config["deck-gl"].path %>/<%= config["deck-gl"].data %>/',
    src: ['autodoc.json'],
    dest:
      '<%= config.app %><%= config["deck-gl"].path %>/<%= config["deck-gl"].data %>/'
  }
];

config['deck-gl'].releases.forEach(function (version) {
  files.push({
    expand: true,
    cwd:
      '<%= config.app %><%= config["deck-gl"].path %>/' +
      version +
      '/<%= config["deck-gl"].data %>/',
    src: ['autodoc.json'],
    dest:
      '<%= config.app %><%= config["deck-gl"].path %>/' +
      version +
      '/<%= config["deck-gl"].data %>/'
  });
});

module.exports = {
  files: files,
  options: {
    replacements: [
      {
        pattern: /\\\\@/g,
        replacement: '@'
      }
    ]
  }
};
