'use strict';

/* ================= Configuración ================= */
const KEY = 'miniManualBPM_v1';
const SN = ['Sí', 'No'];
const FREQ = ['Diaria', 'Semanal', 'Mensual'];
const RUBROS = ['Dulces y mermeladas', 'Panificados y pastelería', 'Conservas vegetales', 'Lácteos artesanales',
  'Chacinados y embutidos', 'Bebidas', 'Salsas y aderezos', 'Pastas y congelados', 'Otro'];
const LEYENDA = 'Documento orientativo elaborado en base a los requisitos generales de BPM del Capítulo II del Código Alimentario Argentino. Debe ser revisado y adaptado por el responsable técnico y por la autoridad sanitaria local según rubro y jurisdicción.';

const LIMITE_PROD = 1;
const MSG_PROD = 'En la versión gratuita podés cargar 1 producto. Desbloqueá la Premium para hasta 10 productos.';
const MARCA = 'VERSIÓN DEMO - NO VÁLIDA PARA PRESENTAR';
const TXT_DEMO = 'Esta es la versión demo gratuita. Te genera un borrador para que veas cómo queda, pero no es válida para presentar en Bromatología.';
const TXT_VENTA = '¿Querés el Manual Completo sin marca de agua, con temperaturas, alérgenos, contaminación cruzada y retiro de producto? Desbloqueá la Versión Premium PyME';
const MSG_PREMIUM = 'Hola, quiero desbloquear el Manual BPM Premium para mi emprendimiento';
const WA = 'https://wa.me/5493804158990';
const waUrl = txt => WA + '?text=' + encodeURIComponent(txt);

const TXT_CONSENT = 'Acepto la Política de Privacidad y los Términos de Uso, y presto consentimiento para que mis datos sean utilizados únicamente para generar mi Mini Manual BPM y para contactarme por WhatsApp / email sobre la versión Premium. Puedo pedir la eliminación de mis datos en cualquier momento.';
const MSG_CONSENT = 'Debés aceptar la Política de Privacidad para continuar.';
const MSG_BAJA = 'Tus datos fueron eliminados de este navegador.';

const PRIV = [
  ['Responsable del tratamiento:', 'Viviana Noemi Maldonado, CUIT 7222203282, domicilio La Rioja, Argentina, email de contacto: maldonadoviviananoemi@gmail.com.'],
  ['¿Qué datos recopilamos?', 'Nombre y apellido, WhatsApp, email, nombre del emprendimiento, rubro, localidad, CUIT/CUIL, domicilio del establecimiento, productos que elabora, datos de instalaciones, personal, proveedores y proceso productivo, que el usuario carga voluntariamente en el formulario.'],
  ['¿Para qué los usamos?', 'Únicamente para: 1) Generar el Mini Manual BPM solicitado por el usuario, 2) Contactar al usuario para enviarle su manual, resolver dudas y ofrecerle la versión Premium, 3) Mejorar la herramienta. No vendemos ni cedemos datos a terceros con fines comerciales.'],
  ['¿Dónde se guardan?', 'En la versión gratuita, los datos se guardan en el propio navegador del usuario (localStorage) y no se transmiten a un servidor propio, salvo que el usuario nos contacte por WhatsApp o email. En la versión Premium, los datos se guardan en la base de datos de la plataforma Base44, con acceso restringido.'],
  ['¿Cuánto tiempo los guardamos?', 'Hasta que el usuario solicite su eliminación, o hasta 12 meses desde la última actividad.'],
  ['Derechos del usuario (Ley 25.326):', 'El titular de los datos tiene derecho a acceder, rectificar, actualizar y suprimir sus datos personales, y a revocar el consentimiento prestado. Para ejercerlos, debe escribir a maldonadoviviananoemi@gmail.com indicando “Solicitud de datos personales” y se responderá dentro de los 10 días hábiles. La Agencia de Acceso a la Información Pública es el órgano de control.'],
  ['Seguridad:', 'Se adoptan medidas razonables para evitar pérdida o acceso no autorizado. El usuario es responsable de no compartir su dispositivo si no desea que terceros vean los datos cargados.'],
  ['Menores:', 'Esta herramienta está destinada a mayores de 18 años que sean titulares de emprendimientos.'],
  ['Última actualización:', 'Diciembre 2026.']
];
const TERMINOS = [
  '1. Esta herramienta genera un documento orientativo y un borrador de trabajo en base a los requisitos generales de Buenas Prácticas de Manufactura del Capítulo II del Código Alimentario Argentino. No reemplaza el asesoramiento de un profesional, ni la habilitación, ni la aprobación de la autoridad sanitaria local (Bromatología / Municipio).',
  '2. La versión gratuita es una DEMO con marca de agua y no es válida para presentar en una inspección o trámite de habilitación.',
  '3. La veracidad de los datos cargados es exclusiva responsabilidad del usuario. El emprendimiento debe verificar que lo declarado coincida con la realidad de su establecimiento.',
  '4. Cada rubro, jurisdicción y producto puede tener requisitos adicionales (RNE, RNPA, análisis de agua, habilitación municipal, Director Técnico). El usuario debe consultarlos con su autoridad local.',
  '5. El titular de la herramienta no se responsabiliza por rechazos, sanciones, clausuras o pérdidas derivadas del uso del documento sin revisión profesional.',
  '6. El usuario se compromete a no cargar datos falsos, ni datos de terceros sin su consentimiento, ni información sensible (salud, datos bancarios, claves).',
  '7. El servicio puede modificarse, suspenderse o darse de baja sin previo aviso.',
  '8. Al usar la herramienta, el usuario acepta estos términos.'
];

