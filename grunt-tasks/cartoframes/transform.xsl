<?xml version="1.0"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
  <xsl:template match="/">
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="//document">
    <xsl:apply-templates select="@*|node()/*" />
  </xsl:template>

 <xsl:template match="section">
    <div class="section">
      <xsl:apply-templates select="@*|node()" />
    </div>
  </xsl:template>

 <xsl:template match="paragraph">
    <p>
      <xsl:copy-of select="node()"/>
    </p>
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="literal">
    <code><span class="pre"><xsl:value-of select="." /></span></code>
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="field_list">
    <table>
    <tbody>
        <xsl:apply-templates select="@*|node()" />
    </tbody>
    </table>
  </xsl:template>

  <xsl:template match="field">
    <tr>
      <xsl:apply-templates select="@*|node()" />
    </tr>
  </xsl:template>

  <xsl:template match="field_name">
    <th><xsl:value-of select="node()" /></th>
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="field_body">
    <td>
      <xsl:apply-templates select="@*|node()" />
    </td>
  </xsl:template>

  <xsl:template match="rubric">
    <a class="rubric"><xsl:value-of select="."/></a>
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="literal_block">
    <div class="code highlight-default">
      <div class="highlight">
        <pre>
          <xsl:copy-of select="node()"/>
        </pre>
      </div>
    </div>
    <xsl:apply-templates select="@*|node()" />
  </xsl:template>

  <xsl:template match="bullet_list">
    <ul>
      <xsl:apply-templates select="@*|node()" />
    </ul>
  </xsl:template>

  <xsl:template match="list_item">
    <li>
      <xsl:apply-templates select="@*|node()" />
    </li>
  </xsl:template>

  <xsl:template match="desc">
    <dl>
      <dt>
        <xsl:value-of select="./desc_signature/desc_name" />
      </dt>
      <dd>
        <xsl:apply-templates select="desc_content/*" />
      </dd>
    </dl>
  </xsl:template>


</xsl:stylesheet>