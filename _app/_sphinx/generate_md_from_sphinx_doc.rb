require 'erb'
require 'fileutils'

PROJECT_NAME = ARGV[0]
SPHINX_SOURCES_PATH = ARGV[1]
CONTENT_TYPE = ARGV[2]

if not PROJECT_NAME or not SPHINX_SOURCES_PATH
  puts "Usage: ruby generate_md_from_sphinx_doc.rb <sphinx_source_path>"
  exit 1
end

FILTER_FILE = "_app/_sphinx/pandoc-sourcecode-remove-filter.py"
JEKYLL_PROJECT_BASE_PATH = "_app/#{PROJECT_NAME}/_includes/#{CONTENT_TYPE}/imported_content"
PANDOC_COMMAND = "pandoc -f rst -t gfm --base-header-level=2 --filter=#{FILTER_FILE} %s -o %s"


def create_file_entry(relative_path)
  source_absolute_path = "#{SPHINX_SOURCES_PATH}/#{relative_path}"
  jekyll_absolute_path = "#{JEKYLL_PROJECT_BASE_PATH}/#{relative_path}"
  if File.directory?(source_absolute_path) and not File.basename(relative_path).start_with?('_')

    Dir.entries(source_absolute_path).each do |e|
      if not ['.', '..'].include?(e)
        jekyll_absolute_path.squeeze!('/')
        puts "Creating dir #{jekyll_absolute_path}"
        FileUtils.mkdir_p(jekyll_absolute_path) unless Dir.exists?(jekyll_absolute_path)
        create_file_entry("#{relative_path}/#{e}")
      end
    end
  else
    markdown_filename = "#{JEKYLL_PROJECT_BASE_PATH}/#{relative_path}".gsub(".rst", ".md")
    if File.extname(relative_path) == ".rst"
      markdown_filename.squeeze!('/')
      puts "Creating file #{markdown_filename}"
      @project_page = File.basename(relative_path, ".*")
      @full_project_page = "#{File.dirname(relative_path)}/#{@project_page}"
      @full_project_page.squeeze!('/')
      system(PANDOC_COMMAND % [source_absolute_path, markdown_filename])
    end
  end
end

create_file_entry('/')