/* Menú en móvil */
(function () {
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  if (!btn || !menu) return;
  btn.addEventListener('click', function () {
    var abierto = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', abierto);
  });
})();

/* Catálogo: se lee datos.xml y se transforma con catalog.xsl */
async function cargarCatalogo() {
  var destino = document.getElementById('catalogo');
  if (!destino) return;
  try {
    if (typeof XSLTProcessor === 'undefined') throw new Error('Este navegador no soporta XSLT');
    var respuestas = await Promise.all([fetch('datos.xml'), fetch('catalog.xsl')]);
    respuestas.forEach(function (r) { if (!r.ok) throw new Error('No se encontró ' + r.url); });
    var textos = await Promise.all(respuestas.map(function (r) { return r.text(); }));
    var parser = new DOMParser();
    var xml = parser.parseFromString(textos[0], 'application/xml');
    var xsl = parser.parseFromString(textos[1], 'application/xml');
    var proc = new XSLTProcessor();
    proc.importStylesheet(xsl);
    destino.replaceChildren(proc.transformToFragment(xml, document));
  } catch (e) {
    destino.innerHTML = '<p class="aviso error-box">No se pudo cargar el catálogo: ' + e.message + '. Si abriste el archivo con doble clic, publícalo en GitHub Pages o usa Live Server.</p>';
  }
}

/* Validación del formulario */
function validarForm() {
  var form = document.getElementById('form-contacto');
  if (!form) return;
  var mensajes = {
    nombre: { valueMissing: 'Escribe tu nombre.', tooShort: 'El nombre debe tener al menos 3 caracteres.' },
    email: { valueMissing: 'Escribe tu correo.', typeMismatch: 'El correo no es válido (ejemplo: nombre@dominio.com).' },
    asunto: { valueMissing: 'Selecciona un asunto.' },
    mensaje: { valueMissing: 'Escribe tu mensaje.', tooShort: 'El mensaje debe tener al menos 10 caracteres.' },
    acepto: { valueMissing: 'Debes aceptar para poder enviar.' }
  };
  function revisar(c) {
    var err = document.getElementById('e-' + c.id), msg = '';
    if (!c.validity.valid) {
      for (var k in mensajes[c.id]) { if (c.validity[k]) { msg = mensajes[c.id][k]; break; } }
    }
    err.textContent = msg;
    c.classList.toggle('invalido', !!msg);
    c.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) c.setAttribute('aria-describedby', err.id);
    return !msg;
  }
  var campos = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));
  campos.forEach(function (c) {
    c.addEventListener('blur', function () { revisar(c); });
    c.addEventListener('input', function () { if (c.classList.contains('invalido')) revisar(c); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = campos.map(revisar).every(Boolean), estado = document.getElementById('ok');
    if (ok) { estado.textContent = 'Mensaje enviado. Gracias por escribirnos.'; form.reset(); }
    else { estado.textContent = ''; campos.filter(function (c) { return c.classList.contains('invalido'); })[0].focus(); }
  });
}
cargarCatalogo();
validarForm();
