module Jekyll

  class OverviewPage < Page
    def initialize(site, base, dir, tech, tech_info)
      @site = site
      @base = base
      @dir = dir
      @name = 'index.html'

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'overview.html')

      self.data['title'] = tech_info["overview_name"] + " - Home"
      self.data['title_meta'] = tech_info["overview_name"] + " - Home"
      self.data['tech'] = tech
    end
  end

  class OverviewPageGenerator < Generator
    safe true
    
    def generate(site)

      # Overview pages generator according to technology
      site.data['_data']['technologies'].select { |tech|  tech['overview'] }.each do |tech|
         site.pages << OverviewPage.new(site, site.source, File.join(tech['slug']), tech['slug'], tech)
      end
    end

end
end