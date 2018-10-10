/**
 * Get all the CARTO VL releases
 */
var MAIN_DIR = 'cartovl-repos';
var TAGS_API_URL = 'https://api.github.com/repos/CartoDB/carto-vl/tags';
var TAG_API_URL = 'https://api.github.com/repos/CartoDB/carto-vl/tarball/$tagName';
var REPO_DIR_NAME = '$tagName';
var ZIP_NAME = 'test-cartovl-$tagName.tar.gz';
var FULL_DIR = MAIN_DIR + '/' + REPO_DIR_NAME;
 var commands = {
	CREATE_DIR: 'mkdir "' + MAIN_DIR + '";',
	GET_TAGS: '$(curl -L ' + TAGS_API_URL + ' | jq -r .[].name)',
	GET_ZIP_REPO: 'curl -L "' + TAG_API_URL + '" > "' + ZIP_NAME + '"',
	EXTRACT_REPO: 'mkdir "' + FULL_DIR + '" && tar -xf "' + ZIP_NAME + '" --strip-components=1 -C "' + FULL_DIR
}

module.exports = {
	command: commands.CREATE_DIR +
		'for tagName in ' + commands.GET_TAGS + ';' +
				'do '+
					'if [ "$(printf \'%s\n\' "$tagName" "<%= config["carto-vl"].firstTag %>" | sort -V | head -n1)" != "$tagName" ]; then ' +
						'$(' + commands.GET_ZIP_REPO + ' && ' + commands.EXTRACT_REPO + '"); ' +
					'fi;' +
		'done;'
}