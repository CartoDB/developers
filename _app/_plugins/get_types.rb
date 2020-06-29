module GetTypes
    # Usage: {{ items | get_types }}
    def get_types items
        if items
            items.map do |item|
                type_name = item['tags'].find{ |tag| tag['title'] == 'typedef'}
                type_name['name'] if item['kind'] == 'type'
            end
        end
    end
  end
  
  Liquid::Template.register_filter(GetTypes)