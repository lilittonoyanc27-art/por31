import { Sentence, VerbGlossary, QuizQuestion, ParticiplePair, TranslateChallenge } from './types';

export const SENTENCES: Sentence[] = [
  {
    id: 1,
    spanish: "Hoy Pedro ha tenido un día tranquilo.",
    armenian: "Այսօր Պեդրոն հանգիստ օր է ունեցել։",
    verbs: [{ term: "ha tenido", infinitive: "tener", translation: "ունեցել է" }]
  },
  {
    id: 2,
    spanish: "Por la mañana, se ha levantado a las ocho.",
    armenian: "Առավոտյան նա արթնացել է ժամը ութին։",
    verbs: [{ term: "se ha levantado", infinitive: "levantarse", translation: "արթնացել է" }]
  },
  {
    id: 3,
    spanish: "Ha tomado un café y ha comido una tostada.",
    armenian: "Նա սուրճ է խմել և տոստ է կերել։",
    verbs: [
      { term: "ha tomado", infinitive: "tomar", translation: "խմել է (եփել/ընդունել)" },
      { term: "ha comido", infinitive: "comer", translation: "կերել է" }
    ]
  },
  {
    id: 4,
    spanish: "Después, ha limpiado su habitación.",
    armenian: "Հետո նա մաքրել է իր սենյակը։",
    verbs: [{ term: "ha limpiado", infinitive: "limpiar", translation: "մաքրել է" }]
  },
  {
    id: 5,
    spanish: "A las once, Pedro ha salido de casa.",
    armenian: "Ժամը տասնմեկին Պեդրոն դուրս է եկել տնից։",
    verbs: [{ term: "ha salido", infinitive: "salir", translation: "դուրս է եկել" }]
  },
  {
    id: 6,
    spanish: "Ha ido al parque y ha caminado un poco.",
    armenian: "Նա գնացել է այգի և մի քիչ քայլել է։",
    verbs: [
      { term: "ha ido", infinitive: "ir", translation: "գնացել է" },
      { term: "ha caminado", infinitive: "caminar", translation: "քայլել է" }
    ]
  },
  {
    id: 7,
    spanish: "También ha sacado fotos de los árboles y de las flores.",
    armenian: "Նա նաև լուսանկարել է ծառերն ու ծաղիկները։",
    verbs: [{ term: "ha sacado fotos", infinitive: "sacar fotos", translation: "լուսանկարել է" }]
  },
  {
    id: 8,
    spanish: "Por la tarde, Pedro ha visto una película en casa.",
    armenian: "Ցերեկը Պեդրոն տանը ֆիլմ է դիտել։",
    verbs: [{ term: "ha visto", infinitive: "ver", translation: "դիտել/տեսել է (Անկանոն!)" }]
  },
  {
    id: 9,
    spanish: "Luego, ha escrito un mensaje a su amiga Ana.",
    armenian: "Հետո նա հաղորդագրություն է գրել իր ընկերուհի Անային։",
    verbs: [{ term: "ha escrito", infinitive: "escribir", translation: "գրել է (Անկանոն!)" }]
  },
  {
    id: 10,
    spanish: "Por la noche, ha cenado sopa y pescado.",
    armenian: "Երեկոյան նա ընթրել է ապուրով և ձկով։",
    verbs: [{ term: "ha cenado", infinitive: "cenar", translation: "ընթրել է" }]
  },
  {
    id: 11,
    spanish: "Pedro está feliz porque hoy ha descansado mucho.",
    armenian: "Պեդրոն ուրախ է, որովհետև այսօր շատ է հանգստացել։",
    verbs: [{ term: "ha descansado", infinitive: "descansar", translation: "հանգստացել է" }]
  }
];

