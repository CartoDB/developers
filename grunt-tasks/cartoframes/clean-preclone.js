module.exports = {
  files: [{
    dot: true,
    src: [
      'cartoframes-repo*',
      'test-cartoframes*',
      '<%= config.app %><%= config["cartoframes"].path %>/v*',
      '<%= config.app %><%= config["cartoframes"].path %><%= config["cartoframes"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["cartoframes"].path %>/_includes/*/imported_content',
      '<%= config.app %><%= config["cartoframes"].path %>/reference/*.yaml'
    ],
  }]
}