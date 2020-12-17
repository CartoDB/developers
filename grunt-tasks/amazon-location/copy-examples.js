var config = require('../config');

var files = [
  {
    expand: true,
    cwd: '<%= config.app %>/amazon-location/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/amazon-location/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/amazon-location/_includes/examples',
    src: '**/*.js',
    dest: '<%= config.app %>/amazon-location/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/amazon-location/_includes/examples',
    src: '*.css',
    dest: '<%= config.app %>/amazon-location/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/amazon-location/_includes/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/amazon-location/examples/maps'
  }
];

config['amazonLocation'].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: '<%= config.app %>/amazon-location/' + version + '/_includes/examples',
      src: '**/*.html',
      dest: '<%= config.app %>/amazon-location/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/amazon-location/' + version + '/_includes/examples',
      src: '**/*.js',
      dest: '<%= config.app %>/amazon-location/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/amazon-location/' + version + '/_includes/examples',
      src: '*.css',
      dest: '<%= config.app %>/amazon-location/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/amazon-location/' + version + '/_includes/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/amazon-location/' + version + '/examples/maps'
    }
  );
});

module.exports = {
  files: files
};
