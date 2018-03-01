module GetGuideSlug
  # Filters path name from filename in imported .md files
  # Usage: {{ path | get_guide_slug }}
  def get_guide_slug filename
  	filename.split('-').first == filename.gsub('.md','') ? filename : filename.gsub(filename.split('-').first + '-', '').gsub('.md','')
  end
end

Liquid::Template.register_filter(GetGuideSlug)