PROJECT_NAME = ARGV[0]
JEKYLL_GUIDES_PROJECT_BASE_PATH = "_app/#{PROJECT_NAME}/_includes/guides/imported_content"

def remove_extra_sections
  puts JEKYLL_GUIDES_PROJECT_BASE_PATH
  if File.directory?(JEKYLL_GUIDES_PROJECT_BASE_PATH)
    files =  Dir.glob("#{JEKYLL_GUIDES_PROJECT_BASE_PATH}/**/*.md")
    
    files.each do |file|
      parent = File.dirname(file)
      filename = File.basename(file, '.md')
      dir_name_exists_at_the_same_level = File.exist?(parent + '/' + filename)
      if dir_name_exists_at_the_same_level	 		
        puts "Deleting #{file}"
        File.delete(file) 
      end
    end
  end
end

remove_extra_sections
