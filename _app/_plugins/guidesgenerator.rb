module Jekyll
  class GuidePage < Page
    def initialize(site, base, dir, tech, guide, first, content, tech_info, guide_name)

      @site = site
      @base = base
      @dir = dir
      @name = 'index.html'

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'guide.html')
      
      self.data['title'] = tech_info["overview_name"] + " - " + guide_name
      self.data['title_meta'] = tech_info["overview_name"] + " - " + guide_name
      self.data['guide'] = guide
      self.data['tech'] = tech
      self.data['imported_content'] = content
      regex = /^(?!\w).+$/;
      self.data['description'] = content.gsub(regex, "").gsub(/^\n+/, "").lines.first
      if first
        add = File.join(site.baseurl, dir, '/')
        r = (tech == 'fundamentals' or tech == 'styling' or tech == 'gmaps' or tech == 'amazon-location' or tech == 'mapbox') ? File.join('/', tech, '/') : File.join('/', tech, 'guides/')
          redirect = RedirectPage.new(site, site.source, r, add)
          redirect.render(site.layouts, site.site_payload)
          redirect.write(site.dest)
          site.pages << redirect
      end
    end
  end

  class GuidePageGenerator < Generator
    safe true
    
    def generate(site)
      # Guides generator according to technology
      site.data['_data']['technologies'].select { |tech|  tech['guide'] }.each do |tech|
         pageGenerator site, tech['slug']
      end
    end

    def pageGenerator site, tech_name
      sidebar = (tech_name == 'fundamentals' or tech_name == 'styling') ? 'sidebar' : 'sidebar_guides'
      
      technology = site.data['_data']['technologies'].select{|item| tech_name == item["slug"]}
      tech_info = technology.first
      tech_data = generate_versions site, tech_name

      tech_data['_data'][sidebar].each do |guide|

        order = guide['filename'].split('-').first
        guide_file = get_guide_file order, guide['location']
        guide_name = guide_file.sub('.md', '')
        guides_default = (tech_name == 'fundamentals' or tech_name == 'styling') ? '' : 'guides'
        guide_title = guide_name.gsub("-", " ").capitalize

        file_namename = File.join('_app', tech_name, '_includes/'+ guides_default +'/imported_content', guide['location'])
        file_content = File.read(file_namename);

        site.pages << GuidePage.new(site, 
          site.source, 
          File.join(tech_name, guides_default , guide_name), 
          tech_name, 
          guide['filename'], 
          guide == tech_data['_data'][sidebar].first, file_content, 
          tech_info,
          guide_title)
      end if tech_data['_data'][sidebar]
    end

    def get_keys h
      h.each_with_object([]) do |(k,v),keys|      
        keys << k
        # keys.concat(get_keys(v)) if v.is_a? Hash
      end
    end

    def check_order order
      order == "00" ? true : order.reverse.to_i.to_s == order.reverse or order.to_i.to_s == order
    end

    def get_guide_file order, guide_location
      if check_order order
        order == guide_location.gsub('.md','') ? guide_location : guide_location.gsub(guide_location.split('-').first + '-', '').gsub('.md','')
      elsif !order.nil?
        guide_location.gsub('.md', '')
      end
    end

    def generate_versions site, tech_name
      if tech_name.include?('/')
          name = tech_name.split('/')[0];
          version = tech_name.split('/')[1].gsub('.', '');
          site.data[name][version]
      else 
        site.data[tech_name]
      end
    end
  end

    # a class for generating the redirect pages.
  class RedirectPage < Page
    def initialize(site, base, path, destination)

      @site = site
      @base = base
      @dir  = path
      @name = 'index.html'
      self.process(@name)

      self.read_yaml(File.join(base, '_layouts'), 'redirect.html')
      self.data['source_url'] = destination
    end

  end

end
