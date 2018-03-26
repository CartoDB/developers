module SortItemsCartoGLFilter
  def sort_items_cartogl items
    set_alias_cartogl filter_kind_cartogl add_namespace_members_cartogl items
  end

  private 
    # Adds static members of namespaces to items list
  def add_namespace_members_cartogl items
    items.each { |item| items.concat item['members']['static'] if item['kind'] == 'namespace' }
  end

  # Filters items with kind class, typedef, enum or constant
  def filter_kind_cartogl items
    items.select do |item|
        enum_tag = item['tags'].find{ |tag| tag['title'] == 'enum'}
        if ((item['kind'] == 'class' or item['kind'] == 'typedef' or item['kind'] == 'constant' or item['kind'] == 'namespace'))
          item
        elsif !enum_tag.nil?
          item['kind'] = 'enum'
          item
      end
    end
  end

  # # Filters items with carto. namespace
  # def filter_cartonamespace items
  #   items.select {|i| i if i['alias'].include? 'carto.'}
  # end

  # Set alias to unify name (in clases, enums, constants and typedefs) in order to be sorted
  def set_alias_cartogl items
    items.select do |item|
      if item['kind'] == 'class' or item['kind'] == 'enum' or item['kind'] == 'constant'
        member_name = item['tags'].find{ |tag| tag['title'] == 'memberof'}
        alias_name = member_name.nil? ? item['name'] : member_name['description'] + '.' + item['name']
        item['alias'] = alias_name
      elsif item['kind'] == 'typedef' or item['kind'] == 'namespace'
        item['alias'] = item['name']
      end
    end.sort_by { |item| item['alias'].downcase }
  end
end

Liquid::Template.register_filter(SortItemsCartoGLFilter)