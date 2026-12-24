document.documentElement.classList.add("js");
/* =====================================================================
   1) PERSONALIZA AQUÍ  (solo tienes que tocar esta parte)
   ===================================================================== */
const CONFIG = {
  nombre: "martiita",                 // Su nombre o apodo
  tuNombre: "marine",              // Con lo que firmas
  titulo: "Siete sobres para ti, martiita",  // Título de la página
  intro: "Del 25 al 31 de diciembre, un regalo cada día. Cada uno se abre solo cuando llega su fecha, así que no hay prisa ni trampas.",
  clave: "",                          // Déjalo vacío ("") para no pedir clave
  pista: "Una tonteria hecha con cariño.",
  hoy: "2026-12-31"                             // SOLO PARA PROBAR: "2026-12-27" simula esa fecha. Déjalo vacío ("") al entregarlo
};

/* Un sobre por día. El orden de la lista es el orden en la pared.
   tipo: "carta" | "frase" | "foto" | "video" | "vale"
   color: "melocoton" | "turquesa" | "mantequilla" | "lila"
   desbloqueo: "2026-12-25"  (el sobre no se abre hasta ese día, hora local de su dispositivo)
   sello: "🐾" (opcional, el dibujo del sello; por defecto es un corazón)
   Los saltos de línea dobles (\n\n) separan párrafos.
   Fotos y vídeos: guárdalos en la carpeta "media" y pon la ruta en "src". */
const REGALOS = [
  {
    tipo: "carta", color: "lila", etiqueta: "25 de diciembre", desbloqueo: "2026-12-25",
    titulo: "Feliz Navidad",
    texto: "Nos conocimos en 2019, en primero de bachillerato, y esto ya es pa siempre.\n\nPuesss ya sabes que asi de primeras no cuadramos mucho jajajaja pero estoy realmente agradecida de que me preguntases por los deberes de valnciano. Yo sigo sin saber realmente como empezamos a coger confianza y a hablar tan seguido, pero vamos que bendito momento jajajaja\n\nNo siempre hemos estado de acuerdo, pero siempre hemos resuelto, como buenamente podemos jajajaja. Y eso para mi, vale más que cualquier regalo."
  },
  {
    tipo: "foto", color: "lila", etiqueta: "26 de diciembre", desbloqueo: "2026-12-26", sello: "🐾",
    src: "media/WhatsApp Image 2026-12-24 at 15.59.36.jpeg", pie: "Siriete y Sky siguen sin conocerse pero seguro que se llevarian genial."
  },
  {
    tipo: "frase", color: "turquesa", etiqueta: "27 de diciembre", desbloqueo: "2026-12-27",
    texto: "Llegar hasta aquí te ha costado muchísimo trabajo, y se nota en cada cosa que haces. Sigue luchando por tus sueños, porque eres capaz de conseguir todo lo que te propongas.",
    autor: "Att: Yo, que lo he visto de cerca \n\n Para: mi enfermera favoritisima"
  },
  {
    tipo: "video", color: "mantequilla", etiqueta: "28 de diciembre", desbloqueo: "2026-12-28",
    src: "media/WhatsApp Video 2026-12-24 at 15.44.26.mp4",   // o un enlace de YouTube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
    titulo: "Me sigue encantando verlo",
    pie: "Dale al play."
  },
  {
    tipo: "vale", color: "lila", etiqueta: "29 de diciembre", desbloqueo: "2026-12-29", sello: "🎟️",
    titulo: "Vale por un plan juntas",
    texto: "Un plan para las dos, a elegir por ti: una comiditacenita fuera de españa, un dia de aventura(barranquismo, tirolina, ...) o lo que te apetezca.",
    condiciones: "Válido para canjear cuando quieras. Sin fecha de caducidad."
  },
  {
    tipo: "foto", color: "melocoton", etiqueta: "30 de diciembre", desbloqueo: "2026-12-30",
    src: "media/WhatsApp Image 2026-12-24 at 15.49.38.jpeg", titulo: "Nosotras", pie: "Un dia cualquiera con el mismo plan de siempre."
  },
  {
    tipo: "carta", color: "lila", etiqueta: "31 de diciembre", desbloqueo: "2026-12-31",
    titulo: "Gracias",
    texto: "Gracias por apoyarme, por aguantarme, por hacerme ver siempre tu punto de vista y por todo lo que nos queda por vivir.\n\nTienes una carrera casi terminada y un camino enorme por delante, y me hace una ilusión tremenda verte llegar.\n\nTe quiieeero muchísiimoo! ¡¡Feliiz aaño nueevooo!!"
  }
];