const T = (id, l, o = {}) => ({ id, l, t: 'text', ...o });
const A = (id, l, o = {}) => ({ id, l, t: 'area', ...o });
const S = (id, l, opts, o = {}) => ({ id, l, t: 'sel', opts, ...o });
const C = (id, l, opts, o = {}) => ({ id, l, t: 'chk', opts, ...o });

const POES = [
  ['p1', 'Limpieza y desinfección de superficies'],
  ['p2', 'Limpieza de equipos y utensilios'],
  ['p3', 'Limpieza de pisos, paredes y baños'],
  ['p4', 'Higiene de manos'],
  ['p5', 'Manejo de residuos (separación, retiro, contenedores)'],
  ['p6', 'Control de plagas']
];
const poesCampos = POES.flatMap(([k, n]) => [
  S(k + 'f', n + ' – Frecuencia', FREQ),
  T(k + 'p', n + ' – Producto / método'),
  T(k + 'r', n + ' – Responsable')
]);

const PASOS = [
  { n: 'Inicio', f: [
    T('nombre', 'Nombre del emprendedor'),
    T('empr', 'Nombre del emprendimiento'),
    S('rubro', 'Rubro', RUBROS),
    T('loc', 'Localidad / Provincia'),
    T('wsp', 'WhatsApp', { it: 'tel' }),
    T('email', 'Email', { it: 'email' })
  ]},
  { n: '1. Datos', f: [
    T('razon', 'Razón social / Nombre'),
    T('titular', 'Titular / Responsable'),
    T('cuit', 'CUIT/CUIL'),
    T('domicilio', 'Domicilio del establecimiento'),
    { id: 'rubro', l: 'Rubro', t: 'ro' },
    A('productos', 'Productos que elabora', { rows: 2, ph: 'Ej.: Mermelada de durazno (versión gratuita: 1 producto)' }),
    T('destino', 'Destinatario del producto', { ph: 'Ej.: consumidor final, ferias, comercios' }),
    T('restec', 'Responsable técnico (si tiene)')
  ]},
  { n: '2. Instalaciones', f: [
    S('local', 'Tipo de local', ['Cocina domiciliaria adaptada', 'Local propio', 'Sala comunitaria', 'Otro']),
    S('emplaz', 'Emplazamiento: ¿está lejos de focos de contaminación (basurales, criaderos, humo, etc.)?', SN),
    T('emplazObs', 'Observación sobre el emplazamiento'),
    A('pisos', 'Pisos, paredes y techos (material, estado, ¿son de fácil limpieza?)', { rows: 3 }),
    A('vent', 'Ventilación e iluminación', { rows: 3 }),
    S('agua', 'Origen del agua', ['Red', 'Pozo', 'Otro']),
    S('analisis', '¿Tiene análisis de agua vigente?', SN),
    T('desag', 'Desagües (tipo y estado, con rejillas/sifón)'),
    T('vest', 'Vestuarios / baño (ubicación y estado)'),
    A('equipos', 'Equipamiento principal (uno por línea)'),
    S('mant', 'Mantenimiento de equipos (frecuencia)', ['Mensual', 'Trimestral', 'Semestral', 'Anual', 'Según plan de mantenimiento']),
    T('mantFecha', 'Fecha del último mantenimiento', { it: 'date' })
  ]},
  { n: '3. Personal', f: [
    T('manip', 'Cantidad de manipuladores', { it: 'text' }),
    S('libreta', '¿Libreta sanitaria vigente?', SN),
    S('capac', '¿Capacitación en BPM realizada?', SN),
    T('capacFecha', 'Fecha / entidad de la capacitación'),
    C('uniforme', 'Elementos de protección que usa', ['Uniforme / delantal', 'Cofia', 'Barbijo', 'Guantes', 'Calzado exclusivo']),
    A('higiene', 'Normas de higiene personal', { rows: 6, def: 'Lavarse las manos con agua y jabón antes de empezar, después de ir al baño, de tocar basura, dinero o el celular, y cada vez que sea necesario.\nUñas cortas, limpias y sin esmalte.\nNo usar anillos, pulseras, relojes ni aros durante la producción.\nCabello recogido y cubierto con cofia.\nNo comer, beber, fumar ni masticar chicle en el área de producción.\nUsar ropa de trabajo limpia, exclusiva para elaborar.' }),
    A('salud', 'Control de salud: qué hacer si hay enfermedad', { rows: 4, def: 'Quien tenga fiebre, diarrea, vómitos, tos con flemas o heridas infectadas no manipula alimentos hasta recibir el alta médica. Las heridas menores se cubren con apósito impermeable y guante.' })
  ]},
  { n: '4. POES', f: [
    ...poesCampos,
    A('pgm', 'Control de plagas: método, empresa o propio, y aclaraciones', { rows: 4, def: 'Se usan mallas en aberturas, burletes en puertas y trampas. No se usan venenos en la zona de producción ni de almacenamiento. Revisión periódica de rincones y depósitos.' }),
    A('prodLimp', 'Productos de limpieza autorizados y cómo se guardan', { rows: 4, def: 'Detergente neutro y lavandina apta para uso alimentario, diluida según indicación del envase. Se guardan en su envase original, rotulados, en un armario cerrado y lejos de los alimentos y envases.' })
  ]},
  { n: '5. Materias primas', f: [
    A('prov', 'Proveedores principales (uno por línea)'),
    C('recibir', 'Control al recibir la mercadería', ['Vencimiento', 'Integridad del envase', 'Temperatura', 'Rótulo', 'Registro']),
    T('almLugar', 'Lugar de almacenamiento'),
    C('alm', 'Prácticas de almacenamiento', ['FIFO / PEPS (primero en entrar, primero en salir)', 'Lejos del piso (estantes/tarimas)', 'Crudos separados de listos para consumo', 'Productos tapados y rotulados']),
    A('traz', 'Trazabilidad: cómo registra lote, fecha de elaboración y lote de materia prima', { rows: 5, def: 'En una planilla se anota, por cada elaboración: fecha, producto, cantidad, lote de cada materia prima usada y lote asignado. Ejemplo: Lote 0912-A = elaborado el 09/12 (tanda A).' })
  ]},
  { n: '6. Proceso', f: [
    A('proceso', 'Descripción del proceso paso a paso', { rows: 7, def: '1. Recepción y control de materias primas.\n2. Almacenamiento.\n3. Lavado y preparación.\n4. Elaboración / cocción.\n5. Envasado.\n6. Rotulado.\n7. Almacenamiento del producto terminado.\n8. Distribución.' }),
    A('ctrl', 'Controles durante el proceso (temperatura, tiempo, pH si corresponde)', { rows: 4 }),
    T('envase', 'Envasado: tipo de envase y esterilización / sanitización'),
    C('rotulo', 'El rótulo incluye', ['Denominación del producto', 'Ingredientes', 'Lote', 'Fecha de vencimiento', 'RNE / RNPA (si corresponde)', 'Conservación', 'Datos del elaborador']),
    T('almPT', 'Almacenamiento de producto terminado (temperatura y lugar)'),
    A('transp', 'Transporte: cómo lo traslada, higiene del vehículo, temperatura', { rows: 4 })
  ]}
];
const NAV = [...PASOS.map(p => p.n), 'Resultado'];

