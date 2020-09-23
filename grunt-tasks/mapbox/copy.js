var config = require('../config');

var files = [
  // reference
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/docs/reference',
    src: '**/*.md',
    dest: '<%= config.app %>/mapbox/_includes/reference/imported_content/'
  },
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/docs/reference',
    src: '**/*.yaml',
    dest: '<%= config.app %>/mapbox/reference/'
  },
  // examples
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/examples',
    src: '*.json',
    dest: '<%= config.app %>/mapbox/_data'
  },
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/examples',
    src: '*.css',
    dest: '<%= config.app %>/mapbox/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/mapbox/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'mapbox-repo/mapbox/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/mapbox/_includes/guides/imported_content/'
  }
];

config['mapbox'].releases.forEach(function (version) {
  files.push(
    // reference
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/docs/reference',
      src: '**/*.md',
      dest:
        '<%= config.app %>/mapbox/' +
        version +
        '/_includes/reference/imported_content/'
    },
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/docs/reference',
      src: '**/*.yaml',
      dest: '<%= config.app %>/mapbox/' + version + '/reference/'
    },
    // support
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/docs/support',
      src: '**/*.md',
      dest:
        '<%= config.app %>/mapbox/' +
        version +
        '/_includes/support/imported_content/'
    },
    // media
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/docs/media',
      src: '**/*.*',
      dest: '<%= config.app %>/mapbox/' + version + '/img/'
    },
    // examples
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/examples',
      src: '*.json',
      dest: '<%= config.app %>/mapbox/' + version + '/_data'
    },
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/examples',
      src: '*.css',
      dest: '<%= config.app %>/mapbox/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/mapbox/' + version + '/_includes/examples/'
    },
    // guides
    {
      expand: true,
      cwd: 'mapbox-repos/' + version + '/mapbox/docs/guides',
      src: ['**/*.md'],
      dest:
        '<%= config.app %><%= config["mapbox"].path %>/' +
        version +
        '/_includes/guides/imported_content/'
    }
  );
});

module.exports = {
  files: files
};
