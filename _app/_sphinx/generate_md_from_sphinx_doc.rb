require 'erb'

PROJECT_NAME = ARGV[0]
SPHINX_SOURCES_PATH = ARGV[1]
if ARGV.length == 3
  DOC_TYPE = ARGV[2]
else
  DOC_TYPE = 'guides'
end

if not PROJECT_NAME or not SPHINX_SOURCES_PATH
  puts "Usage: ruby generate_md_from_sphinx_doc.rb <sphinx_source_path>"
  exit 1
end

JEKYLL_TPL_ERB = "project_tpl.erb"
FILTER_FILE = "_app/_sphinx/pandoc-sourcecode-remove-filter.py"
# JEKYLL_PROJECT_BASE_PATH = "../../_app/#{PROJECT_NAME}/guides"
JEKYLL_PROJECT_BASE_PATH = File.join("_app", PROJECT_NAME, "_includes", DOC_TYPE, "imported_content")
# PANDOC_COMMAND = "pandoc -f rst -t gfm --base-header-level=2 --filter=#{FILTER_FILE} %s -o %s"
PANDOC_COMMAND = "pandoc -f rst -t gfm --base-header-level=2 --filter=#{FILTER_FILE} %s -o %s"


def create_file_entry(relative_path)
  source_absolute_path = File.join(SPHINX_SOURCES_PATH, relative_path)
  jekyll_absolute_path = File.join(JEKYLL_PROJECT_BASE_PATH, relative_path)
  if File.directory?(source_absolute_path) and not File.basename(relative_path).start_with?('_')
    
    Dir.entries(source_absolute_path).each do |e|
      if not ['.', '..'].include?(e)
        jekyll_absolute_path.squeeze!('/')
        puts "Creating dir #{jekyll_absolute_path}"
        FileUtils.mkdir_p(jekyll_absolute_path) unless Dir.exists?(jekyll_absolute_path)
        create_file_entry(File.join(relative_path, e))
      end
    end
  else
      puts "skipping"
  end
  if true
      markdown_template_filename = File.join(JEKYLL_PROJECT_BASE_PATH, relative_path).gsub(".rst", ".tpl.md")
    markdown_filename = File.join(JEKYLL_PROJECT_BASE_PATH, relative_path).gsub(".rst", ".md")
    if File.extname(relative_path) == ".rst"
      puts "Creating file #{jekyll_absolute_path}"
      @project_page = File.basename(relative_path, ".*")
      @full_project_page = File.join(File.dirname(relative_path), @project_page)
      @full_project_page.squeeze!('/')
      renderer = ERB.new(File.read("_app/_sphinx/project_tpl.erb"))
      File.open(markdown_template_filename, 'w') { |file| file.write(renderer.result()) }
      puts PANDOC_COMMAND % [source_absolute_path, markdown_filename]
      system(PANDOC_COMMAND % [source_absolute_path, markdown_filename])
    end
  end
end

create_file_entry('/')
