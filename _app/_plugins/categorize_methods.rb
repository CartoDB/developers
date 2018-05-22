module CategorizeMethods
    # For cartovl examples, using methods array
    # Returns hash of methods separated in functions and members)
    # Usage: {{ methods | categorize_methods }}
    def categorize_methods methods
        functions = methods.select{ |method| method['kind'] == 'function'}
        {
            'functions' =>  methods.select{ |method| method['kind'] == 'function'},
            'members' => methods - functions
        }
    end
  end
  
  Liquid::Template.register_filter(CategorizeMethods)