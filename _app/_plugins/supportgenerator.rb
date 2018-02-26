module Jekyll

  class SupportPage < Page
    def initialize(site, base, dir, tech, guide, first, content)

      @site = site
      @base = base
      @dir = dir
      @name = 'index.html'

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'support.html')
      

      self.data['title'] = "Prueba titulo"
      self.data['title_meta'] = "Prueba titulo meta"
      self.data['description'] = "Prueba descripcion"
      self.data['subheader'] = "Prueba subheader"
      self.data['guide'] = guide
      self.data['tech'] = tech
      self.data['imported_content'] = content
       
    end
  end

  class SupportPageGenerator < Generator
    safe true
    
    def generate(site)

      # Support pages generator according to technology
      pageGenerator site, 'carto-js'
      pageGenerator site, 'auth-api'
      pageGenerator site, 'data-observatory'
      pageGenerator site, 'torque-js'
    end

    def pageGenerator site, tech_name

      site.data[tech_name]['_data']['sidebar_support'].each do |guide|

        order = guide['filename'].split('-').first
        guide_file = guide['filename'].sub(order + '-', '')
        guide_name = guide_file.sub('.md', '')

        file_namename = File.join('_app', tech_name, '_includes/support/imported_content', guide['filename'])
        file_content = File.read(file_namename);

        site.pages << SupportPage.new(site, 
          site.source, 
          File.join( tech_name, 'support', guide_name), 
          tech_name , 
          guide['filename'], 
          guide == site.data[tech_name]['_data']['sidebar_support'].first, 
          file_content)
    end if site.data[tech_name]['_data']['sidebar_support']
    end
    

  end

end