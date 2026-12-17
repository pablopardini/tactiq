/* TACTIQ · Asistente de ayuda (sin costo, sin servidor, sin IA de pago)
   Se carga con:  <script src="tactiq-ayuda.js" defer></script>
   Para agregar respuestas: sumá un bloque más en la lista BASE (al final de ese bloque, antes del "];"). */
(function () {
  'use strict';
  if (window.__tqAyuda) return;
  window.__tqAyuda = true;

  var WHATSAPP_TXT = '03496 15466738';
  var WHATSAPP_URL = 'https://wa.me/5493496466738?text=' + encodeURIComponent('Hola! Tengo una consulta sobre TACTIQ.');
  var EMAIL = 'tactiq908@gmail.com';

  var LINKS = {
    tactiq: 'https://pablopardini.github.io/tactiq/Tactiq.html',
    manager: 'https://tactiqmanager.web.app',
    force: 'https://tactiqforce.vercel.app/PreparadorFisico.html'
  };

  /* ---------------- BASE DE CONOCIMIENTO ----------------
     k: palabras clave (sin tildes, en minúscula). Cuantas más coincidan, mejor puntaje.
     t: título corto (aparece en las sugerencias).  a: respuesta (admite <b>, <br> y links). */
  var BASE = [
    { t: '¿Qué es TACTIQ?', k: ['que es tactiq', 'suite', 'de que se trata', 'que son', 'programas', 'tres programas', 'plataforma', 'sirve suite', 'sirven'],
      a: 'TACTIQ es una <b>suite deportiva</b> con tres programas que trabajan juntos para tu club:<br>' +
         '🎥 <b>Tactiq</b> · análisis de video, métricas y reportes.<br>' +
         '🗂️ <b>TactiqManager</b> · gestión del club: plantel, partidos, eventos y estadísticas.<br>' +
         '💪 <b>TactiqForce</b> · preparación física: cargas, tests y gimnasio.<br>' +
         'Preguntame por cualquiera de los tres y te cuento qué tiene.' },

    { t: '¿Qué hace Tactiq (análisis)?', k: ['tactiq analisis', 'que hace tactiq', 'video', 'videoanalisis', 'analisis de video', 'analizar partido', 'sirve tactiq', 'eventos tacticos', 'mapa de calor', 'heatmap', 'clips', 'informe', 'reporte pdf', 'pdf', 'presentacion', 'estadisticas del partido', 'tactico'],
      a: '🎥 <b>Tactiq</b> es el programa de <b>análisis de video y táctica</b>. Incluye, entre otras cosas:<br>' +
         '• Análisis de partidos con eventos tácticos y videoanálisis.<br>' +
         '• Dashboard y estadísticas, y vista de temporada.<br>' +
         '• Mapa (zonas / mapa de calor), comparar y comparación avanzada.<br>' +
         '• Clips, presentación y planificación.<br>' +
         '• Informes en <b>PDF</b> para compartir con el cuerpo técnico.<br>' +
         '• <b>Análisis con IA</b> para detectar patrones.<br>' +
         'Entrá desde <a href="' + LINKS.tactiq + '" target="_blank" rel="noopener">acá</a>.' },

    { t: '¿Qué hace TactiqManager (gestión)?', k: ['sirve manager', 'manager', 'tactiqmanager', 'gestion', 'gestionar club', 'plantel', 'roster', 'deportistas', 'jugadores', 'disciplinas', 'entrenadores', 'partidos', 'eventos', 'cumpleanos', 'turnos', 'planillas', 'multi deporte', 'categorias', 'administrar'],
      a: '🗂️ <b>TactiqManager</b> es el programa de <b>gestión del club</b>:<br>' +
         '• Dashboard del club y de cada disciplina.<br>' +
         '• <b>Deportistas</b> (plantel), <b>Disciplinas</b> y <b>Entrenadores</b>.<br>' +
         '• <b>Partidos</b> y <b>Eventos</b> (con cumpleaños).<br>' +
         '• <b>Stats</b> y una sección de <b>IA</b>.<br>' +
         '• Funciona para varios deportes y varias disciplinas dentro del mismo club.<br>' +
         'Entrá desde <a href="' + LINKS.manager + '" target="_blank" rel="noopener">acá</a>.' },

    { t: '¿Qué hace TactiqForce (físico)?', k: ['sirve force', 'force', 'tactiqforce', 'fisico', 'preparador fisico', 'preparacion fisica', 'planificacion', 'prevencion', 'lesiones', 'seguimiento', 'gps', 'entrenamiento fisico'],
      a: '💪 <b>TactiqForce</b> es el programa del <b>preparador físico</b>:<br>' +
         '• <b>Jugadores</b>, <b>Asistencia</b> y <b>Carga</b> diaria.<br>' +
         '• <b>Tests físicos</b> (resistencia, velocidad, agilidad, saltos, fuerza, flexibilidad).<br>' +
         '• <b>Gimnasio</b>: cargas de pesos por ejercicio.<br>' +
         '• <b>Análisis</b> y <b>Reportes</b> para seguir la evolución del plantel.<br>' +
         'Entrá desde <a href="' + LINKS.force + '" target="_blank" rel="noopener">acá</a>.' },

    { t: '¿Cómo cargo un partido?', k: ['partido', 'partidos', 'cargar partido', 'crear partido', 'agregar partido', 'registrar partido', 'fixture', 'resultado'],
      a: 'Los partidos se trabajan en dos lugares: en <b>TactiqManager</b>, sección <b>Partidos</b>, para llevar el calendario y los datos del club, y en <b>Tactiq</b> para el <b>análisis del partido</b> (eventos, video y estadísticas). ' +
         'Si necesitás el paso a paso exacto para tu club, escribinos y te lo mostramos.' + '<br><a class="tqa-wa" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener">💬 Escribinos por WhatsApp</a>' },

    { t: '¿Qué tests físicos tiene?', k: ['tests', 'test fisicos', 'que tests', 'yo yo', 'cooper', 'cmj', 'salto', 'sprint', 'nordic', 'imtp', 'agilidad', 'velocidad', 'resistencia', 'illinois', 'fuerza', 'flexibilidad', 'evaluaciones'],
      a: 'TactiqForce trae muchos tests listos para cargar, por ejemplo: <b>Yo-Yo IR1, Cooper 12 min, sprints repetidos (RSA), test T, Illinois, Pro Agility</b>, saltos (<b>CMJ, Squat Jump, Abalakov, Drop Jump</b>), <b>Nordic Hamstring, IMTP, Hip Abduction</b>, dominadas, flexiones, fuerza de agarre y flexibilidad (sit and reach). ' +
         'Están agrupados por categoría: resistencia, velocidad, agilidad, potencia/salto y flexibilidad.' },

    { t: '¿Para qué deportes sirve?', k: ['deportes', 'que deportes', 'hockey', 'futbol', 'basquet', 'voley', 'handball', 'rugby', 'sirve para', 'mi deporte'],
      a: 'La suite está pensada para deportes de equipo. TactiqForce, por ejemplo, tiene perfiles de <b>hockey, fútbol, básquet, vóley, handball y rugby</b>, y TactiqManager permite manejar varios deportes y disciplinas en un mismo club. ' +
         'Si tu deporte no está, escribinos y lo vemos.' },

    { t: '¿Cómo cargo los pesos del gimnasio?', k: ['gimnasio', 'pesos', 'peso', 'matriz', 'grilla', 'por ejercicio', 'por jugador', 'kg', 'ejercicios', 'cargas de gimnasio'],
      a: 'En TactiqForce, dentro de <b>Gimnasio</b>, la carga se hace en una <b>grilla</b>: filas = ejercicios, columnas = jugadores. Escribí <b>solo el peso en kg</b> en cada celda; las celdas vacías se ignoran. ' +
         'También podés cargar <b>por jugador</b> o <b>por ejercicio</b>, y elegir la fecha arriba.' },

    { t: '¿Cómo creo mi cuenta en TactiqForce?', k: ['crear cuenta', 'registrarme', 'registro', 'primera vez', 'codigo de club', 'codigo', 'sumarme', 'unirme', 'alta'],
      a: 'En TactiqForce, en la pantalla de ingreso tocá <b>"¿Primera vez? Crear cuenta"</b>. Te va a pedir <b>usuario, contraseña (mínimo 6 caracteres) y el código de club</b>. ' +
         'El código te lo da el administrador de tu club; si no lo tenés, pedíselo a él.' },

    { t: 'Olvidé mi usuario o contraseña', k: ['olvide', 'contrasena', 'password', 'clave', 'usuario', 'no puedo entrar', 'no me deja entrar', 'ingresar', 'login', 'acceso', 'recuperar', 'bloqueado'],
      a: 'Si no podés ingresar, lo primero es revisar usuario y contraseña (distingue de lo que escribiste, sin espacios de más). ' +
         'Si los olvidaste, el <b>administrador de tu club</b> puede darte un acceso nuevo. Si sos el administrador y no podés entrar, escribinos y te ayudamos.' },

    { t: '¿Cómo importo mi plantel desde Excel?', k: ['importar', 'excel', 'csv', 'subir plantel', 'cargar plantel', 'planilla', 'cargar deportistas', 'carga masiva', 'masiva'],
      a: 'En TactiqManager podés <b>importar deportistas desde un archivo CSV o Excel</b> y así no cargarlos de a uno. ' +
         'Buscá la opción <b>"Importar deportistas (CSV / Excel)"</b> dentro de la sección de deportistas. Si el archivo trae deportistas que ya existen, te permite actualizarlos.' },

    { t: '¿Cómo hago un backup de mis datos?', k: ['backup', 'respaldo', 'copia de seguridad', 'restaurar', 'perder datos', 'exportar', 'guardar datos', 'se pierde'],
      a: 'TactiqManager tiene los botones <b>Backup</b> y <b>Restaurar</b>: Backup te descarga una copia de tus datos y Restaurar te permite volver a cargarla. ' +
         'Conviene hacer un backup antes de cambios grandes. Además, los datos se guardan en la nube.' },

    { t: '¿Puedo probarlo antes? (demo)', k: ['demo', 'probar', 'prueba', 'gratis', 'sin cargo', 'prueba gratis', 'ver como funciona', 'ejemplo', 'cargar demo'],
      a: 'Sí, <b>pedí tu demo sin cargo</b> escribiéndonos por WhatsApp o mail. Además, TactiqManager tiene el botón <b>"Cargar demo"</b> que llena el sistema con datos de ejemplo para recorrerlo.' },

    { t: '¿Cuánto cuesta?', k: ['precio', 'cuanto cuesta', 'costo', 'valor', 'abono', 'plan', 'cuota', 'cuanto sale', 'pagar', 'presupuesto', 'propuesta'],
      a: 'Los valores dependen del club y de los programas que necesites, así que lo mejor es consultarnos y te pasamos una <b>propuesta</b>. Escribinos por WhatsApp o mail y la armamos.' },

    { t: '¿Se usa desde el celular?', k: ['celular', 'telefono', 'tablet', 'movil', 'android', 'iphone', 'instalar', 'app', 'aplicacion', 'computadora', 'navegador', 'descargar'],
      a: 'Sí. Los programas funcionan desde el <b>navegador</b> (celular, tablet o compu) y no hace falta instalar nada. En muchos navegadores aparece la opción <b>"Abrir en la app" / "Instalar"</b> para dejarlos como una aplicación en tu pantalla.' },

    { t: 'Mis datos, ¿están seguros?', k: ['seguridad', 'seguro', 'privacidad', 'datos', 'nube', 'otros clubes', 'confidencial', 'quien ve'],
      a: 'Los datos se guardan en la nube y <b>cada club tiene sus propios datos separados de los demás</b>. Cada persona entra con su usuario y su contraseña, y el administrador del club decide quién accede.' },

    { t: '¿Cómo funciona el análisis con IA?', k: ['ia', 'inteligencia artificial', 'analisis ia', 'patrones', 'detectar patrones', 'asistente'],
      a: 'Tactiq y TactiqManager tienen una sección de <b>Análisis con IA</b> que revisa los datos cargados (por ejemplo varios partidos con eventos) y detecta patrones. Necesita tener información cargada para dar resultados útiles.' },

    { t: '¿Cómo contacto a soporte?', k: ['soporte', 'ayuda', 'contacto', 'contactar', 'hablar', 'whatsapp', 'mail', 'email', 'telefono', 'consulta', 'problema', 'error', 'no funciona', 'reclamo'],
      a: 'Podés escribirnos por <b>WhatsApp al ' + WHATSAPP_TXT + '</b> o por mail a <b>' + EMAIL + '</b>. Si es un problema, contanos en qué programa estás y qué pasó, y mejor si adjuntás una captura.' }
  ];

  var SALUDOS = ['hola', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes', 'buenas noches', 'hey', 'que tal'];
  var GRACIAS = ['gracias', 'genial', 'perfecto', 'muchas gracias', 'excelente', 'listo', 'ok gracias'];
  var SUGERENCIAS = ['¿Qué es TACTIQ?', '¿Qué hace TactiqForce (físico)?', '¿Qué hace TactiqManager (gestión)?', '¿Puedo probarlo antes? (demo)', '¿Cuánto cuesta?'];

  /* ---------------- BÚSQUEDA ---------------- */
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9ñ\s]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function stem(w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }
  var STOP = ['el', 'la', 'los', 'las', 'un', 'una', 'de', 'del', 'en', 'y', 'o', 'a', 'que', 'es', 'para', 'por', 'con', 'mi', 'me', 'se', 'lo', 'al', 'como', 'puedo', 'quiero', 'necesito', 'hay', 'si', 'tiene', 'tengo', 'hacer', 'hago'];

  function puntuar(q) {
    var nq = norm(q), words = nq.split(' ').filter(function (w) { return w && STOP.indexOf(w) < 0; }).map(stem);
    var ranked = BASE.map(function (e) {
      var s = 0;
      e.k.forEach(function (kw) {
        var nk = norm(kw);
        if (!nk) return;
        if (nk.indexOf(' ') > 0) { if (nq.indexOf(nk) >= 0) s += 3 + nk.split(' ').length; }      // frase completa
        else {
          var sk = stem(nk);
          if (words.indexOf(sk) >= 0) s += 3;                                                       // palabra exacta
          else if (sk.length >= 5 && words.some(function (w) { return w.length >= 5 && (w.indexOf(sk) === 0 || sk.indexOf(w) === 0); })) s += 1.5;
        }
      });
      return { e: e, s: s };
    }).filter(function (r) { return r.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    return ranked;
  }

  /* ---------------- INTERFAZ ---------------- */
  var css = '' +
    '#tqa-btn{position:fixed;right:18px;bottom:18px;z-index:2147483000;width:58px;height:58px;border-radius:50%;border:1px solid rgba(0,229,170,.55);background:linear-gradient(135deg,#00e5aa,#3d9eff);color:#031018;font:700 26px/1 system-ui,sans-serif;cursor:pointer;box-shadow:0 8px 28px rgba(0,229,170,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s}' +
    '#tqa-btn:hover{transform:scale(1.07)}' +
    '#tqa-tip{position:fixed;right:84px;bottom:30px;z-index:2147483000;background:#0b1220;color:#d4dae8;border:1px solid rgba(0,229,170,.35);padding:8px 12px;border-radius:12px;font:500 13px/1.3 system-ui,sans-serif;box-shadow:0 6px 20px rgba(0,0,0,.4);cursor:pointer;animation:tqa-in .4s}' +
    '#tqa-panel{position:fixed;right:18px;bottom:88px;z-index:2147483000;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 110px));background:#070b14;color:#d4dae8;border:1px solid rgba(0,229,170,.3);border-radius:18px;box-shadow:0 18px 60px rgba(0,0,0,.6);display:none;flex-direction:column;overflow:hidden;font:400 14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
    '#tqa-panel.open{display:flex;animation:tqa-in .22s}' +
    '@keyframes tqa-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}' +
    '#tqa-head{padding:14px 16px;background:linear-gradient(135deg,rgba(0,229,170,.16),rgba(61,158,255,.12));border-bottom:1px solid rgba(255,255,255,.07);display:flex;align-items:center;gap:10px}' +
    '#tqa-head b{font-size:15px;color:#fff;letter-spacing:.3px}#tqa-head small{display:block;color:#7c8697;font-size:11.5px}' +
    '#tqa-x{margin-left:auto;background:none;border:none;color:#9aa6bd;font-size:22px;cursor:pointer;line-height:1}' +
    '#tqa-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}' +
    '.tqa-m{max-width:88%;padding:10px 13px;border-radius:14px;word-wrap:break-word}' +
    '.tqa-m a{color:#00e5aa}.tqa-m b{color:#fff}' +
    '.tqa-bot{background:#0f1830;border:1px solid rgba(255,255,255,.06);align-self:flex-start;border-bottom-left-radius:4px}' +
    '.tqa-me{background:linear-gradient(135deg,#00e5aa,#3d9eff);color:#031018;align-self:flex-end;border-bottom-right-radius:4px;font-weight:500}' +
    '.tqa-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}' +
    '.tqa-chip{background:transparent;color:#00e5aa;border:1px solid rgba(0,229,170,.45);border-radius:999px;padding:6px 11px;font:500 12.5px system-ui,sans-serif;cursor:pointer;text-align:left}' +
    '.tqa-chip:hover{background:rgba(0,229,170,.1)}' +
    '.tqa-wa{display:inline-block;margin-top:8px;background:#25d366;color:#04210f!important;font-weight:700;padding:8px 13px;border-radius:10px;text-decoration:none}' +
    '#tqa-form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(255,255,255,.07);background:#05080f}' +
    '#tqa-in{flex:1;background:#0b1220;color:#fff;border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:10px 12px;font:14px system-ui,sans-serif;outline:none}' +
    '#tqa-in:focus{border-color:#00e5aa}' +
    '#tqa-go{background:#00e5aa;color:#031018;border:none;border-radius:12px;padding:0 16px;font:700 14px system-ui,sans-serif;cursor:pointer}' +
    '#tqa-foot{padding:0 12px 8px;color:#4c5870;font-size:10.5px;text-align:center;background:#05080f}';

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }

  function init() {
    var st = el('style', null, css); document.head.appendChild(st);
    var btn = el('button', { id: 'tqa-btn', type: 'button', 'aria-label': 'Abrir asistente de ayuda', title: 'Ayuda TACTIQ' }, '💬');
    var tip = el('div', { id: 'tqa-tip' }, '¿Dudas? Preguntame 👋');
    var panel = el('div', { id: 'tqa-panel', role: 'dialog', 'aria-label': 'Asistente TACTIQ' },
      '<div id="tqa-head"><div style="font-size:24px">🤖</div><div><b>Asistente TACTIQ</b><small>Respondo sobre Tactiq, Manager y Force</small></div><button id="tqa-x" type="button" aria-label="Cerrar">×</button></div>' +
      '<div id="tqa-msgs"></div>' +
      '<form id="tqa-form" autocomplete="off"><input id="tqa-in" type="text" placeholder="Escribí tu pregunta..." maxlength="200"><button id="tqa-go" type="submit">Enviar</button></form>' +
      '<div id="tqa-foot">Asistente automático · respuestas basadas en la información de TACTIQ</div>');
    document.body.appendChild(tip); document.body.appendChild(btn); document.body.appendChild(panel);

    var msgs = panel.querySelector('#tqa-msgs'), input = panel.querySelector('#tqa-in');
    var abierto = false, saludado = false;

    function scroll() { msgs.scrollTop = msgs.scrollHeight; }
    function botMsg(html) { var m = el('div', { 'class': 'tqa-m tqa-bot' }, html); msgs.appendChild(m); scroll(); return m; }
    function meMsg(text) { var m = el('div', { 'class': 'tqa-m tqa-me' }); m.textContent = text; msgs.appendChild(m); scroll(); }
    function chips(list) {
      var box = el('div', { 'class': 'tqa-chips' });
      list.forEach(function (t) {
        var c = el('button', { 'class': 'tqa-chip', type: 'button' }); c.textContent = t;
        c.onclick = function () { preguntar(t); };
        box.appendChild(c);
      });
      msgs.appendChild(box); scroll();
    }
    function contacto() {
      return '<br><a class="tqa-wa" href="' + WHATSAPP_URL + '" target="_blank" rel="noopener">💬 Escribinos por WhatsApp</a>';
    }

    function responder(q) {
      var nq = norm(q);
      if (!nq) return;
      if (SALUDOS.some(function (s) { return nq === s || nq.indexOf(s + ' ') === 0; }) && nq.split(' ').length <= 3) {
        botMsg('¡Hola! 👋 Soy el asistente de TACTIQ. Contame qué querés saber o elegí una opción:'); chips(SUGERENCIAS); return;
      }
      if (GRACIAS.some(function (s) { return nq.indexOf(s) >= 0; }) && nq.split(' ').length <= 4) {
        botMsg('¡De nada! Si tenés otra duda, acá estoy. 😉'); return;
      }
      var r = puntuar(q);
      if (r.length && r[0].s >= 3) {
        botMsg(r[0].e.a);
        var otras = r.slice(1, 4).filter(function (x) { return x.s >= 3; }).map(function (x) { return x.e.t; });
        if (otras.length) { var p = botMsg('También te puede servir:'); chips(otras); }
      } else {
        botMsg('No tengo una respuesta clara para eso todavía. 🤔 Probá con otras palabras, elegí un tema o escribinos y te ayudamos personalmente.' + contacto());
        chips(SUGERENCIAS);
      }
    }
    function preguntar(q) {
      // si es el título exacto de una entrada, responder esa
      var exacta = BASE.filter(function (e) { return e.t === q; })[0];
      meMsg(q);
      setTimeout(function () {
        if (exacta) {
          botMsg(exacta.a);
          var r = puntuar(exacta.t + ' ' + exacta.k.slice(0, 3).join(' ')).filter(function (x) { return x.e !== exacta && x.s >= 5; }).slice(0, 3).map(function (x) { return x.e.t; });
          if (r.length) { botMsg('También te puede servir:'); chips(r); }
        } else responder(q);
      }, 220);
    }

    function abrir(v) {
      abierto = v; panel.classList.toggle('open', v); tip.style.display = 'none';
      btn.textContent = v ? '×' : '💬';
      if (v && !saludado) {
        saludado = true;
        botMsg('¡Hola! 👋 Soy el <b>asistente de TACTIQ</b>. Te cuento qué hace cada programa y cómo se usa. ¿Qué querés saber?');
        chips(SUGERENCIAS);
      }
      if (v) setTimeout(function () { input.focus(); }, 50);
    }
    btn.onclick = function () { abrir(!abierto); };
    tip.onclick = function () { abrir(true); };
    panel.querySelector('#tqa-x').onclick = function () { abrir(false); };
    panel.querySelector('#tqa-form').onsubmit = function (e) {
      e.preventDefault();
      var v = input.value.trim(); if (!v) return;
      input.value = ''; meMsg(v); setTimeout(function () { responder(v); }, 220);
    };
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && abierto) abrir(false); });
    setTimeout(function () { if (!abierto) tip.style.display = 'none'; }, 12000);

    window.TactiqAyuda = { abrir: function () { abrir(true); }, preguntar: preguntar, base: BASE };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
