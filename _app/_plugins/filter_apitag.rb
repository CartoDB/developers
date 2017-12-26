module FilterApiTag
  # Filters items with api tag
  # Usage: {{ items | filter_apitag }}
  def filter_apitag items
    items.select do |item|
        item['tags'].map{ |tag| tag['title'] }.include? 'api'
    end
  end
end

Liquid::Template.register_filter(FilterApiTag)