module GetGuideSlugFilename
  # Filters path name from filename in imported .md files
  # Usage: {{ path | get_guide_slug_filename }}
  def get_guide_slug filename, filetype = 'md'
  	if is_integer? filename.split('-').first
  		filename.split('-').first == filename.gsub(".#{filetype}",'') ? filename : filename.gsub(filename.split('-').first + '-', '').gsub(".#{filetype}",'')
  	else
  		filename.gsub(".#{filetype}",'')
  	end
  end

  private
  def is_integer? first_slug
    first_slug == '00' ? true : first_slug.reverse.to_i.to_s == first_slug.reverse or first_slug.to_i.to_s == first_slug
  end
end

Liquid::Template.register_filter(GetGuideSlugFilename)