module FilterLazyIFrame
  # Usage: {{ content | filter_lazy_iframe }}

  def filter_lazy_iframe content
      regex = /data-srcdoc/;
      return content.gsub(regex, "srcdoc")
  end
end

Liquid::Template.register_filter(FilterLazyIFrame)