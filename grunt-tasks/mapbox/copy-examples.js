var config = require('../config');

var files = [
  {
    expand: true,
    cwd: '<%= config.app %>/mapbox/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/mapbox/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/mapbox/_includes/examples',
    src: '**/*.js',
    dest: '<%= config.app %>/mapbox/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/mapbox/_includes/examples',
    src: '*.css',
    dest: '<%= config.app %>/mapbox/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/mapbox/_includes/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/mapbox/examples/maps'
  }
];

config['mapbox'].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: '<%= config.app %>/mapbox/' + version + '/_includes/examples',
      src: '**/*.html',
      dest: '<%= config.app %>/mapbox/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/mapbox/' + version + '/_includes/examples',
      src: '**/*.js',
      dest: '<%= config.app %>/mapbox/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/mapbox/' + version + '/_includes/examples',
      src: '*.css',
      dest: '<%= config.app %>/mapbox/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/mapbox/' + version + '/_includes/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/mapbox/' + version + '/examples/maps'
    }
  );
});

module.exports = {
  files: files
};
