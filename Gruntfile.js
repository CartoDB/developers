'use strict'
//testing deploy

module.exports = function (grunt) {
  require('time-grunt')(grunt)
  require('jit-grunt')(grunt, {
    useminPrepare: 'grunt-usemin'
  })

  var config = {
    app: '_app',
    tmp: '.tmp',
    dist: '_site',
    baseurl: '/documentation',
    tag: 'v4.0.0-beta.25',
    branch: 'v4'
  }

  // var mozjpeg = require('imagemin-mozjpeg')

  grunt.initConfig({
    config: config,

    watch: {
      babel: {
        files: ['<%= config.app %>/_js/**/*.js'],
        tasks: ['copy:dist','babel:dist']
      },
      babelTest: {
        files: ['_test/spec/{,*/}*.js'],
        tasks: ['babel:test']
      },
      js: {
        files: ['<%= config.app %>/_js/**.*'],
        tasks: ['copy:dist']
      },
      gruntfile: {
        files: ['Gruntfile.js']
      },
      html: {
        files: [
          '<%= config.app %>/**/*.{html,md}',
          '<%= config.app %>/img/**/*.{gif,jpeg,jpg,png,svg}',
          '<%= config.app %>/img/**/*.{mp4,webm}',
          '<%= config.app %>/fonts/{,*/}*.{eot,woff,woff2,ttf,svg}'
        ],
        tasks: ['shell:development', 'concurrent:server', 'postcss']
      },
      sass: {
        files: ['<%= config.app %>/_scss/{,*/}*.scss'],
        tasks: ['copy:dist', 'sass']
      }
    },

    shell: {
      // examples: {
      //   command: 'git clone git://github.com/CartoDB/cartodb.js.git -b 1890-examples'
      // },
      'test-pandoc': {
        command: 'pandoc sample.txt --filter ./caps.py'
      },
      npm: {
        command: 'npm install'
      },
      gitclone: {
        command: 'git clone git://github.com/CartoDB/cartodb.js.git'
      },
      gitcheckout: {
        command: "cd cartodb.js && git checkout <%= config.tag %>"
      },
      doc: {
        command: './node_modules/.bin/documentation build cartodb.js/src/** -f json > _app/_data/autodoc.json'
      },
      test: {
        command: 'bundle exec jekyll build --config _config.yml,_config-test.yml'
      },
      drafts: {
        command: 'bundle exec jekyll build --drafts --limit 30'
      },
      development: {
        command: 'bundle exec jekyll build --incremental --limit 30'
      },
      production: {
        command: 'bundle exec jekyll build --config _config.yml,_config-prod.yml'
      },
      htmlproof: {
        command: 'bundle exec htmlproof ./dist --only-4xx --empty-alt-ignore',
        options: {
          execOptions: {
            maxBuffer: Infinity
          }
        }
      }
    },

    browserSync: {
      options: {
        notify: false,
        background: true,
        watchOptions: {
          ignored: ''
        }
      },
      livereload: {
        options: {
          files: [
            '<%= config.dist %><%= config.baseurl %>/{,*/}*.html',
            '<%= config.tmp %><%= config.baseurl %>/css/{,*/}*.css',
            '<%= config.dist %><%= config.baseurl %>/img/{,*/}*',
            '<%= config.tmp %><%= config.baseurl %>/js/{,*/}*.js'
          ],
          port: 9000,
          server: {
            baseDir: [config.tmp, config.dist],
            routes: {
              '/bower_components': './bower_components'
            }
          }
        }
      },
      dev: {
        options: {
          files: [
            '<%= config.dist %><%= config.baseurl %>/{,*/}*.html',
            '<%= config.tmp %><%= config.baseurl %>/css/{,*/}*.css',
            '<%= config.dist %><%= config.baseurl %>/img/{,*/}*',
            '<%= config.tmp %><%= config.baseurl %>/js/{,*/}*.js',
            '<%= config.tmp %><%= config.baseurl %>/spec/{,*/}*.js'
          ],
          port: 9000,
          server: {
            baseDir: [config.tmp, './_test', config.dist],
            routes: {
              '/bower_components': './bower_components'
            }
          }
        }
      },
      test: {
        options: {
          background: false,
          port: 9000,
          server: {
            baseDir: [config.tmp, './_test', config.dist],
            routes: {
              '/bower_components': './bower_components'
            }
          }
        }
      },
      dist: {
        options: {
          background: false,
          server: '<%= config.dist %>'
        }
      }
    },

    clean: {
      dist: {
        files: [{
          dot: true,
          src: [
            '<%= config.app %>/_includes/css/*', // hubspot
            '<%= config.tmp %>',
            '.grunt/',
            '<%= config.dist %>/*',
            '!<%= config.dist %>/.git*'
          ]
        }]
      },
      doc: {
        files: [{
          dot: true,
          src: [
            '<%= config.app %>/_data/autodoc.json',
            'cartodb.js/'
          ]
        }]
      },
      postclone: {
        files: [{
          dot: true,
          src: [
            'cartodb.js/'
          ]
        }]
      },
      examples: {
        files: [{
          dot: true,
          src: [
            '<%= config.app %>/_data/examples.json',
            '<%= config.app %>/_includes/cartojs/examples',
            '<%= config.app %>/maps/public/*'
          ]
        }]
      },
      test: {
        files: [{
          dot: true,
          src: [
            '<%= config.app %>/test/*' // test
          ]
        }]
      }
    },

    eslint: {
      target: [
        'Gruntfile.js',
        '<%= config.app %>/js/{,*/}*.js',
        '!<%= config.app %>/js/vendor/*',
        '_test/spec/{,*/}*.js'
      ]
    },

    jasmine: {
      src: '<%= config.tmp %><%= config.baseurl %>/js/{,*/}*.js',
      options: {
        specs: '<%= config.tmp %><%= config.baseurl %>/spec/{,*/}*.spec.js',
        template: '<%= config.dist %><%= config.baseurl %>/DefaultRunner.tmpl'
      }
    },

    babel: {
      options: {
        sourceMap: true,
        presets: ['es2015']
      },
      dist: {
        // files: [{
        //   expand: true,
        //   cwd: '<%= config.app %>/_js',
        //   src: '{,*/}*.js',
        //   dest: '<%= config.tmp %><%= config.baseurl %>/js',
        //   ext: '.js'
        // }]
        files: [{
          expand: true,
          cwd: '<%= config.tmp %><%= config.baseurl %>/_js',
          src: '{,*/}*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js',
          ext: '.js'
        }]
      },
      test: {
        files: [{
          expand: true,
          cwd: '_test/spec',
          src: '{,*/}*.spec.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/spec',
          ext: '.spec.js'
        }]
      }
    },

    sass: {
      options: {
        sourceMap: true,
        sourceMapEmbed: true,
        sourceMapContents: true,
        includePaths: ['node_modules/hangar-alpha/src/scss']
      },
      dist: {
        files: [{
          expand: true,
          cwd: '<%= config.tmp %><%= config.baseurl %>/sass',
          src: ['*.scss'],
          dest: '<%= config.tmp %><%= config.baseurl %>/css',
          ext: '.css'
        }]
      },
      inline: {
        options: {
          outputStyle: 'compressed'
        },
        files: [{
          expand: true,
          cwd: '<%= config.app %>/_scss/inline/',
          src: ['*.scss'],
          dest: '<%= config.app %>/_includes/css',
          ext: '.css'
        }]
      }
    },

    postcss: {
      options: {
        map: true,
        processors: [
          require('autoprefixer')({
            browsers: ['> 1%', 'last 2 versions', 'Firefox ESR']
          })
        ]
      },
      dist: {
        files: [{
          expand: true,
          cwd: '<%= config.tmp %><%= config.baseurl %>/css/',
          src: '{,*/}*.css',
          dest: '<%= config.tmp %><%= config.baseurl %>/css/'
        }]
      }
    },

    filerev: {
      dist: {
        src: [
          '<%= config.dist %><%= config.baseurl %>/js/{,*/}*.*',
          '<%= config.dist %><%= config.baseurl %>/css/{,*/}*.css',
          '<%= config.dist %><%= config.baseurl %>/img/**/*.*',
          '<%= config.dist %><%= config.baseurl %>/fonts/{,*/}*.*'
        ]
      }
    },
    /* TO BE CHANGED TO html: '<%= config.dist %><%= config.baseurl %>/index.html'
    when temporary redirection is reverted */
    useminPrepare: {
      options: {
        dest: '<%= config.dist %>'
      },
      html: '<%= config.dist %><%= config.baseurl %>/cartojs/index.html'
    },

    usemin: {
      options: {
        assetsDirs: [
          '<%= config.dist %><%= config.baseurl %>',
          '<%= config.dist %><%= config.baseurl %>/img',
          '<%= config.dist %><%= config.baseurl %>/css',
          '<%= config.dist %><%= config.baseurl %>/js'
        ],
        patterns: {
          js: [
            [/(js\/data\/.*?\.(?:json))/gm, 'Update the js to reference revved json']
          ],
          html: [
            [/(img\/.*?\.(?:gif|jpeg|jpg|png|webp|svg|mp4|webm))/gm, 'Update the html to reference revved images'],
            [/(css\/.*?\.css)/gm, 'Update the html to reference revved stylesheets'],
            [/(js\/.*?\.js)/gm, 'Update the html to reference revved scripts']
          ]
        }
      },
      html: [
        '<%= config.dist %><%= config.baseurl %>/**/*.html',
        '<%= config.dist %><%= config.baseurl %>/feed.xml'
      ],
      css: ['<%= config.dist %><%= config.baseurl %>/css/{,*/}*.css'],
      js: ['<%= config.dist %><%= config.baseurl %>/js/{,*/}*.js']
    },

    // imagemin: {
    //   dist: {
    //     options: {
    //       use: [mozjpeg()]
    //     },
    //     files: [{
    //       expand: true,
    //       cwd: '<%= config.app %>/img',
    //       src: '**/*.{gif,jpeg,jpg,png}',
    //       dest: '<%= config.dist %><%= config.baseurl %>/img'
    //     }]
    //   }
    // },

    svgmin: {
      dist: {
        files: [{
          expand: true,
          cwd: '<%= config.app %>/img',
          src: '**/*.svg',
          dest: '<%= config.dist %><%= config.baseurl %>/img'
        }]
      }
    },

    htmlmin: {
      dist: {
        options: {
          collapseBooleanAttributes: true,
          collapseWhitespace: true,
          conservativeCollapse: true,
          removeAttributeQuotes: true,
          removeCommentsFromCDATA: true,
          removeEmptyAttributes: true,
          removeRedundantAttributes: false,
          removeOptionalTags: true,
          useShortDoctype: true,
          minifyJS: true,
          minifyCSS: true
        },
        files: [{
          expand: true,
          cwd: '<%= config.dist %><%= config.baseurl %>',
          src: '**/*.html',
          dest: '<%= config.dist %><%= config.baseurl %>'
        }]
      }
    },

    copy: {
      dist: {
        files: [{
          expand: true,
          cwd: '<%= config.app %>/_js/',
          src: '**/*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js'
        },{
          expand: true,
          cwd: '<%= config.app %>/_sass/',
          src: '**/*.scss',
          dest: '<%= config.tmp %><%= config.baseurl %>/sass'
        }]

      },
      test: {
        files: [{
          expand: true,
          cwd: '_test',
          src: '{,*/}*.html',
          dest: '<%= config.app %>/test'
        }]
      },
      hangar: {
        files: [{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/templates',
          src: '*.html',
          dest: '<%= config.app %>/_includes/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/data',
          src: '**/*.yml',
          dest: '<%= config.app %>/_data/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/img',
          src: '**/*.svg',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }, {
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/scss',
          src: '**/*.scss',
          dest: '<%= config.tmp %><%= config.baseurl %>/sass/hangaralpha'
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/js',
          src: '**/*.js',
          dest: '<%= config.tmp %><%= config.baseurl %>/js/hangaralpha'
        }]
      },
      examples: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/examples',
          src: '*.json',
          dest: '<%= config.app %>/_data'
        // },{
        //   expand: true,
        //   cwd: '<%= config.app %>/_includes/examples/public',
        //   src: '**/*.html',
        //   dest: '<%= config.app %>/maps/public'
        }]
      },
      maps: {
        files: [{
        //   expand: true,
        //   cwd: 'cartodb.js/examples',
        //   src: '*.json',
        //   dest: '<%= config.app %>/_data'
        // },{
          expand: true,
          cwd: '<%= config.app %>/_includes/cartojs/examples/public',
          src: '**/*.html',
          dest: '<%= config.app %>/maps/public'
        }]
      }

    },

    concurrent: {
      server: [
        'babel:dist',
        'sass:dist'
      ],
      dist: [
        'babel:dist',
        'sass:dist',
        // 'imagemin',
        // 'svgmin'
      ],
      watchTest: {
        tasks: [
          'watch:babel',
          'watch:babelTest'
        ],
        options: {
          logConcurrentOutput: true
        }
      }
    },

    compress: {
      dist: {
        options: {
          mode: 'gzip',
          level: 9
        },
        files: [{
          expand: true,
          src: ['<%= config.dist %><%= config.baseurl %>/css/*.css'],
          ext: '.css.gz',
          extDot: 'last'
        }, {
          expand: true,
          src: ['<%= config.dist %><%= config.baseurl %>/js/*.js'],
          ext: '.js.gz',
          extDot: 'last'
        }, {
          expand: true,
          src: ['<%= config.dist %><%= config.baseurl %>/**/*.html'],
          ext: '.html.gz',
          extDot: 'last'
        }]
      }
    },

    'gh-pages': {
      options: {
        base: '<%= config.dist %>/full-reference-api'
      },
      src: ['**']
    },

    'string-replace': {
      examples: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/examples/public',
          src: '**/*.html',
          dest: '_app/_includes/cartojs/examples/public/'
        }],
        options: {
          replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            // replacement: '<script src="https://cdn.rawgit.com/CartoDB/cartodb.js/<%= config.tag %>/carto.js"></script>'
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config.tag %>/carto.min.js"></script>'
          }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
          }]
        }
      },
      dist: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/examples/public',
          src: '**/*.html',
          dest: '_app/_includes/cartojs/examples/public/'
        }, {
          expand: true,
          cwd: '_site/documentation/cartojs/examples/',
          src: '**/*.html',
          dest: '_site/documentation/cartojs/examples/'
        }, {
          expand: true,
          cwd: '_site/documentation/cartojs/guides/',
          src: '**/*.html',
          dest: '_site/documentation/cartojs/guides/'
        }],
        options: {
          replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            // replacement: '<script src="https://cdn.rawgit.com/CartoDB/cartodb.js/<%= config.tag %>/carto.js"></script>'
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config.tag %>/carto.min.js"></script>'
          }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
          }]
        }
      }
    }

  })

  grunt.registerTask('beforeTest', [
    'clean:test',
    'copy:test'
  ])

  grunt.registerTask('serve', 'start the server and preview your app', function (target) {
    if (target === 'dist') {
      return grunt.task.run(['build', 'browserSync:dist'])
    }

    if (target !== 'dev') {
      grunt.task.run([
        'clean:test'
      ])
    }

    grunt.task.run([
      'clean:dist',
      'copy:hangar',
      'copy:dist',
      'sass:inline',
      'shell:development',
      'string-replace:dist',
      'concurrent:server',
      'postcss'
    ])

    if (target !== 'dev') {
      grunt.task.run([
        'browserSync:livereload',
        'watch'
      ])
    }
  })

  grunt.registerTask('server', function (target) {
    grunt.log.warn('The `server` task has been deprecated. Use `grunt serve` to start a server.')
    grunt.task.run([target ? ('serve:' + target) : 'serve'])
  })

  grunt.registerTask('test', function (target) {
    if (target === 'watch') {
      return grunt.task.run(['babel:test', 'browserSync:dev', 'watch'])
    }

    if (target === 'dist') {
      return grunt.task.run(['babel:test', 'jasmine'])
    }

    grunt.task.run([
      'beforeTest',
      'clean:dist',
      'sass:inline',
      'shell:test',
      'babel:test'
    ]);

    if (target === 'jasmine') {
      grunt.task.run([
        'jasmine'
      ])
    } else {
      grunt.task.run([
        'browserSync:test'
      ])
    }
  });

  grunt.registerTask('build', [
    'doc',
    'clean:dist',
    'copy:hangar',
    'copy:dist',
    'sass:inline',
    'shell:production',
    'string-replace:dist',
    'useminPrepare',
    'concurrent:dist',
    'postcss',
    'concat',
    'cssmin',
    'uglify',
    'filerev',
    'usemin',
    'shell:test-pandoc'
  ])

  grunt.registerTask('htmlproof', [
    'shell:htmlproof'
  ])

  grunt.registerTask('deploy', [
    'htmlmin',
    'compress'
  ])

  grunt.registerTask('dev', [
    'beforeTest',
    'serve:dev',
    'test:watch'
  ])

  grunt.registerTask('default', [
    'beforeTest',
    'build',
    'test:dist'
  ])

  grunt.registerTask('ghpages', [
    'shell:npm',
    'build',
    'gh-pages'
    ])

  grunt.registerTask('examples', [
    'clean:examples',
    'copy:examples',
    'string-replace:examples',
    'copy:maps',
  ])

  /* This task clones cartojs repository and generates the json to be used in full-reference-api/docs/ from _data/autodoc */
  grunt.registerTask('doc', [
    'clean:doc',
    'shell:gitclone',
    'shell:gitcheckout',
    'shell:doc',
    'examples',
    'clean:postclone'
  ])

}
