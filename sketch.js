const bloques = {
  "1A": `Una baldosa floja,
un caminar cansado,
un tropiezo desprevenido,
piso mierda,
pisar mierda trae suerte, decía mamá,
pero nunca me dijo cuánta.`,
  "1B": `Camino por algún pasaje
escondido de Buenos Aires
que ahora cruje de dolor
Últimamente, se nos nota desenamorados
y eso que sé de desamor.`,
  "1C": `Hace un tiempo la ciudad
cuesta como nunca
cuesta arriba, entre pies cansados
y cuerpos rotos,
hacinados en las esquinas`,
  "1D": `Las grietas de Buenos Aires
supuran podredumbre desde los adentros
tratando de exorcizar lo que la enfermó
pero lo putrefacto no es tan fácil de combatir.
Si lo sabrá la ciudad.`,
  "2A": `De pie en el medio de una avenida ancha
o sin rumbo dentro de un laberinto mítico,
Aceptando que hay rincones
que jamás llegaré a explorar`,
  "2B": `Sus besos solían tener un suspiro
de medialunas con café con leche
mientras que su cuello
destilaba aroma a jacarandá en septiembre
ahora opacado por pólvora.`,
  "2C": `Los subtes, conductores de ganado,
son fábrica de tristezas
donde manos sin fin, una tras otra,
ruegan por esperanza.`,
  "2D": `De noche las bestias salen
a transitar en su libertad absoluta
La ciudad que nunca duerme
se transforma en la que ya no sueña.`,
  "3A": `¿Sabrá ella de mis penumbras?
¿Sabrá que sus faroles no llegan a mi alma?
La veo y la siento, pero ya no la reconozco.`,
  "3B": `¿Será que el amor también se desvanece
cuando se trata de ciudades?
¿Seré ingenuo por pretender reconquistarla?
En el fondo sé que su alma sigue intacta.`,
  "3C": `¿Quién camina sus calles
con el paso doblado y cansado?
¿Quiénes la dañaron tanto como para que
su venganza sea nuestra miseria?
Camino y camino y nunca llego a destino.`,
  "3D": `¿Sentirá ella la herida punzante
que emana sangre entre caminitos y adoquines?
¿Sabrá sobre las heridas de aquellos
que yacemos en sus infortunios?
Intento levantarme pero vuelvo a caer.`,
  "4A": `La noche me acarició de nuevo
y me dijo al oído que debo dejarla ir.`,
  "4B": `Sin embargo aún añora mis caricias
rogando no estar sola esta noche.`,
  "4C": `Seguiremos deambulando su cemento
aun con el peso de nuestra carne muerta.`,
  "4D": `Dejo que sus entrañas me devoren
y me hago uno con ella.`
};

let seleccion = {};

function elegir(opcion) {
  const seccion = opcion.charAt(0);
  seleccion[seccion] = bloques[opcion];

  // Mostrar la siguiente sección
  if(seccion === "1") document.getElementById("seccion2").style.display = "block";
  if(seccion === "2") document.getElementById("seccion3").style.display = "block";
  if(seccion === "3") document.getElementById("seccion4").style.display = "block";
  if(seccion === "4") document.getElementById("seccion5").style.display = "block";
}

function mostrarPoema() {
  const final = document.getElementById("finalTexto").value;

  let textoCompleto = 
      (seleccion["1"] || "") + "\n\n" +
      (seleccion["2"] || "") + "\n\n" +
      (seleccion["3"] || "") + "\n\n" +
      (seleccion["4"] || "") + "\n\n" +
      (final || "");

  const poemaDiv = document.getElementById("poemaTexto");
  poemaDiv.innerText = textoCompleto;

  document.getElementById("poemaFinal").style.display = "block";
  window.scrollTo(0, document.getElementById("poemaFinal").offsetTop);
}

function reiniciar() {
  location.reload();
}

function exportarJPG() {
  const node = document.getElementById("poemaFinal");

  // Le agregamos temporalmente un fondo blanco para la captura
  const originalBackground = node.style.background;
  node.style.background = "#fff";

  html2canvas(node, {scale: 2}).then(canvas => {
    const link = document.createElement("a");
    link.download = "mi_poema.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    // Restaurar background original
    node.style.background = originalBackground;
  });
}
