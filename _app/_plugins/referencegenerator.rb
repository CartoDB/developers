module Jekyll

    class ReferencePage < Page
      def initialize(site, base, dir, tech, tech_info)
        @site = site
        @base = base
        @dir = dir
        @name = 'index.html'
  
        self.process(@name)
        self.read_yaml(File.join(base, '_layouts'), 'reference-auto.html')
  
        self.data['title'] = tech + " - Reference API"
        self.data['title_meta'] = tech + " - Reference API"
        self.data['tech'] = tech
      end
    end
  
    class ReferencePageGenerator < Generator
      safe true
      
      def generate(site)
  
        # Reference pages generator according to technology 'reference'
        site.data['_data']['technologies'].select { |tech|  tech['reference'] }.each do |tech|
           site.pages << ReferencePage.new(site, site.source, File.join(tech['slug'], '/reference/'), tech['slug'], tech)
        end
      end
  
  end
  end
  