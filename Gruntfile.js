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

      /* CartoColors */
      'cartocolors-postclone': require('./grunt-tasks/styling/cartocolors/clean-postclone'),

      /* CartoFrames */
      'cartoframes-preclone': require('./grunt-tasks/cartoframes/clean-preclone'),
      'cartoframes-postclone': require('./grunt-tasks/cartoframes/clean-postclone'),

      /* CARTO VL */
      'cartovl-preclone': require('./grunt-tasks/carto-vl/clean-preclone'),
      'cartovl-all-preclone': require('./grunt-tasks/carto-vl-all/clean-preclone'),
      'cartovl-postclone': require('./grunt-tasks/carto-vl/clean-postclone'),
      'cartovl-all-postclone': require('./grunt-tasks/carto-vl-all/clean-postclone'),

      /* Carto.js */
      'cartojs-doc': require('./grunt-tasks/carto-js/clean-doc'),
      'cartojs-postclone': require('./grunt-tasks/carto-js/clean-postclone'),
      'cartojsv3-doc': require('./grunt-tasks/carto-js/v3/clean-doc'),
      'cartojsv3-postclone': require('./grunt-tasks/carto-js/v3/clean-postclone'),

      /* CartoDB */
      'cartodb-postclone': require('./grunt-tasks/main/clean-cartodb-postclone'),

      /* Auth API */
      'authapi-preclone': require('./grunt-tasks/auth-api/clean-preclone'),

      /* Data Services */
      'dataservicesapi-preclone': require('./grunt-tasks/data-services-api/clean-preclone'),
      'dataservicesapi-postclone': require('./grunt-tasks/data-services-api/clean-postclone'),

      /* Data Observatory */
      'dataobservatory-preclone': require('./grunt-tasks/data-observatory/clean-preclone'),
      'dataobservatory-postclone': require('./grunt-tasks/data-observatory/clean-postclone'),

      /* Import API */
      'importapi-preclone': require('./grunt-tasks/import-api/clean-preclone'),

      /* Maps API */
      'mapsapi-preclone': require('./grunt-tasks/maps-api/clean-preclone'),
      'mapsapi-postclone': require('./grunt-tasks/maps-api/clean-postclone'),

      /* Mobile SDK */
      'mobilesdk-preclone': require('./grunt-tasks/mobile-sdk/clean-preclone'),
      'mobilesdk-postclone': require('./grunt-tasks/mobile-sdk/clean-postclone'),

      /* Onpremises */
      'onpremises-preclone': require('./grunt-tasks/on-premises/clean-preclone'),
      'onpremises-postclone': require('./grunt-tasks/on-premises/clean-postclone'),
      'onpremises-index': require('./grunt-tasks/on-premises/clean-index'),
      'onpremises-private-preclone': require('./grunt-tasks/on-premises-private/clean-preclone'),
      'onpremises-private-index': require('./grunt-tasks/on-premises-private/clean-index'),

      /* Python SDK */
      'pythonsdk-preclone': require('./grunt-tasks/python-sdk/clean-preclone'),
      'pythonsdk-postclone': require('./grunt-tasks/python-sdk/clean-postclone'),

      /* SQL API */
      'sqlapi-preclone': require('./grunt-tasks/sql-api/clean-preclone'),
      'sqlapi-postclone': require('./grunt-tasks/sql-api/clean-postclone'),

      /* Styling */
      'styling-clean': require('./grunt-tasks/styling/clean'),

      /* Torque.js */
      'torquejs-preclone': require('./grunt-tasks/torque-js/clean-preclone'),
      'torquejs-postclone': require('./grunt-tasks/torque-js/clean-postclone'),

      /* Turbocarto */
      'turbocarto-postclone': require('./grunt-tasks/styling/turbocarto/clean-postclone')
    },

    concat: {
      /* CartoColors */
      'cartocolors-concat': require('./grunt-tasks/styling/cartocolors/concat'),

      /* CartoCSS */
      'cartocss-concat': require('./grunt-tasks/styling/cartocss/concat'),

      /* Turbocarto */
      'turbocarto-concat': require('./grunt-tasks/styling/turbocarto/concat')
    },

    concurrent: require('./grunt-tasks/main/concurrent'),

    copy: {
      dist: require('./grunt-tasks/main/copy-dist'),

      hangar: require('./grunt-tasks/main/copy-hangar'),

      /* CartoCSS */
      'cartocss-copy': require('./grunt-tasks/styling/cartocss/copy'),

      /* CARTO VL */
      'cartovl-copy-examples': require('./grunt-tasks/carto-vl/copy-examples'),
      'cartovl-all-copy-examples': require('./grunt-tasks/carto-vl-all/copy-examples'),
      'cartovl-copy': require('./grunt-tasks/carto-vl/copy'),
      'cartovl-all-copy': require('./grunt-tasks/carto-vl-all/copy'),

      /* Carto.js */
      'cartojs-maps': require('./grunt-tasks/carto-js/copy-maps'),
      'cartojs-copy': require('./grunt-tasks/carto-js/copy'),
      'cartojsv3-copy': require('./grunt-tasks/carto-js/v3/copy'),

      /* CartoFrames */
      'cartoframes-copy': require('./grunt-tasks/cartoframes/copy'),

      /* Auth API */
      'authapi-copy': require('./grunt-tasks/auth-api/copy'),

      /* Data Observatory */
      'dataobservatory-copy': require('./grunt-tasks/data-observatory/copy'),

      /* Data Services */
      'dataservicesapi-copy': require('./grunt-tasks/data-services-api/copy'),

      /* Import API */
      'importapi-copy': require('./grunt-tasks/import-api/copy'),

      /* Maps API */
      'mapsapi-copy': require('./grunt-tasks/maps-api/copy'),

      /* Mobile SDK */
      'mobilesdk-copy': require('./grunt-tasks/mobile-sdk/copy'),

      /* Onpremises */
      'onpremises-copy': require('./grunt-tasks/on-premises/copy'),
      'onpremises-private-copy': require('./grunt-tasks/on-premises-private/copy'),

      /* Python SDK */
      'pythonsdk-copy': require('./grunt-tasks/python-sdk/copy'),

      /* SQL API */
      'sqlapi-copy': require('./grunt-tasks/sql-api/copy'),

      /* Torque.js */
      'torquejs-copy': require('./grunt-tasks/torque-js/copy'),
      'torquejs-copy-examples': require('./grunt-tasks/torque-js/copy-examples'),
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

      /* CartoColors */
      'cartocolors-gitclone': require('./grunt-tasks/styling/cartocolors/shell-gitclone'),
      
      /* CartoFrames */
      'cartoframes-gitclone': require('./grunt-tasks/cartoframes/shell-gitclone'),
      
      /* CARTO VL */
      'cartovl-gitclone': require('./grunt-tasks/carto-vl/shell-gitclone'),
      'cartovl-all-gitclone': require('./grunt-tasks/carto-vl-all/shell-gitclone'),
      'cartovl-doc': require('./grunt-tasks/carto-vl-all/shell-doc'),
      'cartovl-all-doc': require('./grunt-tasks/carto-vl/shell-doc'),

      /* Carto.js */
      'cartojs-gitclone': require('./grunt-tasks/carto-js/shell-gitclone'),
      'cartojs-gitcheckout': require('./grunt-tasks/carto-js/shell-gitcheckout'),
      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc'),
      'cartojsv3-gitclone': require('./grunt-tasks/carto-js/v3/shell-gitclone'),
      'cartojsv3-gitcheckout': require('./grunt-tasks/carto-js/v3/shell-gitcheckout'),
      'cartojsv3-doc': require('./grunt-tasks/carto-js/v3/shell-doc'),

      /* CartoDB */
      'cartodb-gitclone': require('./grunt-tasks/main/shell-cartodb-gitclone'),

      /* Data Observatory */
      'dataobservatory-gitclone': require('./grunt-tasks/data-observatory/shell-gitclone'),

      /* Data Services */
      'dataservicesapi-gitclone': require('./grunt-tasks/data-services-api/shell-gitclone'),

      /* Maps API */
      'mapsapi-gitclone': require('./grunt-tasks/maps-api/shell-gitclone'),

      /* Mobile SDK */
      'mobilesdk-gitclone': require('./grunt-tasks/mobile-sdk/shell-gitclone'),

      /* Onpremises */
      'onpremises-gitclone': require('./grunt-tasks/on-premises/shell-gitclone'),
      'onpremises-gitclone-dev': require('./grunt-tasks/on-premises/shell-gitclone-dev'),
      'onpremises-convertformat': require('./grunt-tasks/on-premises/shell-convertformat'),
      'onpremises-remove': require('./grunt-tasks/on-premises/shell-remove'),
      'onpremises-private-convertformat': require('./grunt-tasks/on-premises-private/shell-convertformat'),
      'onpremises-private-remove': require('./grunt-tasks/on-premises-private/shell-remove'),

      /* Python SDK */
      'pythonsdk-gitclone': require('./grunt-tasks/python-sdk/shell-gitclone'),

      /* SQL API */
      'sqlapi-gitclone': require('./grunt-tasks/sql-api/shell-gitclone'),

      /* Torque.js */
      'torquejs-gitclone': require('./grunt-tasks/torque-js/shell-gitclone'),

      /* Turbocarto */
      'turbocarto-gitclone': require('./grunt-tasks/styling/turbocarto/shell-gitclone'),
    },

    'string-replace': {
      /* CARTO VL */
      'cartovl-guides': require('./grunt-tasks/carto-vl/string-replace-guides'),
      'cartovl-all-guides': require('./grunt-tasks/carto-vl-all/string-replace-guides'),
      'cartovl-examples': require('./grunt-tasks/carto-vl/string-replace-examples'),
      'cartovl-all-examples': require('./grunt-tasks/carto-vl-all/string-replace-examples'),

      /* Carto.js */
      'cartojs-guides': require('./grunt-tasks/carto-js/string-replace-guides'),
      'cartojs-examples': require('./grunt-tasks/carto-js/string-replace-examples'),
      'cartojsv3-dist': require('./grunt-tasks/carto-js/v3/string-replace-dist'),
      'cartojsv3-examples': require('./grunt-tasks/carto-js/v3/string-replace-examples'),

      /* Onpremises */
      'onpremises-private-img': require('./grunt-tasks/on-premises-private/string-replace-img'),
      'onpremises-img': require('./grunt-tasks/on-premises/string-replace-img'),

      /* Torque.js */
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
    'copy:cartoframes-copy',
    'clean:cartoframes-postclone'
  ])

  /* CARTOVL TASK ROUTINE */
  grunt.registerTask('cartovldoc', [
    'clean:cartovl-preclone',
    'shell:cartovl-gitclone',
    'copy:cartovl-copy',
    'string-replace:cartovl-guides',
    'shell:cartovl-doc',
    'string-replace:cartovl-examples',
    'copy:cartovl-copy-examples',
    'clean:cartovl-postclone'
  ])

  grunt.registerTask('cartovlalldoc', [
    'clean:cartovl-all-preclone',
    'shell:cartovl-all-gitclone',
    'copy:cartovl-all-copy',
    'string-replace:cartovl-all-guides',
    'shell:cartovl-all-doc',
    'string-replace:cartovl-all-examples',
    'copy:cartovl-all-copy-examples',
    'clean:cartovl-all-postclone'
  ])

