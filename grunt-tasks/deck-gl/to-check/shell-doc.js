module.exports = {
  command:
    './node_modules/.bin/documentation build deck-gl-repo/src/** -f json --shallow > <%= config.app %><%= config["deck-gl"].path %><%= config["deck-gl"].data %>/autodoc.json'
};
