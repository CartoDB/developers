module FilterPageName
  # Filters path name from filename in imported .md files
  # Usage: {{ filename | filter_pagename }}
  def filter_pagename filename
  	filename.sub(filename.split('-').first + '-', '').sub('.md', '')
  end
end

Liquid::Template.register_filter(FilterPageName)