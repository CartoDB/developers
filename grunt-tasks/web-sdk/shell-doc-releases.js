module.exports = {
  command:
    "for version in $(ls ./web-sdk-repos);" +
    'do $(mkdir -p <%= config.app %><%= config["web-sdk"].path %>/${version}<%= config["web-sdk"].data %> && ./node_modules/.bin/documentation build web-sdk-repos/${version}/src/** -f json --shallow > <%= config.app %><%= config["web-sdk"].path %>/${version}<%= config["web-sdk"].data %>/autodoc.json);' +
    "done;",
};
