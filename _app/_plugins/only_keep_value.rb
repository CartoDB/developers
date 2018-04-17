module OnlyKeepValue
    # Keeps only the value
    # Usage: {{ items | only_keep_value }}
    def only_keep_value items
        docText = ""
        if items.is_a?(Array)
            items.map do |item|
                if item.is_a?(Array) || item.is_a?(Hash)
                    docText = docText + check_item(item)
                end
            end
        end
        return docText
    end

    private
    def check_item item
        docText = ""
        item.each {|key, value|
            if value.is_a?(Array)
                docText = docText + only_keep_value(value)
            elsif value.is_a?(Hash)
                docText = docText + check_item(value)
            elsif key == "description"
                docText = docText + value.to_s + " "
            elsif key == "name"
                docText = docText + value.to_s + " "
            elsif key == "value"
                docText = docText + value.to_s + " "
            end
        }
        return docText
        # if item.is_a?(Hash)
        #     if item.keys.include?("description")
        #         check_item(item["description"])
        #     elsif item.keys.include?("children")
        #         only_keep_value(item["children"])
        #     else
        #         item['value']
        #         item['name']
        #     end
        # end
    end
  end
  
  Liquid::Template.register_filter(OnlyKeepValue)