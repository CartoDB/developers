<?xml version="1.0"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
  <xsl:output method="xml" omit-xml-declaration="no" indent="yes" encoding="utf-8"? />

  <xsl:template match="/">
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="@*|node()">
    <xsl:call-template name="templatename"/>
  </xsl:template>

  <xsl:template name="templatename">
    <xsl:choose>
      <xsl:when test="name(.) = 'document'" >
        <?xml version="1.0" encoding="utf-8"?>
        <!DOCTYPE document PUBLIC "+//IDN docutils.sourceforge.net//DTD Docutils Generic//EN//XML" "http://docutils.sourceforge.net/docs/ref/docutils.dtd">
        <xsl:element name="document">
          <xsl:attribute name="source">
              <xsl:value-of select="@source"/>
          </xsl:attribute>
          <xsl:apply-templates select="@*|node()" />
        </xsl:element>
      </xsl:when>
      <xsl:when test="name(.) = 'reference'" >
        <xsl:element name="a">
          <xsl:attribute name="href">
              <xsl:value-of select="@refid"/>
          </xsl:attribute>
          <xsl:value-of select="."/>
        </xsl:element>
      </xsl:when>
      <xsl:when test="name(.) = 'title_reference'" >
         <xsl:element name="cite">
            <xsl:value-of select="."/>
          </xsl:element>
      </xsl:when>
      <xsl:when test="name(.) = 'literal'" >
         <!-- code ?-->
      </xsl:when>
      <xsl:when test="name(.) = 'literal_strong'" >
         <xsl:element name="strong">
            <xsl:value-of select="."/>
          </xsl:element>
      </xsl:when>
      <xsl:when test="name(.) = 'literal_emphasis'" >
         <xsl:element name="em">
            <xsl:value-of select="."/>
          </xsl:element>
      </xsl:when>
      <xsl:otherwise>
        <xsl:copy>
            <xsl:copy-of select="@*" />
            <xsl:apply-templates select="@*|node()"/>
        </xsl:copy>
      </xsl:otherwise>
    </xsl:choose>
  </xsl:template>

</xsl:stylesheet>