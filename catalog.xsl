<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" encoding="UTF-8" indent="yes"/>
<xsl:template match="/catalogo">
  <div class="cards">
    <xsl:for-each select="juego">
      <xsl:sort select="titulo"/>
      <article class="game">
        <p class="meta"><xsl:value-of select="plataforma"/> · <xsl:value-of select="genero"/> · Clasificación <xsl:value-of select="clasificacion"/></p>
        <h3><xsl:value-of select="titulo"/></h3>
        <p><xsl:value-of select="descripcion"/></p>
        <p class="price"><xsl:value-of select="format-number(precio,'0.00')"/> <xsl:value-of select="precio/@moneda"/></p>
      </article>
    </xsl:for-each>
  </div>
  <div class="tabla-wrap">
    <table>
      <caption>Inventario: <xsl:value-of select="count(juego)"/> juegos, precio promedio <xsl:value-of select="format-number(sum(juego/precio) div count(juego),'0.00')"/> USD</caption>
      <thead>
        <tr><th scope="col">ID</th><th scope="col">Título</th><th scope="col">Plataforma</th><th scope="col">Género</th><th scope="col">Clasif.</th><th scope="col">Stock</th><th scope="col">Precio (USD)</th></tr>
      </thead>
      <tbody>
        <xsl:for-each select="juego">
          <tr>
            <th scope="row"><xsl:value-of select="@id"/></th>
            <td><xsl:value-of select="titulo"/></td>
            <td><xsl:value-of select="plataforma"/></td>
            <td><xsl:value-of select="genero"/></td>
            <td><xsl:value-of select="clasificacion"/></td>
            <td><xsl:value-of select="stock"/></td>
            <td><xsl:value-of select="format-number(precio,'0.00')"/></td>
          </tr>
        </xsl:for-each>
      </tbody>
    </table>
  </div>
</xsl:template>
</xsl:stylesheet>
