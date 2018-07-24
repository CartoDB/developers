module.exports = {
    files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["carto-js-v3"].path %><%= config["carto-js-v3"].data %>/autodoc.json',
            'cartojsv3-repo/',
            '<%= config.app %><%= config["carto-js-v3"].path %><%= config["carto-js-v3"].data %>/sidebar_guides.yml',
            '<%= config.app %><%= config["carto-js-v3"].path %><%= config["carto-js-v3"].data %>/sidabar_reference.yml',
            '<%= config.app %><%= config["carto-js-v3"].path %><%= config["carto-js-v3"].data %>/sidebar_support.yml',
            '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/guides/imported_content/',
            '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/reference/imported_content/',
            '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/support/imported_content/',
            '<%= config.app %><%= config["carto-js-v3"].path %>/_data/examples.json',
            '<%= config.app %><%= config["carto-js-v3"].path %>/_includes/examples/*',
            '<%= config.app %><%= config["carto-js-v3"].path %>/examples/maps/*' 
      ]
    }]
  }