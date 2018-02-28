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
      'cartojs-doc': require('./grunt-tasks/carto-js/clean-doc'),
      'cartojs-postclone': require('./grunt-tasks/carto-js/clean-postclone'),
      'cartojs-examples': require('./grunt-tasks/carto-js/clean-examples'),

      'authapi-preclone': require('./grunt-tasks/auth-api/clean-preclone'),
      'authapi-postclone': require('./grunt-tasks/auth-api/clean-postclone'),

      'dataobservatory-preclone': require('./grunt-tasks/data-observatory/clean-preclone'),
      'dataobservatory-postclone': require('./grunt-tasks/data-observatory/clean-postclone'),


      'torquejs-preclone': require('./grunt-tasks/torque-js/clean-preclone'),
      'torquejs-postclone': require('./grunt-tasks/torque-js/clean-postclone'),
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
        },{
          expand: true,
          cwd: 'node_modules/hangar-alpha/src/templates',
          src: '**/*.html',
          dest: '<%= config.app %>/_includes/hangaralpha'
        }]
      },
      'cartojs-examples': require('./grunt-tasks/carto-js/copy-examples'),
      'cartojs-maps': require('./grunt-tasks/carto-js/copy-maps'),
      'cartojs-images': require('./grunt-tasks/carto-js/copy-images'),
      'cartojs-reference': require('./grunt-tasks/carto-js/copy-reference'),
      'cartojs-guides': require('./grunt-tasks/carto-js/copy-guides'),
      'cartojs-support': require('./grunt-tasks/carto-js/copy-support'),

      // 'authapi-guides': require('./grunt-tasks/auth-api/copy-guides'),
      // 'authapi-support': require('./grunt-tasks/auth-api/copy-support'),
      // 'authapi-reference': require('./grunt-tasks/auth-api/copy-reference'),
      'authapi-copy': require('./grunt-tasks/auth-api/copy'),

      // 'dataobservatory-guides': require('./grunt-tasks/data-observatory/copy-guides'),
      // 'dataobservatory-support': require('./grunt-tasks/data-observatory/copy-support'),
      // 'dataobservatory-reference': require('./grunt-tasks/data-observatory/copy-reference'),
      'dataobservatory-copy': require('./grunt-tasks/data-observatory/copy'),

      'torquejs-copy': require('./grunt-tasks/torque-js/copy')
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

      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc'),

      'authapi-gitclone': require('./grunt-tasks/auth-api/shell-gitclone'),

      'dataobservatory-gitclone': require('./grunt-tasks/data-observatory/shell-gitclone'),

      'torquejs-gitclone': require('./grunt-tasks/torque-js/shell-gitclone'),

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
        },{
          src  : ['**/*.md'],
          dest : '_app/fundamentals/_data/sidebar.yml',
          cwd  : '_app/fundamentals/_includes/imported_content/'
        },{
          src  : ['**/*.md'],
          dest : '_app/auth-api/_data/sidebar_guides.yml',
          cwd  : '_app/auth-api/_includes/guides/imported_content/',
        },{
            src  : ['**/*.md'],
            dest : '_app/auth-api/_data/sidebar_support.yml',
            cwd  : '_app/auth-api/_includes/support/imported_content/'
        },{
          src  : ['**/*.md'],
          dest : '_app/data-observatory/_data/sidebar_guides.yml',
          cwd  : '_app/data-observatory/_includes/guides/imported_content/',
        },{
            src  : ['**/*.md'],
            dest : '_app/data-observatory/_data/sidebar_support.yml',
            cwd  : '_app/data-observatory/_includes/support/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/data-observatory/_data/sidebar_reference.yml',
            cwd  : '_app/data-observatory/_includes/reference/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/torque-js/_data/sidebar_guides.yml',
            cwd  : '_app/torque-js/_includes/guides/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/torque-js/_data/sidebar_reference.yml',
            cwd  : '_app/torque-js/_includes/reference/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/torque-js/_data/sidebar_support.yml',
            cwd  : '_app/torque-js/_includes/support/imported_content/'
        },{
            src  : ['**/*.md'],
            dest : '_app/tools/_data/sidebar.yml',
            cwd  : '_app/tools/_includes/imported_content/'
        }]
      }
    }

});



/* CARTOJS TASK ROUTINE */
  grunt.registerTask('cartojsexamples', [
    'clean:cartojs-examples',
    'copy:cartojs-examples',
    'string-replace:examples',
    'copy:cartojs-maps',
  ])

  grunt.registerTask('cartojsdoc', [
    'clean:cartojs-doc',
    'shell:cartojs-gitclone',
    // 'shell:cartojs-gitcheckout',
    'shell:cartojs-doc',
    'cartojsexamples',
    'copy:cartojs-reference',
    'copy:cartojs-guides',
    'copy:cartojs-support',
    'clean:cartojs-postclone'
  ])

/* End of CAROTJS TASK ROUTINE */

/* AUTHAPI TASK ROUTINE */

  grunt.registerTask('authapidoc', [
    'clean:authapi-preclone',
    'shell:authapi-gitclone',
    'copy:authapi-copy',
    'clean:authapi-postclone',
  ])
/* End of AUTHAPI TASK ROUTINE */

/* DATA OBSERVATORY TASK ROUTINE */
  grunt.registerTask('dataobservatorydoc', [
    'clean:dataobservatory-preclone',
    'shell:dataobservatory-gitclone',
    'copy:dataobservatory-copy',
    'clean:dataobservatory-postclone'
  ])
/* End of DATA OBSERVATORY TASK ROUTINE */

/* TORQUEJS TASK ROUTINE */
  grunt.registerTask('torquejsdoc', [
    'clean:torquejs-preclone',
    'shell:torquejs-gitclone',
    'copy:torquejs-copy',
    'clean:torquejs-postclone'
  ])
/* End of TORQUEJS TASK ROUTINE */


 grunt.registerTask('doc', [
  'cartojsdoc',
  'authapidoc',
  'dataobservatorydoc',
  'torquejsdoc',
  'folder_list',
  ])


/* DOCUMENTATION MAIN ROUTINE */
  grunt.registerTask('build', [
    'doc',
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