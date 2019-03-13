module.exports = {
    files: [{
            expand: true,
            cwd: 'torquejs-repo/docs/examples',
            src: '**/*.html',
            dest: '_app/torque-js/_includes/examples/'
        }],
    options: {
        replacements: [{
            pattern: '<script src="../dist/torque.full.uncompressed.js"></script>',
            replacement: '<script src="https://cartodb.github.io/torque/dist/torque.full.uncompressed.js"></script>'
        }, {
            pattern: '<link rel="stylesheet" href="vendor/leaflet.css" />',
            replacement: '<link rel="stylesheet" href="https://cartodb.github.io/torque/examples/vendor/leaflet.css" />'
        }]
    }
}