/* Carta larga del final. desbloqueo: "" para que se vea siempre.
   Separa los párrafos con \n\n. */
const CARTA = {
  desbloqueo: "2026-12-31",
  titulo: "Mi mejor regalo de Navidad",
  texto: "Querida martiitaa:\n\nSi hay algo que tengo claro, es que conocerte fue de lo mejor que me ha pasado. Nos conocimos en bach, fueron años duretes jajajaja, y espero que ya sea para siempre\n\nTodavia me acuerdo los patios que pasabamos en clase haciendo el gamba, el dia que intentaba salir por la ventana, y toooodos los lloros por el sufrimiento de los dos años asquerosos que pasamos.\n\n A pesar de esos dos años, las dos hemos conseguido llegar a nuestro objetivo. Es de admirar que a pesar de no haberlo conseguido a la primera lo hayas seguido intentando hasta que lo has logrado. Sin duda alguna eres un gran ejemplo a seguir, fijo te pondré de ejemplo a mis hijos jajajaja\n\nHemos tenido momentos no tan de jajas discutimos y tenemos nuestros más y nuestros menos, pero siempre lo sabemos llevar bien, o bueno no tan bien pero es lo que hay JAJAAJ. No hay una relación, sea del tipo que sea, perfecta, y tener diferencias creo que también nos hace avanzar y mejorar, o es queiro pensar JAJAJAJA\n\nQuiero que sepas lo orgullosa que estoy de ti. Has trabajado muchísimo para llegar hasta aquí y estás a punto de terminar tus primeras prácticas y tu penúltimo año. Vas a ser una enfermera increíble.\n\nGracias por estar siempre, por escucharme, por apoyarme y por enseñarme siempre algo nuevo. Repito que estoy, y siempre estaré, agradecida por que nos hayamos cruzado, eres un pilar fundamental en mi vida y espero poder seguir contigo toda la vida. Eres una persona increible e ingualable, pero eso ya lo sabes, y todo el que te tiene cerca deberia de agradecerlo porque de verdad que es todo un privilegio. \n\n Gracias por ser como eres, falta mundo para todo lo que te merces. \n\n Te quiero muchísimo, y ojalá este año nuevo nos traiga todo lo que nos merecemos y sigamos creciendo juntas."
};

/* =====================================================================
   2) CÓDIGO (no hace falta tocarlo)
   ===================================================================== */
const COLOR_CLASE = { melocoton: "rojo", turquesa: "verde", mantequilla: "dorado", lila: "lila", rojo: "rojo", verde: "verde", dorado: "dorado" };
const $ = (id) => document.getElementById(id);

function h(tag, clase, texto) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

/* ---- Memoria de sobres abiertos (si el navegador lo permite) ---- */
const CLAVE_LS = "regalo-abiertos-dic";
let abiertos = new Set();
try { abiertos = new Set(JSON.parse(localStorage.getItem(CLAVE_LS) || "[]")); } catch (e) {}
function guardar() { try { localStorage.setItem(CLAVE_LS, JSON.stringify([...abiertos])); } catch (e) {} }

/* ---- Puerta con clave ---- */
function iniciar() {
  document.title = CONFIG.titulo;
  $("titulo").textContent = CONFIG.nombre;
  $("intro").textContent = CONFIG.intro;

  if (!CONFIG.clave) { mostrarPared(); return; }
  $("puerta-titulo").textContent = "Hola, " + CONFIG.nombre;
  $("puerta-pista").textContent = "Hay algo preparado para ti. Pista: " + CONFIG.pista;
  $("puerta").hidden = false;
  $("form-clave").addEventListener("submit", (e) => {
    e.preventDefault();
    const intento = $("clave").value.trim().toLowerCase();
    if (intento === CONFIG.clave.trim().toLowerCase()) {
      $("puerta").hidden = true;
      mostrarPared();
    } else {
      $("error").textContent = "Esa no es. Prueba otra vez.";
    }
  });
  $("clave").focus();
}

