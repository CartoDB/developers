'use strict';
//testing deploy

module.exports = function (grunt) {
  require('time-grunt')(grunt);
  require('jit-grunt')(grunt, {
    useminPrepare: 'grunt-usemin'
  });

  var env = grunt.option('target') || 'development';
  grunt.loadNpmTasks('grunt-contrib-htmlmin');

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

      'web-sdk-preclone': require('./grunt-tasks/web-sdk/clean-preclone'),
      'web-sdk-postclone': require('./grunt-tasks/web-sdk/clean-postclone'),

      'deck-gl-preclone': require('./grunt-tasks/deck-gl/clean-preclone'),
      'deck-gl-postclone': require('./grunt-tasks/deck-gl/clean-postclone'),

      'gmaps-preclone': require('./grunt-tasks/gmaps/clean-preclone'),
      'gmaps-postclone': require('./grunt-tasks/gmaps/clean-postclone'),

      'amazon-location-preclone': require('./grunt-tasks/amazon-location/clean-preclone'),
      'amazon-location-postclone': require('./grunt-tasks/amazon-location/clean-postclone'),

      'mapbox-preclone': require('./grunt-tasks/mapbox/clean-preclone'),
      'mapbox-postclone': require('./grunt-tasks/mapbox/clean-postclone'),

      'cartojs-doc': require('./grunt-tasks/carto-js/clean-doc'),
      'cartojs-postclone': require('./grunt-tasks/carto-js/clean-postclone'),

      'cartojsv3-doc': require('./grunt-tasks/carto-js/v3/clean-doc'),
      'cartojsv3-postclone': require('./grunt-tasks/carto-js/v3/clean-postclone'),

      'cartodb-postclone': require('./grunt-tasks/main/clean-cartodb-postclone'),

      'authapi-preclone': require('./grunt-tasks/auth-api/clean-preclone'),

      'dataservicesapi-preclone': require('./grunt-tasks/data-services-api/clean-preclone'),
      'dataservicesapi-postclone': require('./grunt-tasks/data-services-api/clean-postclone'),

      'dataobservatory-preclone': require('./grunt-tasks/data-observatory/clean-preclone'),
      'dataobservatory-postclone': require('./grunt-tasks/data-observatory/clean-postclone'),

      'importapi-preclone': require('./grunt-tasks/import-api/clean-preclone'),

      'federatedtablesapi-preclone': require('./grunt-tasks/federated-tables-api/clean-preclone'),

      'mapsapi-preclone': require('./grunt-tasks/maps-api/clean-preclone'),
      'mapsapi-postclone': require('./grunt-tasks/maps-api/clean-postclone'),

      'airship-preclone': require('./grunt-tasks/airship/clean-preclone'),
      'airship-postclone': require('./grunt-tasks/airship/clean-postclone'),

      'mobilesdk-preclone': require('./grunt-tasks/mobile-sdk/clean-preclone'),
      'mobilesdk-postclone': require('./grunt-tasks/mobile-sdk/clean-postclone'),

      'onpremises-preclone': require('./grunt-tasks/on-premises/clean-preclone'),
      'onpremises-postclone': require('./grunt-tasks/on-premises/clean-postclone'),
      'onpremises-index': require('./grunt-tasks/on-premises/clean-index'),

      'onpremises-private-preclone': require('./grunt-tasks/on-premises-private/clean-preclone'),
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

      'turbocarto-concat': require('./grunt-tasks/styling/turbocarto/concat')
    },

    concurrent: require('./grunt-tasks/main/concurrent'),

    copy: {
      dist: require('./grunt-tasks/main/copy-dist'),

      hangar: require('./grunt-tasks/main/copy-hangar'),

      'cartocss-copy': require('./grunt-tasks/styling/cartocss/copy'),

      'cartovl-copy': require('./grunt-tasks/carto-vl/copy'),
      'cartovl-copy-examples': require('./grunt-tasks/carto-vl/copy-examples'),

      'web-sdk-copy': require('./grunt-tasks/web-sdk/copy'),
      'web-sdk-copy-examples': require('./grunt-tasks/web-sdk/copy-examples'),

      'deck-gl-copy': require('./grunt-tasks/deck-gl/copy'),
      'deck-gl-copy-examples': require('./grunt-tasks/deck-gl/copy-examples'),

      'gmaps-copy': require('./grunt-tasks/gmaps/copy'),
      'gmaps-copy-examples': require('./grunt-tasks/gmaps/copy-examples'),

      'amazon-location-copy': require('./grunt-tasks/amazon-location/copy'),
      'amazon-location-copy-examples': require('./grunt-tasks/amazon-location/copy-examples'),

      'mapbox-copy': require('./grunt-tasks/mapbox/copy'),
      'mapbox-copy-examples': require('./grunt-tasks/mapbox/copy-examples'),

      'cartojs-maps': require('./grunt-tasks/carto-js/copy-maps'),
      'cartojs-copy': require('./grunt-tasks/carto-js/copy'),

      'cartojsv3-copy': require('./grunt-tasks/carto-js/v3/copy'),

      'cartoframes-copy': require('./grunt-tasks/cartoframes/copy'),
      'cartoframes-copy-examples': require('./grunt-tasks/cartoframes/copy-examples'),

      'authapi-copy': require('./grunt-tasks/auth-api/copy'),

      'dataobservatory-copy': require('./grunt-tasks/data-observatory/copy'),

      'dataservicesapi-copy': require('./grunt-tasks/data-services-api/copy'),

      'importapi-copy': require('./grunt-tasks/import-api/copy'),

      'federatedtablesapi-copy': require('./grunt-tasks/federated-tables-api/copy'),

      'mapsapi-copy': require('./grunt-tasks/maps-api/copy'),

      'airship-copy': require('./grunt-tasks/airship/copy'),

      'mobilesdk-copy': require('./grunt-tasks/mobile-sdk/copy'),

      'onpremises-copy': require('./grunt-tasks/on-premises/copy'),
      'onpremises-private-copy': require('./grunt-tasks/on-premises-private/copy'),

      'pythonsdk-copy': require('./grunt-tasks/python-sdk/copy'),

      'sqlapi-copy': require('./grunt-tasks/sql-api/copy'),

      'torquejs-copy': require('./grunt-tasks/torque-js/copy'),
      'torquejs-copy-examples': require('./grunt-tasks/torque-js/copy-examples')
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
        command: 'bundle exec jekyll build --incremental --limit 30 --trace'
      },

      production: {
        command:
          'bundle exec jekyll build --config _config.yml, _config-prod.yml'
      },

      'cartocolors-gitclone': require('./grunt-tasks/styling/cartocolors/shell-gitclone'),

      'cartoframes-gitclone': require('./grunt-tasks/cartoframes/shell-gitclone'),
      'cartoframes-gitclone-docs-releases': require('./grunt-tasks/cartoframes/shell-gitclone-docs-releases'),
      'cartoframes-generate-doc': require('./grunt-tasks/cartoframes/shell-generate-doc'),
      'cartoframes-generate-examples': require('./grunt-tasks/cartoframes/shell-generate-examples'),
      'cartoframes-generate-guides': require('./grunt-tasks/cartoframes/shell-generate-guides'),
      'cartoframes-convertformat': require('./grunt-tasks/cartoframes/shell-convertformat'),

      'cartovl-gitclone': require('./grunt-tasks/carto-vl/shell-gitclone'),
      'cartovl-gitclone-releases': require('./grunt-tasks/carto-vl/shell-gitclone-releases'),
      'cartovl-doc': require('./grunt-tasks/carto-vl/shell-doc'),
      'cartovl-doc-releases': require('./grunt-tasks/carto-vl/shell-doc-releases'),

      'web-sdk-gitclone': require('./grunt-tasks/web-sdk/shell-gitclone'),
      'web-sdk-gitclone-releases': require('./grunt-tasks/web-sdk/shell-gitclone-releases'),
      'web-sdk-doc': require('./grunt-tasks/web-sdk/shell-doc'),
      'web-sdk-doc-releases': require('./grunt-tasks/web-sdk/shell-doc-releases'),

      'deck-gl-gitclone': require('./grunt-tasks/deck-gl/shell-gitclone'),
      'deck-gl-gitclone-releases': require('./grunt-tasks/deck-gl/shell-gitclone-releases'),
      'deck-gl-doc': require('./grunt-tasks/deck-gl/to-check/shell-doc'),
      'deck-gl-doc-releases': require('./grunt-tasks/deck-gl/to-check/shell-doc-releases'),

      'gmaps-gitclone': require('./grunt-tasks/gmaps/shell-gitclone'),

      'amazon-location-gitclone': require('./grunt-tasks/amazon-location/shell-gitclone'),

      'mapbox-gitclone': require('./grunt-tasks/mapbox/shell-gitclone'),

      'cartojs-gitclone': require('./grunt-tasks/carto-js/shell-gitclone'),
      'cartojs-gitcheckout': require('./grunt-tasks/carto-js/shell-gitcheckout'),
      'cartojs-doc': require('./grunt-tasks/carto-js/shell-doc'),

      'cartojsv3-gitclone': require('./grunt-tasks/carto-js/v3/shell-gitclone'),
      'cartojsv3-gitcheckout': require('./grunt-tasks/carto-js/v3/shell-gitcheckout'),
      'cartojsv3-doc': require('./grunt-tasks/carto-js/v3/shell-doc'),

      'cartodb-gitclone': require('./grunt-tasks/main/shell-cartodb-gitclone'),

      'dataobservatory-gitclone': require('./grunt-tasks/data-observatory/shell-gitclone'),

      'dataservicesapi-gitclone': require('./grunt-tasks/data-services-api/shell-gitclone'),

      'mapsapi-gitclone': require('./grunt-tasks/maps-api/shell-gitclone'),

      'airship-gitclone': require('./grunt-tasks/airship/shell-gitclone'),

      'mobilesdk-gitclone': require('./grunt-tasks/mobile-sdk/shell-gitclone'),

      'onpremises-gitclone': require('./grunt-tasks/on-premises/shell-gitclone'),
      'onpremises-gitclone-dev': require('./grunt-tasks/on-premises/shell-gitclone-dev'),
      'onpremises-convertformat': require('./grunt-tasks/on-premises/shell-convertformat'),
      'onpremises-remove': require('./grunt-tasks/on-premises/shell-remove'),

      'onpremises-private-convertformat': require('./grunt-tasks/on-premises-private/shell-convertformat'),
      'onpremises-private-remove': require('./grunt-tasks/on-premises-private/shell-remove'),

      'pythonsdk-gitclone': require('./grunt-tasks/python-sdk/shell-gitclone'),
      //     'pythonsdk-convertformat': require('./grunt-tasks/python-sdk/shell-convertformat'),

      'sqlapi-gitclone': require('./grunt-tasks/sql-api/shell-gitclone'),

      'torquejs-gitclone': require('./grunt-tasks/torque-js/shell-gitclone'),

      'turbocarto-gitclone': require('./grunt-tasks/styling/turbocarto/shell-gitclone')
    },

    'string-replace': {
      'cartovl-guides': require('./grunt-tasks/carto-vl/string-replace-guides'),
      'cartovl-examples': require('./grunt-tasks/carto-vl/string-replace-examples'),
      'cartovl-reference': require('./grunt-tasks/carto-vl/string-replace-reference'),
      'web-sdk-guides': require('./grunt-tasks/web-sdk/string-replace-guides'),
      'web-sdk-examples': require('./grunt-tasks/web-sdk/string-replace-examples'),
      'web-sdk-reference': require('./grunt-tasks/web-sdk/string-replace-reference'),

      'deck-gl-guides': require('./grunt-tasks/deck-gl/string-replace-guides'),
      'deck-gl-examples': require('./grunt-tasks/deck-gl/string-replace-examples'),
      'deck-gl-reference': require('./grunt-tasks/deck-gl/string-replace-reference'),

      'gmaps-examples': require('./grunt-tasks/gmaps/string-replace-examples'),

      'amazon-location-examples': require('./grunt-tasks/amazon-location/string-replace-examples'),

      'mapbox-examples': require('./grunt-tasks/mapbox/string-replace-examples'),

      'cartoframes-examples': require('./grunt-tasks/cartoframes/string-replace-examples'),
      'cartoframes-guides': require('./grunt-tasks/cartoframes/string-replace-guides'),
      'cartoframes-new-guides': require('./grunt-tasks/cartoframes/string-replace-new-guides'),

      'cartojs-guides': require('./grunt-tasks/carto-js/string-replace-guides'),
      'cartojs-examples': require('./grunt-tasks/carto-js/string-replace-examples'),
      'cartojs-reference': require('./grunt-tasks/carto-js/string-replace-reference'),

      'cartojsv3-dist': require('./grunt-tasks/carto-js/v3/string-replace-dist'),
      'cartojsv3-examples': require('./grunt-tasks/carto-js/v3/string-replace-examples'),

      'onpremises-private-img': require('./grunt-tasks/on-premises-private/string-replace-img'),
      'onpremises-img': require('./grunt-tasks/on-premises/string-replace-img'),

      'torquejs-examples': require('./grunt-tasks/torque-js/string-replace-examples'),

      'airship-reference': require('./grunt-tasks/airship/string-replace-reference'),
      'airship-guides': require('./grunt-tasks/airship/string-replace-guides'),
      'airship-examples': require('./grunt-tasks/airship/string-replace-examples'),

      'auth-api-reference': require('./grunt-tasks/auth-api/string-replace-reference'),
      'import-api-reference': require('./grunt-tasks/import-api/string-replace-reference'),
      'federated-tables-api-reference': require('./grunt-tasks/federated-tables-api/string-replace-reference'),
      'maps-api-reference': require('./grunt-tasks/maps-api/string-replace-reference'),
      'sql-api-reference': require('./grunt-tasks/sql-api/string-replace-reference')
    },

    useminPrepare: require('./grunt-tasks/main/useminPrepare'),

    usemin: require('./grunt-tasks/main/usemin'),

    watch: require('./grunt-tasks/main/watch'),

    folder_list: require('./grunt-tasks/main/folder_list')
  });

  grunt.registerTask(
    'cartoframes:xslt-transform',
    require('./grunt-tasks/cartoframes/xslt-transform')
  );
  grunt.registerTask(
    'cartoframes:xslt-pretransform',
    require('./grunt-tasks/cartoframes/xslt-pretransform')
  );

  /* CARTOFRAMES TASK ROUTINE */
  grunt.registerTask('cartoframesdoc', [
    'clean:cartoframes-preclone',
    'shell:cartoframes-gitclone',
    'shell:cartoframes-gitclone-docs-releases',
    'shell:cartoframes-generate-doc',
    'shell:cartoframes-convertformat',
    'shell:cartoframes-generate-examples',
    'string-replace:cartoframes-examples',
    'shell:cartoframes-generate-guides',
    'string-replace:cartoframes-guides',
    'string-replace:cartoframes-new-guides',
    'copy:cartoframes-copy',
    'copy:cartoframes-copy-examples',
    'clean:cartoframes-postclone'
  ]);

  /* CARTOGL TASK ROUTINE */
  grunt.registerTask('cartovldoc', [
    'clean:cartovl-preclone',
    'shell:cartovl-gitclone',
    'shell:cartovl-gitclone-releases',
    'copy:cartovl-copy',
    'shell:cartovl-doc',
    'shell:cartovl-doc-releases',
    'string-replace:cartovl-guides',
    'string-replace:cartovl-reference',
    'string-replace:cartovl-examples',
    'copy:cartovl-copy-examples',
    'clean:cartovl-postclone'
  ]);

  /* WEB-SDK TASK ROUTINE */
  grunt.registerTask('web-sdk-doc', [
    'clean:web-sdk-preclone',
    'shell:web-sdk-gitclone',
    'shell:web-sdk-gitclone-releases',
    'copy:web-sdk-copy',
    'string-replace:web-sdk-guides',
    'string-replace:web-sdk-examples',
    'copy:web-sdk-copy-examples',
    'clean:web-sdk-postclone'
  ]);

  /* DECK-GL TASK ROUTINE */
  grunt.registerTask('deck-gl-doc', [
    'clean:deck-gl-preclone',
    'shell:deck-gl-gitclone',
    'copy:deck-gl-copy',
    'string-replace:deck-gl-guides',
    'string-replace:deck-gl-examples',
    'copy:deck-gl-copy-examples',
    'clean:deck-gl-postclone'
  ]);

  /* GOOGLE-MAPS TASK ROUTINE */
  grunt.registerTask('gmaps-doc', [
    'clean:gmaps-preclone',
    'shell:gmaps-gitclone',
    'copy:gmaps-copy',
    'string-replace:gmaps-examples',
    'copy:gmaps-copy-examples',
    'clean:gmaps-postclone'
  ]);

  grunt.registerTask('amazon-location-doc', [
    'clean:amazon-location-preclone',
    'shell:amazon-location-gitclone',
    'copy:amazon-location-copy',
    'string-replace:amazon-location-examples',
    'copy:amazon-location-copy-examples',
    'clean:amazon-location-postclone'
  ]);

  /* MAPBOX TASK ROUTINE */
  grunt.registerTask('mapbox-doc', [
    'clean:mapbox-preclone',
    'shell:mapbox-gitclone',
    'copy:mapbox-copy',
    'string-replace:mapbox-examples',
    'copy:mapbox-copy-examples',
    'clean:mapbox-postclone'
  ]);

  /* CARTOJS TASK ROUTINE */
  grunt.registerTask('cartojsdoc', [
    'clean:cartojs-doc',
    'shell:cartojs-gitclone',
    'shell:cartojs-doc',
    'copy:cartojs-copy',
    'string-replace:cartojs-guides',
    'string-replace:cartojs-reference',
    'string-replace:cartojs-examples',
    'copy:cartojs-maps',
    'clean:cartojs-postclone'
  ]);

  /* CARTOJS V3 TASK ROUTINE */
  grunt.registerTask('cartojsv3doc', [
    'clean:cartojsv3-doc',
    'shell:cartojsv3-gitclone',
    'shell:cartojsv3-doc',
    'copy:cartojsv3-copy',
    'string-replace:cartojsv3-dist',
    'string-replace:cartojsv3-examples',
    'clean:cartojsv3-postclone'
  ]);

  /* CARTOJS ALL VERSIONS */
  grunt.registerTask('cartojsallldoc', ['cartojsv3doc', 'cartojsdoc']);

  /* AUTHAPI TASK ROUTINE */
  grunt.registerTask('authapidoc', [
    'clean:authapi-preclone',
    'string-replace:auth-api-reference',
    'copy:authapi-copy'
  ]);

  /* DATA SERVICES API TASK ROUTINE */
  grunt.registerTask('dataservicesapidoc', [
    'clean:dataservicesapi-preclone',
    'shell:dataservicesapi-gitclone',
    'copy:dataservicesapi-copy',
    'clean:dataservicesapi-postclone'
  ]);

  /* DATA OBSERVATORY TASK ROUTINE */
  grunt.registerTask('dataobservatorydoc', [
    'clean:dataobservatory-preclone',
    'shell:dataobservatory-gitclone',
    'copy:dataobservatory-copy',
    'clean:dataobservatory-postclone'
  ]);

  /* IMPORT API TASK ROUTINE */
  grunt.registerTask('importapidoc', [
    'clean:importapi-preclone',
    'string-replace:import-api-reference',
    'copy:importapi-copy'
  ]);

  /* FEDERATED TABLES API TASK ROUTINE */
  grunt.registerTask('federatedtablesapidoc', [
    'clean:federatedtablesapi-preclone',
    'string-replace:federated-tables-api-reference',
    'copy:federatedtablesapi-copy'
  ]);

  /* MAPS API TASK ROUTINE */
  grunt.registerTask('mapsapidoc', [
    'clean:mapsapi-preclone',
    'shell:mapsapi-gitclone',
    'string-replace:maps-api-reference',
    'copy:mapsapi-copy',
    'clean:mapsapi-postclone'
  ]);

  /* AIRSHIP TASK ROUTINE */
  grunt.registerTask('airshipdoc', [
    'clean:airship-preclone',
    'shell:airship-gitclone',
    'copy:airship-copy',
    'string-replace:airship-reference',
    'string-replace:airship-guides',
    'string-replace:airship-examples',
    'clean:airship-postclone'
  ]);

  /* MOBILE SDK TASK ROUTINE */
  grunt.registerTask('mobilesdkdoc', [
    'clean:mobilesdk-preclone',
    'shell:mobilesdk-gitclone',
    'copy:mobilesdk-copy',
    'clean:mobilesdk-postclone'
  ]);

  /* ONPREMISES TASK ROUTINE */
  grunt.registerTask('onpremisesdoc', function (target) {
    if (env == 'development') {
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
      ]);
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
      ]);
    }
  });

  /* PYTHON SDK TASK ROUTINE */
  grunt.registerTask('pythonsdkdoc', [
    'clean:pythonsdk-preclone',
    'shell:pythonsdk-gitclone',
    'copy:pythonsdk-copy',
    'clean:pythonsdk-postclone'
  ]);

  /* SQL API TASK ROUTINE */
  grunt.registerTask('sqlapidoc', [
    'clean:sqlapi-preclone',
    'shell:sqlapi-gitclone',
    'string-replace:sql-api-reference',
    'copy:sqlapi-copy',
    'clean:sqlapi-postclone'
  ]);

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
    'clean:turbocarto-postclone'
  ]);

  /* TORQUEJS TASK ROUTINE */
  grunt.registerTask('torquejsdoc', [
    'clean:torquejs-preclone',
    'shell:torquejs-gitclone',
    'copy:torquejs-copy',
    'string-replace:torquejs-examples',
    'copy:torquejs-copy-examples',
    'clean:torquejs-postclone'
  ]);

  /* DOCUMENTATION IMPORT TASK ROUTINE */
  grunt.registerTask('doc', [
    'cartovldoc',
    'web-sdk-doc',
    'deck-gl-doc',
    'gmaps-doc',
    'amazon-location-doc',
    'mapbox-doc',
    'cartoframesdoc',
    'cartojsallldoc',
    'shell:cartodb-gitclone',
    'authapidoc',
    'dataservicesapidoc',
    'dataobservatorydoc',
    'importapidoc',
    'federatedtablesapidoc',
    'mapsapidoc',
    'airshipdoc',
    'mobilesdkdoc',
    'pythonsdkdoc',
    'sqlapidoc',
    'torquejsdoc',
    'stylingdoc',
    'onpremisesdoc',
    'clean:cartodb-postclone',
    'folder_list'
  ]);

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
    'usemin',
    'htmlmin'
  ]);

  grunt.registerTask(
    'serve',
    'start the server and preview your app',
    function (target) {
      if (target === 'dist') {
        return grunt.task.run(['build', 'browserSync:dist']);
      }

      grunt.task.run([
        'clean:dist',
        'copy:hangar',
        'copy:dist',
        'folder_list',
        'shell:development',
        'concurrent:server',
        'postcss'
      ]);

      if (target !== 'dev') {
        grunt.task.run(['browserSync:livereload', 'watch']);
      }
    }
  );

  grunt.registerTask('server', function (target) {
    grunt.log.warn(
      'The `server` task has been deprecated. Use `grunt serve` to start a server.'
    );
    grunt.task.run([target ? 'serve:' + target : 'serve']);
  });

  grunt.registerTask('dev', ['serve:dev']);

  grunt.registerTask('ghpages', ['shell:npm', 'build', 'gh-pages']);

  grunt.loadNpmTasks('grunt-move');
};

/* End of DOCUMENTATION MAIN ROUTINE */
