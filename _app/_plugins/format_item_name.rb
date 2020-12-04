module FormatItemName
  def format_item_name name
    name.gsub('-', ' ').gsub('carto', 'CARTO').gsub('Carto', 'CARTO')
  end
end

Liquid::Template.register_filter(FormatItemName)