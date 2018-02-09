'use strict'
//testing deploy

module.exports = function (grunt) {
  require('time-grunt')(grunt)
  require('jit-grunt')(grunt, {
    useminPrepare: 'grunt-usemin'
  })
  
  grunt.initConfig({

    /* General config */
    config: require('./grunt-tasks/config'),
    
    /* Tasks - Alphabetical order */
    babel: require('./grunt-tasks/main/babel'),

    browserSync: require('./grunt-tasks/main/browserSync'),

    clean: {
      dist: {        
        files: [{
          dot: true,
          src: [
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
            '<%= config.app %>/carto-js/_data/autodoc.json',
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
            '<%= config.app %>/carto-js/_data/examples.json',
            '<%= config.app %>/carto-js/_inclues/examples/*',
            '<%= config.app %>/carto-js/examples/maps/*'
          ]
        }]
      }
    },

    concurrent: require('./grunt-tasks/main/concurrent'),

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
          dest: '<%= config.app %>/carto-js/_data'
        }]
      },
      maps: {
        files: [{
          expand: true,
          cwd: '<%= config.app %>/carto-js/_includes/examples/public',
          src: '**/*.html',
          dest: '<%= config.app %>/carto-js/examples/maps/public'
        }]
      }
    },

    filerev: require('./grunt-tasks/main/filerev'),

    'gh-pages': require('./grunt-tasks/main/gh-pages'),

    htmlmin: require('./grunt-tasks/main/htmlmin'),

    postcss: require('./grunt-tasks/main/postcss'),

    sass: require('./grunt-tasks/main/sass'),

    shell: {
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
        command: './node_modules/.bin/documentation build cartodb.js/src/** -f json > _app/carto-js/_data/autodoc.json'
      },
      drafts: {
        command: 'bundle exec jekyll build --drafts --limit 30'
      },
      development: {
        command: 'bundle exec jekyll build --incremental --limit 30'
      },
      production: {
        command: 'bundle exec jekyll build --config _config.yml,_config-prod.yml'
      }
    },

    'string-replace': {
      dist: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/examples/public',
          src: '**/*.html',
          dest: '_app/carto-js/_includes/examples/public/'
        }, {
          expand: true,
          cwd: '_site/documentation/carto-js/examples/',
          src: '**/*.html',
          dest: '_site/documentation/carto-js/examples/'
        }, {
          expand: true,
          cwd: '_site/documentation/carto-js/guides/',
          src: '**/*.html',
          dest: '_site/documentation/carto-js/guides/'
        }],
        options: {
          replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config.tag %>/carto.min.js"></script>'
          }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
          }]
        }
      },
      examples: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/examples/public',
          src: '**/*.html',
          dest: '_app/carto-js/_includes/examples/public/'
        }],
        options: {
          replacements: [{
            pattern: '<script src="../../../dist/public/carto.js"></script>',
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config.tag %>/carto.min.js"></script>'
          }, {
            pattern: '%VERSION%',
            replacement: '<%= config.tag %>'
          }]
        }
      }
    },

    useminPrepare: require('./grunt-tasks/main/useminPrepare'),

    usemin: require('./grunt-tasks/main/usemin'),

    watch: require('./grunt-tasks/main/watch'),

    folder_list : {
      default_options: {
        options : {
          files:  true,
          folders: true
        },
        files : [{
          src  : ['**/*.md'],
          dest : '_app/carto-js/_data/sidebar_guides.yml',
          cwd  : '_app/carto-js/guides/',
          },{
            src  : ['**/*.md'],
            dest : '_app/carto-js/_data/sidebar_support.yml',
            cwd  : '_app/carto-js/support/'
        }]
      }
    }

});

  grunt.registerTask('serve', 'start the server and preview your app', function (target) {
    if (target === 'dist') {
      return grunt.task.run(['build', 'browserSync:dist'])
    }

    grunt.task.run([
      'clean:dist',
      'copy:hangar',
      'copy:dist',
      'folder_list',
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

  grunt.registerTask('build', [
    'doc',
    'clean:dist',
    'copy:hangar',
    'copy:dist',
    'folder_list',
    'shell:production',
    'string-replace:dist',
    'useminPrepare',
    'concurrent:dist',
    'postcss',
    'concat',
    'cssmin',
    'uglify',
    'filerev',
    'usemin'
  ])

  grunt.registerTask('dev', [
    'serve:dev',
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

  /* This task clones cartojs repository and generates the json to be used in full-reference-api/reference/ from _data/autodoc */
  grunt.registerTask('doc', [
    'clean:doc',
    'shell:gitclone',
    'shell:gitcheckout',
    'shell:doc',
    'examples',
    'clean:postclone'
  ])

}
