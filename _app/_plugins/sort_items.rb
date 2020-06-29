module SortItemsFilter
  def sort_items items
    set_alias filter_kind add_namespace_members items
  end

  private 
    # Adds static members of namespaces to items list
  def add_namespace_members items
    if items
      items.each { |item| items.concat item['members']['static'] if item['kind'] == 'namespace' }
    end
  end

  # Filters items with kind class, typedef, enum or constant
  def filter_kind items
    if items
      items.select do |item|
          enum_tag = item['tags'].find{ |tag| tag['title'] == 'enum'}
          if ((item['kind'] == 'class' or item['kind'] == 'typedef' or item['kind'] == 'constant'))
            item
          elsif !enum_tag.nil?
            item['kind'] = 'enum'
            item
        end
      end
    end
  end

  # Filters items with carto. namespace
  def filter_cartonamespace items
    if items
      items.select {|i| i if i['alias'].include? 'carto.'}
    end
  end

  # Set alias to unify name (in clases, enums, constants and typedefs) in order to be sorted
  def set_alias items
    if items
      items.select do |item|
        if item['kind'] == 'class' or item['kind'] == 'enum' or item['kind'] == 'constant'
          member_name = item['tags'].find{ |tag| tag['title'] == 'memberof'}
          alias_name = member_name.nil? ? item['name'] : member_name['description'] + '.' + item['name']
          item['alias'] = alias_name
        elsif item['kind'] == 'typedef'
          item['alias'] = item['name']
        end
      end.sort_by { |item| item['alias'].downcase }
    end
  end
end

Liquid::Template.register_filter(SortItemsFilter)