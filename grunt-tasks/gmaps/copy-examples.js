var config = require('../config');

var files = [
  {
    expand: true,
    cwd: '<%= config.app %>/gmaps/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/gmaps/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/gmaps/_includes/examples',
    src: '**/*.js',
    dest: '<%= config.app %>/gmaps/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/gmaps/_includes/examples',
    src: '*.css',
    dest: '<%= config.app %>/gmaps/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/gmaps/_includes/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/gmaps/examples/maps'
  }
];

config['gmaps'].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: '<%= config.app %>/gmaps/' + version + '/_includes/examples',
      src: '**/*.html',
      dest: '<%= config.app %>/gmaps/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/gmaps/' + version + '/_includes/examples',
      src: '**/*.js',
      dest: '<%= config.app %>/gmaps/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/gmaps/' + version + '/_includes/examples',
      src: '*.css',
      dest: '<%= config.app %>/gmaps/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/gmaps/' + version + '/_includes/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/gmaps/' + version + '/examples/maps'
    }
  );
});

module.exports = {
  files: files
};
