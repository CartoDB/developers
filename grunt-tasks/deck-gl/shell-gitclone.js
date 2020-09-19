var downloadFromGitHubCommand =
  'curl -L https://api.github.com/repos/CartoDB/viz-doc/tarball/<%= config["deck-gl"].branch || config["deck-gl"].tag %> > test-deck-gl.tar.gz && mkdir -p deck-gl-repo && tar -xf test-deck-gl.tar.gz --strip-components=1 -C deck-gl-repo';

console.log(downloadFromGitHubCommand);
module.exports = {
  command: downloadFromGitHubCommand
};
