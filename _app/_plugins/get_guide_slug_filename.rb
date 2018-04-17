module GetGuideSlugFilename
  # Filters path name from filename in imported .md files
  # Usage: {{ path | get_guide_slug_filename }}
  def get_guide_slug_filename filename
  	if is_integer? filename.split('-').first
  		filename.split('-').first == filename.gsub('.md','') ? filename : filename.gsub(filename.split('-').first + '-', '').gsub('.md','')
  	else
  		filename.gsub('.md','')
  	end
  end

  private
  def is_integer? first_slug
    first_slug == '==' ? true : first_slug.reverse.to_i.to_s == first_slug.reverse or first_slug.to_i.to_s == first_slug
  end
end

Liquid::Template.register_filter(GetGuideSlugFilename)