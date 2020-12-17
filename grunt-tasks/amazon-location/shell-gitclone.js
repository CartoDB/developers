var downloadFromGitHubCommand =
  'curl -L https://api.github.com/repos/CartoDB/viz-doc/tarball/<%= config["amazonLocation"].branch || config["amazonLocation"].tag %> > test-amazon-location.tar.gz && mkdir -p amazon-location-repo && tar -xf test-amazon-location.tar.gz --strip-components=1 -C amazon-location-repo';

console.log(downloadFromGitHubCommand);
module.exports = {
  command: downloadFromGitHubCommand
};
