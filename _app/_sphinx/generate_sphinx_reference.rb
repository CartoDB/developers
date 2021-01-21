require 'json'
require 'fileutils'

PROJECT_PATH = ARGV[0]
SOURCES_PATH = ARGV[1]
CONTENT_TYPE = ARGV[2]
FILE_NAME = ARGV[3]
FILE_FORMAT = 'fjson'

JEKYLL_PROJECT_BASE_PATH_NAME = "_app/#{PROJECT_PATH}/_includes/#{CONTENT_TYPE}"
JEKYLL_PROJECT_BASE_PATH = "#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content"

def convert_fjson(file_name)
  source_absolute_path = "#{SOURCES_PATH}/#{file_name}"

  FileUtils.mkdir_p(JEKYLL_PROJECT_BASE_PATH) unless Dir.exists?(JEKYLL_PROJECT_BASE_PATH)
  file_fjson = File.read("#{source_absolute_path}.#{FILE_FORMAT}")
  data_hash = JSON.parse(file_fjson)
  html = data_hash['body']
  title = data_hash['current_page_name'].split('.')
  dir = title.first(title.length - 1).join('/')
  name = title.pop()

  file_html = File.open("#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content/#{file_name}.html", "w")
  file_html.puts(html)
  file_html.close
end

convert_fjson("#{FILE_NAME}")