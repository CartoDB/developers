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
      'cartocolors-postclone': require('./grunt-tasks/tools/cartocolors/clean-postclone'),

      'cartoframes-preclone': require('./grunt-tasks/carto-frames/clean-preclone'),
      'cartoframes-postclone': require('./grunt-tasks/carto-frames/clean-postclone'),

      'cartogl-preclone': require('./grunt-tasks/carto-gl/clean-preclone'),
      'cartogl-postclone': require('./grunt-tasks/carto-gl/clean-postclone'),

      'cartojs-doc': require('./grunt-tasks/carto-js/clean-doc'),
      'cartojs-postclone': require('./grunt-tasks/carto-js/clean-postclone'),
      'cartojs-examples': require('./grunt-tasks/carto-js/clean-examples'),

      'cartodb-postclone': require('./grunt-tasks/main/clean-cartodb-postclone'),

      'authapi-preclone': require('./grunt-tasks/auth-api/clean-preclone'),

      'dataservicesapi-preclone': require('./grunt-tasks/data-services-api/clean-preclone'),
      'dataservicesapi-postclone': require('./grunt-tasks/data-services-api/clean-postclone'),

      'dataobservatory-preclone': require('./grunt-tasks/data-observatory/clean-preclone'),
      'dataobservatory-postclone': require('./grunt-tasks/data-observatory/clean-postclone'),

      'importapi-preclone': require('./grunt-tasks/import-api/clean-preclone'),

      'mapsapi-preclone': require('./grunt-tasks/maps-api/clean-preclone'),
      'mapsapi-postclone': require('./grunt-tasks/maps-api/clean-postclone'),

      'pythonsdk-preclone': require('./grunt-tasks/python-sdk/clean-preclone'),
      'pythonsdk-postclone': require('./grunt-tasks/python-sdk/clean-postclone'),

      'sqlapi-preclone': require('./grunt-tasks/sql-api/clean-preclone'),
      'sqlapi-postclone': require('./grunt-tasks/sql-api/clean-postclone'),

      'tools-clean': require('./grunt-tasks/tools/clean'),

      'torquejs-preclone': require('./grunt-tasks/torque-js/clean-preclone'),
      'torquejs-postclone': require('./grunt-tasks/torque-js/clean-postclone'),

      'turbocarto-postclone': require('./grunt-tasks/tools/turbocarto/clean-postclone')
    },

    concat: {
      'cartocolors-concat': require('./grunt-tasks/tools/cartocolors/concat'),

      'cartocss-concat': require('./grunt-tasks/tools/cartocss/concat'),

      'turbocarto-concat': require('./grunt-tasks/tools/turbocarto/concat'),

      'cartogl-concat-wiki': require('./grunt-tasks/carto-gl/concat-wiki'),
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
      'cartogl-copy': require('./grunt-tasks/carto-gl/copy'),

      'cartojs-examples': require('./grunt-tasks/carto-js/copy-examples'),
      'cartojs-maps': require('./grunt-tasks/carto-js/copy-maps'),
      'cartojs-images': require('./grunt-tasks/carto-js/copy-images'),
      'cartojs-reference': require('./grunt-tasks/carto-js/copy-reference'),
      'cartojs-guides': require('./grunt-tasks/carto-js/copy-guides'),
      'cartojs-support': require('./grunt-tasks/carto-js/copy-support'),

      'authapi-copy': require('./grunt-tasks/auth-api/copy'),

      'dataobservatory-copy': require('./grunt-tasks/data-observatory/copy'),

      'dataservicesapi-copy': require('./grunt-tasks/data-services-api/copy'),

      'importapi-copy': require('./grunt-tasks/import-api/copy'),

      'mapsapi-copy': require('./grunt-tasks/maps-api/copy'),

      'sqlapi-copy': require('./grunt-tasks/sql-api/copy'),

      'torquejs-copy': require('./grunt-tasks/torque-js/copy')
    },

    filerev: require('./grunt-tasks/main/filerev'),

    'gh-pages': require('./grunt-tasks/main/gh-pages'),

    htmlmin: require('./grunt-tasks/main/htmlmin'),

    move: require('./grunt-tasks/python-sdk/move'),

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

      'cartocolors-gitclone': require('./grunt-tasks/tools/cartocolors/shell-gitclone'),

      'cartoframes-gitclone': require('./grunt-tasks/carto-frames/shell-gitclone'),
      'cartoframes-convertformat': require('./grunt-tasks/carto-frames/shell-convertformat'),

      'cartogl-gitclone': require('./grunt-tasks/carto-gl/shell-gitclone'),
      'cartogl-gitclone-wiki': require('./grunt-tasks/carto-gl/shell-gitclone-wiki'),
      'cartogl-doc': require('./grunt-tasks/carto-gl/shell-doc'),

      'cartojs-gitclone': require('./grunt-tasks/carto-js/shell-gitclone'),

      'cartojs-gitcheckout': require('./grunt-tasks/carto-js/shell-gitcheckout'),

      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc'),

      'cartodb-gitclone': require('./grunt-tasks/main/shell-cartodb-gitclone'),

      'dataobservatory-gitclone': require('./grunt-tasks/data-observatory/shell-gitclone'),

      'dataservicesapi-gitclone': require('./grunt-tasks/data-services-api/shell-gitclone'),

      'mapsapi-gitclone': require('./grunt-tasks/maps-api/shell-gitclone'),

      'pythonsdk-gitclone': require('./grunt-tasks/python-sdk/shell-gitclone'),
      'pythonsdk-convertformat': require('./grunt-tasks/python-sdk/shell-convertformat'),

      'sqlapi-gitclone': require('./grunt-tasks/sql-api/shell-gitclone'),

      'torquejs-gitclone': require('./grunt-tasks/torque-js/shell-gitclone'),

      'turbocarto-gitclone': require('./grunt-tasks/tools/turbocarto/shell-gitclone'),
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

    folder_list : require('./grunt-tasks/main/folder_list')

});
  /* CARTOFRAMES TASK ROUTINE */
  grunt.registerTask('cartoframesdoc', [
    'clean:cartogl-preclone',
    'shell:cartogl-gitclone',
    'shell:cartogl-gitclone-wiki',
    'copy:cartogl-copy',
    'concat:cartogl-concat-wiki',
    'shell:cartogl-doc',
    'clean:cartogl-postclone'
  ])

  /* CARTOGL TASK ROUTINE */
  grunt.registerTask('cartogldoc', [
    'clean:cartoframes-preclone',
    'shell:cartoframes-gitclone',
    'shell:cartoframes-convertformat',
    // 'move',
    'clean:cartoframes-postclone'
  ])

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

