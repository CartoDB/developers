module.exports = {
  files: [{
    dot: true,
    src: [
      '<%= config.app %><%= config["data-observatory"].path %>/v*',
      '<%= config.app %><%= config["data-observatory"].path %><%= config["data-observatory"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["data-observatory"].path %>/_includes/*/imported_content',
      '<%= config.app %><%= config["data-observatory"].path %>/reference/*.yaml'
    ]
  }]
}