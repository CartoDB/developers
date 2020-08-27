    
var downloadFromGitHubCommand = 'curl -L https://api.github.com/repos/CartoDB/web-sdk/tarball/<%= config["web-sdk"].branch || config["web-sdk"].tag %> > test-web-sdk.tar.gz && mkdir -p web-sdk-repo && tar -xf test-web-sdk.tar.gz --strip-components=1 -C web-sdk-repo';

console.log(downloadFromGitHubCommand);
module.exports = {
  command: downloadFromGitHubCommand
};
