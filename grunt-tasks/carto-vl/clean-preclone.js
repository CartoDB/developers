module.exports = {
        files: [{
                dot: true,
                src: [
                        '<%= config.app %><%= config["carto-vl"].path %>/v*',
                        '<%= config.app %><%= config["carto-vl"].path %><%= config["carto-vl"].data %>/sidebar_*.yml',
                        '<%= config.app %><%= config["carto-vl"].path %>/_includes/*/imported_content',
                        '<%= config.app %><%= config["carto-vl"].path %><%= config["carto-vl"].data %>/examples.json',
                        '<%= config.app %><%= config["carto-vl"].path %>/examples/maps/',
                        '<%= config.app %><%= config["carto-vl"].path %><%= config["carto-vl"].data %>/autodoc.json',
                ]
        }]
}