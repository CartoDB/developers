module.exports = {
  files: [
    {
      dot: true,
      src: [
        '<%= config.app %><%= config["amazonLocation"].path %>/v*',
        '<%= config.app %><%= config["amazonLocation"].path %><%= config["amazonLocation"].data %>/sidebar_*.yml',
        '<%= config.app %><%= config["amazonLocation"].path %>/_includes/*/imported_content',
        '<%= config.app %><%= config["amazonLocation"].path %><%= config["amazonLocation"].data %>/examples.json',
        '<%= config.app %><%= config["amazonLocation"].path %>/examples/maps/'
      ]
    }
  ]
};
