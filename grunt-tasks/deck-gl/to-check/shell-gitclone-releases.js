/**
 * Get all the deck-gl releases
 */
var config = require('../../config');
var MAIN_DIR = 'deck-gl-repos';
var TAG_API_URL = 'https://api.github.com/repos/CartoDB/viz-doc/tarball/$tag';
var REPO_DIR_NAME = '$tag';
var ZIP_NAME = 'test-deck-gl-$tag.tar.gz';
var FULL_DIR = MAIN_DIR + '/' + REPO_DIR_NAME;
var TAGS = config['deck-gl'].releases.join(' ');
var commands = {
  CREATE_DIR: 'mkdir "' + MAIN_DIR + '";',
  GET_ZIP_REPO: 'curl -L "' + TAG_API_URL + '" > "' + ZIP_NAME + '"',
  EXTRACT_REPO:
    'mkdir "' +
    FULL_DIR +
    '" && tar -xf "' +
    ZIP_NAME +
    '" --strip-components=1 -C "' +
    FULL_DIR
};

module.exports = {
  command:
    commands.CREATE_DIR +
    'for tag in ' +
    TAGS +
    ';' +
    'do $(' +
    commands.GET_ZIP_REPO +
    ' && ' +
    commands.EXTRACT_REPO +
    '"); ' +
    'done;'
};
