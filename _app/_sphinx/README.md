## Introduction

This script has been created to be able to convert sphinx (rst) documentation into markdown that can be rendered by this documentation project.

Obviously, the first thing to solve is the way itself to transform from rst to md. In order to achieve this we use [pandoc](https://github.com/jgm/pandoc) which is a tool that is able to read and write into different content formats.

One of the challenge are the headers. Sphinx doesn't allow, by default, to specify the header level. It just processes lines that it understands as headers and the first it encounters is the h1. However, this may not be the desire for this documentation. Instead, it's preferable (at this moment) to start the documents with h2.

Another challenge is obvious, which is make sure that the sphinx documentation is perfectly written. It's good to always work with -W parameter in sphinx builds in order to guarantee that we don't miss any syntax incoherence.

Finally one thing that has been giving some problems is a mix of bug and lack of markdown specification detail. When working with pandoc we have chosen gfm as the markdown format. There are different markdown specifications. This is [Github Flavored Markdown](https://github.github.com/gfm/), which, at the same time, is a specification based on [CommonMark](http://spec.commonmark.org/0.28/). This specification is a little bit relaxed about some extra information you can add to a code block. Without entering into much details the problem is that a direct transformation between rst and gfm break most of the code blocks written in sphinx.
In order to solve this we have added a filter that fix during the pandoc transformations the inconsistencies so jekyll, and specifically kramdown, can understand and render properly the code blocks. To allow this customized filter, please install [pandoc filter module](https://github.com/jgm/pandocfilters).

## Usage

The script `generate_md_from_sphinx_doc.rb` basically takes a sphinx source directory and goes across all the rst tree generating the proper directories in this repository and the markdowns. The markdowns are splitted in two. For every rst document it generates a .tpl.md which only contains the md header that points to the same document name .md. Obviously this last .md is also generated per each of the rst files. 

The script ignores directories in the sphinx source that start with underscore characters `_`.

For example, in order to generate On-Premises documentation from the [onpremises repository](https://github.com/CartoDB/onpremises/) this is the command we need to run:

``` bash
bundle exec ruby generate_md_from_sphinx_doc.rb on-premises /my_carto_repositories_local_dir/onpremises/doc/source

```

The first parameter is the name that the project has in the documentation repository. The main directoy must be already created. Also, a guides subdirectory inside must be created also. The second parameter is just the source directory of the rst files