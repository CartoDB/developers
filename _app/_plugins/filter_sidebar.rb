module FilterSidebar
  # Usage: {{ sidebar | filter_sidebar: depth }}
  def filter_sidebar sidebar, depth
    if sidebar
        max_depth = get_max_depth sidebar
        sidebar.map do |item|
          item['location'].split('/')[max_depth - depth] if item['depth'] == depth
        end.uniq.compact if max_depth >= depth
    else
      puts "On premise documentation could not be loaded"
    end
  end


  private 
  def get_max_depth sidebar
    sidebar.max {|a,b| a['depth'] <=> b['depth'] }['depth']
  end
end

Liquid::Template.register_filter(FilterSidebar)