module GetMethods
  # Filters methods of a parent and sorts them by name
  # Usage: {{ items | get_methods: parent }}
  def get_methods items, parent
    items.select do |item|
    	item if item['memberof'] == parent['name'] and item['context']['file'] == parent['context']['file']
  	end.sort_by { |item| item['name']}
end

end

Liquid::Template.register_filter(GetMethods)