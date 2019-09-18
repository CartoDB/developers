require 'json'

PROJECT_NAME = ARGV[0]
SOURCES_PATH = ARGV[1]
CONTENT_TYPE = ARGV[2]

JEKYLL_PROJECT_BASE_PATH_NAME = "_app/#{PROJECT_NAME}/_includes/#{CONTENT_TYPE}"
JEKYLL_PROJECT_BASE_PATH = "#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content"

def convert_fjson(relative_path)
  source_absolute_path = "#{SOURCES_PATH}/#{relative_path}"
  jekyll_absolute_path = "#{JEKYLL_PROJECT_BASE_PATH}/#{relative_path}"

  if File.directory?(source_absolute_path) and not File.basename(relative_path).start_with?('_')
    Dir.entries(source_absolute_path).each do |e|
      if not ['.', '..'].include?(e)
        jekyll_absolute_path.squeeze!('/')
        puts "Creating dir #{jekyll_absolute_path}"
        FileUtils.mkdir_p(jekyll_absolute_path) unless Dir.exists?(jekyll_absolute_path)
        convert_fjson("#{relative_path}/#{e}")
      end
    end
  else
    if ((File.extname("#{relative_path}") == ".fjson") and
       File.basename(relative_path).start_with?('cartoframes') and
       (relative_path != 'cartoframes.fjson'))
      filename = File.basename("#{relative_path}", ".fjson")
      puts "Creating file #{filename}"
      file_fjson = File.read("#{source_absolute_path}")
      data_hash = JSON.parse(file_fjson)
      html = data_hash['body']
      title = data_hash['current_page_name'].split('.')
      dir = title.first(title.length - 1).join('/')
      name = title.pop()
      FileUtils.mkdir_p("#{JEKYLL_PROJECT_BASE_PATH}/#{dir}") unless Dir.exists?("#{JEKYLL_PROJECT_BASE_PATH}/#{dir}")
      file_html = File.open("#{JEKYLL_PROJECT_BASE_PATH_NAME}/imported_content/#{dir}/#{name}.html", "w")
      file_html.puts(html)
      file_html.close
    end
  end
end

convert_fjson('/')