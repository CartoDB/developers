var config = require('../config');

var files = [
  {
    expand: true,
    cwd: '<%= config.app %>/deck-gl/_includes/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/deck-gl/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/deck-gl/_includes/examples',
    src: '**/*.js',
    dest: '<%= config.app %>/deck-gl/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/deck-gl/_includes/examples',
    src: '*.css',
    dest: '<%= config.app %>/deck-gl/examples/maps'
  },
  {
    expand: true,
    cwd: '<%= config.app %>/deck-gl/_includes/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/deck-gl/examples/maps'
  }
];

config['deck-gl'].releases.forEach(function (version) {
  files.push(
    {
      expand: true,
      cwd: '<%= config.app %>/deck-gl/' + version + '/_includes/examples',
      src: '**/*.html',
      dest: '<%= config.app %>/deck-gl/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/deck-gl/' + version + '/_includes/examples',
      src: '**/*.js',
      dest: '<%= config.app %>/deck-gl/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/deck-gl/' + version + '/_includes/examples',
      src: '*.css',
      dest: '<%= config.app %>/deck-gl/' + version + '/examples/maps'
    },
    {
      expand: true,
      cwd: '<%= config.app %>/deck-gl/' + version + '/_includes/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/deck-gl/' + version + '/examples/maps'
    }
  );
});

module.exports = {
  files: files
};
