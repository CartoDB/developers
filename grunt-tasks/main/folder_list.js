var config = require('../config');

var files = [{
  src: ['**/*.md'],
  dest: '_app/carto-js/_data/sidebar_guides.yml',
  cwd: '_app/carto-js/_includes/guides/imported_content/',
}, {
  src: ['**/*.md'],
  dest: '_app/carto-js/_data/sidebar_support.yml',
  cwd: '_app/carto-js/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/carto-js/_data/sidebar_reference.yml',
  cwd: '_app/carto-js/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/fundamentals/_data/sidebar.yml',
  cwd: '_app/fundamentals/_includes/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/auth-api/_data/sidebar_guides.yml',
  cwd: '_app/auth-api/_includes/guides/imported_content/',
}, {
  src: ['**/*.md'],
  dest: '_app/auth-api/_data/sidebar_support.yml',
  cwd: '_app/auth-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/data-observatory/_data/sidebar_guides.yml',
  cwd: '_app/data-observatory/_includes/guides/imported_content/',
}, {
  src: ['**/*.md'],
  dest: '_app/data-observatory/_data/sidebar_support.yml',
  cwd: '_app/data-observatory/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/data-observatory/_data/sidebar_reference.yml',
  cwd: '_app/data-observatory/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/torque-js/_data/sidebar_guides.yml',
  cwd: '_app/torque-js/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/torque-js/_data/sidebar_reference.yml',
  cwd: '_app/torque-js/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/torque-js/_data/sidebar_support.yml',
  cwd: '_app/torque-js/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/styling/_data/sidebar.yml',
  cwd: '_app/styling/_includes/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/data-services-api/_data/sidebar_guides.yml',
  cwd: '_app/data-services-api/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/data-services-api/_data/sidebar_reference.yml',
  cwd: '_app/data-services-api/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/data-services-api/_data/sidebar_support.yml',
  cwd: '_app/data-services-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/maps-api/_data/sidebar_guides.yml',
  cwd: '_app/maps-api/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/maps-api/_data/sidebar_reference.yml',
  cwd: '_app/maps-api/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/maps-api/_data/sidebar_support.yml',
  cwd: '_app/maps-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/sql-api/_data/sidebar_guides.yml',
  cwd: '_app/sql-api/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/sql-api/_data/sidebar_support.yml',
  cwd: '_app/sql-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/python-sdk/_data/sidebar_guides.yml',
  cwd: '_app/python-sdk/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/python-sdk/_data/sidebar_support.yml',
  cwd: '_app/python-sdk/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/python-sdk/_data/sidebar_reference.yml',
  cwd: '_app/python-sdk/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/import-api/_data/sidebar_reference.yml',
  cwd: '_app/import-api/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/import-api/_data/sidebar_support.yml',
  cwd: '_app/import-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/import-api/_data/sidebar_guides.yml',
  cwd: '_app/import-api/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/federated-tables-api/_data/sidebar_reference.yml',
  cwd: '_app/federated-tables-api/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/federated-tables-api/_data/sidebar_support.yml',
  cwd: '_app/federated-tables-api/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/federated-tables-api/_data/sidebar_guides.yml',
  cwd: '_app/federated-tables-api/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/airship/_data/sidebar_reference.yml',
  cwd: '_app/airship/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/airship/_data/sidebar_support.yml',
  cwd: '_app/airship/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/airship/_data/sidebar_guides.yml',
  cwd: '_app/airship/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/carto-vl/_data/sidebar_support.yml',
  cwd: '_app/carto-vl/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/carto-vl/_data/sidebar_guides.yml',
  cwd: '_app/carto-vl/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/web-sdk/_data/sidebar_support.yml',
  cwd: '_app/web-sdk/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/web-sdk/_data/sidebar_guides.yml',
  cwd: '_app/web-sdk/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/deck-gl/_data/sidebar_support.yml',
  cwd: '_app/deck-gl/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/deck-gl/_data/sidebar_guides.yml',
  cwd: '_app/deck-gl/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/deck-gl/_data/sidebar_reference.yml',
  cwd: '_app/deck-gl/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/gmaps/_data/sidebar_guides.yml',
  cwd: '_app/gmaps/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/amazon-location/_data/sidebar_guides.yml',
  cwd: '_app/amazon-location/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/mapbox/_data/sidebar_guides.yml',
  cwd: '_app/mapbox/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/cartoframes/_data/sidebar_support.yml',
  cwd: '_app/cartoframes/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/cartoframes/_data/sidebar_guides.yml',
  cwd: '_app/cartoframes/_includes/guides/imported_content/'
}, {
  src: ['**/*.html'],
  dest: '_app/cartoframes/_data/sidebar_reference.yml',
  cwd: '_app/cartoframes/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/mobile-sdk/_data/sidebar_reference.yml',
  cwd: '_app/mobile-sdk/_includes/reference/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/mobile-sdk/_data/sidebar_support.yml',
  cwd: '_app/mobile-sdk/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/mobile-sdk/_data/sidebar_guides.yml',
  cwd: '_app/mobile-sdk/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/on-premises/_data/sidebar_guides.yml',
  cwd: '_app/on-premises/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/on-premises/_data/sidebar_support.yml',
  cwd: '_app/on-premises/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/on-premises-private/_data/sidebar_guides.yml',
  cwd: '_app/on-premises-private/_includes/guides/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/on-premises-private/_data/sidebar_support.yml',
  cwd: '_app/on-premises-private/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/carto-js/v3/_data/sidebar_guides.yml',
  cwd: '_app/carto-js/v3/_includes/guides/imported_content/',
}, {
  src: ['**/*.md'],
  dest: '_app/carto-js/v3/_data/sidebar_support.yml',
  cwd: '_app/carto-js/v3/_includes/support/imported_content/'
}, {
  src: ['**/*.md'],
  dest: '_app/carto-js/v3/_data/sidebar_reference.yml',
  cwd: '_app/carto-js/v3/_includes/reference/imported_content/'
}, {
  src: ['**/*.svg'],
  dest: '_app/carto-vl/_data/icons.yml',
  cwd: '_app/carto-vl/img/icons/'
}, {
  src: ['**/*.svg'],
  dest: '_app/web-sdk/_data/icons.yml',
  cwd: '_app/web-sdk/img/icons/'
}];