const MAP = {};
PASOS.forEach(p => p.f.forEach(f => { if (!MAP[f.id]) MAP[f.id] = f; }));

const CHECK = [
  'El local está lejos de focos de contaminación',
  'Pisos, paredes y techos son lisos, lavables y están en buen estado',
  'El agua es potable y tengo análisis vigente',
  'El baño / vestuario está limpio y separado de la producción',
  'Todos los manipuladores tienen libreta sanitaria vigente',
  'El personal hizo capacitación en BPM',
  'Se usa ropa de trabajo limpia, cofia y calzado adecuado',
  'Nos lavamos las manos antes de producir y después de ir al baño',
  'Tengo un cronograma de limpieza y desinfección que se cumple',
  'Los productos de limpieza se guardan lejos de los alimentos',
  'Hay control de plagas y no se usan venenos en producción',
  'Los residuos van en tachos con tapa y se retiran a diario',
  'Controlo vencimiento, envase y rótulo de las materias primas al recibirlas',
  'Registro lote y fecha de elaboración (trazabilidad)',
  'Los rótulos están completos y el producto terminado se guarda protegido'
];

/* ================= Estado ================= */
let datos = {};
let paso = 0;
let consent = false;

function guardar() {
  if (!consent) return; // sin consentimiento no se guarda nada
  try { localStorage.setItem(KEY, JSON.stringify({ datos, paso, consent: true })); } catch (e) { /* sin almacenamiento */ }
}
function cargar() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (s && s.consent) { consent = true; datos = s.datos || {}; paso = Math.min(+s.paso || 0, 6); }
    else if (s) localStorage.removeItem(KEY); // datos guardados sin consentimiento
  } catch (e) { datos = {}; }
}

