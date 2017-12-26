module SortItemsFilter
  def sort_items items
      items = !items.nil? ? items : JSON.parse(IO.read('_app/_data/autodoc.json'))

      # Filters items with api_tag and kind class or typedeff
      items_alias = set_alias filter_kind items

      # Separates items with carto namespace to be sorted before being displayed
      items_namespace = (filter_cartonamespace items_alias).sort_by { |item| item['alias'] }
      items_nonamespace = (items_alias - items_namespace).sort_by { |item| item['alias'] }.reverse

      items_namespace + items_nonamespace
  end
  private 
  # Filters items with api tag
  def filter_kind items
    items.select do |item|
        enum_tag = item['tags'].find{ |tag| tag['title'] == 'enum'}
        if ((item['kind'] == 'class' or item['kind'] == 'typedef'))
          item
        elsif !enum_tag.nil?
          item['kind'] = 'enum'
          item
      end
    end
  end
  # Filters items with carto. namespace
  def filter_cartonamespace items
    items.select {|i| i if i['alias'].include? 'carto.'}
  end

  # Set alias to unify name (in clases and typedefs) in order to be sorted
  def set_alias items
    items.select do |item|
      if item['kind'] == 'class' or item['kind'] == 'enum'
        member_name = item['tags'].find{ |tag| tag['title'] == 'memberof'}
        alias_name = member_name.nil? ? item['name'] : member_name['description'] + '.' + item['name']
        item['alias'] = alias_name
      elsif item['kind'] == 'typedef'
        item['alias'] = item['name']
      end
    end
  end
end

Liquid::Template.register_filter(SortItemsFilter)