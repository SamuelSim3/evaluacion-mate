// Ejercicios de 3 niveles con solución paso a paso. n = nivel (0,1,2), g = grado (1-9).
const E = (q, a, ...p) => ({ q, a: String(a), p });
const et = g => g <= 2 ? 0 : g <= 4 ? 1 : g <= 6 ? 2 : 3; // etapa
const mcd = (a, b) => b ? mcd(b, a % b) : a;
const fr = (n, d) => { const m = mcd(Math.abs(n), d) || 1; return d / m === 1 ? String(n / m) : `${n / m}/${d / m}`; };
const distintos = (k, a, b) => { const s = new Set(); while (s.size < k) s.add(R(a, b)); return [...s]; };
const nums = v => v.join(", ");
const banco = (lista) => E(...P(lista));

const GEN = {
 num(n, g) {
  const max = [30,100,1000,10000,100000,1000000][g-1];
  if (n === 0) { const v = distintos(4, 1, max), o = [...v].sort((a,b)=>a-b);
    return E(`Ordena de menor a mayor: ${nums(v)}`, nums(o), "Compara primero cuántas cifras tiene cada número: el que tiene menos cifras es menor.", "Si tienen las mismas cifras, compáralas de izquierda a derecha.", `Orden: ${nums(o)}.`); }
  if (n === 1) { const k = [10,10,100,1000,1000,10000][g-1], x = R(k, max);
    return E(`¿Qué número es ${k} más que ${x}?`, x+k, `Sumar ${k} solo cambia la posición de las ${({10:"decenas",100:"centenas",1000:"unidades de millar",10000:"decenas de millar"})[k]} (y las siguientes si hay que llevar).`, `${x} + ${k} = ${x+k}.`); }
  const x = R(Math.floor(max/10)+1, max), s = String(x), desc = [...s].map((d,i)=>+d * 10**(s.length-1-i)).filter(v=>v);
  return E(`Escribe ${x} en forma desarrollada (como suma).`, desc.join(" + "), "Cada cifra vale según el lugar que ocupa: unidades, decenas, centenas…", `${x} = ${desc.join(" + ")}.`);
 },
 sr(n, g) {
  const m = [10,50,300,3000,5000,9000][g-1];
  if (n === 0) { const a = R(2,m), b = R(1,m);
    return E(`${a} + ${b} =`, a+b, "Acomoda unidades con unidades, decenas con decenas y así sucesivamente.", "Suma de derecha a izquierda; si una columna pasa de 9, lleva 1 a la siguiente.", `Resultado: ${a+b}.`); }
  if (n === 1) { const a = R(Math.ceil(m/2),m), b = R(1,a-1);
    return E(`${a} − ${b} =`, a-b, "Acomoda los números por posición, el mayor arriba.", "Resta de derecha a izquierda; si no alcanza, pide prestada 1 a la columna de la izquierda.", `Resultado: ${a-b}. Comprueba: ${a-b} + ${b} = ${a}.`); }
  if (g >= 5) { const [d1,d2] = P([[2,4],[3,6],[4,8],[5,10],[3,4],[2,5]]), a = R(1,d1-1), b = R(1,d2-1), c = d1*d2/mcd(d1,d2);
    return E(`${a}/${d1} + ${b}/${d2} =`, fr(a*c/d1 + b*c/d2, c), `Busca un denominador común: ${c}.`, `Convierte: ${a}/${d1} = ${a*c/d1}/${c} y ${b}/${d2} = ${b*c/d2}/${c}.`, `Suma los numeradores: ${a*c/d1 + b*c/d2}/${c}. Simplificado: ${fr(a*c/d1 + b*c/d2, c)}.`); }
  const a = R(3, Math.ceil(m/2)), b = R(2, Math.ceil(m/3)), c = R(1, a);
  return E(`Ana tenía ${a} estampas, le regalaron ${b} y luego perdió ${c}. ¿Cuántas tiene?`, a+b-c, `Le regalaron, entonces se suma: ${a} + ${b} = ${a+b}.`, `Perdió, entonces se resta: ${a+b} − ${c} = ${a+b-c}.`);
 },
 md(n, g) {
  const t = g <= 2 ? 5 : 9;
  if (n === 0) { const a = R(2,t), b = R(2,t);
    return E(`${a} × ${b} =`, a*b, `Multiplicar es sumar ${a} veces el número ${b}.`, `${Array(a).fill(b).join(" + ")} = ${a*b}.`); }
  if (n === 1) { const a = R(2,t), c = g >= 5 ? R(11,45) : R(2,t);
    return E(`${a*c} ÷ ${a} =`, c, `Pregúntate: ¿qué número multiplicado por ${a} da ${a*c}?`, `${a} × ${c} = ${a*c}, por lo tanto el resultado es ${c}.`); }
  if (g <= 2) { const a = R(2,5), b = R(2,5);
    return E(`Se reparten ${a*b} dulces entre ${a} niños en partes iguales. ¿Cuántos le tocan a cada uno?`, b, "Repartir en partes iguales es dividir.", `${a*b} ÷ ${a} = ${b}.`); }
  const x = R(12, g >= 5 ? 250 : 60), y = R(12, g >= 5 ? 45 : 19), d = y % 10, u = y - d;
  return E(`${x} × ${y} =`, x*y, `Separa ${y} en ${u} + ${d}.`, `${x} × ${u} = ${x*u}  y  ${x} × ${d} = ${x*d}.`, `Suma: ${x*u} + ${x*d} = ${x*y}.`);
 },
 prop(n) {
  if (n === 0) { const u = R(3,15), k = R(2,4), m = R(5,9);
    return E(`Si ${k} lápices cuestan $${k*u}, ¿cuánto cuestan ${m}?`, "$"+m*u, `Calcula el precio de 1: ${k*u} ÷ ${k} = ${u}.`, `Multiplica por ${m}: ${u} × ${m} = ${m*u}.`); }
  if (n === 1) { const v = R(2,30)*20, p = P([10,20,25,50,75]);
    return E(`¿Cuánto es el ${p}% de ${v}?`, v*p/100, `${p}% significa ${p} de cada 100.`, `${v} × ${p} = ${v*p}.`, `${v*p} ÷ 100 = ${v*p/100}.`); }
  const v = R(5,30)*20, p = P([10,15,20,25,30]);
  return E(`Una mochila cuesta $${v} y tiene ${p}% de descuento. ¿Cuánto se paga?`, "$"+(v - v*p/100), `Calcula el descuento: ${v} × ${p} ÷ 100 = ${v*p/100}.`, `Réstalo del precio: ${v} − ${v*p/100} = ${v - v*p/100}.`);
 },
 cue(n, g) {
  if (g <= 2) return banco([[
    ["¿Qué forma tiene una pelota?","Esfera","Una pelota es redonda por todos lados y rueda en cualquier dirección."],["¿Qué forma tiene un dado?","Cubo","Tiene 6 caras cuadradas iguales."],["¿Qué forma tiene una lata?","Cilindro","Tiene dos tapas circulares y puede rodar de lado."]],
   [["¿Cuántas caras tiene un dado?",6,"Cuéntalas: arriba, abajo, frente, atrás, izquierda y derecha."],["¿Qué cuerpo tiene punta y una base circular?","Cono","Como un gorro de fiesta."],["¿Cuál rueda: el cubo o la esfera?","La esfera","No tiene caras planas."]],
   [["¿Qué figura son las caras de un cubo?","Cuadrado","Sus cuatro lados miden lo mismo."],["¿Qué figura es la tapa de un cilindro?","Círculo","La tapa es redonda."],["¿Cuántas puntas (vértices) tiene un cubo?",8,"Son 4 arriba y 4 abajo."]]][n]);
  const l = R(3,8);
  if (n === 0) { const c = P([["cubo",6,12,8],["prisma triangular",5,9,6],["pirámide cuadrada",5,8,5]]), i = R(1,3);
    return E(`¿Cuántas ${["","caras","aristas","partes puntiagudas (vértices)"][i]} tiene un(a) ${c[0]}?`, c[i], "Las caras son las superficies planas, las aristas son las orillas y los vértices son las esquinas.", `${c[0]}: ${c[1]} caras, ${c[2]} aristas y ${c[3]} vértices.`); }
  if (n === 1) { const k = R(3,8);
    return E(`¿Cuántas aristas tiene un prisma cuya base tiene ${k} lados?`, 3*k, `Hay ${k} aristas en la base de abajo y ${k} en la de arriba.`, `Además ${k} aristas unen ambas bases.`, `Total: 3 × ${k} = ${3*k}.`); }
  return E(`Un cubo tiene aristas de ${l} cm. ¿Cuánto suman todas sus aristas?`, 12*l+" cm", "Un cubo tiene 12 aristas iguales.", `12 × ${l} = ${12*l} cm.`);
 },
 fig(n, g) {
  if (g >= 7) { const a = R(3,11)*5, b = R(3,11)*5;
    if (n === 0) return E(`Un triángulo tiene ángulos de ${a}° y ${b}°. ¿Cuánto mide el tercero?`, (180-a-b)+"°", "Los ángulos interiores de un triángulo suman 180°.", `180 − ${a} − ${b} = ${180-a-b}°.`);
    if (n === 1) return E(`Un cuadrilátero tiene ángulos de 90°, ${a+60}° y ${b+40}°. ¿Cuánto mide el cuarto?`, (170-a-b)+"°", "Los ángulos interiores de un cuadrilátero suman 360°.", `360 − 90 − ${a+60} − ${b+40} = ${170-a-b}°.`);
    const k = P([5,6,8,9,10,12]); return E(`¿Cuánto mide cada ángulo interior de un polígono regular de ${k} lados?`, (k-2)*180/k+"°", `Suma de ángulos: (${k} − 2) × 180 = ${(k-2)*180}°.`, `Como es regular, divide entre ${k}: ${(k-2)*180/k}°.`); }
  const [f,l] = P([["triángulo",3],["cuadrado",4],["rectángulo",4],["pentágono",5],["hexágono",6],["octágono",8]]);
  if (n === 0) return E(`¿Cuántos lados tiene un ${f}?`, l, "Dibuja la figura y cuenta cada línea recta.", `Un ${f} tiene ${l} lados.`);
  if (n === 1) { const k = R(2,4); return E(`¿Cuántos lados hay en total en ${k} figuras de tipo ${f}?`, k*l, `Cada ${f} tiene ${l} lados.`, `${k} × ${l} = ${k*l}.`); }
  const s = R(2,9); return E(`Un ${f === "rectángulo" ? "cuadrado" : f} regular tiene lados de ${s} cm. ¿Cuánto mide su contorno?`, (f === "rectángulo" ? 4 : l)*s+" cm", "Regular significa que todos los lados miden lo mismo.", `${f === "rectángulo" ? 4 : l} × ${s} = ${(f === "rectángulo" ? 4 : l)*s} cm.`);
 },
 ubi(n) {
  const x = R(1,6), y = R(7,12), dx = R(1,3), dy = R(1,4);
  if (n === 0) return E(`Partes del (0, 0), avanzas ${x} a la derecha y ${y} arriba. ¿En qué punto estás?`, `(${x}, ${y})`, "El primer número es el avance horizontal y el segundo el vertical.", `Punto: (${x}, ${y}).`);
  if (n === 1) return E(`Estás en (${x}, ${y}). Avanzas ${dx} a la derecha y bajas ${dy}. ¿Dónde quedas?`, `(${x+dx}, ${y-dy})`, `Horizontal: ${x} + ${dx} = ${x+dx}.`, `Vertical: ${y} − ${dy} = ${y-dy}.`);
  return E(`¿Cuál es la distancia entre los puntos (${x}, ${y}) y (${x+dx+3}, ${y})?`, `${dx+3} unidades`, "Los dos puntos tienen la misma altura, así que solo cambia la posición horizontal.", `${x+dx+3} − ${x} = ${dx+3}.`);
 },
 med(n, g) {
  if (g <= 2) return banco([[["¿Qué pesa más: una sandía o una uva?","La sandía","Compara su tamaño y lo que cuesta cargarlas."],["¿Con qué mides el largo de una mesa?","Metro","El metro sirve para medir longitudes."],["¿Con qué mides cuánta leche hay?","Litro","El litro mide capacidad."]],
    [["¿Cuántos medios litros forman 1 litro?",2,"Medio litro + medio litro = 1 litro."],["¿Cuántos cuartos de kilo forman 1 kilo?",4,"Un cuarto es una de 4 partes iguales."],["Un listón mide 8 cm y otro 5 cm. ¿Cuánto más largo es el primero?","3 cm","8 − 5 = 3."]],
    [["Si una jarra llena 4 vasos, ¿cuántos llenan 2 jarras?",8,"4 + 4 = 8."],["Juntas 6 cm y 7 cm de cuerda. ¿Cuánto mide?","13 cm","6 + 7 = 13."],["Una bolsa pesa 3 kg. ¿Cuánto pesan 3 bolsas?","9 kg","3 + 3 + 3 = 9."]]][n]);
  const [de,a,k] = P([["m","cm",100],["kg","g",1000],["L","mL",1000],["km","m",1000]]), x = R(2,9);
  if (n === 0) return E(`Convierte ${x} ${de} a ${a}.`, `${x*k} ${a}`, `1 ${de} = ${k} ${a}.`, `${x} × ${k} = ${x*k} ${a}.`);
  if (n === 1) return E(`Convierte ${x*k + k/2} ${a} a ${de}.`, `${x}.5 ${de}`, `1 ${de} = ${k} ${a}, así que se divide entre ${k}.`, `${x*k + k/2} ÷ ${k} = ${x}.5 ${de}.`);
  const y = R(1,9)*k/10;
  return E(`Juan junta ${x} ${de} y ${y} ${a}. ¿Cuántos ${a} son en total?`, `${x*k+y} ${a}`, `Convierte primero ${x} ${de} = ${x*k} ${a}.`, `Suma: ${x*k} + ${y} = ${x*k+y} ${a}.`);
 },
 per(n, g) {
  const a = R(4, g >= 5 ? 25 : 12), b = R(2, g >= 5 ? 15 : 9);
  if (n === 0) return E(`Calcula el perímetro de un rectángulo de ${a} cm por ${b} cm.`, 2*(a+b)+" cm", "El perímetro es la suma de todos los lados.", `${a} + ${b} + ${a} + ${b} = ${2*(a+b)} cm.`);
  if (n === 1) return E(`Calcula el área de un rectángulo de ${a} cm por ${b} cm.`, a*b+" cm²", "Área de un rectángulo = base × altura.", `${a} × ${b} = ${a*b} cm².`);
  if (g >= 5) { const c = R(2,6); return E(`Calcula el volumen de una caja de ${a} × ${b} × ${c} cm.`, a*b*c+" cm³", "Volumen = largo × ancho × alto.", `${a} × ${b} = ${a*b}.`, `${a*b} × ${c} = ${a*b*c} cm³.`); }
  return E(`Un rectángulo tiene área de ${a*b} cm² y base de ${a} cm. ¿Cuánto mide su altura?`, b+" cm", "Área = base × altura, entonces altura = área ÷ base.", `${a*b} ÷ ${a} = ${b} cm.`);
 },
 tie(n, g) {
  if (g <= 2) return banco([[["¿Cuántos días tiene una semana?",7,"Lunes, martes, miércoles, jueves, viernes, sábado y domingo."],["¿Cuántos meses tiene un año?",12,"Van de enero a diciembre."],["¿Qué día sigue después del jueves?","Viernes","Di los días en orden."]],
    [["¿Qué mes sigue después de abril?","Mayo","Di los meses en orden."],["Hoy es lunes. ¿Qué día será en 3 días?","Jueves","Cuenta: martes, miércoles, jueves."],["La manecilla corta está en el 3 y la larga en el 12. ¿Qué hora es?","Las 3:00","La corta marca la hora."]],
    [["¿Cuántos días son 2 semanas?",14,"7 + 7 = 14."],["¿Cuántos minutos tiene media hora?",30,"Una hora tiene 60; la mitad es 30."],["Entras a las 8 y sales a las 12. ¿Cuántas horas pasan?",4,"12 − 8 = 4."]]][n]);
  const h = R(2,8), m = R(1,5)*10;
  if (n === 0) return E(`¿Cuántos minutos son ${h} horas?`, h*60, "1 hora = 60 minutos.", `${h} × 60 = ${h*60}.`);
  if (n === 1) return E(`¿Cuántos minutos son ${h} horas y ${m} minutos?`, h*60+m, `${h} × 60 = ${h*60}.`, `${h*60} + ${m} = ${h*60+m}.`);
  return E(`Una película empieza a las ${h}:${m} y dura 1 hora 45 minutos. ¿A qué hora termina?`, `${h+1+Math.floor((m+45)/60)}:${String((m+45)%60).padStart(2,"0")}`, `Suma primero 1 hora: ${h+1}:${m}.`, "Después suma 45 minutos; cada 60 minutos forman otra hora.");
 },
 dat(n, g) {
  const [a,b,c] = distintos(3, 3, g <= 2 ? 10 : 40), base = `Manzana ${a}, pera ${b}, uva ${c} votos. `, nom = ["Manzana","Pera","Uva"], v = [a,b,c];
  if (n === 0) { const M = Math.max(...v); return E(base+"¿Qué fruta ganó?", nom[v.indexOf(M)], "Busca el número más grande.", `${M} es el mayor.`); }
  if (n === 1) return E(base+"¿Cuántos votos hubo en total?", a+b+c, "Suma todos los datos.", `${a} + ${b} + ${c} = ${a+b+c}.`);
  const M = Math.max(...v), m = Math.min(...v);
  return E(base+"¿Cuántos votos de diferencia hay entre la más y la menos votada?", M-m, `La mayor es ${M} y la menor ${m}.`, `${M} − ${m} = ${M-m}.`);
 },
 pro(n) {
  const r = R(2,5), a = R(6,9), t = r+a;
  if (n === 0) return E(`En una bolsa hay ${r} canicas rojas y ${a} azules. ¿Qué color es más probable sacar?`, "Azul", "Es más probable lo que más veces aparece.", `Hay ${a} azules y solo ${r} rojas.`);
  if (n === 1) return E(`En una bolsa hay ${r} canicas rojas y ${a} azules. ¿Cuál es la probabilidad de sacar una roja?`, fr(r,t), "Probabilidad = casos favorables ÷ casos posibles.", `Posibles: ${r} + ${a} = ${t}. Favorables: ${r}.`, `Resultado: ${r}/${t}${fr(r,t) !== `${r}/${t}` ? " = "+fr(r,t) : ""}.`);
  const k = R(2,4); return E(`Al lanzar un dado, ¿cuál es la probabilidad de obtener un número mayor que ${k}?`, fr(6-k,6), "Un dado tiene 6 resultados posibles.", `Mayores que ${k} hay ${6-k}.`, `${6-k}/6 = ${fr(6-k,6)}.`);
 },
 fd(n) {
  const d = P([2,4,5,10,20,25]), x = R(1,d-1), dec = +(x/d).toFixed(3);
  if (n === 0) return E(`Convierte ${x}/${d} a decimal.`, dec, "Una fracción es una división: numerador ÷ denominador.", `${x} ÷ ${d} = ${dec}.`);
  if (n === 1) return E(`Convierte ${dec} a fracción simplificada.`, fr(x,d), `Escríbelo como fracción con denominador 100: ${Math.round(dec*100)}/100.`, `Simplifica: ${fr(x,d)}.`);
  const y = R(1,9)/10;
  return E(`${x}/${d} + ${y} =`, +(x/d + y).toFixed(3), `Convierte la fracción a decimal: ${dec}.`, `Suma: ${dec} + ${y} = ${+(x/d + y).toFixed(3)}.`);
 },
 sig(n) {
  const a = R(3,15), b = R(3,15), c = R(2,9);
  if (n === 0) return E(`−${a} + ${b} =`, b-a, "Con signos diferentes se restan los valores y se deja el signo del que tiene mayor valor absoluto.", `Resultado: ${b-a}.`);
  if (n === 1) return E(`(−${a}) × (−${c}) =`, a*c, "Ley de signos: menos por menos da más.", `${a} × ${c} = ${a*c}.`);
  return E(`−${a} − (−${b}) × ${c} =`, -a + b*c, `Primero la multiplicación: (−${b}) × ${c} = −${b*c}.`, `Queda −${a} − (−${b*c}) = −${a} + ${b*c}.`, `Resultado: ${b*c - a}.`);
 },
 ope(n) {
  const a = R(2,9), b = R(2,7), c = R(2,7);
  if (n === 0) return E(`${a} + ${b} × ${c} =`, a+b*c, "Primero multiplicaciones y divisiones, después sumas y restas.", `${b} × ${c} = ${b*c}; luego ${a} + ${b*c} = ${a+b*c}.`);
  if (n === 1) return E(`(${a} + ${b})² − ${c} =`, (a+b)**2 - c, `Primero el paréntesis: ${a+b}.`, `Después la potencia: ${a+b}² = ${(a+b)**2}.`, `Al final la resta: ${(a+b)**2} − ${c} = ${(a+b)**2 - c}.`);
  return E(`√${a*a} × ${b}² − ${c*c} ÷ ${c} =`, a*b*b - c, `Raíz y potencias: √${a*a} = ${a}, ${b}² = ${b*b}.`, `Multiplica y divide: ${a*b*b} y ${c}.`, `Resta: ${a*b*b} − ${c} = ${a*b*b - c}.`);
 },
 pat(n) {
  const a = R(1,10), d = R(3,9);
  if (n === 0) return E(`¿Qué número sigue? ${a}, ${a+d}, ${a+2*d}, ${a+3*d}, …`, a+4*d, `Resta dos términos seguidos: la diferencia es ${d}.`, `${a+3*d} + ${d} = ${a+4*d}.`);
  if (n === 1) return E(`¿Cuál es el término 20 de la sucesión ${a}, ${a+d}, ${a+2*d}, …?`, a+19*d, "Término n = primero + (n − 1) × diferencia.", `${a} + 19 × ${d} = ${a+19*d}.`);
  return E(`Escribe la regla general de la sucesión ${a+d}, ${a+2*d}, ${a+3*d}, …`, `${d}n${a ? " + "+a : ""}`, `La diferencia es ${d}, así que la regla empieza con ${d}n.`, `Para n = 1 debe dar ${a+d}: ${d}(1) + ${a} = ${a+d}.`);
 },
 alg(n) {
  const [a,b] = distintos(2, 2, 9), c = R(2,9);
  if (n === 0) return E(`Simplifica: ${a}x + ${b}x`, `${a+b}x`, "Son términos semejantes: se suman los coeficientes.", `${a} + ${b} = ${a+b}.`);
  if (n === 1) return E(`Desarrolla: ${a}(x + ${b})`, `${a}x + ${a*b}`, `Multiplica ${a} por cada término del paréntesis.`, `${a}·x = ${a}x y ${a}·${b} = ${a*b}.`);
  return E(`Simplifica: ${a}(x + ${b}) − ${c}x`, a-c === 0 ? `${a*b}` : `${a-c === 1 ? "" : a-c === -1 ? "−" : a-c}x + ${a*b}`.replace("-","−"), `Desarrolla: ${a}x + ${a*b} − ${c}x.`, `Junta las x: ${a} − ${c} = ${a-c}.`);
 },
 ecu(n, g) {
  const x = R(2,12), a = R(3,8), b = R(2,15), c = R(1,a-1);
  if (n === 0) return E(`x + ${b} = ${x+b}`, `x = ${x}`, `Resta ${b} en ambos lados.`, `x = ${x+b} − ${b} = ${x}.`);
  if (n === 1) return E(`${a}x + ${b} = ${a*x+b}`, `x = ${x}`, `Resta ${b}: ${a}x = ${a*x}.`, `Divide entre ${a}: x = ${x}.`);
  if (g === 9) { const y = R(1,6), z = R(1,6); return E(`x² − ${y+z}x + ${y*z} = 0`, y === z ? `x = ${y}` : `x = ${y}, x = ${z}`, `Busca dos números que sumen ${y+z} y multiplicados den ${y*z}: ${y} y ${z}.`, `Factoriza: (x − ${y})(x − ${z}) = 0.`, "Cada factor igual a cero da una solución."); }
  return E(`${a}x + ${b} = ${c}x + ${(a-c)*x+b}`, `x = ${x}`, `Resta ${c}x en ambos lados: ${a-c}x + ${b} = ${(a-c)*x+b}.`, `Resta ${b}: ${a-c}x = ${(a-c)*x}.`, `Divide entre ${a-c}: x = ${x}.`);
 },
 fun(n) {
  const m = R(2,7), b = R(1,9), x = R(2,9);
  if (n === 0) return E(`Si y = ${m}x + ${b}, ¿cuánto vale y cuando x = ${x}?`, m*x+b, "Sustituye x por su valor.", `y = ${m}(${x}) + ${b} = ${m*x+b}.`);
  if (n === 1) return E(`Si y = ${m}x + ${b}, ¿para qué x se obtiene y = ${m*x+b}?`, `x = ${x}`, `Plantea ${m}x + ${b} = ${m*x+b}.`, `${m}x = ${m*x}, entonces x = ${x}.`);
  return E(`Una recta pasa por (0, ${b}) y (${x}, ${m*x+b}). ¿Cuál es su ecuación?`, `y = ${m}x + ${b}`, `Pendiente: (${m*x+b} − ${b}) ÷ (${x} − 0) = ${m}.`, `La recta cruza el eje y en ${b}.`);
 },
 ang(n) {
  const a = R(3,16)*5, k = R(2,5), t = 180/(k+1);
  if (n === 0) return E(`¿Cuál es el complemento de un ángulo de ${a}°?`, (90-a)+"°", "Dos ángulos complementarios suman 90°.", `90 − ${a} = ${90-a}°.`);
  if (n === 1) return E(`¿Cuál es el suplemento de un ángulo de ${a+40}°?`, (140-a)+"°", "Dos ángulos suplementarios suman 180°.", `180 − ${a+40} = ${140-a}°.`);
  const j = P([2,3,4,5,8]);
  return E(`Dos ángulos suman 180° y uno es ${j} veces el otro. ¿Cuánto miden?`, `${180/(j+1)}° y ${180-180/(j+1)}°`, `Llama x al menor: x + ${j}x = 180.`, `${j+1}x = 180, x = ${180/(j+1)}°.`, `El mayor es ${j} × ${180/(j+1)} = ${180-180/(j+1)}°.`);
 },
 cir(n) {
  const r = R(2,12);
  if (n === 0) return E(`Si el radio de un círculo es ${r} cm, ¿cuál es su diámetro?`, 2*r+" cm", "El diámetro es el doble del radio.", `2 × ${r} = ${2*r} cm.`);
  if (n === 1) return E(`Calcula la circunferencia de un círculo de radio ${r} cm (π ≈ 3.14).`, (6.28*r).toFixed(2)+" cm", "Circunferencia = 2 × π × radio.", `2 × 3.14 × ${r} = ${(6.28*r).toFixed(2)} cm.`);
  return E(`Calcula el área de un círculo de radio ${r} cm (π ≈ 3.14).`, (3.14*r*r).toFixed(2)+" cm²", "Área = π × radio².", `${r}² = ${r*r}.`, `3.14 × ${r*r} = ${(3.14*r*r).toFixed(2)} cm².`);
 },
 est(n) {
  const m = R(6,14), d = R(1,4), v = mezcla([m-d, m, m, m+d, m]);
  if (n === 0) return E(`¿Cuál es la moda? ${nums(v)}`, m, "La moda es el dato que más se repite.", `El ${m} aparece 3 veces.`);
  if (n === 1) return E(`¿Cuál es la mediana? ${nums(v)}`, m, `Ordena: ${nums([...v].sort((a,b)=>a-b))}.`, "La mediana es el dato de en medio.");
  const w = [m-d, m+d, m-2, m+2, m], s = 5*m;
  return E(`Calcula el promedio de ${nums(w)}.`, m, `Suma los datos: ${nums(w)} → ${s}.`, `Divide entre la cantidad de datos: ${s} ÷ 5 = ${m}.`);
 },
};

// genera la misma hoja para la misma evaluación (semilla = ID del renglón)
function conSemilla(texto, fn) {
  let s = [...texto].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7);
  const original = Math.random;
  Math.random = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  try { return fn(); } finally { Math.random = original; }
}
// 2 o 3 ejercicios distintos por nivel
function ejerciciosDe(tema, g, semilla) {
  return [0,1,2].map(n => conSemilla(`${semilla}-${tema.id}-${n}`, () => {
    const vistos = new Map(), cuantos = R(2,3);
    for (let i = 0; i < 60 && vistos.size < cuantos; i++) { const e = GEN[tema.id](n, g); vistos.set(e.q, e); }
    return [...vistos.values()];
  }));
}
