---
layout: null
---

{%-capture reference-%}
    {%-for data in site.data -%}
        {%-assign slug = data[0]-%}
        {%-if data[1]._data.autodoc -%}
        {
            {%-assign autodoc = data[1]._data.autodoc | filter_apitag | only_keep_value-%}
            {%-capture autodocContent-%}
                {%-for element in autodoc -%}
                    {{-element-}}
                {%-endfor-%}
            {%-endcapture-%}
            {%-assign technology = site.data._data.technologies | where_exp: "tech", "tech.slug == slug" | first-%}
            {%-assign title = technology.overview_name-%}
            {% assign tags = site.data[{{slug}}]._data.autodoc | filter_apitag %}
            "content":{{autodocContent | strip_html | strip_newlines | jsonify}},
            "technology":"{{slug}}",
            "title":"{{title}} - Reference API",
            "type":"reference",
            "url":"{{site.baseurl}}/{{slug}}/reference"
        },
        {%-endif-%}
    {%-endfor-%}
{%-endcapture-%}

{%-capture guides-%}
    {%-for data in site.data -%}
        {%assign slug = data[0]%}
        {%-for file in data[1]._data.sidebar_guides-%}
            {%-capture file_content-%}
                {% include_absolute  {{slug}}/_includes/guides/imported_content/{{file.location}} %}
            {%- endcapture -%}
            {%- assign size = file.location | size | minus: 3 -%}
            {%-assign sectionUrlName = file.location | slice: 0, size -%}
            {%-assign numberElements = sectionUrlName | split: "/" | size -%}
            {% if numberElements > 1 %}
                {%-assign title = sectionUrlName | split: "/" | last -%}
            {% else %}
                {%- assign size = sectionUrlName | size | minus: 3 -%}
                {%-assign sectionUrlName = sectionUrlName | slice: 3, size -%}
                {%-assign title = sectionUrlName -%}
            {%endif%}
            {%-assign title = title | replace: '-', ' ' -%}
            {
                "content":{{file_content | liquify | markdownify | strip_html | strip_newlines | jsonify}},
                "technology":"{{slug}}",
                "title":"{{title}}",
                "type":"guide",
                "url":"{{site.baseurl}}/{{slug}}/guides/{{sectionUrlName}}"
            },
        {%-endfor-%}
    {%-endfor-%}
{%-endcapture-%}

{%-capture support-%}
    {%-for data in site.data -%}
        {%assign slug = data[0]%}
        {%-for file in data[1]._data.sidebar_support-%}
            {%-capture file_content-%}
                {%- include_absolute  {{slug}}/_includes/support/imported_content/{{file.location}} -%}
            {%- endcapture -%}
            {%- assign size = file.location | size | minus: 6 -%}
            {%- assign sectionUrlName = file.location | slice: 3, size -%}
            {%- assign title = sectionUrlName | replace: '-', ' '-%}
            {
                "content":{{file_content | liquify | markdownify | strip_html | strip_newlines | jsonify}},
                "technology":"{{slug}}",
                "title":"{{title}}",
                "type":"support",
                "url":"{{site.baseurl}}/{{slug}}/support/{{sectionUrlName}}"
            },
        {%-endfor-%}
    {%-endfor-%}
{%-endcapture-%}

var searchIndex = [
    {{reference}}
    {{guides}}
    {{support}}
]