# Developer Center

This repository contains the new Developer Center of CARTO carto.com/developers. The developer center is built on top of Jekyll, a simple content management system for static sites.

This repository is an orchestration repository. It does not host the totality of the content; the content specific to each component must be in the component's history.

## Contribute :nerd_face:

### TL;DR :boom:

Hi! **Thanks** or considering contributing to the Developer Center! Please choose one of the templates for new issues and let us know what we can do to improve our documentation. Feel free to browse [current issues](https://github.com/CartoDB/developers/issues) and join the discussion.

<div>
    <div>
        <span>
            <a href="https://github.com/CartoDB/developers/issues/new?template=content-fix.md&labels=content">
                <img src="https://github.com/CartoDB/developers/raw/master/.github/ISSUE_TEMPLATE/hc_content-fix.png" title="Content Fix"/>
            </a>
        </span>
        <span>
            <a href="https://github.com/CartoDB/developers/issues/new?template=content-discussion.md&labels=content">
                <img src="https://github.com/CartoDB/developers/raw/master/.github/ISSUE_TEMPLATE/hc_content_discussion.png" title="New content"/>
            </a>
        </span>
    </div>
    <div>
        <span>
            <a href="https://github.com/CartoDB/developers/issues/new?template=general-issue.md&labels=bug">
                <img src="https://github.com/CartoDB/developers/raw/master/.github/ISSUE_TEMPLATE/hc_website_bug.png" title="Website Bug"/>
            </a>
        </span>
        <span>
            <a href="https://github.com/CartoDB/developers/issues/new?template=feature-request.md&labels=enhancement">
                <img src="https://github.com/CartoDB/developers/raw/master/.github/ISSUE_TEMPLATE/hc_feature_request.png" title="Website feature request"/>
            </a>
        </span>
    </div>
</div>

### About :page_facing_up:

This section outlines the procedure to contribute to the [CARTO Developer Center](https://carto.com/developers), the main hub of documentation for CARTO Engine developers. The Developer Center is the complement to the [Developer Center](https://carto.com/developers), that focuses in helping CARTO user products.

The contributing use cases covered by this document include

* new content to the Developer Center
* small fixes to existing content
* ideas for new and improving existing content
* substantial changes or removal of existing content

That is, any CARTO employee can contribute to the Developer Center with suggestions and feedback but also with actual content. We want everyone to feel comfortable discussing and contributing Developer Center content to keep it relevant and updated, this has to be a whole company effort.

### Ownership :muscle:

The **Product Team** at CARTO is the owner of the Developer Center content.

As mentioned before, the Product Team will act as **coordinators** of the content on the Developer Center, but that does not mean they will be the only contributors and **they shouldn't!**

### Tooling :hammer:

The Developer Center is developed as a static website using [Jekyll](https://jekyllrb.com/) and hosted in this Github repository in very much the same way CARTO maintains other web applications like our main website, several blogs, and the Developer Center. This common practice help to maintain the same workflows and behaviors CARTO team is well versed and used to.

The content of the Developer Center is hosted on the [`CartoDB/Developers` repository](https://github.com/CartoDB/developers), and thanks to the awesome work of CARTO Product team the website is deployed with a number of features that help and boosts collaboration.

* Any merge to the `master`  branch of the git repository triggers the full deployment of the website without any human intervention.
* Any Pull Request triggers the deployment of a staging version of the website. Given for example a branch named `fix-typo`, when a contributor starts a PR, a new website at `https://fix-typo.developers.carto-staging.com/developers`(REVIEW) is automatically generated in order to help the contributor and reviewers to inspect.

### How to contribute :ledger:

Given the technological context and common practices, the procedure to contribute to the Developer Center follows the same guidelines to other content repositories, that is, using Github issues and the [Pull Request process](https://help.github.com/articles/about-pull-requests/).

Any user with feedback about the Developer Center is encouraged to follow these steps, differentiating three main scenarios:

1. If you want to contribute to something related to the Developer Center website (layout, new feature, etc.), start the discussion here, in this repository.

2. If you want to contribute to the `fundamentals` section, contents thar are transversal to any Engine component, start the discussion here, in this repository.

3. If you want to contribute to any other content, start the discussion in the component's repository. You will always find the link to each component's repository in the component's microsite of the Developer Center.

* Search on the repository issue tracker for similar concerns and discussions and add him/herself to them to provide additional feedback or support to the fix.
* Create a new issue if there are no related conversations, using the appropriate template for:
  * [Small fix](https://github.com/CartoDB/developers/issues/new?template=content-fix.md&labels=content): typos, screenshots that need to be updated, broken links and so on. If the contributor is tech savvy, she can skip the issue creation and directly produce a Pull Request most of the times directly from Github interface.
  * [Content discussion](https://github.com/CartoDB/developers/issues/new?template=content-discussion.md&labels=content): significant changes to existing content or the creation of new content that needs the interaction of several stakeholders: a new feature that needs to be added, a guide that needs to be reviewed because of a significant change in some component, etc.
* The contributor or a member of the Product will look for the appropriate repository to start the standard workflow in there, or if the content is related to the `fundamentals` sections, create a new branch from `master` to implement the changes.
  * Only Product members are allowed to push changes to `master` branch directly or merging approved Pull Requests.
  * If the PR comes from an issue, its identifier will be used as a prefix, otherwise the `fix-` prefix will be used.
* The contributor will produce the modifications until a discussion point where a new Pull Request will be created. At that moment a staging version of the Developer Center will be deployed for everyone to review.
* With the PR a new discussion will start. The contributor can at that moment decide who are the most appropriate colleagues to summon for discussion or review. The `review` feature of Github is encouraged in order to make explicit the decisions and request for changes.
* Once the content is agreed or immediately if this is just a simple fix, the contributor will tag the Github handle for the Developer Center managers [`@CartoDB/dc-managers`](https://github.com/orgs/CartoDB/teams/dc-managers). A member of the group will add herself as a reviewer and perform the final approval or rejection of the Pull Request.
* If the PR is approved, the member of the Developer Center managers group will execute the merge and branch removal.

## Clone repository

```
git clone git@github.com:CartoDB/developers.git
cd developers
```

## Develop (docker :package:)

### Requirements

 - [docker](https://www.docker.com/)
 - [docker-compose](https://docs.docker.com/compose/)

### How to install

 - Execute `docker-compose up`
 - Grab a coffee, sit back and relax. This will do all the hard work for you but will take a while.

## Develop (native :computer:)

### Requirements

Full API Reference of CARTO uses [Grunt](http://gruntjs.com/) tasks for development. You'll need Ruby and a Node.js version `>= 0.10.0` installed, as well as [Bundler](http://bundler.io/).


* [Ruby](https://www.ruby-lang.org/)
* [Node.js](https://nodejs.org)
* [Grunt](http://gruntjs.com/)
* [Python](https://www.python.org/)

### How to install

1. Install [XCode Command Line Tools](https://developer.apple.com/xcode/downloads/)

2. Install [Homebrew](http://brew.sh/)

	`ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)`

3. Install [nodejs.org](https://nodejs.org/) 0.10.x

	`brew install node`

4. Install [ruby-install](https://github.com/postmodern/ruby-install)

	`brew install ruby-install`

5. Install [Ruby](https://www.ruby-lang.org/)

	`ruby-install ruby 2.3.0`

6. Install [bundler](http://bundler.io)

	`gem install bundler`

7. Set Ruby version to 2.3.0

	`echo '2.3.0' > .ruby-version`

8. Install [RubyGems](https://rubygems.org/) dependencies which include [Jekyll](http://jekyllrb.com/)

	`bundle install`

9. Install Python

    `brew install python`

10. Install Python dependencies to generate the doc

    ```sh
    pip install sphinx
    pip install sphinxcontrib-napoleon
    pip install geopandas
    ```

11. Install the [Grunt CLI](http://gruntjs.com/)

	`npm install -g grunt-cli`

12. Install the [Documentation Generator](https://github.com/documentationjs/documentation/blob/master/docs/GETTING_STARTED.md)

	`npm install -g documentation`

13. Install [npm](https://www.npmjs.org) dependencies

	`npm install`

14. Install Pandoc 2.1.2. Check the [documentation](https://pandoc.org/installing.html#compiling-from-source)

15. Install the [pandoc filters](https://github.com/jgm/pandocfilters)

    `pip install pandocfilters`

## Retrieve code documentation

Although still as a project in progress, and thus not finished yet, we fetch code documentation from CARTO.js, and we want to do the same for the rest of the projects.

### Docker installation

You can fetch that documentation by executing the following command:

```
docker-compose run developers grunt doc
```

**Troubleshooting**
- You will likely find an error `pip: not found` when executing the command above. To fix it just edit the `shell-generate-doc.js` file in the `grunt-tasks/cartoframes` directory and change `pip install .` to `python3 -m pip install .` in all the occurences.
- You may find problems while connecting to GitHub for some repos (you will be prompted something like `Are you sure you want to continue connecting (yes/no)?`). To fix this you can try fixing the root problem or just comment the lines referring to that project in the `Gruntfile.js` if you don't need to test that repo in particular.
- You may find problems like `mkdir: cannot create directory ‘cartodb-repo’: File exists`. The solution in this case is easy, just remove the directory (you will need to do `sudo` because the directory is created in the container)

Run the documentation locally:

```
docker-compose run developers grunt serve
```

Open a tab in your browser and go to [http://EXTERNAL_ADDRESS:9000/developers/](http://EXTERNAL_ADDRESS:9000/developers), it will track changes to rebuild and reload your browser so you can see your modifications.

To find the correct external address, keep an eye on the console. You will see something like this:

```
Running "browserSync:livereload" (browserSync) task
[Browsersync] Access URLs:
 -----------------------------------
       Local: http://localhost:9000
    External: http://172.19.0.2:9000
```

### Native installation

You can fetch that documentation by executing the following command:

```
grunt doc
```

Run the documentation locally:

```
grunt serve
```

A tab in your browser will open, go to [http://localhost:9000/developers/](http://localhost:9000/developers), it will track changes to rebuild and reload your browser so you can see your modifications.
