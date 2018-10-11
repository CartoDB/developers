module Jekyll

    class ExamplesPage < Page
      def initialize(site, base, dir, tech, tech_info)
        @site = site
        @base = base
        @dir = dir
        @name = 'index.html'
  
        self.process(@name)
        self.read_yaml(File.join(base, '_layouts'), 'examples.html')
  
        self.data['title'] = tech + " - Examples"
        self.data['title_meta'] = tech + " - Examples"
        self.data['tech'] = tech
      end
    end
  
    class ExamplesPageGenerator < Generator
      safe true
      
      def generate(site)
  
        # Examples pages generator according to technology 'examples'
        site.data['_data']['technologies'].select { |tech|  tech['examples'] }.each do |tech|
           site.pages << ExamplesPage.new(site, site.source, File.join(tech['slug'], '/examples/'), tech['slug'], tech)
        end
      end
  
  end
  end
  