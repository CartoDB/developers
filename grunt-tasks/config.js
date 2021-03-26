module.exports = {
  /* General config */
  app: '_app',
  tmp: '.tmp',
  dist: '_site',
  baseurl: '/developers',

  /* carto-js config */
  'carto-js': {
    repo: 'git://github.com/CartoDB/carto.js.git',
    path: '/carto-js',
    data: '/_data',
    branch: 'master',
    tag: 'v4.2.0',
    leafletVersion: '1.5.1'
  },
  /* carto-js v3 config */
  'carto-js-v3': {
    repo: 'git://github.com/CartoDB/carto.js.git',
    path: '/carto-js/v3',
    data: '/_data',
    branch: 'v3',
    tag: '',
    version: 'v3'
  },
  /* auth-api config */
  'auth-api': {
    repo: 'git://github.com/CartoDB/cartodb.git',
    folder: 'cartodb',
    path: '/auth-api',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* cartoframes config */
  cartoframes: {
    repo: 'git://github.com/CartoDB/cartoframes.git',
    folder: 'cartoframes',
    data: '/_data',
    path: '/cartoframes',
    branch: 'release/1.2.0',
    // tag: 'v1.2.0',
    releases: ['v0.10.1']
  },
  /* carto-vl config */
  'carto-vl': {
    repo: 'git://github.com/CartoDB/carto-vl.git',
    folder: 'carto-vl',
    path: '/carto-vl',
    data: '/_data',
    branch: '',
    cdnURL: 'https://libs.cartocdn.com/carto-vl/%CDN%/carto-vl.min.js',
    cdn: '', // 'branches/my-branch-name' | 'v1.2.3' | leave empty
    tag: 'v1.4.4', // 'vM.m.p'
    releases: [
      'v1.4.4',
      'v1.3.1',
      'v1.2.6',
      'v1.1.1',
      'v1.0.0',
      'v0.10.0',
      'v0.9.1',
      'v0.8.0'
    ]
  },
  /* web-sdk config */
  'web-sdk': {
    repo: 'git://github.com/CartoDB/web-sdk.git',
    folder: 'web-sdk',
    path: '/web-sdk',
    data: '/_data',
    branch: '',
    cdnURL: 'https://libs.cartocdn.com/web-sdk/%CDN%/index.min.js',
    cdn: '', // 'branches/my-branch-name' | 'v1.2.3' | leave empty
    tag: '1.0.0-alpha.3', // 'vM.m.p'
    releases: ['1.0.0-alpha.3']
  },
  /* deck-gl config */
  'deck-gl': {
    repo: 'git://github.com/CartoDB/viz-doc.git',
    folder: 'deck-gl',
    path: '/deck-gl',
    data: '/_data',
    branch: 'master',
    tag: '', // 'vM.m.p'
    releases: []
  },
  /* gmaps config */
  gmaps: {
    repo: 'git://github.com/CartoDB/viz-doc.git',
    folder: 'gmaps',
    path: '/gmaps',
    data: '/_data',
    branch: 'master',
    tag: '', // 'vM.m.p'
    releases: []
  },
  amazonLocation: {
    repo: 'git://github.com/CartoDB/viz-doc.git',
    folder: 'amazon-location',
    path: '/amazon-location',
    data: '/_data',
    branch: 'master',
    tag: '', // 'vM.m.p'
    releases: []
  },
  /* mapbox config */
  mapbox: {
    repo: 'git://github.com/CartoDB/viz-doc.git',
    folder: 'mapbox',
    path: '/mapbox',
    data: '/_data',
    branch: 'master',
    tag: '', // 'vM.m.p'
    releases: []
  },
  /* airship config */
  airship: {
    repo: 'git://github.com/CartoDB/airship.git',
    folder: 'airship',
    path: '/airship',
    data: '/_data',
    branch: 'master',
    tag: 'v2.4.1',
    libVersion: 'v2.4.1'
  },
  /* data-observatory config */
  'data-observatory': {
    repo: 'git://github.com/CartoDB/observatory-extension.git',
    folder: 'data-observatory',
    path: '/data-observatory',
    data: '/_data',
    branch: 'develop',
    tag: '',
    releases: ['v2', 'v1']
  },
  /* data-services-api config */
  'data-services-api': {
    repo: 'git://github.com/CartoDB/dataservices-api.git',
    folder: 'data-services-api',
    path: '/data-services-api',
    data: '/_data',
    branch: 'development',
    tag: '',
    version: '' // empty if current
  },
  /* import-api config */
  'import-api': {
    repo: 'git://github.com/CartoDB/cartodb.git',
    folder: 'import-api',
    path: '/import-api',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* federated-tables-api config */
  'federated-tables-api': {
    repo: 'git://github.com/CartoDB/cartodb.git',
    folder: 'federated-tables-api',
    path: '/federated-tables-api',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* maps-api config */
  'maps-api': {
    repo: 'git://github.com/CartoDB/Windshaft-cartodb.git',
    folder: 'maps-api',
    path: '/maps-api',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* mobile-sdk config */
  'mobile-sdk': {
    repo: 'git://github.com/CartoDB/mobile-sdk.git',
    folder: 'mobile-sdk',
    path: '/mobile-sdk',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* on-premises config */
  'on-premises': {
    repo: 'git://github.com/CartoDB/onpremises.git',
    folder: 'on-premises',
    path: '/on-premises',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  'on-premises-private': {
    repo: 'git://github.com/CartoDB/onpremises.git',
    folder: 'on-premises-private',
    path: '/on-premises-private',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* python-sdk config */
  'python-sdk': {
    repo: 'git://github.com/CartoDB/carto-python.git',
    folder: 'python-sdk',
    path: '/python-sdk',
    data: '/_data',
    branch: '',
    tag: '',
    version: '' // empty if current
  },
  /* sql-api config */
  'sql-api': {
    repo: 'git://github.com/CartoDB/CartoDB-SQL-API.git',
    folder: 'sql-api',
    path: '/sql-api',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* torque-js config */
  'torque-js': {
    repo: 'git://github.com/CartoDB/torque.git',
    folder: 'torque-js',
    path: '/torque-js',
    data: '/_data',
    branch: 'master',
    tag: '',
    version: '' // empty if current
  },
  /* STYLING */
  cartocss: {
    repo: 'git://github.com/CartoDB/cartodb.git',
    folder: 'styling',
    path: '/styling',
    data: '/_data',
    branch: 'master',
    version: '' // empty if current
  },
  turbocarto: {
    repo: 'git@github.com:CartoDB/turbo-carto.git',
    folder: 'styling',
    path: '/styling',
    data: '/_data',
    branch: 'master',
    version: '' // empty if current
  },
  cartocolors: {
    repo: 'https://github.com/CartoDB/CartoColor.wiki.git',
    folder: 'styling',
    path: '/styling',
    data: '/_data',
    branch: '',
    version: '' // empty if current
  },
  redoc: {
    branch: 'custom-carto'
  }
};
