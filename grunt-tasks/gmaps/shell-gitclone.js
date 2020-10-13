var downloadFromGitHubCommand =
  'curl -L https://api.github.com/repos/CartoDB/viz-doc/tarball/<%= config["gmaps"].branch || config["gmaps"].tag %> > test-gmaps.tar.gz && mkdir -p gmaps-repo && tar -xf test-gmaps.tar.gz --strip-components=1 -C gmaps-repo';

console.log(downloadFromGitHubCommand);
module.exports = {
  command: downloadFromGitHubCommand
};
