module.exports = {
  files: [{
    dot: true,
    src: [
      '<%= config.app %><%= config["federated-tables-api"].path %><%= config["federated-tables-api"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["federated-tables-api"].path %>/_includes/*/imported_content',
      '<%= config.app %><%= config["federated-tables-api"].path %>/reference/*.yaml',
    ]
  }]
}
