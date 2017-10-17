#!/bin/bash

process_md() {
  files=$1/*

  IFS=$'\n'
  for f in $files
  do
    echo "Processing $f file..."
    sed -i.bak -E 's/^```(.+)/{% highlight \1 %}/g' "$f"
    sed -i.bak -E 's/^```/{% endhighlight %}/g' "$f"
    sed -i.bak -E 's/\{% raw %\}//' "$f"
    sed -i.bak -E 's/\{% endraw %\}//' "$f"
    sed -i.bak -E 's/\{\{(.*)\}\}/{% raw %}{{\1}}{% endraw %}/' "$f"
    sed -i.bak -E 's/^<nav>(.+)/{% highlight \1 %}/g' "$f"
  done
}

get_files_and_process_md() {
  folders=$1/

  IFS=$'\n'
  for f in $folders
  do
    echo "Accessing $f folder..."
    cd $f

    echo "Downloading files..."
    folder=${PWD##*/}
      curl -o cartojs.html https://raw.githubusercontent.com/CartoDB/cartodb.js/gh-pages/docs/v4-internal/global.html

    process_md $f

    echo "Moving files..."
      mv *.html ../../_app/_includes/autodoc/
  done
}

echo "Removing temporal folder..."
rm -rf .tmp/*

echo "Creating temporal folders..."
mkdir -p {.tmp,_app\/_includes}/autodoc/
rm -rf {.tmp,_app\/_includes}/autodoc/*

cd .tmp/autodoc/

get_files_and_process_md "$(pwd)"

echo "Done."