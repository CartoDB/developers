require 'json'

PROJECT_NAME = ARGV[0]
SOURCES_PATH = ARGV[1]
CONTENT_TYPE = ARGV[2]
MAIN_FILE = ARGV[3]
FILE_FORMAT = 'fjson'

JEKYLL_PROJECT_BASE_PATH_NAME = "_app/#{PROJECT_NAME}/_includes/#{CONTENT_TYPE}"
JEKYLL_PROJECT_BASE_PATH = "#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content"

def convert_fjson(relative_path)
  source_absolute_path = "#{SOURCES_PATH}/#{relative_path}"
  jekyll_absolute_path = "#{JEKYLL_PROJECT_BASE_PATH}/#{relative_path}"

  FileUtils.mkdir_p(jekyll_absolute_path) unless Dir.exists?(jekyll_absolute_path)
  
  file_fjson = File.read("#{source_absolute_path}.#{FILE_FORMAT}")
  data_hash = JSON.parse(file_fjson)
  html = data_hash['body']
  title = data_hash['current_page_name'].split('.')
  dir = title.first(title.length - 1).join('/')
  name = title.pop()

  file_html = File.open("#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content/#{relative_path}.html", "w")
  file_html.puts(html)
  file_html.close
end

convert_fjson("#{MAIN_FILE}")