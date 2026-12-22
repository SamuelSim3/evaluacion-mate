// Temas basados en los contenidos de Matemáticas del Plan de Estudio 2022 (Fases 3 a 6).
// Grados: 1-6 = primaria, 7-9 = secundaria.
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = arr => arr[R(0, arr.length - 1)];
const mezcla = a => { for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// Pregunta numérica: genera 3 distractores cercanos
function N(q, c, paso = 1, fmt = String) {
  const s = new Set([fmt(c)]);
  for (const d of mezcla([1, -1, 2, -2, 3, -3, 4, 5])) {
    const v = +(c + d * paso).toFixed(3);
    if (c >= 0 && v < 0) continue;
    s.add(fmt(v));
    if (s.size === 4) break;
  }
  return { q, a: fmt(c), o: mezcla([...s]) };
}
// Pregunta de texto: la primera opción es la correcta
const T = (q, ...o) => ({ q, a: o[0], o: mezcla([...o]) });
const nivel = (g, v) => v[g <= 2 ? 0 : g <= 4 ? 1 : 2];

const TEMAS = [
 { id:"num", n:"Números (leer, comparar y ordenar)", g:[1,6], f:g => {
    const max = [20,100,1000,10000,100000,1000000][g-1];
    if (R(0,1)) { const s = new Set(); while (s.size < 4) s.add(R(1,max)); const v=[...s];
      return { q:"¿Cuál es el número más grande?", a:String(Math.max(...v)), o:v.map(String) }; }
    const n = R(1,max-1), k = g<=2 ? 1 : P([10,100]);
    return N(`¿Qué número es ${k} más que ${n}?`, n+k, k); } },
 { id:"sr", n:"Sumas y restas", g:[1,6], f:g => {
    if (g>=5 && R(0,1)) { const d=P([5,8,10]), a=R(1,d-2), b=R(1,d-1-a);
      return N(`${a}/${d} + ${b}/${d} =`, a+b, 1, x=>`${x}/${d}`); }
    const m = [10,30,100,300,900,900][g-1], a=R(2,m), b=R(1,a-1);
    return R(0,1) ? N(`${a} + ${b} =`, a+b) : N(`${a} − ${b} =`, a-b); } },
 { id:"md", n:"Multiplicaciones y divisiones", g:[1,6], f:g => {
    const a=R(2,g<=2?5:10), b=R(2,g<=2?5:g<=4?10:12);
    if (g<=2 && R(0,1)) return N(`Hay ${a} bolsas con ${b} dulces cada una. ¿Cuántos dulces hay?`, a*b);
    if (g>=5 && R(0,1)) { const x=R(12,40); return N(`${x} × ${a} =`, x*a, a); }
    return R(0,1) ? N(`${a} × ${b} =`, a*b) : N(`${a*b} ÷ ${a} =`, b); } },
 { id:"prop", n:"Proporcionalidad y porcentajes", g:[5,6], f:() => {
    if (R(0,1)) { const n=P([40,60,80,120,200]), p=P([10,25,50]); return N(`¿Cuánto es el ${p}% de ${n}?`, n*p/100, 5); }
    const u=R(3,12), k=R(2,4), m=R(5,8); return N(`${k} cuadernos cuestan $${k*u}. ¿Cuánto cuestan ${m}?`, m*u, u, x=>`$${x}`); } },
 { id:"cue", n:"Cuerpos geométricos (cubos, prismas, esferas)", g:[1,6], f:g => P([
    () => g<=2 ? T("¿Qué forma tiene una pelota?","Esfera","Cubo","Cilindro","Cono") : N("¿Cuántas caras tiene un cubo?",6),
    () => g<=2 ? T("¿Qué forma tiene una lata de refresco?","Cilindro","Esfera","Cubo","Pirámide") : N("¿Cuántas aristas tiene un cubo?",12,2),
    () => g<=2 ? T("¿Qué forma tiene un dado?","Cubo","Cono","Esfera","Cilindro") : N("¿Cuántos vértices tiene un prisma triangular?",6),
  ])() },
 { id:"fig", n:"Figuras geométricas", g:[1,9], f:g => {
    if (g>=7) return P([
      () => N("¿Cuánto suman los ángulos interiores de un triángulo?",180,45,x=>x+"°"),
      () => N("¿Cuánto suman los ángulos interiores de un cuadrilátero?",360,90,x=>x+"°"),
      () => T("¿Cómo se llama el triángulo con sus tres lados iguales?","Equilátero","Isósceles","Escaleno","Rectángulo")])();
    const [f,l] = P([["triángulo",3],["cuadrado",4],["pentágono",5],["hexágono",6],["octágono",8]]);
    return N(`¿Cuántos lados tiene un ${f}?`, l); } },
 { id:"ubi", n:"Ubicación espacial (planos y coordenadas)", g:[5,6], f:() => {
    const x=R(1,4), y=R(5,9);
    return T(`Partes del (0, 0). Avanzas ${x} a la derecha y ${y} hacia arriba. ¿En qué punto estás?`, `(${x}, ${y})`, `(${y}, ${x})`, `(${x+1}, ${y})`, `(${x}, ${y-1})`); } },
 { id:"med", n:"Medidas de longitud, peso y capacidad", g:[1,9], f:g => {
    if (g<=2) return P([
      () => T("¿Qué pesa más?","Una sandía","Una uva","Una pluma","Una hoja de papel"),
      () => T("¿Con qué unidad mides cuánta leche hay en una caja?","Litros","Metros","Kilogramos","Horas")])();
    const [de,a,k] = P([["m","cm",100],["kg","g",1000],["L","mL",1000],["km","m",1000]]), n=R(2,9);
    return N(`${n} ${de} = ¿cuántos ${a}?`, n*k, k, x=>`${x} ${a}`); } },
 { id:"per", n:"Perímetro, área y volumen", g:[3,6], f:g => {
    const a=R(3,9), b=R(2,8);
    if (g>=5 && R(0,2)===0) return N(`Una caja mide ${a} × ${b} × 2 cm. ¿Cuál es su volumen?`, a*b*2, 2, x=>x+" cm³");
    return R(0,1) ? N(`Un rectángulo mide ${a} cm por ${b} cm. ¿Cuál es su perímetro?`, 2*(a+b), 2, x=>x+" cm")
                  : N(`Un rectángulo mide ${a} cm por ${b} cm. ¿Cuál es su área?`, a*b, 1, x=>x+" cm²"); } },
 { id:"tie", n:"El tiempo (reloj y calendario)", g:[1,4], f:g => {
    if (g<=2) return P([() => N("¿Cuántos días tiene una semana?",7), () => N("¿Cuántos meses tiene un año?",12),
      () => T("¿Qué día sigue después del martes?","Miércoles","Lunes","Jueves","Viernes")])();
    const h=R(2,5); return R(0,1) ? N(`${h} horas = ¿cuántos minutos?`, h*60, 30)
      : N(`Son las ${h}:15. ¿Cuántos minutos faltan para las ${h+1}:00?`, 45, 5); } },
 { id:"dat", n:"Gráficas, tablas y datos", g:[1,9], f:() => {
    const s = new Set(); while (s.size<3) s.add(R(2,15)); const [m,p,u]=[...s];
    const base = `Manzana: ${m} votos\nPera: ${p} votos\nUva: ${u} votos\n\n`;
    return R(0,1) ? N(base+"¿Cuántos votos hubo en total?", m+p+u)
      : T(base+"¿Qué fruta ganó?", ["Manzana","Pera","Uva"][[m,p,u].indexOf(Math.max(m,p,u))], ...["Manzana","Pera","Uva"].filter((_,i)=>i!==[m,p,u].indexOf(Math.max(m,p,u))), "Empate"); } },
 { id:"pro", n:"Probabilidad y azar", g:[5,9], f:() => {
    const r=R(1,4), a=R(5,9), t=r+a;
    return T(`En una bolsa hay ${r} canicas rojas y ${a} azules. ¿Cuál es la probabilidad de sacar una roja?`, `${r}/${t}`, `${r}/${a}`, `${a}/${t}`, `1/${t+1}`); } },
 { id:"fd", n:"Fracciones y decimales", g:[7,9], f:() => {
    const [f,d,...x] = P([["1/2","0.5","0.2","1.2","0.05"],["1/4","0.25","0.4","1.4","0.14"],["3/4","0.75","0.34","3.4","0.7"],["1/5","0.2","0.5","1.5","0.15"],["2/5","0.4","0.25","2.5","0.04"]]);
    return T(`¿Qué decimal es igual a ${f}?`, d, ...x); } },
 { id:"sig", n:"Números positivos y negativos", g:[7,9], f:g => {
    const a=R(2,12), b=R(2,12);
    if (g>=8 && R(0,1)) return N(`(−${a}) × (${b}) =`, -a*b, a);
    return R(0,1) ? N(`−${a} + ${b} =`, b-a) : N(`${a} − (−${b}) =`, a+b); } },
 { id:"ope", n:"Jerarquía de operaciones, potencias y raíces", g:[7,9], f:() => {
    const a=R(2,9), b=R(2,6), c=R(2,6);
    return P([() => N(`${a} + ${b} × ${c} =`, a+b*c), () => N(`√${a*a} + ${b}² =`, a+b*b), () => N(`(${a} + ${b}) × ${c} =`, (a+b)*c, c)])(); } },
 { id:"pat", n:"Sucesiones y patrones", g:[7,9], f:() => {
    const a=R(1,10), d=R(2,9); return N(`¿Qué número sigue?\n${a}, ${a+d}, ${a+2*d}, ${a+3*d}, …`, a+4*d); } },
 { id:"alg", n:"Lenguaje algebraico", g:[7,9], f:() => {
    const a=R(2,6), b=R(7,9);
    return R(0,1) ? T(`Simplifica: ${a}x + ${b}x`, `${a+b}x`, `${a*b}x`, `${a+b}x²`, `${b-a}x`)
      : T(`"El doble de un número más ${b}" se escribe:`, `2x + ${b}`, `2(x + ${b})`, `x² + ${b}`, `x + ${2*b}`); } },
 { id:"ecu", n:"Ecuaciones", g:[7,9], f:g => {
    const x=R(2,9), a=R(2,6), b=R(1,10);
    if (g===9 && R(0,1)) return T(`¿Cuáles son las soluciones de x² = ${x*x}?`, `${x} y −${x}`, `Solo ${x*x}`, `${x*x} y −${x*x}`, `${x+1} y −${x+1}`);
    return N(`Encuentra x:  ${a}x + ${b} = ${a*x+b}`, x); } },
 { id:"fun", n:"Funciones y gráficas", g:[7,9], f:() => {
    const m=R(2,6), b=R(1,9), x=R(2,7); return N(`Si y = ${m}x + ${b}, ¿cuánto vale y cuando x = ${x}?`, m*x+b); } },
 { id:"ang", n:"Rectas y ángulos", g:[7,8], f:() => {
    const s=P([90,180]), a=R(2,s===90?14:34)*5;
    return N(`Dos ángulos suman ${s}°. Uno mide ${a}°. ¿Cuánto mide el otro?`, s-a, 5, x=>x+"°"); } },
 { id:"cir", n:"Circunferencia, círculo y esfera", g:[7,9], f:() => {
    const r=R(2,9);
    return R(0,1) ? N(`Un círculo tiene radio de ${r} cm. ¿Cuánto mide su diámetro?`, 2*r, 1, x=>x+" cm")
      : T(`Un círculo tiene radio de ${r} cm. ¿Cuál es su circunferencia?`, `${2*r}π cm`, `${r}π cm`, `${2*r+2}π cm`, `${4*r}π cm`); } },
 { id:"est", n:"Promedio, mediana y moda", g:[7,9], f:() => {
    const m=R(4,12), d=R(1,3);
    return P([() => N(`¿Cuál es el promedio de ${m-d}, ${m} y ${m+d}?`, m), () => N(`¿Cuál es la moda?\n${m}, ${m+d}, ${m}, ${m-d}, ${m}`, m),
      () => N(`¿Cuál es la mediana?\n${m+d}, ${m-d}, ${m}`, m)])(); } },
];
const temasDe = g => TEMAS.filter(t => g >= t.g[0] && g <= t.g[1]);
