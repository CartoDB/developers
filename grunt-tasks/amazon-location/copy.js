var config = require('../config');

var files = [
  // examples
  {
    expand: true,
    cwd: 'amazon-location-repo/amazon-location/examples',
    src: '*.json',
    dest: '<%= config.app %>/amazon-location/_data'
  },
  {
    expand: true,
    cwd: 'amazon-location-repo/amazon-location/examples',
    src: '*.css',
    dest: '<%= config.app %>/amazon-location/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'amazon-location-repo/amazon-location/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/amazon-location/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'amazon-location-repo/amazon-location/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/amazon-location/_includes/guides/imported_content/'
  }
];

config['amazonLocation'].releases.forEach(function (version) {
  files.push(
    // examples
    {
      expand: true,
      cwd: 'amazon-location-repos/' + version + '/amazon-location/examples',
      src: '*.json',
      dest: '<%= config.app %>/amazon-location/' + version + '/_data'
    },
    {
      expand: true,
      cwd: 'amazon-location-repos/' + version + '/amazon-location/examples',
      src: '*.css',
      dest: '<%= config.app %>/amazon-location/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'amazon-location-repos/' + version + '/amazon-location/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/amazon-location/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'amazon-location-repos/' + version + '/amazon-location/docs/guides',
      src: ['**/*.md'],
      dest: '<%= config.app %>/amazon-location/' + version + '/_includes/guides/imported_content/'
    }
  );
});

module.exports = {
  files: files
};
