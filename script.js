// ========================================
// SABERIX - SISTEMA PRINCIPAL
// ========================================

const $ = (id) => document.getElementById(id);

let pantallaActual = "inicio";
let modoSeleccionado = "clasico";
let categoriaSeleccionada = "";
let preguntasActuales = [];
let preguntaActual = 0;
let puntuacion = 0;
let correctas = 0;
let vidas = 3;
let tiempoRestante = 15;
let intervalo = null;
let sonidoActivo = true;
// ========================================
// MÚSICA DE SABERIX
// ========================================

const musicaInicio = new Audio("audio/musica 1.mp3");
const musicaCompetencia = new Audio("audio/musica 2.mp3");

musicaInicio.loop = true;
musicaCompetencia.loop = true;

musicaInicio.volume = 0.25;
musicaCompetencia.volume = 0.20;

function cambiarMusica(tipo) {

    musicaInicio.pause();
    musicaCompetencia.pause();

    if (!sonidoActivo) return;

    if (tipo === "inicio") {
        musicaInicio.play().catch(error => {
            console.log("No se pudo reproducir la música.");
        });
    }

    if (tipo === "competencia") {
        musicaCompetencia.play().catch(error => {
            console.log("No se pudo reproducir la música.");
        });
    }
}
let respondiendo = false;

const datosGuardados = JSON.parse(localStorage.getItem("saberixDatos")) || {};

let datos = {
    xp: Number(datosGuardados.xp) || 0,
    nivel: Number(datosGuardados.nivel) || 1,
    partidas: Number(datosGuardados.partidas ?? datosGuardados.matches) || 0,
    correctas: Number(datosGuardados.correctas ?? datosGuardados.correctAnswers) || 0,
    record: Number(datosGuardados.record) || 0
};

// ========================================
// BANCO DE PREGUNTAS
// 10 PREGUNTAS POR CATEGORÍA
// ========================================

