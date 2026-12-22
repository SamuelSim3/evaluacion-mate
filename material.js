const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...h) => { const e = Object.assign(document.createElement(tag), props); e.append(...h); return e; };
const q = new URLSearchParams(location.hash.slice(1));
const textoGrado = q.get("g") || "";
let grado = (parseInt(textoGrado) || 1) + (textoGrado.includes("secundaria") ? 6 : 0);
let tipo = q.get("tipo") === "guia" ? "guia" : "ejercicios";
const semilla = q.get("id") || "general";
let elegidos = new Set(temasDe(grado).filter(t => (q.get("t") || "").includes(t.n)).map(t => t.id));
const nombreGrado = g => g <= 6 ? `${g}° de primaria` : `${g - 6}° de secundaria`;
const nombre = el("input", { type: "text", placeholder: "Nombre del alumno (opcional)", oninput: () => hoja() });

function panel() {
  const sel = el("select", { onchange: e => { grado = +e.target.value; elegidos = new Set(); panel(); hoja(); } },
    ...[1,2,3,4,5,6,7,8,9].map(g => el("option", { value: g, textContent: nombreGrado(g), selected: g === grado })));
  const b = (id, txt) => el("button", { textContent: txt, className: tipo === id ? "on" : "", onclick: () => { tipo = id; panel(); hoja(); } });
  $("panel").replaceChildren(
    el("p", {}, b("ejercicios", "1. Ejercicios en 3 niveles"), b("guia", "2. Guía paso a paso")),
    el("p", {}, nombre), el("p", {}, "Grado: ", sel),
    el("details", { open: !elegidos.size }, el("summary", { textContent: "Temas a incluir" }),
      ...temasDe(grado).map(t => el("label", {}, el("input", { type: "checkbox", checked: elegidos.has(t.id),
        onchange: e => { e.target.checked ? elegidos.add(t.id) : elegidos.delete(t.id); hoja(); } }), " " + t.n))),
    el("p", {}, el("button", { className: "on", textContent: "Guardar como PDF", onclick: () => window.print() })));
}

function hoja() {
  const temas = temasDe(grado).filter(t => elegidos.has(t.id));
  const titulo = tipo === "guia" ? "Guía paso a paso" : "Evaluación por niveles";
  document.title = `${titulo} - ${nombre.value || nombreGrado(grado)}`;
  const nodos = [el("header", {}, el("img", { src: "logo.png", alt: "Logo Matemáticas, problemas y soluciones" }),
    el("div", {}, el("h1", { textContent: titulo }),
      el("div", { textContent: `${nombreGrado(grado)} · Alumno: ${nombre.value || "______________________"}` })))];
  if (!temas.length) nodos.push(el("p", { textContent: "No hay temas seleccionados. Marca los que quieras incluir." }));
  temas.forEach(t => {
    nodos.push(el("h2", { textContent: t.n }));
    ejerciciosDe(t, grado, semilla).forEach((lista, n) => {
      nodos.push(el("h3", { textContent: `Nivel ${n + 1} · ${["Básico", "Intermedio", "Avanzado"][n]}` }),
        el("ol", { className: tipo === "guia" ? "" : "ej" }, ...lista.map(e => tipo === "guia"
          ? el("li", {}, el("strong", { textContent: e.q }), el("ul", { className: "sol" },
              ...e.p.map(p => el("li", { textContent: p })), el("li", {}, el("strong", { textContent: "Respuesta: " + e.a }))))
          : el("li", { textContent: e.q }))));
    });
  });
  nodos.push(el("div", { className: "firma" }, el("div", { className: "rubrica", textContent: "Samuel Sepúlveda" }),
    el("div", { className: "nombre" }, el("img", { src: "logo.png", alt: "" }), "Ing. Samuel Sepúlveda")));
  $("hoja").replaceChildren(...nodos);
}
panel(); hoja();

// El nombre llega desde la hoja del maestro, sin viajar en el enlace
addEventListener("message", e => {
  if (!e.origin.endsWith(".googleusercontent.com") || typeof e.data?.alumno !== "string") return;
  if (nombre.value !== e.data.alumno) { nombre.value = e.data.alumno.slice(0, 80); hoja(); }
});
