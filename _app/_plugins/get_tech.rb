module FilterPageName
  # Filters path name from filename in imported .md files
  # Usage: {{ path | get_tech }}
  def get_tech path
  	path.split('/').first
  end
end

Liquid::Template.register_filter(FilterPageName)