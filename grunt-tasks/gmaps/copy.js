var config = require('../config');

var files = [
  // examples
  {
    expand: true,
    cwd: 'gmaps-repo/gmaps/examples',
    src: '*.json',
    dest: '<%= config.app %>/gmaps/_data'
  },
  {
    expand: true,
    cwd: 'gmaps-repo/gmaps/examples',
    src: '*.css',
    dest: '<%= config.app %>/gmaps/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'gmaps-repo/gmaps/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/gmaps/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'gmaps-repo/gmaps/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/gmaps/_includes/guides/imported_content/'
  }
];

config['gmaps'].releases.forEach(function (version) {
  files.push(
    // examples
    {
      expand: true,
      cwd: 'gmaps-repos/' + version + '/gmaps/examples',
      src: '*.json',
      dest: '<%= config.app %>/gmaps/' + version + '/_data'
    },
    {
      expand: true,
      cwd: 'gmaps-repos/' + version + '/gmaps/examples',
      src: '*.css',
      dest: '<%= config.app %>/gmaps/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'gmaps-repos/' + version + '/gmaps/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/gmaps/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'gmaps-repos/' + version + '/gmaps/docs/guides',
      src: ['**/*.md'],
      dest: '<%= config.app %>/gmaps/' + version + '/_includes/guides/imported_content/'
    }
  );
});

module.exports = {
  files: files
};
