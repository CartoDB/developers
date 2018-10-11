module GetSiteData
  # Gets site data info according to tech
  # Usage {{ site.data | get_site_data: tech }}
  
  def get_site_data data, tech
    if tech.include?('/')
      data[tech.split('/')[0]][tech.split('/')[1].gsub('.','')]
    else 
      data[tech]
    end
  end
end

Liquid::Template.register_filter(GetSiteData)