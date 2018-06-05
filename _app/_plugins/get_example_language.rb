module GetExampleLanguage
    # For cartovl examples, using example caption
    # If it contains string '(String)' in caption it should be placed in String Language tab
    # If not it should be placed in Javascript Language tab
    # Usage: {{ example_caption | get_example_language }}
    def get_example_language example_caption
        # REGEX_STRING = Regexp.new(/(\(String)\)/)
        # example_caption[/(\(String)\)/].nil? ? false : true
        /(\(String)\)/.match(example_caption).nil? ? 'javascript' : 'string'
    end
  end
  
  Liquid::Template.register_filter(GetExampleLanguage)