/* AUTHAPI TASK ROUTINE */
  grunt.registerTask('authapidoc', [
    'clean:authapi-preclone',
    'copy:authapi-copy'
  ])

/* DATA SERVICES API TASK ROUTINE */
  grunt.registerTask('dataservicesapidoc', [
    'clean:dataservicesapi-preclone',
    'shell:dataservicesapi-gitclone',
    'copy:dataservicesapi-copy',
    'clean:dataservicesapi-postclone'
  ])

/* DATA OBSERVATORY TASK ROUTINE */
  grunt.registerTask('dataobservatorydoc', [
    'clean:dataobservatory-preclone',
    'shell:dataobservatory-gitclone',
    'copy:dataobservatory-copy',
    'clean:dataobservatory-postclone'
  ])

/* IMPORT API TASK ROUTINE */
  grunt.registerTask('importapidoc', [
    'clean:importapi-preclone',
    'copy:importapi-copy'
  ])

/* MAPS API TASK ROUTINE */
  grunt.registerTask('mapsapidoc', [
    'clean:mapsapi-preclone',
    'shell:mapsapi-gitclone',
    'copy:mapsapi-copy',
    'clean:mapsapi-postclone'
  ])

/* PYTHON SDK TASK ROUTINE */
  grunt.registerTask('pythonsdkdoc', [
    'clean:pythonsdk-preclone',
    'shell:pythonsdk-gitclone',
    'shell:pythonsdk-convertformat',
    // 'move',
    'clean:pythonsdk-postclone'
  ])

/* SQL API TASK ROUTINE */
  grunt.registerTask('sqlapidoc', [
    'clean:sqlapi-preclone',
    'shell:sqlapi-gitclone',
    'copy:sqlapi-copy',
    'clean:sqlapi-postclone'
  ])

/* TOOLS TASK ROUTINE */
  grunt.registerTask('toolsdoc', [
    'clean:tools-clean',
    'concat:cartocss-concat',
    'shell:cartocolors-gitclone',
    'concat:cartocolors-concat',
    'clean:cartocolors-postclone',    
    'shell:turbocarto-gitclone',
    'concat:turbocarto-concat',
    'clean:turbocarto-postclone',
  ])

/* TORQUEJS TASK ROUTINE */
  grunt.registerTask('torquejsdoc', [
    'clean:torquejs-preclone',
    'shell:torquejs-gitclone',
    'copy:torquejs-copy',
    'clean:torquejs-postclone'
  ])

/* DOCUMENTATION IMPORT TASK ROUTINE */
 grunt.registerTask('doc', [
  // 'cartogldoc',
  'cartoframesdoc',
  'cartojsdoc',
  'shell:cartodb-gitclone',
  'authapidoc',
  'dataservicesapidoc',
  'dataobservatorydoc',
  'importapidoc',
  'mapsapidoc',
  'pythonsdkdoc',
  'sqlapidoc',
  'torquejsdoc',
  'toolsdoc',
  'clean:cartodb-postclone',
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
    'concat:generated',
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

  grunt.loadNpmTasks('grunt-move');
}

/* End of DOCUMENTATION MAIN ROUTINE */