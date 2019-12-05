module FilterLazyIFrame
  # Usage: {{ content | filter_lazy_iframe }}

  def filter_lazy_iframe content
      return content.gsub("data-srcdoc", "srcdoc").gsub("data-srcDoc", "srcdoc")
  end
end

Liquid::Template.register_filter(FilterLazyIFrame)