const preguntas = {

    "Matemáticas": [
        ["¿Cuánto es 8 × 7?", ["54", "56", "64", "48"], 1],
        ["¿Cuál es la raíz cuadrada de 81?", ["7", "8", "9", "10"], 2],
        ["¿Cuánto es 150 ÷ 5?", ["25", "20", "30", "35"], 2],
        ["¿Cuántos lados tiene un hexágono?", ["5", "6", "7", "8"], 1],
        ["¿Cuál es el resultado de 12²?", ["124", "144", "132", "154"], 1],
        ["¿Cuánto es el 50% de 200?", ["50", "75", "100", "150"], 2],
        ["¿Cuánto suman los ángulos de un triángulo?", ["90°", "180°", "270°", "360°"], 1],
        ["¿Cuál es el número primo?", ["9", "15", "17", "21"], 2],
        ["¿Cuánto es 3/4 de 100?", ["25", "50", "75", "80"], 2],
        ["¿Cuál es el valor de π aproximadamente?", ["2,14", "3,14", "4,14", "5,14"], 1],
        ["¿Cuánto es 15 × 6?", ["80", "90", "100", "85"], 1],
        ["¿Cuál es la raíz cuadrada de 144?", ["10", "11", "12", "14"], 2],
        ["¿Cuánto es 225 ÷ 15?", ["12", "13", "15", "18"], 2],
        ["¿Cuánto es el 25% de 400?", ["50", "75", "100", "125"], 2],
        ["¿Cuántos grados tiene un ángulo recto?", ["45°", "90°", "180°", "360°"], 1],
        ["¿Cuál es el resultado de 5³?", ["15", "25", "100", "125"], 3],
        ["¿Cuánto es 18 + 27?", ["35", "40", "45", "50"], 2],
        ["¿Cuál es el doble de 125?", ["200", "225", "250", "275"], 2],
        ["¿Cuánto es 7 × 9?", ["56", "63", "72", "49"], 1],
        ["¿Cuánto es 1000 - 375?", ["625", "635", "615", "650"], 0],
        ["¿Cuál es el resultado de 12²?", ["124", "144", "122", "164"], 1],
        ["¿Cuánto es ¾ de 100?", ["25", "50", "75", "80"], 2],
        ["¿Cuántos lados tiene un hexágono?", ["5", "6", "7", "8"], 1],
        ["¿Cuál es el valor de 9 × 8?", ["63", "72", "81", "89"], 1],
        ["¿Cuánto es 250 + 175?", ["400", "415", "425", "450"], 2],
        ["¿Cuál es la mitad de 350?", ["150", "165", "175", "200"], 2],
        ["¿Cuánto es 144 ÷ 12?", ["10", "11", "12", "14"], 2],
        ["¿Qué tipo de número es el 17?", ["Par", "Impar", "Decimal", "Negativo"], 1],
        ["¿Cuánto es 2⁵?", ["10", "16", "25", "32"], 3],
        ["¿Cuántos minutos hay en 3 horas?", ["120", "150", "180", "200"], 2],
        ["¿Cuánto es 14 × 5?", ["60", "65", "70", "75"], 2],
        ["¿Cuál es la raíz cuadrada de 81?", ["7", "8", "9", "10"], 2],
        ["¿Cuánto es el 10% de 250?", ["15", "20", "25", "30"], 2],
        ["¿Cuántos lados tiene un octágono?", ["6", "7", "8", "9"], 2],
        ["¿Cuál es el resultado de 36 ÷ 4?", ["8", "9", "10", "12"], 1],
        ["¿Cuánto es 125 + 275?", ["350", "375", "400", "425"], 2],
        ["¿Cuál es el triple de 45?", ["125", "130", "135", "145"], 2],
        ["¿Cuánto es 6²?", ["12", "24", "36", "42"], 2],
        ["¿Cuántos centímetros tiene un metro?", ["10", "50", "100", "1000"], 2],
        ["¿Cuál es el resultado de 800 - 265?", ["525", "535", "545", "555"], 1],
        ["¿Cuánto es 16 × 4?", ["54", "64", "68", "72"], 1],
        ["¿Cuál es la raíz cuadrada de 169?", ["11", "12", "13", "14"], 2],
        ["¿Cuánto es el 20% de 150?", ["20", "25", "30", "35"], 2],
        ["¿Cuántos grados tiene un triángulo en total?", ["90°", "180°", "270°", "360°"], 1],
        ["¿Cuál es el resultado de 45 + 38?", ["73", "78", "83", "88"], 2],
        ["¿Cuánto es 11 × 11?", ["111", "121", "131", "141"], 1],
        ["¿Cuál es el número decimal equivalente a ½?", ["0,25", "0,5", "0,75", "1"], 1],
        ["¿Cuánto es 100 ÷ 4?", ["20", "25", "30", "40"], 1],
        ["¿Cuál es el perímetro de un cuadrado de 5 cm por lado?", ["10 cm", "15 cm", "20 cm", "25 cm"], 2],
        ["¿Cuánto es 3⁴?", ["12", "27", "64", "81"], 3],
        ["¿Cuánto es 19 × 3?", ["47", "54", "57", "63"], 2],
        ["¿Cuál es la raíz cuadrada de 196?", ["12", "13", "14", "16"], 2],
        ["¿Cuánto es el 15% de 200?", ["20", "25", "30", "35"], 2],
        ["¿Cuántos milímetros tiene un centímetro?", ["5", "10", "100", "1000"], 1],
        ["¿Cuál es el resultado de 72 ÷ 8?", ["7", "8", "9", "10"], 2],
        ["¿Cuánto es 350 + 475?", ["725", "800", "825", "850"], 2],
        ["¿Cuál es el cuadrado de 15?", ["125", "200", "225", "250"], 2],
        ["¿Cuánto es 2³ + 4?", ["8", "10", "12", "16"], 2],
        ["¿Cuántos lados tiene un decágono?", ["8", "9", "10", "12"], 2],
        ["¿Cuál es el resultado de 900 ÷ 30?", ["20", "25", "30", "35"], 2]
    ],

    "Ciencias": [
        ["¿Cuál es el planeta más cercano al Sol?", ["Venus", "Marte", "Mercurio", "Júpiter"], 2],
        ["¿Qué gas necesitan las plantas para la fotosíntesis?", ["Oxígeno", "Dióxido de carbono", "Hidrógeno", "Helio"], 1],
        ["¿Cuál es el órgano que bombea la sangre?", ["Pulmón", "Cerebro", "Corazón", "Hígado"], 2],
        ["¿Cuántos huesos tiene aproximadamente un adulto?", ["106", "206", "306", "406"], 1],
        ["¿Cuál es el símbolo químico del agua?", ["CO₂", "H₂O", "O₂", "NaCl"], 1],
        ["¿Qué fuerza nos mantiene sobre la Tierra?", ["Fricción", "Gravedad", "Magnetismo", "Electricidad"], 1],
        ["¿Cuál es el satélite natural de la Tierra?", ["Sol", "Marte", "Luna", "Venus"], 2],
        ["¿Qué parte de la célula contiene el ADN?", ["Núcleo", "Membrana", "Citoplasma", "Pared celular"], 0],
        ["¿En qué estado se encuentra el hielo?", ["Líquido", "Gaseoso", "Sólido", "Plasma"], 2],
        ["¿Qué vitamina produce el cuerpo con ayuda del Sol?", ["Vitamina A", "Vitamina B", "Vitamina C", "Vitamina D"], 3],
        ["¿Cuál es el planeta más grande del sistema solar?", ["Tierra", "Saturno", "Júpiter", "Neptuno"], 2],
        ["¿Qué órgano bombea la sangre por el cuerpo?", ["Pulmones", "Corazón", "Hígado", "Riñones"], 1],
        ["¿Cuál es el símbolo químico del oro?", ["Ag", "Au", "Fe", "O"], 1],
        ["¿Qué gas necesitan los seres humanos para respirar?", ["Nitrógeno", "Hidrógeno", "Oxígeno", "Dióxido de carbono"], 2],
        ["¿Cuántos huesos tiene aproximadamente un adulto?", ["106", "206", "306", "406"], 1],
        ["¿Cuál es el satélite natural de la Tierra?", ["Marte", "El Sol", "La Luna", "Venus"], 2],
        ["¿Qué parte de la planta absorbe agua del suelo?", ["Hojas", "Flores", "Tallo", "Raíces"], 3],
        ["¿Cuál es la fórmula química del agua?", ["CO₂", "H₂O", "O₂", "NaCl"], 1],
        ["¿Qué fuerza mantiene a los planetas en órbita alrededor del Sol?", ["Fricción", "Magnetismo", "Gravedad", "Electricidad"], 2],
        ["¿Cuál es el órgano principal del sistema nervioso?", ["Corazón", "Cerebro", "Estómago", "Pulmón"], 1],
        ["¿Qué tipo de animal es la ballena?", ["Pez", "Reptil", "Mamífero", "Anfibio"], 2],
        ["¿Cuál es la capa más externa de la Tierra?", ["Núcleo", "Manto", "Corteza", "Atmósfera"], 2],
        ["¿Qué vitamina produce el cuerpo al recibir luz solar?", ["Vitamina A", "Vitamina B12", "Vitamina C", "Vitamina D"], 3],
        ["¿Cuál es el estado del agua cuando se convierte en hielo?", ["Líquido", "Gaseoso", "Sólido", "Plasma"], 2],
        ["¿Qué científico formuló la ley de la gravitación universal?", ["Albert Einstein", "Isaac Newton", "Charles Darwin", "Galileo Galilei"], 1],
        ["¿Qué órgano permite a los seres humanos respirar?", ["Riñones", "Pulmones", "Estómago", "Páncreas"], 1],
        ["¿Cuál es el metal que se encuentra en estado líquido a temperatura ambiente?", ["Hierro", "Cobre", "Mercurio", "Aluminio"], 2],
        ["¿Qué proceso utilizan las plantas para fabricar su alimento?", ["Respiración", "Fotosíntesis", "Digestión", "Fermentación"], 1],
        ["¿Cuál es el planeta conocido como el planeta rojo?", ["Venus", "Marte", "Mercurio", "Urano"], 1],
        ["¿Qué unidad se utiliza para medir la temperatura en el Sistema Internacional?", ["Metro", "Kelvin", "Litro", "Newton"], 1],
        ["¿Cuál es el principal componente del aire?", ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Hidrógeno"], 2],
        ["¿Qué órgano produce la bilis?", ["Estómago", "Hígado", "Corazón", "Páncreas"], 1],
        ["¿Cómo se llama el cambio de estado de líquido a gas?", ["Condensación", "Solidificación", "Evaporación", "Fusión"], 2],
        ["¿Qué grupo de animales alimenta a sus crías con leche?", ["Aves", "Mamíferos", "Reptiles", "Peces"], 1],
        ["¿Cuál es la unidad básica de los seres vivos?", ["Átomo", "Molécula", "Célula", "Tejido"], 2],
        ["¿Qué planeta tiene los anillos más conocidos?", ["Marte", "Saturno", "Mercurio", "Tierra"], 1],
        ["¿Qué instrumento se utiliza para observar objetos muy pequeños?", ["Telescopio", "Microscopio", "Barómetro", "Termómetro"], 1],
        ["¿Qué parte del cuerpo humano contiene los alvéolos?", ["Corazón", "Pulmones", "Cerebro", "Hígado"], 1],
        ["¿Cuál es el pH de una sustancia neutra a temperatura ambiente?", ["0", "5", "7", "14"], 2],
        ["¿Qué tipo de energía proviene del Sol?", ["Nuclear", "Solar", "Geotérmica", "Mareomotriz"], 1],
        ["¿Qué científico es conocido por desarrollar la teoría de la evolución por selección natural?", ["Isaac Newton", "Charles Darwin", "Louis Pasteur", "Nikola Tesla"], 1],
        ["¿Cuál es el órgano encargado de filtrar la sangre y producir orina?", ["Pulmón", "Riñón", "Estómago", "Corazón"], 1],
        ["¿Qué fenómeno ocurre cuando la Luna se interpone entre la Tierra y el Sol?", ["Eclipse lunar", "Eclipse solar", "Equinoccio", "Solsticio"], 1],
        ["¿Cuál es el símbolo químico del hierro?", ["Ir", "Fe", "H", "He"], 1],
        ["¿Qué tipo de roca se forma por el enfriamiento del magma?", ["Sedimentaria", "Metamórfica", "Ígnea", "Calcárea"], 2],
        ["¿Qué parte de la célula contiene la mayor parte del material genético?", ["Membrana", "Citoplasma", "Núcleo", "Pared celular"], 2],
        ["¿Cuál es la velocidad aproximada de la luz en el vacío?", ["30.000 km/s", "150.000 km/s", "300.000 km/s", "500.000 km/s"], 2],
        ["¿Qué gas absorben las plantas durante la fotosíntesis?", ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Helio"], 1],
        ["¿Cómo se llama el proceso por el que el agua cae de las nubes?", ["Evaporación", "Condensación", "Precipitación", "Transpiración"], 2],
        ["¿Qué rama de la ciencia estudia los seres vivos?", ["Geología", "Biología", "Astronomía", "Física"], 1]
    ],

    "Historia": [
        ["¿En qué año llegó Cristóbal Colón a América?", ["1492", "1500", "1450", "1520"], 0],
        ["¿Dónde surgió la civilización egipcia?", ["China", "Egipto", "Grecia", "Roma"], 1],
        ["¿Quién fue el primer presidente del Ecuador?", ["Eloy Alfaro", "Vicente Rocafuerte", "Juan José Flores", "Gabriel García Moreno"], 2],
        ["¿En qué año comenzó la Revolución francesa?", ["1776", "1789", "1800", "1810"], 1],
        ["¿Qué civilización construyó Machu Picchu?", ["Maya", "Azteca", "Inca", "Romana"], 2],
        ["¿Quién fue conocido como el Libertador?", ["Simón Bolívar", "Napoleón", "San Martín", "Sucre"], 0],
        ["¿En qué continente surgió la antigua civilización griega?", ["Asia", "Europa", "África", "América"], 1],
        ["¿Qué muro dividió Berlín durante la Guerra Fría?", ["Muro de Roma", "Muro de Berlín", "Gran Muralla", "Muro de París"], 1],
        ["¿En qué año se independizó Ecuador?", ["1809", "1820", "1822", "1830"], 2],
        ["¿Qué acontecimiento ocurrió en 1914?", ["Inicio de la Primera Guerra Mundial", "Revolución rusa", "Caída de Roma", "Llegada a la Luna"], 0]
        ["¿En qué año llegó Cristóbal Colón a América?", ["1492", "1500", "1453", "1510"], 0],
        ["¿Quién fue el primer presidente del Ecuador?", ["Eloy Alfaro", "Juan José Flores", "Vicente Rocafuerte", "Gabriel García Moreno"], 1],
        ["¿En qué país se construyeron las pirámides de Giza?", ["Grecia", "México", "Egipto", "India"], 2],
        ["¿Quién fue conocido como el Libertador de América?", ["Simón Bolívar", "José Martí", "Miguel Hidalgo", "Francisco de Miranda"], 0],
        ["¿En qué año comenzó la Segunda Guerra Mundial?", ["1914", "1939", "1945", "1929"], 1],
        ["¿Qué civilización construyó Machu Picchu?", ["Maya", "Azteca", "Inca", "Romana"], 2],
        ["¿En qué año se declaró la independencia de Guayaquil?", ["1809", "1820", "1822", "1830"], 1],
        ["¿Quién fue el líder de la Revolución francesa durante el periodo del Terror?", ["Napoleón Bonaparte", "Maximilien Robespierre", "Luis XVI", "Luis XIV"], 1],
        ["¿Qué muro dividió Berlín durante la Guerra Fría?", ["Muro de Roma", "Muro de Berlín", "Muro de París", "Muro de Londres"], 1],
        ["¿En qué año se independizó Ecuador de la Gran Colombia?", ["1820", "1822", "1830", "1845"], 2],
        ["¿Qué cultura antigua desarrolló la escritura cuneiforme?", ["Egipcia", "Sumeria", "Romana", "Griega"], 1],
        ["¿Quién fue el emperador francés derrotado en Waterloo?", ["Luis XVI", "Napoleón Bonaparte", "Carlos V", "Julio César"], 1],
        ["¿En qué continente surgió la civilización egipcia?", ["Asia", "Europa", "África", "América"], 2],
        ["¿Quién fue el primer ser humano en viajar al espacio?", ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"], 1],
        ["¿En qué año llegó el ser humano a la Luna por primera vez?", ["1959", "1965", "1969", "1975"], 2],
        ["¿Qué imperio tenía como capital a Constantinopla?", ["Imperio romano de Oriente", "Imperio persa", "Imperio mongol", "Imperio azteca"], 0],
        ["¿Quién fue conocido como el rey del Imperio macedónico?", ["Alejandro Magno", "Pericles", "Sócrates", "Hércules"], 0],
        ["¿Qué acontecimiento inició la Revolución francesa?", ["La caída de Constantinopla", "La toma de la Bastilla", "La batalla de Waterloo", "La firma del Tratado de Versalles"], 1],
        ["¿Qué país fue gobernado por los zares antes de la Revolución rusa?", ["Alemania", "Rusia", "Italia", "Francia"], 1],
        ["¿Quién fue el líder de la independencia de la India mediante la resistencia pacífica?", ["Nelson Mandela", "Mahatma Gandhi", "Martin Luther King Jr.", "Jawaharlal Nehru"], 1],
        ["¿En qué año ocurrió la batalla de Pichincha?", ["1810", "1820", "1822", "1830"], 2],
        ["¿Quién lideró las fuerzas independentistas en la batalla de Pichincha?", ["Antonio José de Sucre", "Simón Bolívar", "José de San Martín", "Juan José Flores"], 0],
        ["¿Qué civilización construyó el Coliseo romano?", ["Griega", "Egipcia", "Romana", "Persa"], 2],
        ["¿En qué año cayó el Imperio romano de Occidente?", ["395", "476", "500", "622"], 1],
        ["¿Qué documento inglés de 1215 limitó el poder del rey?", ["Código de Hammurabi", "Carta Magna", "Declaración de Independencia", "Tratado de Versalles"], 1],
        ["¿Quién fue la primera mujer en ganar un Premio Nobel?", ["Marie Curie", "Rosa Parks", "Ada Lovelace", "Florence Nightingale"], 0],
        ["¿Qué civilización utilizó un calendario basado en ciclos astronómicos en Mesoamérica?", ["Maya", "Romana", "Vikinga", "Persa"], 0],
        ["¿En qué año se fundó oficialmente la Organización de las Naciones Unidas?", ["1919", "1939", "1945", "1955"], 2],
        ["¿Quién fue el primer presidente de Estados Unidos?", ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"], 1],
        ["¿Qué acontecimiento marcó el inicio de la Primera Guerra Mundial?", ["La Revolución rusa", "El asesinato del archiduque Francisco Fernando", "La caída del Muro de Berlín", "La invasión de Polonia"], 1],
        ["¿Qué pueblo antiguo fundó la ciudad de Roma según la tradición?", ["Los griegos", "Los romanos", "Los fenicios", "Los egipcios"], 1],
        ["¿Quién fue la última gobernante del antiguo Egipto de la dinastía ptolemaica?", ["Nefertiti", "Cleopatra VII", "Hatshepsut", "Isabel I"], 1],
        ["¿En qué año se firmó la independencia de Estados Unidos?", ["1492", "1776", "1789", "1810"], 1],
        ["¿Qué civilización construyó la ciudad de Tenochtitlán?", ["Inca", "Maya", "Azteca", "Olmeca"], 2],
        ["¿Qué país inició la Revolución Industrial?", ["Francia", "Alemania", "Gran Bretaña", "España"], 2],
        ["¿Quién fue el líder sudafricano que luchó contra el apartheid y llegó a ser presidente?", ["Nelson Mandela", "Desmond Tutu", "Kwame Nkrumah", "Patrice Lumumba"], 0],
        ["¿En qué año terminó la Segunda Guerra Mundial?", ["1939", "1942", "1945", "1950"], 2],
        ["¿Qué presidente ecuatoriano impulsó la Revolución Liberal?", ["Juan José Flores", "Eloy Alfaro", "Vicente Rocafuerte", "Jaime Roldós"], 1],
        ["¿Qué antigua ruta comercial conectaba Asia con Europa?", ["Ruta del Ámbar", "Ruta de la Seda", "Camino Real", "Ruta del Oro"], 1],
        ["¿Qué acontecimiento ocurrió en Ecuador el 10 de agosto de 1809?", ["La batalla de Pichincha", "El Primer Grito de Independencia", "La independencia de Guayaquil", "La separación de la Gran Colombia"], 1]
    ],

    "Lengua": [
        ["¿Cuál es el sinónimo de feliz?", ["Triste", "Alegre", "Enojado", "Cansado"], 1],
        ["¿Cuál es el antónimo de grande?", ["Enorme", "Gigante", "Pequeño", "Amplio"], 2],
        ["¿Qué tipo de palabra es rápidamente?", ["Sustantivo", "Adjetivo", "Verbo", "Adverbio"], 3],
        ["¿Cuál es el sujeto de la oración «María estudia»?", ["Estudia", "María", "La oración", "Ninguno"], 1],
        ["¿Cuántas vocales tiene el español?", ["4", "5", "6", "7"], 1],
        ["¿Qué signo se utiliza para hacer una pregunta?", ["¡ !", "( )", "¿ ?", "[ ]"], 2],
        ["¿Cuál de estas palabras es un verbo?", ["Mesa", "Correr", "Azul", "Casa"], 1],
        ["¿Qué es una metáfora?", ["Una comparación indirecta", "Una pregunta", "Una orden", "Una enumeración"], 0],
        ["¿Cuál es el plural de lápiz?", ["Lápizs", "Lápices", "Lápizes", "Lápiz"], 1],
        ["¿Qué es un cuento?", ["Un texto narrativo", "Una fórmula", "Una noticia", "Un diccionario"], 0],
        ["¿Cuál es el sinónimo de 'alegre'?", ["Triste", "Feliz", "Enojado", "Cansado"], 1],
        ["¿Cuál es el antónimo de 'abundante'?", ["Numeroso", "Escaso", "Suficiente", "Excesivo"], 1],
        ["¿Qué tipo de palabra es 'rápidamente'?", ["Sustantivo", "Adjetivo", "Adverbio", "Verbo"], 2],
        ["¿Cuál es el sujeto de la oración 'María estudia para el examen'?", ["Estudia", "Para el examen", "María", "El examen"], 2],
        ["¿Cuál es el plural de 'lápiz'?", ["Lápizes", "Lápices", "Lápizs", "Lápiz"], 1],
        ["¿Qué signo se utiliza para hacer una pregunta directa?", ["¡ !", "( )", "¿ ?", "Comillas"], 2],
        ["¿Cuál de estas palabras es un verbo?", ["Hermoso", "Correr", "Mesa", "Azul"], 1],
        ["¿Qué es un sinónimo?", ["Una palabra de significado contrario", "Una palabra de significado parecido", "Una palabra mal escrita", "Una palabra inventada"], 1],
        ["¿Cuál es la sílaba tónica de la palabra 'teléfono'?", ["Te", "Lé", "Fo", "No"], 1],
        ["¿Qué tipo de palabra es 'casa'?", ["Verbo", "Adjetivo", "Sustantivo", "Adverbio"], 2],
        ["¿Cuál es el antónimo de 'generoso'?", ["Amable", "Egoísta", "Solidario", "Bondadoso"], 1],
        ["¿Qué palabra está escrita correctamente?", ["Haber", "Aver", "Haver", "Aber"], 0],
        ["¿Cuál es el núcleo del sujeto en 'Los estudiantes preparan la exposición'?", ["Preparan", "Exposición", "Estudiantes", "Los"], 2],
        ["¿Qué recurso literario consiste en comparar usando 'como'?", ["Metáfora", "Hipérbole", "Símil", "Personificación"], 2],
        ["¿Cuál es el género literario que expresa sentimientos y emociones?", ["Narrativo", "Lírico", "Dramático", "Didáctico"], 1],
        ["¿Qué es una metáfora?", ["Una comparación directa sin usar necesariamente 'como'", "Una pregunta", "Una repetición de sonidos", "Una exageración numérica"], 0],
        ["¿Cuál de estas palabras es esdrújula?", ["Canción", "Árbol", "Música", "Papel"], 2],
        ["¿Qué signo se utiliza para separar elementos de una enumeración?", ["Punto", "Coma", "Dos puntos", "Guion"], 1],
        ["¿Cuál es el infinitivo del verbo 'escribieron'?", ["Escribiendo", "Escrito", "Escribir", "Escribe"], 2],
        ["¿Qué palabra funciona como adjetivo en 'El cielo azul está despejado'?", ["Cielo", "Azul", "Está", "Despejado"], 1],
        ["¿Cuál es el antónimo de 'valiente'?", ["Audaz", "Cobarde", "Atrevido", "Fuerte"], 1],
        ["¿Qué tipo de texto busca convencer al lector?", ["Narrativo", "Argumentativo", "Descriptivo", "Instructivo"], 1],
        ["¿Cuál es el plural de 'régimen'?", ["Régimenes", "Regímenes", "Régimens", "Régimenez"], 1],
        ["¿Qué es una oración?", ["Un conjunto de palabras sin sentido", "Una unidad de palabras con sentido completo", "Una sola letra", "Una lista de sustantivos"], 1],
        ["¿Cuál de estas palabras es aguda?", ["Árbol", "Médico", "Café", "Lápiz"], 2],
        ["¿Qué figura literaria atribuye cualidades humanas a objetos o animales?", ["Hipérbole", "Personificación", "Anáfora", "Aliteración"], 1],
        ["¿Cuál es el sujeto de 'Los niños juegan en el parque'?", ["Juegan", "En el parque", "Los niños", "El parque"], 2],
        ["¿Qué palabra es un pronombre personal?", ["Nosotros", "Casa", "Correr", "Bonito"], 0],
        ["¿Cuál es el diminutivo de 'flor'?", ["Florón", "Florecita", "Floral", "Florero"], 1],
        ["¿Qué es una biografía?", ["Un relato de la vida de una persona", "Un texto de instrucciones", "Un poema breve", "Una noticia deportiva"], 0],
        ["¿Cuál es el sinónimo de 'comenzar'?", ["Terminar", "Iniciar", "Detener", "Olvidar"], 1],
        ["¿Qué palabra lleva tilde correctamente?", ["Arbol", "Facil", "Joven", "Difícil"], 3],
        ["¿Qué tipo de narrador cuenta los hechos en tercera persona y conoce los pensamientos de los personajes?", ["Protagonista", "Testigo", "Omnisciente", "En segunda persona"], 2],
        ["¿Cuál es la función principal de un diccionario?", ["Contar historias", "Explicar el significado de las palabras", "Presentar noticias", "Enseñar operaciones matemáticas"], 1],
        ["¿Qué es una onomatopeya?", ["Una palabra que imita un sonido", "Una palabra contraria", "Una exageración", "Una comparación"], 0],
        ["¿Cuál es el conector que expresa una consecuencia?", ["Sin embargo", "Además", "Por lo tanto", "Aunque"], 2],
        ["¿Qué tipo de palabra es 'cantábamos'?", ["Sustantivo", "Verbo", "Adjetivo", "Pronombre"], 1],
        ["¿Cuál es la forma correcta?", ["Hubieron muchos estudiantes", "Habían muchas personas", "Hubo muchos estudiantes", "Habrán habido estudiantes"], 2],
        ["¿Qué género literario está escrito principalmente para ser representado en un escenario?", ["Lírico", "Narrativo", "Dramático", "Épico"], 2],
        ["¿Qué es un párrafo?", ["Un conjunto de oraciones relacionadas con una idea", "Una palabra con tilde", "Un signo de puntuación", "Una letra mayúscula"], 0]
    ],

    "Tecnología": [
        ["¿Qué significa CPU?", ["Unidad Central de Procesamiento", "Control Principal Universal", "Centro de Programación Única", "Unidad Personal Central"], 0],
        ["¿Cuál es un navegador web?", ["Word", "Chrome", "Excel", "Paint"], 1],
        ["¿Qué significa HTML?", ["Lenguaje de Marcado de Hipertexto", "Herramienta Técnica de Memoria", "Sistema de Datos", "Programa de Diseño"], 0],
        ["¿Cuál es un dispositivo de entrada?", ["Monitor", "Impresora", "Teclado", "Parlante"], 2],
        ["¿Qué es Internet?", ["Una red mundial de computadoras", "Un programa de dibujo", "Un sistema operativo", "Un tipo de memoria"], 0],
        ["¿Qué programa se utiliza para realizar hojas de cálculo?", ["PowerPoint", "Excel", "Paint", "Bloc de notas"], 1],
        ["¿Qué significa USB?", ["Universal Serial Bus", "Unidad de Sistema Básico", "Usuario de Sistema", "Universal Software Base"], 0],
        ["¿Cuál es un sistema operativo?", ["Windows", "Google", "YouTube", "HTML"], 0],
        ["¿Para qué sirve un antivirus?", ["Editar fotografías", "Proteger el equipo", "Crear documentos", "Reproducir música"], 1],
        ["¿Qué lenguaje se utiliza para dar interactividad a una página web?", ["HTML", "CSS", "JavaScript", "XML"], 2],
        ["¿Qué significan las siglas CPU?", ["Central Processing Unit", "Computer Personal Unit", "Control Program Utility", "Central Program User"], 0],
        ["¿Cuál es el principal componente que ejecuta las instrucciones de una computadora?", ["Monitor", "CPU", "Teclado", "Impresora"], 1],
        ["¿Qué dispositivo permite introducir texto en una computadora?", ["Monitor", "Teclado", "Parlante", "Proyector"], 1],
        ["¿Qué significa RAM?", ["Read Access Memory", "Random Access Memory", "Rapid Active Module", "Remote Application Manager"], 1],
        ["¿Cuál de estos es un sistema operativo?", ["Google Chrome", "Windows", "Microsoft Word", "Photoshop"], 1],
        ["¿Qué dispositivo se utiliza para almacenar archivos de forma portátil?", ["Mouse", "Memoria USB", "Monitor", "Micrófono"], 1],
        ["¿Qué significa URL?", ["Uniform Resource Locator", "Universal Reading Link", "User Resource Language", "Unified Reference List"], 0],
        ["¿Cuál es la función principal de un navegador web?", ["Editar videos", "Acceder a páginas de internet", "Limpiar el teclado", "Crear componentes físicos"], 1],
        ["¿Qué empresa desarrolla el sistema operativo Android?", ["Apple", "Microsoft", "Google", "IBM"], 2],
        ["¿Cuál de estos programas se utiliza principalmente para crear hojas de cálculo?", ["Word", "Excel", "PowerPoint", "Paint"], 1],
        ["¿Qué es el hardware?", ["Los programas de una computadora", "Los componentes físicos de un equipo", "Una página web", "Un sistema operativo"], 1],
        ["¿Qué es el software?", ["Los componentes físicos", "Los programas y aplicaciones", "Los cables de conexión", "La pantalla"], 1],
        ["¿Qué dispositivo permite mover el cursor en la pantalla?", ["Escáner", "Mouse", "Impresora", "Parlante"], 1],
        ["¿Qué significa Wi-Fi?", ["Una tecnología de conexión inalámbrica", "Un tipo de procesador", "Un programa de edición", "Una memoria interna"], 0],
        ["¿Cuál es la extensión habitual de un documento de Microsoft Word?", [".mp3", ".jpg", ".docx", ".exe"], 2],
        ["¿Qué es un antivirus?", ["Un dispositivo de almacenamiento", "Un programa que ayuda a detectar y eliminar amenazas informáticas", "Un navegador web", "Un lenguaje de programación"], 1],
        ["¿Cuál es el lenguaje utilizado para estructurar páginas web?", ["HTML", "CSS", "SQL", "Python"], 0],
        ["¿Qué lenguaje se utiliza principalmente para dar estilo y diseño a una página web?", ["HTML", "CSS", "Java", "C++"], 1],
        ["¿Qué lenguaje permite agregar interactividad a una página web?", ["JavaScript", "HTML", "CSS", "XML"], 0],
        ["¿Qué significa PDF?", ["Portable Document Format", "Personal Data File", "Program Design Function", "Public Document Folder"], 0],
        ["¿Qué dispositivo convierte documentos físicos en archivos digitales?", ["Impresora", "Escáner", "Teclado", "Router"], 1],
        ["¿Qué es una contraseña segura?", ["Una palabra fácil de adivinar", "Una combinación difícil de descubrir", "El nombre de una persona", "La fecha de nacimiento"], 1],
        ["¿Qué función cumple un router?", ["Imprimir documentos", "Distribuir la conexión de red", "Reproducir videos", "Almacenar fotografías"], 1],
        ["¿Qué significa USB?", ["Universal Serial Bus", "United System Board", "Universal Software Base", "User Storage Box"], 0],
        ["¿Cuál de estos es un servicio de almacenamiento en la nube?", ["Google Drive", "Paint", "Bloc de notas", "Calculadora"], 0],
        ["¿Qué es el phishing?", ["Una técnica para mejorar la velocidad de internet", "Un intento de engaño para obtener información personal", "Un programa de diseño", "Un tipo de memoria RAM"], 1],
        ["¿Qué tecla permite eliminar caracteres ubicados a la izquierda del cursor?", ["Shift", "Enter", "Backspace", "Ctrl"], 2],
        ["¿Qué componente almacena permanentemente los datos de una computadora?", ["RAM", "SSD", "Procesador", "Ventilador"], 1],
        ["¿Qué es una red informática?", ["Un conjunto de equipos conectados para compartir información", "Un programa de dibujo", "Un tipo de teclado", "Un archivo de texto"], 0],
        ["¿Cuál es la función de un sistema operativo?", ["Administrar los recursos de la computadora", "Imprimir fotografías", "Aumentar el tamaño del monitor", "Crear electricidad"], 0],
        ["¿Qué significa HTML?", ["HyperText Markup Language", "High Technology Machine Language", "Home Tool Management Link", "Hyper Transfer Main Logic"], 0],
        ["¿Qué empresa desarrolla el sistema operativo Windows?", ["Apple", "Google", "Microsoft", "Samsung"], 2],
        ["¿Qué es una dirección IP?", ["Un identificador de un dispositivo dentro de una red", "Una contraseña de correo", "Un programa de edición", "Un tipo de archivo"], 0],
        ["¿Cuál de estos dispositivos se utiliza para proteger equipos ante cortes eléctricos breves?", ["Router", "UPS", "Escáner", "Mouse"], 1],
        ["¿Qué es una copia de seguridad?", ["Una versión duplicada de información para recuperarla si se pierde", "Un programa para navegar", "Una actualización del sistema", "Un archivo temporal"], 0],
        ["¿Qué significa la sigla LAN?", ["Local Area Network", "Large Access Number", "Linked Application Node", "Long Area Navigation"], 0],
        ["¿Qué programa se utiliza principalmente para crear presentaciones?", ["Excel", "PowerPoint", "Access", "Bloc de notas"], 1],
        ["¿Qué es la inteligencia artificial?", ["Una tecnología que permite a sistemas realizar tareas que requieren capacidades inteligentes", "Un tipo de monitor", "Una memoria externa", "Un cable de red"], 0],
        ["¿Cuál es la función de un firewall?", ["Controlar el tráfico de red y ayudar a bloquear accesos no autorizados", "Aumentar la resolución de pantalla", "Editar fotografías", "Almacenar documentos"], 0],
        ["¿Qué es el código fuente?", ["Las instrucciones escritas por un programador para crear un programa", "El nombre de una computadora", "Una contraseña de internet", "Un dispositivo de entrada"], 0]
    ],

    "Cultura general": [
        ["¿Cuál es la capital de Francia?", ["Madrid", "París", "Roma", "Londres"], 1],
        ["¿Cuál es el océano más grande?", ["Atlántico", "Índico", "Ártico", "Pacífico"], 3],
        ["¿Cuántos continentes se reconocen habitualmente?", ["5", "6", "7", "8"], 2],
        ["¿Cuál es el animal terrestre más grande?", ["Elefante africano", "Jirafa", "Rinoceronte", "Hipopótamo"], 0],
        ["¿En qué país se encuentra la Torre Eiffel?", ["Italia", "España", "Francia", "Alemania"], 2],
        ["¿Cuál es la moneda de Japón?", ["Yuan", "Yen", "Won", "Dólar"], 1],
        ["¿Cuál es el idioma más hablado en Brasil?", ["Español", "Inglés", "Francés", "Portugués"], 3],
        ["¿Cuál es el río más caudaloso del mundo?", ["Nilo", "Amazonas", "Danubio", "Misisipi"], 1],
        ["¿En qué continente está Ecuador?", ["Europa", "Asia", "América del Sur", "África"], 2],
        ["¿Cuál es el país conocido por sus pirámides de Guiza?", ["México", "Egipto", "India", "Grecia"], 1],
        ["¿Cuál es el país más grande del mundo por superficie?", ["Canadá", "China", "Rusia", "Estados Unidos"], 2],
        ["¿Cuál es la capital de Japón?", ["Pekín", "Tokio", "Seúl", "Bangkok"], 1],
        ["¿Cuántos continentes se reconocen habitualmente en el modelo de seis continentes?", ["4", "5", "6", "7"], 2],
        ["¿Cuál es el océano más grande del planeta?", ["Atlántico", "Índico", "Ártico", "Pacífico"], 3],
        ["¿Cuál es el idioma con mayor número de hablantes nativos del mundo?", ["Inglés", "Español", "Chino mandarín", "Francés"], 2],
        ["¿En qué país se encuentra la Torre Eiffel?", ["Italia", "Francia", "Alemania", "España"], 1],
        ["¿Cuál es la moneda oficial de Japón?", ["Yuan", "Won", "Yen", "Dólar"], 2],
        ["¿Qué país tiene forma de bota en el mapa?", ["Grecia", "Italia", "Portugal", "Noruega"], 1],
        ["¿Cuál es la capital de Australia?", ["Sídney", "Melbourne", "Canberra", "Perth"], 2],
        ["¿Qué deporte se practica en Wimbledon?", ["Fútbol", "Tenis", "Golf", "Baloncesto"], 1],
        ["¿Quién pintó la Mona Lisa?", ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Salvador Dalí"], 2],
        ["¿Cuántos jugadores tiene un equipo de fútbol en el campo?", ["9", "10", "11", "12"], 2],
        ["¿Cuál es el animal terrestre más alto del mundo?", ["Elefante", "Jirafa", "Camello", "Avestruz"], 1],
        ["¿Qué país es famoso por el tango?", ["Brasil", "Argentina", "México", "Chile"], 1],
        ["¿Cuál es la capital de Perú?", ["Cusco", "Arequipa", "Lima", "Quito"], 2],
        ["¿Qué instrumento musical tiene teclas blancas y negras?", ["Guitarra", "Violín", "Piano", "Trompeta"], 2],
        ["¿Cuántos colores tiene tradicionalmente el arcoíris?", ["5", "6", "7", "8"], 2],
        ["¿En qué país se encuentra la Gran Muralla?", ["India", "China", "Japón", "Mongolia"], 1],
        ["¿Cuál es el deporte conocido como el rey de los deportes?", ["Tenis", "Fútbol", "Natación", "Atletismo"], 1],
        ["¿Qué ave es un símbolo de paz?", ["Águila", "Paloma", "Cuervo", "Búho"], 1],
        ["¿Cuál es la capital de Canadá?", ["Toronto", "Vancouver", "Ottawa", "Montreal"], 2],
        ["¿Qué país es conocido por sus tulipanes y molinos de viento?", ["Países Bajos", "Suiza", "Austria", "Bélgica"], 0],
        ["¿Cuántos días tiene un año bisiesto?", ["364", "365", "366", "367"], 2],
        ["¿Qué famoso barco se hundió en su viaje inaugural en 1912?", ["Santa María", "Titanic", "Queen Mary", "Mayflower"], 1],
        ["¿Cuál es el símbolo químico del oxígeno?", ["Ox", "O", "Og", "O₂"], 1],
        ["¿Qué país ganó la Copa Mundial de Fútbol de 2022?", ["Francia", "Brasil", "Argentina", "Alemania"], 2],
        ["¿Cuál es la capital de España?", ["Barcelona", "Sevilla", "Madrid", "Valencia"], 2],
        ["¿Qué animal es conocido como el rey de la selva?", ["Tigre", "León", "Leopardo", "Gorila"], 1],
        ["¿En qué continente se encuentra Egipto?", ["Asia", "Europa", "África", "Oceanía"], 2],
        ["¿Cuántos lados tiene un pentágono?", ["4", "5", "6", "7"], 1],
        ["¿Cuál es el país de origen del sushi?", ["China", "Corea del Sur", "Japón", "Tailandia"], 2],
        ["¿Qué instrumento mide los terremotos?", ["Termómetro", "Sismógrafo", "Barómetro", "Anemómetro"], 1],
        ["¿Cuál es la capital de Brasil?", ["Río de Janeiro", "São Paulo", "Brasilia", "Salvador"], 2],
        ["¿Qué personaje literario fue creado por Miguel de Cervantes?", ["Hamlet", "Don Quijote", "Romeo", "Drácula"], 1],
        ["¿Qué planeta es conocido por sus anillos?", ["Marte", "Saturno", "Venus", "Mercurio"], 1],
        ["¿Cuál es el país de origen de los Juegos Olímpicos antiguos?", ["Italia", "Grecia", "Egipto", "Turquía"], 1],
        ["¿Qué gas se utiliza comúnmente para inflar globos que flotan?", ["Oxígeno", "Helio", "Nitrógeno", "Dióxido de carbono"], 1],
        ["¿Cuál es la capital de Colombia?", ["Medellín", "Cali", "Bogotá", "Cartagena"], 2],
        ["¿Qué famoso monumento se encuentra en Río de Janeiro?", ["Torre Eiffel", "Cristo Redentor", "Coliseo", "Big Ben"], 1],
        ["¿Cuántas piezas tiene cada jugador al comenzar una partida de ajedrez?", ["12", "14", "16", "18"], 2]
    ]
};

// ========================================
// NAVEGACIÓN ENTRE PANTALLAS
// ========================================

function mostrarPantalla(id) {

    document.querySelectorAll(".screen").forEach(pantalla => {
        pantalla.classList.remove("active");
    });

    $(id).classList.add("active");
    pantallaActual = id;

    window.scrollTo(0, 0);
 if (id === "inicio" || id === "categorias") {
    cambiarMusica("inicio");
} else if (id === "juego") {
    cambiarMusica("competencia");
} else {
    musicaInicio.pause();
    musicaCompetencia.pause();
}   
}

$("btnComenzar").addEventListener("click", () => {
    mostrarPantalla("categorias");
});

$("btnPerfil").addEventListener("click", () => {
    actualizarPerfil();
    mostrarPantalla("perfil");
});

$("btnVolverInicio").addEventListener("click", () => {
    mostrarPantalla("inicio");
});

$("btnVolverPerfil").addEventListener("click", () => {
    mostrarPantalla("inicio");
});

$("btnInicioResultados").addEventListener("click", () => {
    mostrarPantalla("inicio");
});

// ========================================
// SELECCIÓN DEL MODO
// ========================================

document.querySelectorAll(".mode-card").forEach(boton => {

    boton.addEventListener("click", () => {

        document.querySelectorAll(".mode-card").forEach(card => {
            card.classList.remove("selected");
        });

        boton.classList.add("selected");
        modoSeleccionado = boton.dataset.mode;

        reproducirSonido("seleccion");
    });

});

// ========================================
// SELECCIÓN DE CATEGORÍA
// ========================================

document.querySelectorAll(".category-card").forEach(boton => {

    boton.addEventListener("click", () => {

        categoriaSeleccionada = boton.dataset.category;

        iniciarJuego();
    });

});

// ========================================
// INICIAR PARTIDA
// ========================================

function iniciarJuego() {

   preguntasActuales = [...preguntas[categoriaSeleccionada]]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);
    preguntaActual = 0;
    puntuacion = 0;
    correctas = 0;
    vidas = 3;
    actualizarVidas();

    detenerTemporizador();

    mostrarPantalla("juego");

    mostrarPregunta();
}

function actualizarVidas() {

    const contenedor = $("contenedorVidas");
    const corazones = contenedor.querySelectorAll(".corazon");

    contenedor.style.display =
        modoSeleccionado === "supervivencia" ? "flex" : "none";

    corazones.forEach((corazon, indice) => {

        corazon.classList.remove("perdido");

        if (indice >= vidas) {
            corazon.classList.add("perdido");
        }

    });

}

// ========================================
// MOSTRAR PREGUNTA
// ========================================

function mostrarPregunta() {

    detenerTemporizador();
    respondiendo = false;

    if (preguntaActual >= preguntasActuales.length) {
        terminarJuego();
        return;
    }

    const pregunta = preguntasActuales[preguntaActual];

    $("gameCategory").textContent = "📚 " + categoriaSeleccionada;
    $("gameProgress").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntasActuales.length}`;

    $("questionText").textContent = pregunta[0];
    $("feedback").textContent = "";

    $("progressFill").style.width =
        `${(preguntaActual / preguntasActuales.length) * 100}%`;

    const contenedor = $("answersContainer");
    contenedor.innerHTML = "";

    pregunta[1].forEach((respuesta, indice) => {

        const boton = document.createElement("button");

        boton.className = "answer-btn";
        boton.textContent = respuesta;

        boton.addEventListener("click", () => {
            comprobarRespuesta(indice, boton);
        });

        contenedor.appendChild(boton);

    });

    if (modoSeleccionado === "clasico") {

        $("gameTimer").textContent = "⏱️ Sin límite";

    } else {

        tiempoRestante = modoSeleccionado === "tiempo" ? 15 : 20;

        actualizarTiempo();
        iniciarTemporizador();

    }
}

// ========================================
// COMPROBAR RESPUESTA
// ========================================

function comprobarRespuesta(indice, botonElegido) {

    if (respondiendo) return;

    respondiendo = true;

    detenerTemporizador();

    const pregunta = preguntasActuales[preguntaActual];
    const botones = document.querySelectorAll(".answer-btn");

    botones.forEach(boton => {
        boton.disabled = true;
    });

    if (indice === pregunta[2]) {

        botonElegido.classList.add("correct");

        correctas++;

        let puntos = modoSeleccionado === "experto" ? 20 : 10;

        puntuacion += puntos;

        $("feedback").textContent = "¡Respuesta correcta! 🎉";

        reproducirSonido("correcto");

    } else {

        botonElegido.classList.add("wrong");

        botones[pregunta[2]].classList.add("correct");

        $("feedback").textContent =
            "¡Sigue intentándolo! La respuesta correcta está marcada.";

        reproducirSonido("incorrecto");

        if (modoSeleccionado === "supervivencia") {

    vidas--;

    actualizarVidas();

    if (vidas <= 0) {
        terminarJuego();
        return;
    }

}

    }

    setTimeout(() => {

        preguntaActual++;
        mostrarPregunta();

    }, 1200);

}

// ========================================
// TEMPORIZADOR
// ========================================

function iniciarTemporizador() {

    intervalo = setInterval(() => {

        tiempoRestante--;

        actualizarTiempo();

        // Pitidos durante los últimos 5 segundos
        if (tiempoRestante > 0 && tiempoRestante <= 5) {
            reproducirSonido("tic");
        }

        // Cuando el tiempo llega a cero
        if (tiempoRestante <= 0) {

            detenerTemporizador();

            reproducirSonido("tiempoAgotado");

            if (modoSeleccionado === "supervivencia") {

    vidas--;

    actualizarVidas();

    if (vidas <= 0) {
        terminarJuego();
        return;
    }

}

            $("feedback").textContent = "¡Se acabó el tiempo! ⏰";

            document.querySelectorAll(".answer-btn").forEach(boton => {
                boton.disabled = true;
            });

            setTimeout(() => {

                preguntaActual++;
                mostrarPregunta();

            }, 1200);

        }

    }, 1000);

}

function actualizarTiempo() {

    $("gameTimer").textContent =
        `⏱️ ${tiempoRestante} segundos`;

}

function detenerTemporizador() {

    if (intervalo !== null) {
        clearInterval(intervalo);
        intervalo = null;
    }

}

// ========================================
// FINALIZAR PARTIDA
// ========================================

function terminarJuego() {

    detenerTemporizador();

    const experiencia = puntuacion + correctas * 5;

    datos.xp += experiencia;
    datos.partidas++;
    datos.correctas += correctas;

    if (puntuacion > datos.record) {
        datos.record = puntuacion;
    }

    datos.nivel = Math.floor(datos.xp / 100) + 1;

    localStorage.setItem("saberixDatos", JSON.stringify(datos));

    $("finalScore").textContent = puntuacion;

    $("resultMessage").textContent =
        `Acertaste ${correctas} de ${preguntasActuales.length} preguntas y ganaste ${experiencia} XP.`;

    actualizarEstadisticas();

    mostrarPantalla("resultados");

    reproducirSonido("final");

}

// ========================================
// ACTUALIZAR ESTADÍSTICAS
// ========================================

function actualizarEstadisticas() {

    $("statPartidas").textContent = datos.partidas;
    $("statCorrectas").textContent = datos.correctas;
    $("statRecord").textContent = datos.record;

    document.querySelector(".xp-badge").textContent =
        `⭐ ${datos.xp} XP`;

}

function actualizarPerfil() {

    $("profileLevel").textContent = datos.nivel;
    $("profileXP").textContent = `${datos.xp} XP`;

}

// ========================================
// BOTONES DE RESULTADOS
// ========================================

$("btnJugarOtraVez").addEventListener("click", () => {

    mostrarPantalla("categorias");

});

// ========================================
// SONIDOS
// ========================================

function reproducirSonido(tipo) {

    if (!sonidoActivo) return;

    try {

        const audio = new (window.AudioContext || window.webkitAudioContext)();
        const oscilador = audio.createOscillator();
        const volumen = audio.createGain();

        const frecuencias = {
            seleccion: 400,
            correcto: 650,
            incorrecto: 220,
            final: 800,
            tic: 900,
            tiempoAgotado: 500
        };

        const duraciones = {
            seleccion: 0.2,
            correcto: 0.2,
            incorrecto: 0.2,
            final: 0.2,
            tic: 0.12,
            tiempoAgotado: 1
        };

        const duracion = duraciones[tipo] || 0.2;

        oscilador.frequency.value = frecuencias[tipo] || 400;

        volumen.gain.setValueAtTime(0.25, audio.currentTime);

        volumen.gain.exponentialRampToValueAtTime(
            0.001,
            audio.currentTime + duracion
        );

        oscilador.connect(volumen);
        volumen.connect(audio.destination);

        oscilador.start();
        oscilador.stop(audio.currentTime + duracion);

        oscilador.onended = () => audio.close();

    } catch (error) {
        console.log("El sonido no está disponible.");
    }

}

$("btnSonido").addEventListener("click", () => {

    sonidoActivo = !sonidoActivo;

    $("btnSonido").textContent = sonidoActivo ? "🔊" : "🔇";

    if (sonidoActivo) {

        if (pantallaActual === "inicio" || pantallaActual === "categorias") {
            cambiarMusica("inicio");
        }

        else if (pantallaActual === "juego") {
            cambiarMusica("competencia");
        }

    } else {

        musicaInicio.pause();
        musicaCompetencia.pause();

    }

});

// ========================================
// INICIALIZACIÓN
// ========================================

actualizarEstadisticas();

actualizarPerfil();
document.addEventListener("click", function iniciarMusica() {
    cambiarMusica("inicio");
}, { once: true });



const pantallaBienvenida = document.getElementById("pantallaBienvenida");
const btnEntrar = document.getElementById("btnEntrar");

btnEntrar.addEventListener("click", () => {
    pantallaBienvenida.style.display = "none";
    cambiarMusica("inicio");
});