module FilterSidebar
  # Usage: {{ sidebar | filter_sidebar }}
  def filter_sidebar sidebar
        depth = get_max_depth sidebar
        sidebar.map do |item|
          item['location'].split('/')[0]
        end.uniq if depth >= 3
  end


  private 
  def get_max_depth sidebar
  	sidebar.max {|a,b| a['depth'] <=> b['depth'] }['depth']
  end
end

Liquid::Template.register_filter(FilterSidebar)