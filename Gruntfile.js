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
            '<%= config.app %>/carto-js/_includes/examples/*',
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
      },
      images: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/docs/img',
          src: '**.*',
          dest: '<%= config.app %>/carto-js/img/'
        }]

      },
      reference: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/docs/reference',
          src: '**/*.md',
          dest: '<%= config.app %>/carto-js/_includes/reference/imported_content/'
        }]
      },
      guides: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/docs/guides',
          src: '**/*.md',
          dest: '<%= config.app %>/carto-js/_includes/guides/imported_content/'
        },{
          expand: true,
          cwd: 'cartodb.js/docs/guides',
          src: '**/*.html',
          dest: '<%= config.app %>/carto-js/guides/'
        }]
      },
      support: {
        files: [{
          expand: true,
          cwd: 'cartodb.js/docs/support',
          src: '**/*.md',
          dest: '<%= config.app %>/carto-js/_includes/support/imported_content/'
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

      development: {
        command: 'bundle exec jekyll build --incremental --limit 30'
      },

      production: {
        command: 'bundle exec jekyll build --config _config.yml,_config-prod.yml'
      },

      'cartojs-gitclone': require('./grunt-tasks/carto-js/shell-gitclone'),

      'cartojs-gitcheckout': require('./grunt-tasks/carto-js/shell-gitcheckout'),

      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc')

    },

    'string-replace': {
      dist: {
        files: [{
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
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
          }, {
            pattern: '%VERSION%',
            replacement: '<%= config["carto-js"].tag %>'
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
            replacement: '<script src="https://cartodb-libs.global.ssl.fastly.net/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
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
        cartojs: {

        
        files : [{
          src  : ['**/*.md'],
          dest : '_app/carto-js/_data/sidebar_guides.yml',
          cwd  : '_app/carto-js/_includes/guides/imported_content/',
          },{
            src  : ['**/*.md'],
            dest : '_app/carto-js/_data/sidebar_support.yml',
            cwd  : '_app/carto-js/_includes/support/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/carto-js/_data/sidebar_reference.yml',
            cwd  : '_app/carto-js/_includes/reference/imported_content/'
        }]


}

      }
    }

});



/* CARTOJS TASK ROUTINE */
  grunt.registerTask('cartojsbuild', [
    'cartojsdoc',
    'folder_list',
    ])

  grunt.registerTask('cartojsexamples', [
    'clean:examples',
    'copy:examples',
    'string-replace:examples',
    'copy:maps',
  ])

  grunt.registerTask('cartojsdoc', [
    'clean:doc',
    'shell:cartojs-gitclone',
    // 'shell:cartojs-gitcheckout',
    'shell:cartojs-doc',
    'cartojsexamples',
    'copy:reference',
    'copy:guides',
    'copy:support',
    'clean:postclone'
  ])

/* End of CAROTJS TASK ROUTINE */




/* DOCUMENTATION MAIN ROUTINE */
  grunt.registerTask('build', [
    'cartojsbuild',
    'clean:dist',
    'copy:hangar',
    'copy:dist',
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


  grunt.registerTask('dev', [
    'serve:dev',
  ])

  grunt.registerTask('ghpages', [
    'shell:npm',
    'build',
    'gh-pages'
    ])
}

/* End of DOCUMENTATION MAIN ROUTINE */