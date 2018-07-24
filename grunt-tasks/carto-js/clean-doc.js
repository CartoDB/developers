module.exports = {
    files: [{
        dot: true,
        src: [
            '<%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/autodoc.json',
            'cartodb.js/',
            '<%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/sidebar_guides.yml',
            '<%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/sidabar_reference.yml',
            '<%= config.app %><%= config["carto-js"].path %><%= config["carto-js"].data %>/sidebar_support.yml',
            '<%= config.app %><%= config["carto-js"].path %>/_includes/guides/imported_content/',
            '<%= config.app %><%= config["carto-js"].path %>/_includes/reference/imported_content/',
            '<%= config.app %><%= config["carto-js"].path %>/_includes/support/imported_content/',
            '<%= config.app %>/carto-js/_data/examples.json',
            '<%= config.app %>/carto-js/_includes/examples/*',
            '<%= config.app %>/carto-js/examples/maps/*'
      ]
    }]
  }