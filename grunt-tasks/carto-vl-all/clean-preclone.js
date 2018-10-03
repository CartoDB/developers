module.exports = {
        files: [{
                dot: true,
                src: [
                        './<%= config["carto-vl"].repos %>',
                        '<%= config.app %><%= config["carto-vl"].path %>/v**'
                ]
        }]
}