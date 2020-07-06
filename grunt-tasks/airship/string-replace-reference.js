module.exports = {
  files: [{
    expand: true,
    cwd: 'airship-repo/catalog',
    src: '**/*',
    dest: '<%= config.app %>/airship/reference/imported_content/catalog'
  }, {
    expand: true,
    cwd: 'airship-repo/packages',
    src: '**/*.md',
    dest: '<%= config.app %>/airship/reference/imported_content/packages'
  }, {
    expand: true,
    cwd: 'airship-repo/examples',
    src: '**/*.html',
    dest: '<%= config.app %>/airship/reference/imported_content/examples'
  }],
  options: {
    replacements: [{
      pattern: '<base href="/catalog/">',
      replacement: ''
    }, {
      pattern: /(\.\.\/)*packages\/components\/dist\/airship.js/g,
      replacement: 'https://libs.cartocdn.com/airship-components/<%= config["airship"].libVersion %>/airship.js'
    }, {
      pattern: /(\.\.\/)*packages\/components\/dist\/airship\/airship.js/g,
      replacement: 'https://libs.cartocdn.com/airship-components/<%= config["airship"].libVersion %>/airship/airship.js'
    }, {
      pattern: /(\.\.\/)*packages\/components\/dist\/airship\/airship.esm.js/g,
      replacement: 'https://libs.cartocdn.com/airship-components/<%= config["airship"].libVersion %>/airship/airship.esm.js'
    }, {
      pattern: /(\.\.\/)*packages\/styles\/dist\/airship.css/g,
      replacement: 'https://libs.cartocdn.com/airship-style/<%= config["airship"].libVersion %>/airship.css'
    }, {
      pattern: /(\.\.\/)*packages\/icons\/dist\/icons.css/g,
      replacement: 'https://libs.cartocdn.com/airship-icons/<%= config["airship"].libVersion %>/icons.css'
    }, {
      pattern: /(\.\.\/)*packages\/bridge\/dist\/asbridge.js/g,
      replacement: 'https://libs.cartocdn.com/airship-bridge/<%= config["airship"].libVersion %>/asbridge.js'
    }, {
      pattern: /src="\/examples/g,
      replacement: 'src="/developers/airship/reference/imported_content/examples'
    }]
  }
}
