module.exports = {
  command:
    './node_modules/.bin/documentation build web-sdk-repo/src/** -f json --shallow > <%= config.app %><%= config["web-sdk"].path %><%= config["web-sdk"].data %>/autodoc.json',
};