/* CARTOJS TASK ROUTINE */
  grunt.registerTask('cartojsdoc', [
    'clean:cartojs-doc',
    'shell:cartojs-gitclone',
    'shell:cartojs-doc',
    'copy:cartojs-copy',
    'string-replace:cartojs-guides',
    'string-replace:cartojs-examples',
    'copy:cartojs-maps',
    'clean:cartojs-postclone'
  ])

  /* CARTOJS V3 TASK ROUTINE */
  grunt.registerTask('cartojsv3doc', [
    'clean:cartojsv3-doc',
    'shell:cartojsv3-gitclone',
    'shell:cartojsv3-doc',
    'copy:cartojsv3-copy',
    'string-replace:cartojsv3-dist',
    'string-replace:cartojsv3-examples',
    'clean:cartojsv3-postclone'
  ])

  /* CARTOJS ALL VERSIONS */
  grunt.registerTask('cartojsallldoc', [
    'cartojsv3doc',
    'cartojsdoc',
  ]);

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
        'clean:onpremises-private-index',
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
        'clean:onpremises-private-index',
        'clean:onpremises-postclone'
      ])
    }
  })

/* PYTHON SDK TASK ROUTINE */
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
    'copy:cartocss-copy',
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
  'cartovlalldoc',
  'cartoframesdoc',
  'cartojsallldoc',
  'shell:cartodb-gitclone',
  'authapidoc',
  'dataservicesapidoc',
  'dataobservatorydoc',
  'importapidoc',
  'mapsapidoc',
  'mobilesdkdoc',
  'onpremisesdoc',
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
