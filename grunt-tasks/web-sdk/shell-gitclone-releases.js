/**
 * Get all the web-sdk releases
 */
var config = require("../config");
var MAIN_DIR = "web-sdk-repos";
var TAG_API_URL = "https://api.github.com/repos/CartoDB/web-sdk/tarball/$tag";
var REPO_DIR_NAME = "$tag";
var ZIP_NAME = "test-web-sdk-$tag.tar.gz";
var FULL_DIR = MAIN_DIR + "/" + REPO_DIR_NAME;
var TAGS = config["web-sdk"].releases.join(" ");
var commands = {
  CREATE_DIR: 'mkdir "' + MAIN_DIR + '";',
  GET_ZIP_REPO: 'curl -L "' + TAG_API_URL + '" > "' + ZIP_NAME + '"',
  EXTRACT_REPO:
    'mkdir "' +
    FULL_DIR +
    '" && tar -xf "' +
    ZIP_NAME +
    '" --strip-components=1 -C "' +
    FULL_DIR,
};

module.exports = {
  command:
    commands.CREATE_DIR +
    "for tag in " +
    TAGS +
    ";" +
    "do $(" +
    commands.GET_ZIP_REPO +
    " && " +
    commands.EXTRACT_REPO +
    '"); ' +
    "done;",
};
