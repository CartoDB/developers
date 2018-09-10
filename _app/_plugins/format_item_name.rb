module FormatItemName
  def format_item_name name
    name.gsub('-', ' ').capitalize().gsub('carto', 'CARTO').gsub('Carto', 'CARTO')
  end
end

Liquid::Template.register_filter(FormatItemName)