config['carto-vl'].releases.forEach(function (version) {
  files.push({
    src: ['**/*.svg'],
    dest: '_app/carto-vl/' + version + '/_data/icons.yml',
    cwd: '_app/carto-vl/' + version + '/img/icons/'
  }, {
    src: ['**/*.md'],
    dest: '_app/carto-vl/' + version + '/_data/sidebar_support.yml',
    cwd: '_app/carto-vl/' + version + '/_includes/support/imported_content/'
  }, {
    src: ['**/*.md'],
    dest: '_app/carto-vl/' + version + '/_data/sidebar_guides.yml',
    cwd: '_app/carto-vl/' + version + '/_includes/guides/imported_content/'
  });
});

config['web-sdk'].releases.forEach(function (version) {
  files.push({
    src: ['**/*.svg'],
    dest: '_app/web-sdk/' + version + '/_data/icons.yml',
    cwd: '_app/web-sdk/' + version + '/img/icons/'
  }, {
    src: ['**/*.md'],
    dest: '_app/web-sdk/' + version + '/_data/sidebar_support.yml',
    cwd: '_app/web-sdk/' + version + '/_includes/support/imported_content/'
  }, {
    src: ['**/*.md'],
    dest: '_app/web-sdk/' + version + '/_data/sidebar_guides.yml',
    cwd: '_app/web-sdk/' + version + '/_includes/guides/imported_content/'
  });
});

config['deck-gl'].releases.forEach(function (version) {
  files.push({
    src: ['**/*.md'],
    dest: '_app/deck-gl/' + version + '/_data/sidebar_support.yml',
    cwd: '_app/deck-gl/' + version + '/_includes/support/imported_content/'
  }, {
    src: ['**/*.md'],
    dest: '_app/deck-gl/' + version + '/_data/sidebar_guides.yml',
    cwd: '_app/deck-gl/' + version + '/_includes/guides/imported_content/'
  }, {
    src: ['**/*.md'],
    dest: '_app/deck-gl/' + version + '/_data/sidebar_reference.yml',
    cwd: '_app/deck-gl/' + version + '/_includes/reference/imported_content/'
  });
});

config['cartoframes'].releases.forEach(function (version) {
  files.push({
    src: ['**/*.md'],
    dest: '_app/cartoframes/' + version + '/_data/sidebar_support.yml',
    cwd: '_app/cartoframes/' + version + '/_includes/support/imported_content/',
  }, {
    src: ['**/*.md'],
    dest: '_app/cartoframes/' + version + '/_data/sidebar_guides.yml',
    cwd: '_app/cartoframes/' + version + '/_includes/guides/imported_content/'
  }, {
    src: ['**/*.html'],
    dest: '_app/cartoframes/' + version + '/_data/sidebar_reference.yml',
    cwd: '_app/cartoframes/' + version + '/_includes/reference/imported_content/'
  })
});

config['data-observatory'].releases.forEach(function (version) {
  files.push({
    src: ['**/*.md'],
    dest: '_app/data-observatory/' + version + '/_data/sidebar_guides.yml',
    cwd: '_app/data-observatory/' + version + '/_includes/guides/imported_content/',
  }, {
    src: ['**/*.md'],
    dest: '_app/data-observatory/' + version + '/_data/sidebar_support.yml',
    cwd: '_app/data-observatory/' + version + '/_includes/support/imported_content/'
  }, {
    src: ['**/*.md'],
    dest: '_app/data-observatory/' + version + '/_data/sidebar_reference.yml',
    cwd: '_app/data-observatory/' + version + '/_includes/reference/imported_content/'
  })
});

module.exports = {
  default_options: {
    options: {
      files: true,
      folders: true
    },
    files: files
  }
};
