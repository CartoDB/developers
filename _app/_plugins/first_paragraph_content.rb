module FirstParagraphContent
    # Returns the first paragraph of a markdown file
    # Usage: {{ items | first_paragraph_content }}
    def first_paragraph_content content
        regex = /^(?!\w).+$/;
        return content.gsub(regex, "").gsub(/^\n+/, "").lines.first;
    end
end
  
Liquid::Template.register_filter(FirstParagraphContent)