/* ---- Pared de sobres ---- */
function ahora() {
  return CONFIG.hoy ? new Date(CONFIG.hoy + "T12:00:00") : new Date();
}
function fechaIso(d) {
  const p = (n) => String(n).padStart(2, "0");
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
}
function estaBloqueado(r) {
  return !!r.desbloqueo && fechaIso(ahora()) < r.desbloqueo;
}
function esHoy(r) {
  return !!r.desbloqueo && fechaIso(ahora()) === r.desbloqueo;
}
function fechaBonita(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" });
}

function mostrarPared() {
  $("principal").hidden = false;
  const lista = $("pared");
  lista.textContent = "";
  REGALOS.forEach((r, i) => {
    const li = h("li", "reveal");
    const b = h("button", "regalo " + (COLOR_CLASE[r.color] || "rojo"));
    b.type = "button";
    if (abiertos.has(i)) b.classList.add("leido");
    b.append(h("span", "lazo"), h("span", "sello", r.sello || "✦"));
    const et = h("span", "etq", r.etiqueta);
    let aviso = "";
    if (estaBloqueado(r)) {
      b.disabled = true;
      et.append(h("span", "fecha", "🔒 Todavía no"));
      aviso = ", todavía bloqueado";
    } else if (esHoy(r) && !abiertos.has(i)) {
      b.classList.add("hoy");
      et.append(h("span", "fecha", "¡Es hoy!"));
      aviso = ", disponible hoy";
    }
    b.append(et);
    b.setAttribute("aria-label", "Regalo del " + r.etiqueta + aviso);
    b.addEventListener("click", () => abrir(i, b));
    li.append(b);
    lista.append(li);
  });
  actualizarProgreso();
  pintarCarta();
  revelar();
}

function pintarCarta() {
  $("carta-titulo").textContent = CARTA.titulo;
  const c = $("carta-cuerpo");
  c.textContent = "";
  if (CARTA.desbloqueo && fechaIso(ahora()) < CARTA.desbloqueo) {
    c.append(h("div", "carta-bloqueada", "🔒 Esta carta se abre el " + fechaBonita(CARTA.desbloqueo) + "."));
    return;
  }
  CARTA.texto.split("\n\n").forEach((p) => c.append(h("p", null, p)));
  c.append(h("div", "firma", "— " + CONFIG.tuNombre));
}

function revelar() {
  const els = document.querySelectorAll(".reveal:not(.visto)");
  if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("visto")); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visto"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  els.forEach((e) => io.observe(e));
}

function actualizarProgreso() {
  const total = REGALOS.length;
  const n = abiertos.size;
  const fechas = REGALOS.filter(estaBloqueado).map((r) => r.desbloqueo).sort();
  let msg;
  if (n === total) {
    msg = "Los has abierto todos ♥";
  } else if (fechas.length === total) {
    const dias = Math.ceil((new Date(fechas[0] + "T00:00:00") - ahora()) / 86400000);
    msg = dias <= 1 ? "Mañana se abre el primer regalo" : "Faltan " + dias + " días para el primer regalo";
  } else {
    msg = "Has abierto " + n + " de " + total;
    if (fechas.length) msg += " · El siguiente, el " + fechaBonita(fechas[0]);
  }
  $("progreso").textContent = msg;
}

/* ---- Abrir un sobre ---- */
function abrir(i, boton) {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  boton.classList.add("abriendo");
  setTimeout(() => {
    pintarHoja(REGALOS[i]);
    $("lectura").showModal();
    boton.classList.remove("abriendo");
    const primera = !abiertos.has(i);
    abiertos.add(i);
    guardar();
    boton.classList.add("leido");
    actualizarProgreso();
    if (primera) confeti(abiertos.size === REGALOS.length ? 220 : 70);
  }, reducido ? 0 : 480);
}

