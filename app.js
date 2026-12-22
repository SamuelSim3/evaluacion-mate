const MAX_PREGUNTAS = 18; // tope para que no se cansen; mínimo 1 por tema revisado
const app = document.getElementById("app");
const est = {};
const gradoTexto = g => g <= 6 ? `${g}° de primaria` : `${g - 6}° de secundaria`;

function el(tag, props = {}, ...hijos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
}
const pantalla = (...n) => { app.replaceChildren(...n); scrollTo(0, 0); };
const boton = (txt, fn, cls = "btn") => el("button", { type: "button", className: cls, textContent: txt, onclick: fn });

function inicio() {
  pantalla(el("h1", { textContent: "¡Hola! ¿En qué grado vas?" }),
    ...[1,2,3,4,5,6,7,8,9].map(g => boton(gradoTexto(g), () => temas(g), "op")));
}

function temas(g) {
  const cajas = temasDe(g).map(t => el("input", { type: "checkbox", value: t.id }));
  pantalla(el("h1", { textContent: "¿Qué temas se te dificultan?" }),
    el("small", { textContent: `${gradoTexto(g)}. Puedes marcar varios, o ninguno.` }),
    ...temasDe(g).map((t, i) => el("label", { className: "op" }, cajas[i], t.n)),
    boton("Continuar", () => preparar(g, cajas.filter(c => c.checked).map(c => c.value))),
    boton("← Cambiar de grado", inicio, "op"));
}

function preparar(g, marcados) {
  const todos = temasDe(g);
  const revisar = mezcla(todos.filter(t => !marcados.includes(t.id)));
  const cuantas = revisar.map(() => 1);
  // cada tema recibe de 1 a 3 preguntas al azar, respetando el tope
  let libres = MAX_PREGUNTAS - revisar.length;
  revisar.forEach((_, i) => { const extra = Math.min(R(0, 2), Math.max(libres, 0)); cuantas[i] += extra; libres -= extra; });
  const preguntas = [];
  revisar.forEach((t, i) => {
    const vistas = new Set();
    for (let intento = 0; vistas.size < cuantas[i] && intento < 30; intento++) {
      const p = t.f(g);
      if (!vistas.has(p.q)) { vistas.add(p.q); preguntas.push({ tema: t.n, ...p }); }
    }
  });
  Object.assign(est, { id: Date.now().toString(36) + R(1000, 9999), grado: gradoTexto(g),
    marcados: todos.filter(t => marcados.includes(t.id)).map(t => t.n),
    revisados: revisar.map(t => t.n), preguntas, respuestas: [] });
  if (!preguntas.length) return nombre();
  pantalla(el("h1", { textContent: "Ok, vamos a revisar los otros temas 👍" }),
    el("p", { textContent: "Resuelve mentalmente y elige una opción." }),
    boton("Empezar", () => pregunta(0)));
}

function pregunta(i) {
  if (i >= est.preguntas.length) return nombre();
  const p = est.preguntas[i];
  let contestada = false;
  const elegir = r => {
    if (contestada) return;
    contestada = true;
    est.respuestas.push({ tema: p.tema, pregunta: p.q, respuesta: r, correcta: p.a, acierto: r === p.a });
    setTimeout(() => pregunta(i + 1), 150);
  };
  pantalla(el("progress", { max: est.preguntas.length, value: i }),
    el("small", { textContent: `Pregunta ${i + 1} de ${est.preguntas.length} · ${p.tema}` }),
    el("div", { className: "q", textContent: p.q }),
    ...p.o.map(o => boton(o, () => elegir(o), "op")),
    boton("No sé", () => elegir("No sé"), "op"));
}

function nombre() {
  const campo = el("input", { type: "text", maxLength: 80, autocomplete: "off", placeholder: "Nombre y apellido" });
  const aviso = el("p");
  const enviar = el("button", { className: "btn", textContent: "Enviar" });
  const form = el("form", {}, campo, enviar, aviso);
  form.onsubmit = async ev => {
    ev.preventDefault();
    const n = campo.value.trim();
    if (!n) { aviso.textContent = "Escribe tu nombre para terminar."; return; }
    if (!ENDPOINT) { aviso.textContent = "Modo de prueba: todavía no está conectada la hoja, no se guardó."; return; }
    enviar.disabled = true; aviso.textContent = "Guardando…";
    const { preguntas, ...datos } = est;
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: JSON.stringify({ ...datos, nombre: n }) });
      if (!(await res.json()).ok) throw new Error();
      pantalla(el("h1", { textContent: `¡Listo, ${n}! 🎉` }), el("p", { textContent: "Tus respuestas se guardaron." }),
        boton("Evaluar a otro alumno", inicio));
    } catch (e) {
      enviar.disabled = false;
      aviso.textContent = "No se pudo guardar. Revisa tu internet y vuelve a presionar Enviar.";
    }
  };
  pantalla(el("h1", { textContent: "¡Terminaste! ¿Cómo te llamas?" }), form);
}
inicio();
