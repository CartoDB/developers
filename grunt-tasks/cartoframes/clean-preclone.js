module.exports = {
  files: [{
    dot: true,
    src: [
      'cartoframes-repo*',
      'test-cartoframes*',
      'cartoframes-docs-repo*',
      '<%= config.app %><%= config["cartoframes"].path %>/v*',
      '<%= config.app %><%= config["cartoframes"].path %><%= config["cartoframes"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["cartoframes"].path %>/_includes/*/imported_content',
      '<%= config.app %><%= config["cartoframes"].path %>/reference/*.yaml',
      '<%= config.app %><%= config["cartoframes"].docs_path %>/v*',
      '<%= config.app %><%= config["cartoframes"].docs_path %><%= config["cartoframes"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["cartoframes"].docs_path %>/_includes/*/imported_content'
    ],
  }]
}