/* ================= Utilidades ================= */
const $ = s => document.querySelector(s);
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function v(id) {
  let x = datos[id];
  if (Array.isArray(x)) x = x.join(', ');
  return (x == null ? '' : String(x)).trim();
}
function dato(id, l) {
  let x = v(id);
  if (/^\d{4}-\d{2}-\d{2}$/.test(x)) x = x.split('-').reverse().join('/');
  return x ? esc(x).replace(/\n/g, '<br>') : '<span class="completar">[COMPLETAR: ' + esc(l) + ']</span>';
}
function fila(id) { return '<p><strong>' + esc(MAP[id].l) + ':</strong> ' + dato(id, MAP[id].l) + '</p>'; }
function aviso(msg, ms = 2500) {
  const a = $('#aviso'); a.textContent = msg; a.classList.add('on');
  setTimeout(() => a.classList.remove('on'), ms);
}

/* ================= Formulario ================= */
function campo(f) {
  const val = datos[f.id], id = 'f_' + f.id;
  if (f.t === 'ro') {
    return '<div class="campo"><span class="lbl">' + esc(f.l) + '</span><p class="ro">' +
      (v(f.id) ? esc(v(f.id)) : 'Se completa en el Paso 0 (Inicio).') + '</p></div>';
  }
  if (f.t === 'chk') {
    return '<div class="campo"><fieldset><legend>' + esc(f.l) + '</legend>' + f.opts.map(o =>
      '<label class="chk"><input type="checkbox" data-id="' + f.id + '" value="' + esc(o) + '"' +
      ((val || []).includes(o) ? ' checked' : '') + '> ' + esc(o) + '</label>').join('') + '</fieldset></div>';
  }
  let h = '<div class="campo"><label for="' + id + '">' + esc(f.l) + '</label>';
  if (f.t === 'area') {
    h += '<textarea id="' + id + '" data-id="' + f.id + '" rows="' + (f.rows || 4) + '" placeholder="' + esc(f.ph || '') + '">' + esc(val || '') + '</textarea>';
  } else if (f.t === 'sel') {
    h += '<select id="' + id + '" data-id="' + f.id + '"><option value="">Elegí una opción…</option>' +
      f.opts.map(o => '<option value="' + esc(o) + '"' + (val === o ? ' selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
  } else {
    h += '<input type="' + (f.it || 'text') + '" id="' + id + '" data-id="' + f.id + '" value="' + esc(val || '') + '" placeholder="' + esc(f.ph || '') + '" autocomplete="off">';
  }
  if (f.id === 'productos') h += '<p id="avProd" class="alerta" role="alert" hidden>' + MSG_PROD + '</p>';
  return h + '</div>';
}

function mostrar() {
  $('#pasos').innerHTML = NAV.map((n, i) =>
    '<button type="button" data-p="' + i + '"' + (i === paso ? ' aria-current="step"' : '') + '>' + esc(n) + '</button>').join('');
  const form = $('#formulario'), res = $('#resultado');
  if (paso > 6) {
    form.hidden = true; res.hidden = false;
  } else {
    res.hidden = true; form.hidden = false;
    const p = PASOS[paso];
    p.f.forEach(f => { if (datos[f.id] === undefined && f.def) datos[f.id] = f.def; });
    let h = '';
    if (paso === 0) {
      h += '<h2>Armá tu Mini Manual BPM en 15 minutos</h2>' +
        '<p class="sub">Para emprendimientos artesanales de alimentos. Cumplí con los requisitos básicos que te pide Bromatología.</p>' +
        '<p><strong>Con este formulario vas a obtener:</strong></p><ul class="beneficios">' +
        '<li>Un manual listo para imprimir</li><li>Un checklist de inspección</li><li>Un plan de corrección simple</li></ul>';
    } else {
      h += '<h2>' + esc(p.n.replace(/^\d\.\s*/, 'Paso ' + paso + ' – ')) + '</h2>';
    }
    h += p.f.map(campo).join('') + (paso === 0 ? '<p class="demo-aviso"><strong>' + TXT_DEMO + '</strong></p>' + consentHtml() : '');
    h += '<div class="nav-btns">' +
      (paso > 0 ? '<button type="button" class="btn btn-sec" data-act="ant">← Anterior</button>' : '<span></span>') +
      (paso === 0 ? '<button type="button" class="btn" id="btnEmpezar" data-act="sig"' + (consent ? '' : ' disabled') + '>Empezar mi manual</button>'
        : paso === 6 ? '<button type="button" class="btn" data-act="generar">Generar mi manual</button>'
        : '<button type="button" class="btn" data-act="sig">Siguiente →</button>') + '</div>';
    form.innerHTML = h;
    revisarProductos();
    actualizarConsent();
  }
  guardar();
  window.scrollTo(0, 0);
}

function ir(n) {
  if (!consent && n > 0) { aviso(MSG_CONSENT); return; }
  paso = n;
  if (n > 6 && !generarManual()) return;
  mostrar();
}

/* ================= Manual ================= */
function sec(titulo, ids) { return '<h3>' + titulo + '</h3>' + ids.map(fila).join(''); }

function generarManual() {
  const falta = [];
  if (!v('empr')) falta.push('Nombre del emprendimiento');
  if (!v('rubro')) falta.push('Rubro');
  if (!v('productos')) falta.push('Productos que elabora');
  if (falta.length) {
    alert('Para generar el manual te falta completar: ' + falta.join(', ') + '.');
    paso = (!v('empr') || !v('rubro')) ? 0 : 1;
    if (!v('empr') && v('rubro')) paso = 0;
    mostrar();
    return false;
  }
  if (lineasProd().length > LIMITE_PROD) {
    alert(MSG_PROD);
    paso = 1; mostrar();
    return false;
  }
  const empr = esc(v('empr'));
  const fecha = new Date().toLocaleDateString('es-AR');
  const poes = '<div class="tabla-wrap"><table><tr><th>Procedimiento</th><th>Frecuencia</th><th>Producto / método</th><th>Responsable</th></tr>' +
    POES.map(([k, n]) => '<tr><td>' + n + '</td><td>' + dato(k + 'f', 'Frecuencia') + '</td><td>' + dato(k + 'p', 'Producto') +
      '</td><td>' + dato(k + 'r', 'Responsable') + '</td></tr>').join('') + '</table></div>' + fila('pgm') + fila('prodLimp');

  const texto =
    '<div class="portada"><h1>MINI MANUAL BPM</h1><h2>' + empr + '</h2><p>Buenas Prácticas de Manufactura</p>' +
    '<p>Rubro: ' + dato('rubro', 'Rubro') + '</p><p>Responsable: ' + dato('titular', 'Titular / Responsable') + '</p>' +
    '<p>Localidad: ' + dato('loc', 'Localidad / Provincia') + '</p><p>Fecha de elaboración: ' + fecha + ' · Versión 1</p></div>' +
    '<h3>1. Objetivo y alcance</h3><p>Este manual describe las Buenas Prácticas de Manufactura (BPM) que aplica <strong>' + empr +
    '</strong> para elaborar alimentos seguros, tomando como referencia los requisitos generales del Capítulo II del Código Alimentario Argentino. ' +
    'Alcanza a todas las etapas: recepción de materias primas, elaboración, envasado, almacenamiento y transporte, y a todo el personal que participa.</p>' +
    sec('2. Datos del emprendimiento', ['razon', 'titular', 'cuit', 'domicilio', 'loc', 'rubro', 'productos', 'destino', 'restec']) +
    sec('3. Instalaciones y equipos', ['local', 'emplaz', 'emplazObs', 'pisos', 'vent', 'agua', 'analisis', 'desag', 'vest', 'equipos', 'mant', 'mantFecha']) +
    sec('4. Personal e higiene', ['manip', 'libreta', 'capac', 'capacFecha', 'uniforme', 'higiene', 'salud']) +
    '<h3>5. POES – Procedimientos Operativos Estandarizados de Saneamiento</h3>' + poes +
    sec('6. Materias primas, proveedores y trazabilidad', ['prov', 'recibir', 'almLugar', 'alm', 'traz']) +
    sec('7. Proceso de elaboración y controles', ['proceso', 'ctrl']) +
    sec('8. Envasado, rotulado, almacenamiento y transporte', ['envase', 'rotulo', 'almPT', 'transp']) +
    '<h3>9. Registros y control</h3><p>Se llevan y archivan, al menos, los siguientes registros:</p><ul>' +
    '<li>Limpieza y desinfección</li><li>Recepción de materias primas</li><li>Elaboración, lotes y trazabilidad</li>' +
    '<li>Control de temperaturas y tiempos</li><li>Control de plagas</li><li>Mantenimiento de equipos</li>' +
    '<li>Capacitaciones y libretas sanitarias</li><li>Reclamos y acciones correctivas</li></ul>' +
    '<h3>10. Compromiso y revisión</h3><p>' + empr + ' se compromete a cumplir y hacer cumplir este manual. Se revisará como mínimo una vez al año, ' +
    'y cada vez que cambien el proceso, las instalaciones o la normativa.</p>' +
    '<div class="firma"><div>Firma del responsable</div><div>Aclaración</div><div>Fecha de revisión</div></div>';

  const check = '<h3>Checklist de autoevaluación</h3>' + CHECK.map((t, i) =>
    '<div class="ck"><span>' + (i + 1) + '. ' + esc(t) + '</span><span>' +
    ['si', 'no'].map(x => '<label><input type="radio" name="ck' + i + '" data-id="ck' + i + '" value="' + x + '"' +
      (datos['ck' + i] === x ? ' checked' : '') + '> ' + (x === 'si' ? 'Sí' : 'No') + '</label>').join('') + '</span></div>').join('') +
    '<div id="puntaje" class="puntaje" role="status"></div>';

  const venta = '<div class="venta no-print"><p><strong>' + TXT_VENTA + '</strong></p>' +
    '<a class="btn" href="' + waUrl(MSG_PREMIUM) + '" target="_blank" rel="noopener">Quiero la Premium</a></div>';

  $('#manual').innerHTML = '<div id="docTexto">' + texto + '</div>' + check + venta + legalManual() + '<p class="leyenda">' + LEYENDA + '</p>';
  calcularChecklist();
  return true;
}

function calcularChecklist() {
  const si = CHECK.filter((_, i) => datos['ck' + i] === 'si').length;
  const el = $('#puntaje');
  if (!el) return si;
  el.className = 'puntaje ' + (si < 12 ? 'mal' : 'bien');
  el.textContent = 'Puntaje: ' + si + ' de ' + CHECK.length + ' SÍ. ' +
    'Si tenés menos de 12 SÍ, tenés puntos críticos para corregir antes de la inspección.' +
    (si >= 12 ? ' ¡Muy bien! Seguí manteniendo tus registros al día.' : '');
  return si;
}

function textoManual() {
  let t = $('#docTexto').innerText.trim();
  t += '\n\nCHECKLIST DE AUTOEVALUACIÓN\n' + CHECK.map((c, i) =>
    (i + 1) + '. ' + c + ': ' + (datos['ck' + i] === 'si' ? 'Sí' : datos['ck' + i] === 'no' ? 'No' : '[COMPLETAR]')).join('\n');
  t += '\nPuntaje: ' + calcularChecklist() + ' de ' + CHECK.length;
  t += '\n\nTÉRMINOS DE USO Y DESCARGO\n' + TERMINOS.join('\n');
  return MARCA + '\n\n' + t + '\n\n' + LEYENDA;
}

/* ================= Acciones ================= */
function imprimir() {
  if (!generarManual()) return;
  paso = 7; mostrar();
  setTimeout(() => window.print(), 100);
}

async function copiar() {
  const t = textoManual();
  try { await navigator.clipboard.writeText(t); }
  catch (e) {
    const a = document.createElement('textarea');
    a.value = t; document.body.appendChild(a); a.select();
    try { document.execCommand('copy'); } catch (e2) { /* nada */ }
    a.remove();
  }
  aviso('Texto del manual copiado.');
}

function limpiar() {
  if (confirm('¿Seguro que querés borrar todo lo cargado y empezar de nuevo? Esta acción no se puede deshacer.')) {
    try { localStorage.removeItem(KEY); } catch (e) { /* nada */ }
    datos = {}; paso = 0;
    document.body.classList.remove('preview');
    $('.salir-prev').hidden = true;
    mostrar();
  }
}

function preview() {
  const on = document.body.classList.toggle('preview');
  $('.salir-prev').hidden = !on;
  window.scrollTo(0, 0);
}

function lineasProd() {
  return v('productos').split('\n').map(x => x.trim()).filter(Boolean);
}
function revisarProductos() {
  const el = $('#avProd');
  if (el) el.hidden = lineasProd().length <= LIMITE_PROD;
}
function wsp() {
  const txt = 'Hola, soy ' + (v('nombre') || 'emprendedor/a') + ' de "' + (v('empr') || 'mi emprendimiento') +
    '" (rubro: ' + (v('rubro') || 'sin definir') + (v('loc') ? ', ' + v('loc') : '') +
    '). Quiero recibir mi Mini Manual BPM.';
  window.open(waUrl(txt), '_blank', 'noopener');
}

/* ================= Legal y consentimiento ================= */
function consentHtml() {
  return '<div class="consent"><label class="chk"><input type="checkbox" id="chkConsent"' + (consent ? ' checked' : '') + '> ' +
    esc(TXT_CONSENT) + '</label><p id="avConsent" class="alerta" role="alert"' + (consent ? ' hidden' : '') + '>' + MSG_CONSENT + '</p></div>';
}
function actualizarConsent() {
  const b = $('#btnEmpezar'), m = $('#avConsent');
  if (b) b.disabled = !consent;
  if (m) m.hidden = consent;
}
function legalManual() {
  return '<h3 class="legal-t">Términos de Uso y Descargo</h3><div class="legal">' +
    TERMINOS.map(x => '<p>' + esc(x) + '</p>').join('') + '</div>';
}
function abrirModal(d) {
  const m = $('#modal');
  $('#modalTitulo').textContent = d === 'priv' ? 'Política de Privacidad - Mi Mini Manual BPM' : 'Términos de Uso y Descargo de Responsabilidad';
  $('#modalCuerpo').innerHTML = d === 'priv'
    ? PRIV.map(([t, x]) => '<p><strong>' + esc(t) + '</strong> ' + esc(x) + '</p>').join('')
    : TERMINOS.map(x => '<p>' + esc(x) + '</p>').join('');
  if (m.showModal) m.showModal(); else m.setAttribute('open', '');
  $('#modalCuerpo').scrollTop = 0;
}
function cerrarModal() {
  const m = $('#modal');
  if (m.close) m.close(); else m.removeAttribute('open');
}
function eliminarDatos() {
  if (!confirm('¿Querés eliminar todos tus datos de este navegador? Se borrará todo lo cargado y vas a tener que volver a dar tu consentimiento.')) return;
  try { localStorage.clear(); } catch (e) { /* nada */ }
  datos = {}; paso = 0; consent = false;
  document.body.classList.remove('preview');
  $('.salir-prev').hidden = true;
  mostrar();
  aviso(MSG_BAJA, 6000);
}

/* ================= Eventos ================= */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-p],[data-act]');
  if (!b) return;
  if (b.dataset.p !== undefined) return ir(+b.dataset.p);
  const a = b.dataset.act;
  if (a === 'sig') ir(paso + 1);
  else if (a === 'ant') ir(paso - 1);
  else if (a === 'generar') ir(7);
  else if (a === 'editar') ir(1);
  else if (a === 'preview') preview();
  else if (a === 'imprimir') imprimir();
  else if (a === 'copiar') copiar();
  else if (a === 'limpiar') limpiar();
  else if (a === 'wsp') wsp();
  else if (a === 'modal') abrirModal(b.dataset.doc);
  else if (a === 'cerrar') cerrarModal();
  else if (a === 'eliminar') eliminarDatos();
});

function alCambiar(e) {
  const t = e.target, id = t.dataset && t.dataset.id;
  if (t.id === 'chkConsent') {
    consent = t.checked;
    if (consent) guardar();
    else { try { localStorage.removeItem(KEY); } catch (err) { /* nada */ } }
    actualizarConsent();
    return;
  }
  if (!id) return;
  if (t.type === 'checkbox') {
    datos[id] = [...document.querySelectorAll('input[data-id="' + id + '"]:checked')].map(x => x.value);
  } else if (t.type === 'radio') {
    if (t.checked) datos[id] = t.value;
  } else datos[id] = t.value;
  guardar();
  if (id === 'productos') revisarProductos();
  if (id.indexOf('ck') === 0) calcularChecklist();
}
document.addEventListener('input', alCambiar);
document.addEventListener('change', alCambiar);

$('#modal').addEventListener('click', e => { if (e.target === e.currentTarget) cerrarModal(); });

cargar();
mostrar();
