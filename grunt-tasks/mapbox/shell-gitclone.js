var downloadFromGitHubCommand =
  'curl -L https://api.github.com/repos/CartoDB/viz-doc/tarball/<%= config["mapbox"].branch || config["mapbox"].tag %> > test-mapbox.tar.gz && mkdir -p mapbox-repo && tar -xf test-mapbox.tar.gz --strip-components=1 -C mapbox-repo';

console.log(downloadFromGitHubCommand);
module.exports = {
  command: downloadFromGitHubCommand
};
