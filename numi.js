// El personaje: caras, ropa y lo que dice. Las imágenes en 3D están en img/; el comportamiento vive en app.js.
const NUMI = (() => {
  const zzz = `<g class="zzz" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M118 118h10l-10 12h10"/><path d="M130 97h12l-12 14h12"/><path d="M143 74h13l-13 16h13"/></g>`;
  // cada cara son dos capas en 3D: ojos y boca
  const CARAS = { base: ['base', 'sonrisa'], feliz: ['arco', 'abierta'], risa: ['risa', 'risa'], wow: ['wow', 'o'], guino: ['guino', 'lengua'], amor: ['amor', 'abierta'], mareo: ['mareo', 'mareo'], dormido: ['dormido', 'dormido', zzz], come: ['arco', 'come'], piensa: ['piensa', 'piensa'], sed: ['base', 'sed'] };
  // z: dónde va · y: hasta dónde llega de alto · br: si el brote se sigue viendo · q: cómo se gana [dato, cuánto, texto]
  const ROPA = {
    gorra: { n: 'Gorra', z: 'cabeza', y: 101 },
    banda: { n: 'Banda deportiva', z: 'cabeza', y: 80, br: 1, q: ['ses', 3, 'entrenamientos'] },
    chef: { n: 'Gorro de chef', z: 'cabeza', y: 62, q: ['reg', 20, 'alimentos registrados'] },
    flores: { n: 'Corona de flores', z: 'cabeza', y: 80, br: 1, q: ['ver', 3000, 'g de verdura y fruta'] },
    audifonos: { n: 'Audífonos gamer', z: 'cabeza', y: 80, br: 1, q: ['niv', 5, 'niveles'] },
    sombrero: { n: 'Sombrero', z: 'cabeza', y: 88, q: ['dif', 25, 'alimentos distintos'] },
    corona: { n: 'Corona de luz', z: 'cabeza', y: 80, br: 1, q: ['max', 30, 'días seguidos'] },
    birrete: { n: 'Birrete', z: 'cabeza', y: 92, q: ['desc', 10, 'funciones descubiertas'] },
    redondos: { n: 'Lentes redondos', z: 'ojos' },
    sol: { n: 'Visor de luz', z: 'ojos', q: ['agua', 3, 'días con tu meta de agua'] },
    luchador: { n: 'Máscara de luchador', z: 'ojos', bajo: 1, q: ['max', 14, 'días seguidos'] },
    monio: { n: 'Moño', z: 'cuello' },
    paliacate: { n: 'Paliacate', z: 'cuello', q: ['niv', 3, 'niveles'] },
    bufanda: { n: 'Bufanda', z: 'cuello', q: ['max', 7, 'días seguidos'] }
  };
  // t: tierno · b: bromista · c: entrenador. {n} es ", nombre"; {x} y {y} son datos del momento
  const D = {
    hola: { t: ['{h}{n}. Qué bonito verte por aquí.', '{h}{n}. Te estaba esperando.'], b: ['{h}{n}. Ya estaba echando raíces.', '{h}{n}. Prometo no pedirte botana. Hoy.'], c: ['{h}{n}. Vamos con todo.', '{h}{n}. Un día a la vez, y este es bueno.'] },
    manana: { t: ['¿Desayunamos algo rico?', 'Empieza con calma. ¿Qué se te antoja?'], b: ['Mi plato está tan vacío que hace eco.', 'El café solo no cuenta como desayuno. Creo.'], c: ['Primer plato del día. ¿Qué va a ser?', 'Un buen desayuno y arrancamos.'] },
    tarde: { t: ['Cuéntame qué comiste cuando puedas.', '¿Ya comiste? No olvides darte ese ratito.'], b: ['Huele a comida. ¿Fuiste tú?', 'Mi plato sigue esperando su gran momento.'], c: ['Hora de comer. Anótalo y seguimos.', 'Dale combustible a la tarde.'] },
    noche: { t: ['¿Cómo te fue? Anota algo aunque sea sencillo.', 'Una cena tranquila también cuenta.'], b: ['El plato y yo te guardamos lugar.', 'Dime que cenaste algo mejor que cereal. O cereal, está bien.'], c: ['Cierra el día con una buena cena.', 'Anota lo de hoy y a descansar.'] },
    sueno: { t: ['Shhh. Hora de descansar. Tócame si me necesitas.'], b: ['Zzz. Soñando con tacos.'], c: ['Dormir bien también es entrenar.'] },
    prot: { t: ['Te faltan {x} g de proteína. Vamos poquito a poco.'], b: ['Faltan {x} g de proteína. Mis bíceps imaginarios lloran.', 'Un huevito más y me sale músculo. Faltan {x} g.'], c: ['Faltan {x} g de proteína. Ponla en tu siguiente plato.'] },
    protok: { t: ['Tu proteína ya está lista. Qué bien te cuidas.'], b: ['Proteína completa. Toca mi bíceps. No, el otro.'], c: ['Proteína del día completa. Así se hace.'] },
    agua: { t: ['¿Un vasito de agua? Te faltan {x}.'], b: ['Soy una semilla. Si tú no tomas agua, yo me preocupo. Faltan {x}.', 'Tengo sed por los dos. Faltan {x}.'], c: ['Faltan {x} de agua. Uno ahora mismo.'] },
    aguaok: { t: ['Ya tomaste toda tu agua. Mi brote te lo agradece.'], b: ['Tanta agua que ya floto. Literal, baja a ver.'], c: ['Meta de agua cumplida. Bien ahí.'] },
    cerca: { t: ['Ya casi llegas a tu meta de hoy.'], b: ['Queda espacio para algo chiquito. Muy chiquito. Como yo.'], c: ['A nada de tu meta. Cierra con algo ligero.'] },
    pasado: { t: ['Hoy comiste un poco más, y está bien. Mañana seguimos igual.'], b: ['Hoy el plato se emocionó. No pasa nada, mañana es normal.'], c: ['Un día arriba no cambia nada. Mañana, tu plan de siempre.'] },
    entreno: { t: ['Hoy toca {x}. Ve a tu ritmo.'], b: ['Hoy toca {x}. Yo te echo porras desde el plato.'], c: ['Hoy toca {x}. ¡A darle!'] },
    hecho: { t: ['Ya entrenaste. Estoy orgulloso de ti.'], b: ['Tú entrenaste y yo soy el que suda.'], c: ['Entrenamiento hecho. Ahora come bien.'] },
    plan: { t: ['Lo que sigue es {x}. Se ve delicioso.'], b: ['Lo que sigue: {x}. Ya puse mi mejor cara.'], c: ['Siguiente plato: {x}.'] },
    racha: { t: ['Llevamos {x} seguidos. Tu bonsái te lo agradece.'], b: ['{x} seguidos. Tu bonsái ya presume de ti.'], c: ['{x} seguidos. Mañana lo riegas otra vez.'] },
    ayer: { t: ['{y}: {x} kcal registradas.'], b: ['{y}: {x} kcal. Tengo buena memoria para la comida.'], c: ['{y}: {x} kcal en total.'] },
    ayerno: { t: ['Aquí no hay registros. Puedes agregar algo si te acuerdas.'], b: ['Este día es un misterio. ¿Qué comiste?'], c: ['Sin registros. Complétalo si te acuerdas.'] },
    futuro: { t: ['Ese día todavía no llega. Ya lo iremos viendo.'], b: ['Eso es el futuro. Mi bola de cristal está en reparación.'], c: ['Ese día es para planear.'] },
    toque: { t: ['¡Ji, ji! Hola.', 'Eso se sintió bonito.', 'Gracias por el cariño.', '¿Un abrazo? Déjame apretado.'], b: ['¡Ey, cosquillas!', 'Cuidado con el peinado.', 'Toca, toca, que la suerte es loca.', 'Si me dejas apretado, me aplasto.', 'Puedes cargarme. Peso como un pistache.'], c: ['¡Listo para lo que sigue!', '¡Una más!', 'Con esa energía, hoy sale.', 'Me gusta tu actitud.'] },
    mareo: { t: ['Ay, todo me da vueltas.'], b: ['Veo tres de ti. Y los tres sonríen.'], c: ['Tiempo fuera. Tiempo fuera.'] },
    abrazo: { t: ['El mejor abrazo del día.'], b: ['¡Boing! Otra vez, otra vez.'], c: ['¡Eso, sentadilla completa!'] },
    vuelo: { t: ['¡Uy! Qué paseo tan bonito.'], b: ['¡Volé! ¿Lo grabaste?', 'Aterrizaje: siete de diez.'], c: ['¡Buen lanzamiento!'] },
    enplato: { t: ['Yo no me como, yo te acompaño.'], b: ['¡Oye! Yo no soy comida.'], c: ['Ese lugar es para tu proteína.'] },
    ropa: { t: ['¿Cómo me veo?', 'Me encanta. Gracias.'], b: ['Nací para esto.', 'Pasarela, allá voy.', 'Dime que no soy la semilla más guapa.'], c: ['Uniforme listo.', 'Así salgo a ganar.'] },
    tono: { t: ['Así te voy a hablar: con calma y cariño.'], b: ['Así te voy a hablar: con chistes malos. Muy malos.'], c: ['Así te voy a hablar: directo y con energía.'] },
    c_ver: { t: ['Verduritas. Mis primas te mandan saludos.'], b: ['Verdura. Técnicamente es mi familia, pero adelante.'], c: ['Verdura al plato. Excelente.'] },
    c_fru: { t: ['Fruta fresca. Qué rico.'], b: ['Fruta. El postre que se hizo famoso.'], c: ['Fruta: energía de la buena.'] },
    c_pro: { t: ['Proteína para que te sientas fuerte.'], b: ['¡Proteína! Siento cómo me crece el bigote.'], c: ['Proteína dentro. A construir músculo.'] },
    c_hue: { t: ['Huevito. Nunca falla.'], b: ['Huevo. La respuesta era huevo.'], c: ['Huevo: proteína fácil y rápida.'] },
    c_leg: { t: ['Frijolitos. Me siento en casa.'], b: ['¡Oye, ese era mi primo! Es broma. Provecho.'], c: ['Leguminosas: fibra y proteína juntas.'] },
    c_lac: { t: ['Algo cremosito. Provecho.'], b: ['Lácteos. Me quedó bigote de leche.'], c: ['Lácteos: proteína y calcio.'] },
    c_cer: { t: ['Energía para tu día.'], b: ['Carbos. Los amo y no me da pena decirlo.'], c: ['Carbos: combustible para moverte.'] },
    c_gra: { t: ['Un toque de grasa, justo lo necesario.'], b: ['Eso le da sabor a la vida.'], c: ['Grasas bien elegidas. Va.'] },
    c_mex: { t: ['¡Qué antojo! Disfrútalo mucho.'], b: ['Un antojito. ¿Y me trajiste?'], c: ['Disfrútalo y seguimos.'] },
    c_beb: { t: ['Salud.'], b: ['¡Salud! Brindo con mi raíz.'], c: ['Anotado. Y no olvides tu agua.'] }
  };
  const ult = {};
  const frase = (k, tono, v = {}) => { const l = (D[k] || D.toque)[tono] || D[k].b; let i = Math.floor(Math.random() * l.length); if (l.length > 1 && l[i] === ult[k]) i = (i + 1) % l.length; ult[k] = l[i]; return l[i].replace(/\{(\w)\}/g, (_, c) => v[c] ?? ''); };
  const vale = (z, id) => typeof id === 'string' && Object.hasOwn(ROPA, id) && ROPA[id].z === z ? ROPA[id] : null;
  const gana = (id, cu) => { const q = ROPA[id].q; return !q || (cu[q[0]] || 0) >= q[1]; };
  return { CARAS, ROPA, D, frase, vale, gana };
})();
if (typeof module !== 'undefined') module.exports = { NUMI };
