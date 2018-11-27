module GetMethodsCartoVL
  # Filters methods of a parent and sorts them by name
  # Usage: {{ items | get_methods: parent }}
  def get_methods_cartovl items, parent
  	items.select do |item|
      # item if item['memberof'] == parent['name'] and item['kind'] != 'class'
      item if item['memberof'] == parent['name']
  	end.push(parent['members']['instance']).flatten.sort_by { |item| item['name']}
  end

end

Liquid::Template.register_filter(GetMethodsCartoVL)