module Jekyll

  class GuidePage < Page
    def initialize(site, base, dir, tech, guide, first, content)

      @site = site
      @base = base
      @dir = dir
      @name = 'index.html'

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'guide.html')
      

      self.data['title'] = "Prueba titulo"
      self.data['title_meta'] = "Prueba titulo meta"
      self.data['description'] = "Prueba descripcion"
      self.data['subheader'] = "Prueba subheader"
      self.data['guide'] = guide
      self.data['tech'] = tech
      self.data['imported_content'] = content
    end
  end

  class GuidePageGenerator < Generator
    safe true
    
    def generate(site)

      # Guides generator according to technology
      pageGenerator site, 'fundamentals'
      pageGenerator site, 'carto-js'
      pageGenerator site, 'auth-api'
      pageGenerator site, 'data-observatory'
      pageGenerator site, 'torque-js'
      pageGenerator site, 'tools'

    end

    def pageGenerator site, tech_name
      sidebar = (tech_name == 'fundamentals' or tech_name == 'tools') ? 'sidebar' : 'sidebar_guides'
      site.data[tech_name]['_data'][sidebar].each do |guide|

        order = guide['filename'].split('-').first
        guide_file = guide['filename'].sub(order + '-', '')
        guide_name = guide_file.sub('.md', '')
        guides_default = (tech_name == 'fundamentals' or tech_name == 'tools') ? '' : 'guides'

        file_namename = File.join('_app', tech_name, '_includes/'+ guides_default +'/imported_content', guide['filename'])
        file_content = File.read(file_namename);

        site.pages << GuidePage.new(site, site.source, File.join(tech_name, guides_default , guide_name), tech_name , guide['filename'] , guide == site.data['carto-js']['_data']['sidebar_guides'].first, file_content )
      end if site.data[tech_name]['_data'][sidebar]
    end 
  end

end
