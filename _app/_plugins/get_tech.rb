module GetTech
  # Filters path name from filename in imported .md files
  # Usage: {{ path | get_tech }}
  # def get_tech path
  # 	path.split('/').first
  # end
  # usage {{ site.data[_data] | get_tech: path }}
  def get_tech data, path
    path_split = path.split('/')
    version_slug = path_split[0,2].join('/')
    if data['_data']['technologies'].map { |t| t['slug'] }.include? version_slug
      version_slug
    else
      path_split.first
    end
  end
end

Liquid::Template.register_filter(GetTech)