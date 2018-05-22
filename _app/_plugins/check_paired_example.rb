module CheckPairedExample
    # For cartovl examples, using example tags
    # Returns true if it does not contain a paired example, then it needs a placeholder for string tab
    # Usage: {{ example_tags | check_paired_example: captioin }}
    def check_paired_example example_tags, caption
        if /(\(String)\)/.match(caption).nil? and caption
            example_tags.find { |e| e['caption'] == (caption + ' (String)') or e['caption'] == (caption + '(String)')} ? false : true
        else
            true
        end
    end
  end
  
  Liquid::Template.register_filter(CheckPairedExample)