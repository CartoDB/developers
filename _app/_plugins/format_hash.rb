module FormatHash
  # Filters methods of a parent and sorts them by name
  # Usage: {{ title | format_hash }}
  def format_hash title
    title.gsub(' ', '-').gsub('/', '-').gsub('&', 'and').gsub('.', '-').downcase
  end
end

Liquid::Template.register_filter(FormatHash)