export const VERB_GLOSSARY: VerbGlossary[] = [
  {
    form: "ha tenido",
    infinitive: "tener (ունենալ)",
    translation: "ունեցել է",
    type: "regular", // chemically regular behavior in perfect but technically irregular participle rules sometimes, but tener -> tenido is regular (-er -> -ido)
    example: "Pedro ha tenido un buen día.",
    exampleArmenian: "Պեդրոն լավ օր է ունեցել:"
  },
  {
    form: "se ha levantado",
    infinitive: "levantarse (արթնանալ/բարձրանալ)",
    translation: "արթնացել է",
    type: "regular",
    example: "Se ha levantado a las ocho.",
    exampleArmenian: "Արթնացել է ժամը ութին:"
  },
  {
    form: "ha tomado",
    infinitive: "tomar (խմել/վերցնել)",
    translation: "խմել է (վերցրել է)",
    type: "regular",
    example: "Ha tomado un café riquísimo.",
    exampleArmenian: "Նա շատ համեղ սուրճ է խմել:"
  },
  {
    form: "ha comido",
    infinitive: "comer (ուտել)",
    translation: "կերել է",
    type: "regular",
    example: "Ha comido una tostada caliente.",
    exampleArmenian: "Նա տաք տոստ է կերել:"
  },
  {
    form: "ha limpiado",
    infinitive: "limpiar (մաքրել)",
    translation: "մաքրել է",
    type: "regular",
    example: "Hoy ha limpiado toda la casa.",
    exampleArmenian: "Այսօր նա մաքրել է ամբողջ տունը:"
  },
  {
    form: "ha salido",
    infinitive: "salir (դուրս գալ)",
    translation: "դուրս է եկել",
    type: "regular", // salir -> salido is regular (-ir -> -ido)
    example: "Ha salido con sus amigos.",
    exampleArmenian: "Նա դուրս է եկել իր ընկերների հետ:"
  },
  {
    form: "ha ido",
    infinitive: "ir (գնալ)",
    translation: "գնացել է",
    type: "regular", // ir -> ido is regular (-ir -> -ido)
    example: "Ha ido al supermercado.",
    exampleArmenian: "Նա գնացել է սուպերմարկետ:"
  },
  {
    form: "ha caminado",
    infinitive: "caminar (քայլել)",
    translation: "քայլել է",
    type: "regular",
    example: "Ha caminado por el parque.",
    exampleArmenian: "Նա քայլել է այգով:"
  },
  {
    form: "ha sacado fotos",
    infinitive: "sacar (նկարել/հանել)",
    translation: "լուսանկարել է",
    type: "regular",
    example: "Ha sacado muchas fotos de flores.",
    exampleArmenian: "Նա ծաղիկների շատ լուսանկարներ է արել:"
  },
  {
    form: "ha visto",
    infinitive: "ver (տեսնել/դիտել)",
    translation: "դիտել/տեսել է",
    type: "irregular", // ver -> visto (Exception!)
    example: "Hoy ha visto una película de acción.",
    exampleArmenian: "Այսօր նա մարտաֆիլմ է դիտել:"
  },
  {
    form: "ha escrito",
    infinitive: "escribir (գրել)",
    translation: "գրել է",
    type: "irregular", // escribir -> escrito (Exception!)
    example: "Ha escrito una carta romántica.",
    exampleArmenian: "Նա ռոմանտիկ նամակ է գրել:"
  },
  {
    form: "ha cenado",
    infinitive: "cenar (ընթրել)",
    translation: "ընթրել է",
    type: "regular",
    example: "Ha cenado sopa de verduras.",
    exampleArmenian: "Նա բանջարեղենային ապուր է ընթրել:"
  },
  {
    form: "ha descansado",
    infinitive: "descansar (հանգստանալ)",
    translation: "հանգստացել է",
    type: "regular",
    example: "Ha descansado en el sofá.",
    exampleArmenian: "Նա հանգստացել է բազմոցին:"
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "¿Qué ha tomado Pedro por la mañana?",
    options: ["Un té negro", "Un café y una tostada", "Una manzana roja", "Un cereal con leche"],
    correctAnswer: "Un café y una tostada",
    explanation: "Pedro ha tomado un café y ha comido una tostada por la mañana."
  },
  {
    id: 2,
    question: "¿A qué hora se ha levantado?",
    options: ["A las siete (7:00)", "A las ocho (8:00)", "A las nueve (9:00)", "A las diez (10:00)"],
    correctAnswer: "A las ocho (8:00)",
    explanation: "El texto dice: 'Por la mañana, se ha levantado a las ocho'."
  },
  {
    id: 3,
    question: "¿Adónde ha ido Pedro a las once?",
    options: ["A la cafetería", "Al parque", "A la biblioteca", "A la playa"],
    correctAnswer: "Al parque",
    explanation: "El texto indica: 'A las once, Pedro ha salido de casa. Ha ido al parque...'"
  },
  {
    id: 4,
    question: "¿Qué ha visto Pedro por la tarde?",
    options: ["Un partido de fútbol", "Una serie corta", "Una película en casa", "Un documental de animales"],
    correctAnswer: "Una película en casa",
    explanation: "Por la tarde, Pedro ha visto una película en casa."
  },
  {
    id: 5,
    question: "¿A quién le ha escrito un mensaje Pedro?",
    options: ["A su madre", "A su jefe de oficina", "A su amiga Ana", "A su vecino"],
    correctAnswer: "A su amiga Ana",
    explanation: "La historia dice: 'Luego, ha escrito un mensaje a su amiga Ana.'"
  }
];

