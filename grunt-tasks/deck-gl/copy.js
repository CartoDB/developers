var config = require('../config');

var files = [
  // // reference
  // {
  //   expand: true,
  //   cwd: "deck-gl-repo/docs/reference",
  //   src: "**/*.md",
  //   dest: "<%= config.app %>/deck-gl/_includes/reference/imported_content/",
  // },
  // {
  //   expand: true,
  //   cwd: "deck-gl-repo/docs/reference",
  //   src: "**/*.yaml",
  //   dest: "<%= config.app %>/deck-gl/reference/",
  // },
  // // support
  // {
  //   expand: true,
  //   cwd: "deck-gl-repo/docs/support",
  //   src: "**/*.md",
  //   dest: "<%= config.app %>/deck-gl/_includes/support/imported_content/",
  // },
  // // media
  // {
  //   expand: true,
  //   cwd: "deck-gl-repo/docs/media",
  //   src: "**/*.*",
  //   dest: "<%= config.app %>/deck-gl/img/",
  // },
  // examples
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/examples',
    src: '*.json',
    dest: '<%= config.app %>/deck-gl/_data'
  },
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/examples',
    src: '*.css',
    dest: '<%= config.app %>/deck-gl/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/examples',
    src: '**/*.png',
    dest: '<%= config.app %>/deck-gl/_includes/examples/'
  },
  {
    expand: true,
    cwd: 'deck-gl-repo/deck.gl/docs/guides',
    src: '**/*.md',
    dest: '<%= config.app %>/deck-gl/_includes/guides/imported_content/'
  }
];

config['deck-gl'].releases.forEach(function (version) {
  files.push(
    // // reference
    // {
    //   expand: true,
    //   cwd: 'deck-gl-repos/' + version + '/docs/reference',
    //   src: '**/*.md',
    //   dest:
    //     '<%= config.app %>/deck-gl/' +
    //     version +
    //     '/_includes/reference/imported_content/'
    // },
    // {
    //   expand: true,
    //   cwd: 'deck-gl-repos/' + version + '/docs/reference',
    //   src: '**/*.yaml',
    //   dest: '<%= config.app %>/deck-gl/' + version + '/reference/'
    // },
    // // support
    // {
    //   expand: true,
    //   cwd: 'deck-gl-repos/' + version + '/docs/support',
    //   src: '**/*.md',
    //   dest:
    //     '<%= config.app %>/deck-gl/' +
    //     version +
    //     '/_includes/support/imported_content/'
    // },
    // // media
    // {
    //   expand: true,
    //   cwd: 'deck-gl-repos/' + version + '/docs/media',
    //   src: '**/*.*',
    //   dest: '<%= config.app %>/deck-gl/' + version + '/img/'
    // },
    // examples
    {
      expand: true,
      cwd: 'deck-gl-repos/' + version + '/deck.gl/examples',
      src: '*.json',
      dest: '<%= config.app %>/deck-gl/' + version + '/_data'
    },
    {
      expand: true,
      cwd: 'deck-gl-repos/' + version + '/deck.gl/examples',
      src: '*.css',
      dest: '<%= config.app %>/deck-gl/' + version + '/_includes/examples/'
    },
    {
      expand: true,
      cwd: 'deck-gl-repos/' + version + '/deck.gl/examples',
      src: '**/*.png',
      dest: '<%= config.app %>/deck-gl/' + version + '/_includes/examples/'
    },
    // guides
    {
      expand: true,
      cwd: 'deck-gl-repos/' + version + '/deck.gl/docs/guides',
      src: ['**/*.md'],
      dest:
        '<%= config.app %><%= config["deck-gl"].path %>/' +
        version +
        '/_includes/guides/imported_content/'
    }
  );
});

module.exports = {
  files: files
};
