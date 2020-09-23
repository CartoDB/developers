module.exports = {
  files: [
    {
      dot: true,
      src: [
        '<%= config.app %><%= config["mapbox"].path %>/v*',
        '<%= config.app %><%= config["mapbox"].path %><%= config["mapbox"].data %>/sidebar_*.yml',
        '<%= config.app %><%= config["mapbox"].path %>/_includes/*/imported_content',
        '<%= config.app %><%= config["mapbox"].path %><%= config["mapbox"].data %>/examples.json',
        '<%= config.app %><%= config["mapbox"].path %>/examples/maps/'
      ]
    }
  ]
};
