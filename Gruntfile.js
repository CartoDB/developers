'use strict'
//testing deploy

module.exports = function (grunt) {
  require('time-grunt')(grunt)
  require('jit-grunt')(grunt, {
    useminPrepare: 'grunt-usemin'
  })

  var env = grunt.option('target') || 'development';
  
  grunt.initConfig({

    /* General config */
    config: require('./grunt-tasks/config'),
    
    /* Tasks - Alphabetical order */
    babel: require('./grunt-tasks/main/babel'),

    browserSync: require('./grunt-tasks/main/browserSync'),

    clean: {

      dist: require('./grunt-tasks/main/clean-dist'),

      'cartocolors-postclone': require('./grunt-tasks/styling/cartocolors/clean-postclone'),

      'cartoframes-preclone': require('./grunt-tasks/cartoframes/clean-preclone'),
      'cartoframes-postclone': require('./grunt-tasks/cartoframes/clean-postclone'),

      'cartovl-preclone': require('./grunt-tasks/carto-vl/clean-preclone'),
      'cartovl-postclone': require('./grunt-tasks/carto-vl/clean-postclone'),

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

      'mobilesdk-preclone': require('./grunt-tasks/mobile-sdk/clean-preclone'),
      'mobilesdk-postclone': require('./grunt-tasks/mobile-sdk/clean-postclone'),

      'onpremises-preclone': require('./grunt-tasks/on-premises/clean-preclone'),
      'onpremises-postclone': require('./grunt-tasks/on-premises/clean-postclone'),
      'onpremises-index': require('./grunt-tasks/on-premises/clean-index'),

      'onpremises-private-preclone': require('./grunt-tasks/on-premises-private/clean-preclone'),
      'onpremises-private-postclone': require('./grunt-tasks/on-premises-private/clean-postclone'),
      'onpremises-private-index': require('./grunt-tasks/on-premises-private/clean-index'),

      'pythonsdk-preclone': require('./grunt-tasks/python-sdk/clean-preclone'),
      'pythonsdk-postclone': require('./grunt-tasks/python-sdk/clean-postclone'),

      'sqlapi-preclone': require('./grunt-tasks/sql-api/clean-preclone'),
      'sqlapi-postclone': require('./grunt-tasks/sql-api/clean-postclone'),

      'styling-clean': require('./grunt-tasks/styling/clean'),

      'torquejs-preclone': require('./grunt-tasks/torque-js/clean-preclone'),
      'torquejs-postclone': require('./grunt-tasks/torque-js/clean-postclone'),

      'turbocarto-postclone': require('./grunt-tasks/styling/turbocarto/clean-postclone')
    },

    concat: {
      'cartocolors-concat': require('./grunt-tasks/styling/cartocolors/concat'),

      'cartocss-concat': require('./grunt-tasks/styling/cartocss/concat'),

      'turbocarto-concat': require('./grunt-tasks/styling/turbocarto/concat'),

      'cartovl-concat-wiki': require('./grunt-tasks/carto-vl/concat-wiki'),
    },

    concurrent: require('./grunt-tasks/main/concurrent'),

    copy: {
      dist: require('./grunt-tasks/main/copy-dist'),

      hangar: require('./grunt-tasks/main/copy-hangar'),

      'cartovl-copy': require('./grunt-tasks/carto-vl/copy'),
      'cartovl-copy-examples': require('./grunt-tasks/carto-vl/copy-examples'),

      'cartojs-examples': require('./grunt-tasks/carto-js/copy-examples'),
      'cartojs-maps': require('./grunt-tasks/carto-js/copy-maps'),
      'cartojs-images': require('./grunt-tasks/carto-js/copy-images'),
      'cartojs-reference': require('./grunt-tasks/carto-js/copy-reference'),
      'cartojs-guides': require('./grunt-tasks/carto-js/copy-guides'),
      'cartojs-support': require('./grunt-tasks/carto-js/copy-support'),

      'cartoframes-copy': require('./grunt-tasks/cartoframes/copy'),

      'authapi-copy': require('./grunt-tasks/auth-api/copy'),

      'dataobservatory-copy': require('./grunt-tasks/data-observatory/copy'),

      'dataservicesapi-copy': require('./grunt-tasks/data-services-api/copy'),

      'importapi-copy': require('./grunt-tasks/import-api/copy'),

      'mapsapi-copy': require('./grunt-tasks/maps-api/copy'),

      'mobilesdk-copy': require('./grunt-tasks/mobile-sdk/copy'),

      'onpremises-copy': require('./grunt-tasks/on-premises/copy'),     
      'onpremises-private-copy': require('./grunt-tasks/on-premises-private/copy'),

      'pythonsdk-copy': require('./grunt-tasks/python-sdk/copy'),

      'sqlapi-copy': require('./grunt-tasks/sql-api/copy'),

      'torquejs-copy': require('./grunt-tasks/torque-js/copy'),
      'torquejs-copy-examples': require('./grunt-tasks/torque-js/copy-examples'),
    },

    filerev: require('./grunt-tasks/main/filerev'),

    'gh-pages': require('./grunt-tasks/main/gh-pages'),

    htmlmin: require('./grunt-tasks/main/htmlmin'),

//    move: require('./grunt-tasks/python-sdk/move'),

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

      'cartocolors-gitclone': require('./grunt-tasks/styling/cartocolors/shell-gitclone'),

      'cartoframes-gitclone': require('./grunt-tasks/cartoframes/shell-gitclone'),
      //'cartoframes-convertformat': require('./grunt-tasks/cartoframes/shell-convertformat'),

      'cartovl-gitclone': require('./grunt-tasks/carto-vl/shell-gitclone'),
      'cartovl-gitclone-wiki': require('./grunt-tasks/carto-vl/shell-gitclone-wiki'),
      'cartovl-doc': require('./grunt-tasks/carto-vl/shell-doc'),

      'cartojs-gitclone': require('./grunt-tasks/carto-js/shell-gitclone'),

      'cartojs-gitcheckout': require('./grunt-tasks/carto-js/shell-gitcheckout'),

      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc'),

      'cartodb-gitclone': require('./grunt-tasks/main/shell-cartodb-gitclone'),

      'dataobservatory-gitclone': require('./grunt-tasks/data-observatory/shell-gitclone'),

      'dataservicesapi-gitclone': require('./grunt-tasks/data-services-api/shell-gitclone'),

      'mapsapi-gitclone': require('./grunt-tasks/maps-api/shell-gitclone'),

      'mobilesdk-gitclone': require('./grunt-tasks/mobile-sdk/shell-gitclone'),

      'onpremises-gitclone': require('./grunt-tasks/on-premises/shell-gitclone'),
      'onpremises-gitclone-dev': require('./grunt-tasks/on-premises/shell-gitclone-dev'),
      'onpremises-convertformat': require('./grunt-tasks/on-premises/shell-convertformat'),
      'onpremises-remove': require('./grunt-tasks/on-premises/shell-remove'),

      'onpremises-private-gitclone': require('./grunt-tasks/on-premises-private/shell-gitclone'),
      'onpremises-private-gitclone-dev': require('./grunt-tasks/on-premises-private/shell-gitclone-dev'),
      'onpremises-private-convertformat': require('./grunt-tasks/on-premises-private/shell-convertformat'),
      'onpremises-private-remove': require('./grunt-tasks/on-premises-private/shell-remove'),


      'pythonsdk-gitclone': require('./grunt-tasks/python-sdk/shell-gitclone'),
 //     'pythonsdk-convertformat': require('./grunt-tasks/python-sdk/shell-convertformat'),

      'sqlapi-gitclone': require('./grunt-tasks/sql-api/shell-gitclone'),

      'torquejs-gitclone': require('./grunt-tasks/torque-js/shell-gitclone'),

      'turbocarto-gitclone': require('./grunt-tasks/styling/turbocarto/shell-gitclone'),
    },

    'string-replace': {
      'cartovl-examples': require('./grunt-tasks/carto-vl/string-replace-examples'),

      'cartojs-dist': require('./grunt-tasks/carto-js/string-replace-dist'),
      'cartojs-examples': require('./grunt-tasks/carto-js/string-replace-examples'),

      'onpremises-private-img': require('./grunt-tasks/on-premises-private/string-replace-img'),
      'onpremises-img': require('./grunt-tasks/on-premises/string-replace-img'),

      'torquejs-examples': require('./grunt-tasks/torque-js/string-replace-examples'),
    },

    useminPrepare: require('./grunt-tasks/main/useminPrepare'),

    usemin: require('./grunt-tasks/main/usemin'),

    watch: require('./grunt-tasks/main/watch'),

    folder_list : require('./grunt-tasks/main/folder_list')

});
  /* CARTOFRAMES TASK ROUTINE */
  grunt.registerTask('cartoframesdoc', [
    'clean:cartoframes-preclone',
    'shell:cartoframes-gitclone',
    //'shell:cartoframes-convertformat',
    'copy:cartoframes-copy',
    // 'move',
    'clean:cartoframes-postclone'
    // 'shell:cartojs-gitcheckout',
  ])

  /* CARTOGL TASK ROUTINE */
  grunt.registerTask('cartovldoc', [
    'clean:cartovl-preclone',
    'shell:cartovl-gitclone',
    // 'shell:cartovl-gitclone-wiki',
    'copy:cartovl-copy',
    // 'concat:cartovl-concat-wiki',
    'shell:cartovl-doc',
    'string-replace:cartovl-examples',
    'copy:cartovl-copy-examples',
    'clean:cartovl-postclone'
  ])

