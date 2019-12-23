module.exports = {
  files: [{
    expand: true,
    cwd: 'cartodb.js/examples/public',
    src: '**/*.html',
    dest: '_app/carto-js/_includes/examples/public/'
  }],
  options: {
    replacements: [{
      pattern: '<script src="../../../dist/public/carto.js"></script>',
      // replacement: '<script src="https://libs.cartocdn.com/carto.js/<%= config["carto-js"].tag %>/carto.min.js"></script>'
      replacement: '<script src="http://localhost:9001/dist/public/carto.js"></script>'
    }, {
      pattern: /https:\/\/unpkg\.com\/leaflet\/dist/g,
      replacement: 'https://unpkg.com/leaflet@<%= config["carto-js"].leafletVersion.trim() %>/dist'
    }, {
      pattern: '<link href="../style.css" rel="stylesheet">',
      replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
    }, {
      pattern: '<link rel="stylesheet" type="text/css" href="../style.css">',
      replacement: '<link href="https://carto.com/developers/carto-js/examples/maps/public/style.css" rel="stylesheet">'
    }]
  }
}
