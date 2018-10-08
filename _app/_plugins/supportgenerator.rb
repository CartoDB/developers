module Jekyll

  class SupportPage < Page
    def initialize(site, base, dir, tech, guide, first, content, tech_info, guide_name)

      @site = site
      @base = base
      @dir = dir
      @name = 'index.html'

      self.process(@name)
      self.read_yaml(File.join(base, '_layouts'), 'support.html')

      self.data['title'] = tech_info["overview_name"] + " - " + guide_name
      self.data['title_meta'] = tech_info["overview_name"] + " - " + guide_name
      self.data['subheader'] = "Prueba subheader"
      self.data['guide'] = guide
      self.data['tech'] = tech
      self.data['imported_content'] = content
      regex = /^(?!\w).+$/;
      self.data['description'] = content.gsub(regex, "").gsub(/^\n+/, "").lines.first

      if first
        add = File.join(site.baseurl, dir, '/')
        r =  File.join('/',tech, 'support/')
          redirect = RedirectPage.new(site, site.source, r, add)
          redirect.render(site.layouts, site.site_payload)
          redirect.write(site.dest)
          site.pages << redirect
      end
       
    end
  end

  class SupportPageGenerator < Generator
    safe true
    
    def generate(site)

      # Support pages generator according to technology
      site.data['_data']['technologies'].select { |tech|  tech['support'] }.each do |tech|
         pageGenerator site, tech['slug']
      end
    end

    def pageGenerator site, tech_name
      technology = site.data['_data']['technologies'].select{|item| tech_name == item["slug"]}
      tech_info = technology.first
      tech_data = generate_versions site, tech_name

      tech_data['_data']['sidebar_support'].each do |guide|

        order = guide['filename'].split('-').first
        guide_file = get_guide_file order, guide['location']
        guide_name = guide_file.sub('.md', '')
        guide_title = guide_name.gsub("-", " ").capitalize

        file_namename = File.join('_app', tech_name, '_includes/support/imported_content', guide['filename'])
        file_content = File.read(file_namename);

        site.pages << SupportPage.new(site, 
          site.source, 
          File.join( tech_name, 'support', guide_name), 
          tech_name , 
          guide['filename'], 
          guide == tech_data['_data']['sidebar_support'].first, 
          file_content,
          tech_info,
          guide_title)
      end if tech_data['_data']['sidebar_support']
    end

    def check_order order
      order == "00" ? true : order.reverse.to_i.to_s == order.reverse or order.reverse.to_i.to_s == order.reverse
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
          version = tech_name.split('/')[1].gsub('.', '')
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