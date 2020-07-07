module.exports = {
  files: [{
    dot: true,
    src: [
      'dataobservatory-repo',
      'test-dataobservatory*',
      '<%= config.app %><%= config["data-observatory"].path %>/v*/_includes/*/imported_content',
      '<%= config.app %><%= config["data-observatory"].path %>/v*/guides',
      '<%= config.app %><%= config["data-observatory"].path %>/v*/img',
      '<%= config.app %><%= config["data-observatory"].path %><%= config["data-observatory"].data %>/sidebar_*.yml',
      '<%= config.app %><%= config["data-observatory"].path %>/_includes/*/imported_content',
      '<%= config.app %><%= config["data-observatory"].path %>/reference/*.yaml'
    ]
  }]
}