/* CARTOJS TASK ROUTINE */
  grunt.registerTask('cartojsexamples', [
    'clean:cartojs-examples',
    'copy:cartojs-examples',
    'string-replace:cartojs-examples',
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
    'copy:cartojs-images',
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

/* MOBILE SDK TASK ROUTINE */
  grunt.registerTask('mobilesdkdoc', [
    'clean:mobilesdk-preclone',
    'shell:mobilesdk-gitclone',
    'copy:mobilesdk-copy',
    'clean:mobilesdk-postclone'
  ])

/* ONPREMISES TASK ROUTINE */
  grunt.registerTask('onpremisesdoc', function (target) {
    if (env =='development') {
      grunt.task.run([
        'clean:onpremises-preclone',
        'clean:onpremises-private-preclone',
        'shell:onpremises-gitclone-dev',
        'shell:onpremises-convertformat',
        'shell:onpremises-remove',
        'copy:onpremises-copy',
        'string-replace:onpremises-img',
        'copy:onpremises-private-copy',
        'shell:onpremises-private-convertformat',
        'shell:onpremises-private-remove',
        'string-replace:onpremises-private-img',
        'clean:onpremises-index',
        'clean:onpremises-postclone'
      ])
    } else {
      grunt.task.run([
        'clean:onpremises-preclone',
        'clean:onpremises-private-preclone',
        'shell:onpremises-gitclone',
        'shell:onpremises-convertformat',
        'shell:onpremises-remove',
        'copy:onpremises-copy',
        'string-replace:onpremises-img',
        'copy:onpremises-private-copy',
        'shell:onpremises-private-convertformat',
        'shell:onpremises-private-remove',
        'string-replace:onpremises-private-img',
        'clean:onpremises-index',
        'clean:onpremises-postclone'
      ])
    }
  })

// /* ONPREMISEs PRIVATE TASK ROUTINE */
//   grunt.registerTask('onpremisesprivatedoc', function (target) {
//     if (env =='development') {
//       grunt.task.run([
//         'clean:onpremises-private-preclone',
//         'shell:onpremises-private-gitclone-dev',
//         'shell:onpremises-private-convertformat',
//         'shell:onpremises-private-remove',
//         'string-replace:onpremises-private-img',
//         'clean:onpremises-private-index',
//         'clean:onpremises-private-postclone'
//       ])
//     } else {
//       grunt.task.run([
//         'clean:onpremises-private-preclone',
//         'shell:onpremises-private-gitclone',
//         'shell:onpremises-private-convertformat',
//         'shell:onpremises-private-remove',
//         'string-replace:onpremises-private-img',
//         'clean:onpremises-private-index',
//         'clean:onpremises-private-postclone'
//       ])
//     }
//   })
/* PYTHON SDK TASK ROUTINE */
  // grunt.registerTask('pythonsdkdoc', [
  //   'clean:pythonsdk-preclone',
  //   'shell:pythonsdk-gitclone',
  //   'shell:pythonsdk-convertformat',
  //   // 'move',
  //   'clean:pythonsdk-postclone'
  // ])

  grunt.registerTask('pythonsdkdoc', [
    'clean:pythonsdk-preclone',
    'shell:pythonsdk-gitclone',
    'copy:pythonsdk-copy',
    'clean:pythonsdk-postclone'
  ])

/* SQL API TASK ROUTINE */
  grunt.registerTask('sqlapidoc', [
    'clean:sqlapi-preclone',
    'shell:sqlapi-gitclone',
    'copy:sqlapi-copy',
    'clean:sqlapi-postclone'
  ])

/* STYLING TASK ROUTINE */
  grunt.registerTask('stylingdoc', [
    'clean:styling-clean',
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
    'string-replace:torquejs-examples',
    'copy:torquejs-copy-examples',
    'clean:torquejs-postclone'
  ])


/* DOCUMENTATION IMPORT TASK ROUTINE */
 grunt.registerTask('doc', [
  'cartovldoc',
  'cartoframesdoc',
  'cartojsdoc',
  'shell:cartodb-gitclone',
  'authapidoc',
  'dataservicesapidoc',
  'dataobservatorydoc',
  'importapidoc',
  'mapsapidoc',
  'mobilesdkdoc',
  'onpremisesdoc',
  // 'onpremisesprivatedoc',
  'pythonsdkdoc',
  'sqlapidoc',
  'torquejsdoc',
  'stylingdoc',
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
    'string-replace:cartojs-dist',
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
      'folder_list',
      'shell:development',
      'string-replace:cartojs-dist',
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