function pintarHoja(r) {
  const hoja = $("hoja");
  hoja.textContent = "";

  if (r.tipo === "carta") {
    const t = h("h2", null, r.titulo || r.etiqueta);
    t.id = "lectura-titulo";
    hoja.append(t);
    r.texto.split("\n\n").forEach((p) => hoja.append(h("p", null, p)));
    hoja.append(h("div", "firma", "— " + CONFIG.tuNombre));
  }

  if (r.tipo === "frase") {
    const t = h("h2", null, r.etiqueta); t.id = "lectura-titulo";
    hoja.append(t, h("p", "frase", "“" + r.texto + "”"));
    if (r.autor) hoja.append(h("div", "autor", "— " + r.autor));
  }

  if (r.tipo === "foto") {
    const t = h("h2", null, r.titulo || r.etiqueta); t.id = "lectura-titulo";
    const img = document.createElement("img");
    img.src = r.src; img.alt = r.pie || r.titulo || r.etiqueta;
    img.onerror = () => img.replaceWith(h("div", "vacio", "Aquí irá tu foto: " + r.src));
    hoja.append(t, img);
    if (r.pie) hoja.append(h("div", "pie", r.pie));
  }

  if (r.tipo === "video") {
    const t = h("h2", null, r.titulo || r.etiqueta); t.id = "lectura-titulo";
    hoja.append(t);
    const yt = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{11})/.exec(r.src || "");
    if (yt) {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + yt[1];
      f.title = r.etiqueta;
      f.allow = "accelerometer; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      hoja.append(f);
    } else {
      const v = document.createElement("video");
      v.controls = true; v.playsInline = true; v.src = r.src;
      v.onerror = () => v.replaceWith(h("div", "vacio", "Aquí irá tu vídeo: " + r.src));
      hoja.append(v);
    }
    if (r.pie) hoja.append(h("div", "pie", r.pie));
  }

  if (r.tipo === "vale") {
    const t = h("h2", null, r.etiqueta); t.id = "lectura-titulo";
    const v = h("div", "vale");
    v.append(h("div", "vale-titulo", r.titulo), h("p", null, r.texto));
    if (r.condiciones) v.append(h("div", "vale-condiciones", r.condiciones));
    v.append(h("div", "vale-firma", "De parte de " + CONFIG.tuNombre));
    hoja.append(t, v);
  }

  const cerrar = h("button", "btn cerrar", "Cerrar");
  cerrar.type = "button";
  cerrar.addEventListener("click", () => $("lectura").close());
  hoja.append(cerrar);
}

/* Cerrar al pulsar fuera de la hoja; parar el vídeo al cerrar */
$("lectura").addEventListener("click", (e) => { if (e.target === $("lectura")) $("lectura").close(); });
$("lectura").addEventListener("close", () => { $("hoja").textContent = ""; });

/* ---- Confeti ---- */
function confeti(cantidad) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = $("confeti"), ctx = cv.getContext("2d");
  cv.width = innerWidth; cv.height = innerHeight;
  const cols = ["#d9b45a", "#cdb9ff", "#f4ead7", "#e8574f", "#2f7a52", "#ffffff"];
  const ps = Array.from({ length: cantidad }, () => ({
    x: cv.width / 2 + (Math.random() - .5) * 160,
    y: cv.height * .55,
    vx: (Math.random() - .5) * 14,
    vy: -Math.random() * 15 - 4,
    w: 6 + Math.random() * 6, h: 4 + Math.random() * 5,
    r: Math.random() * 6, vr: (Math.random() - .5) * .4,
    c: cols[(Math.random() * cols.length) | 0]
  }));
  let frames = 0;
  (function paso() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ps.forEach((p) => {
      p.vy += .35; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= .99;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
    });
    if (++frames < 150) requestAnimationFrame(paso);
    else ctx.clearRect(0, 0, cv.width, cv.height);
  })();
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && !$("principal").hidden && !$("lectura").open) mostrarPared();
});

iniciar();