// All verb pairs for regular/irregular games
export const PARTICIPLE_PAIRS: ParticiplePair[] = [
  { infinitive: "ver", participle: "visto", translation: "տեսնել", isIrregular: true },
  { infinitive: "escribir", participle: "escrito", translation: "գրել", isIrregular: true },
  { infinitive: "abrir", participle: "abierto", translation: "բացել", isIrregular: true },
  { infinitive: "hacer", participle: "hecho", translation: "անել", isIrregular: true },
  { infinitive: "decir", participle: "dicho", translation: "ասել", isIrregular: true },
  { infinitive: "volver", participle: "vuelto", translation: "վերադառնալ", isIrregular: true },
  { infinitive: "romper", participle: "roto", translation: "կոտրել", isIrregular: true },
  { infinitive: "poner", participle: "puesto", translation: "դնել", isIrregular: true },
  { infinitive: "morir", participle: "muerto", translation: "մահանալ", isIrregular: true },
  { infinitive: "resolver", participle: "resuelto", translation: "լուծել", isIrregular: true },
  { infinitive: "cubrir", participle: "cubierto", translation: "ծածկել", isIrregular: true },
  
  // Regular ones for sorting games
  { infinitive: "tomar", participle: "tomado", translation: "խմել/վերցնել", isIrregular: false },
  { infinitive: "comer", participle: "comido", translation: "ուտել", isIrregular: false },
  { infinitive: "salir", participle: "salido", translation: "դուրս գալ", isIrregular: false },
  { infinitive: "limpiar", participle: "limpiado", translation: "մաքրել", isIrregular: false },
  { infinitive: "caminar", participle: "caminado", translation: "քայլել", isIrregular: false },
  { infinitive: "cenar", participle: "cenado", translation: "ընթրել", isIrregular: false },
  { infinitive: "descansar", participle: "descansar", translation: "հանգստանալ", isIrregular: false },
  { infinitive: "estudiar", participle: "estudiado", translation: "սովորել", isIrregular: false },
  { infinitive: "hablar", participle: "hablado", translation: "խոսել", isIrregular: false }
];

export const IRREGULAR_CHALLENGES = [
  {
    sentenceTemplate: "Ellos han ______ (abrir) la puerta.",
    correct: "abierto",
    clue: "abrir -> ??? (բացել)",
    translation: "Նրանք բացել են դուռը։"
  },
  {
    sentenceTemplate: "Nosotros hemos ______ (hacer) la tarea.",
    correct: "hecho",
    clue: "hacer -> ??? (անել)",
    translation: "Մենք արել ենք տնային աշխատանքը։"
  },
  {
    sentenceTemplate: "Yo nunca he ______ (decir) una mentira.",
    correct: "dicho",
    clue: "decir -> ??? (ասել)",
    translation: "Ես երբեք սուտ չեմ ասել։"
  },
  {
    sentenceTemplate: "Él ha ______ (volver) de Madrid hoy.",
    correct: "vuelto",
    clue: "volver -> ??? (վերադառնալ)",
    translation: "Նա այսօր վերադարձել է Մադրիդից։"
  },
  {
    sentenceTemplate: "¿Quién ha ______ (romper) el vaso?",
    correct: "roto",
    clue: "romper -> ??? (կոտրել)",
    translation: "Ո՞վ է կոտրել բաժակը։"
  },
  {
    sentenceTemplate: "Ella se ha ______ (poner) un vestido rojo.",
    correct: "puesto",
    clue: "poner -> ??? (դնել/հագնել)",
    translation: "Նա կարմիր զգեստ է հագել։"
  }
];

// Interactive translation challenge sentences AM -> ES
export const TRANSLATE_CHALLENGES: TranslateChallenge[] = [
  {
    armenian: "Այսօր Պեդրոն հանգիստ օր է ունեցել։",
    correctSpanish: "Hoy Pedro ha tenido un día tranquilo.",
    words: ["Pedro", "Hoy", "un", "día", "tranquilo.", "ha", "tenido"]
  },
  {
    armenian: "Առավոտյան նա արթնացել է ժամը ութին։",
    correctSpanish: "Por la mañana, se ha levantado a las ocho.",
    words: ["se", "ocho.", "Por", "mañana,", "a", "levantado", "ha", "las", "la"]
  },
  {
    armenian: "Նա սուրճ է խմել և տոստ է կերել։",
    correctSpanish: "Ha tomado un café y ha comido una tostada.",
    words: ["comido", "tostada.", "Ha", "una", "y", "café", "ha", "tomado", "un"]
  },
  {
    armenian: "Ցերեկը Պեդրոն տանը ֆիլմ է դիտել։",
    correctSpanish: "Por la tarde, Pedro ha visto una película en casa.",
    words: ["Por", "visto", "tarde,", "en", "Pedro", "una", "ha", "la", "película", "casa."]
  },
  {
    armenian: "Հետո նա հաղորդագրություն է գրել իր ընկերուհի Անային։",
    correctSpanish: "Luego, ha escrito un mensaje a su amiga Ana.",
    words: ["amiga", "Luego,", "un", "escrito", "Ana.", "ha", "mensaje", "a", "su"]
  }
];
