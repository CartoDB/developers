module OnlyKeepValue
    # Keeps only the value
    # Usage: {{ items | only_keep_value }}
    def only_keep_value items
        if items.is_a?(Array)
            items.map do |item|
                check_item item
            end
        end
    end

    private
    def check_item item
        if item.is_a?(Hash)
            if item.keys.include?("description")
                check_item(item["description"])
            elsif item.keys.include?("children")
                only_keep_value(item["children"])
            else
                item['value']
            end
        end
    end
  end
  
  Liquid::Template.register_filter(OnlyKeepValue)