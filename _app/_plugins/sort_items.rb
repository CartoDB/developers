module SortItemsFilter
  def sort_items( items )
      items = !items.nil? ? items : JSON.parse(IO.read('_app/_data/autodoc.json'))
      items_classes = items.select { |item|  item['kind'] == 'class' or item['kind'] == 'typedef'}
      items_classes.map do |item|
        if item['kind'] == 'class'
          member_name = item['tags'].find{ |tag| tag['title'] == 'memberof'}
          alias_name = member_name.nil? ? item['name'] : member_name['description'] + '.' + item['name']
          item['alias'] = alias_name
        elsif item['kind'] == 'typedef'
          item['alias'] = item['name']
        end
      end
      items_classes.sort_by { |item| item['alias'] }
  end
end

Liquid::Template.register_filter(SortItemsFilter)