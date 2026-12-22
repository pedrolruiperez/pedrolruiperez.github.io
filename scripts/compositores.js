/* Datos de los compositores. Para añadir uno nuevo, copia un bloque y cambia la clave (ej. "chopin").
   Después añade en musicaclasica.html:  href="compositores.html?c=chopin"

   obras: lista simple. Cada obra puede ser un texto, o {titulo, url} si quieres que sea un enlace.
   OJO: dentro de un texto no uses comillas dobles ("); usa « » o comillas simples. */

const COMPOSITORES = {

    bach: {
        nombre: "Johann Sebastian Bach",
        imagen: "images/bach.jpg",
        obras: [
            "Conciertos de Brandenburgo, BWV 1046–1051",
            "Variaciones Goldberg, BWV 988",
            "El clave bien temperado, BWV 846–893",
            "Pasión según San Mateo, BWV 244",
            "Misa en si menor, BWV 232",
            "Oratorio de Navidad, BWV 248",
            "Pasión según San Juan, BWV 245",
            "El arte de la fuga, BWV 1080",
            "Ofrenda musical, BWV 1079",
            "Suites para violonchelo solo, BWV 1007–1012",
            "Sonatas y partitas para violín solo, BWV 1001–1006",
            "Concierto para violín en la menor, BWV 1041",
            "Concierto para dos violines en re menor, BWV 1043",
            "Suites orquestales, BWV 1066–1069",
            "Tocata y fuga en re menor, BWV 565",
            "Pasacalle y fuga en do menor, BWV 582",
            "Cantata «Wachet auf, ruft uns die Stimme», BWV 140",
            "Magnificat, BWV 243",
            "Suites inglesas, BWV 806–811",
            "Concierto italiano, BWV 971"
        ],
        links: [
            { texto: "Wikipedia: Johann Sebastian Bach", url: "https://es.wikipedia.org/wiki/Johann_Sebastian_Bach" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Johann_Sebastian_Bach" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Bach,_Johann_Sebastian" },
            { texto: "Bach Digital (manuscritos originales)", url: "https://www.bach-digital.de" },
            { texto: "Bach Cantatas Website (cantatas y grabaciones)", url: "https://www.bach-cantatas.com" }
        ]
    },

    mozart: {
        nombre: "Wolfgang Amadeus Mozart",
        imagen: "images/mozart.jpg",
        obras: [
            "Réquiem en re menor, K. 626",
            "Las bodas de Fígaro, K. 492",
            "Don Giovanni, K. 527",
            "La flauta mágica, K. 620",
            "Così fan tutte, K. 588",
            "El rapto en el serrallo, K. 384",
            "Sinfonía nº 40 en sol menor, K. 550",
            "Sinfonía nº 41 «Júpiter», K. 551",
            "Sinfonía nº 35 «Haffner», K. 385",
            "Sinfonía nº 25 en sol menor, K. 183",
            "Pequeña serenata nocturna, K. 525",
            "Concierto para clarinete en la mayor, K. 622",
            "Concierto para piano nº 21 en do mayor, K. 467",
            "Concierto para piano nº 20 en re menor, K. 466",
            "Concierto para piano nº 23 en la mayor, K. 488",
            "Sinfonía concertante para violín y viola, K. 364",
            "Quinteto con clarinete en la mayor, K. 581",
            "Ave verum corpus, K. 618",
            "Gran Misa en do menor, K. 427",
            "Sonata para piano nº 11 «Alla turca», K. 331"
        ],
        links: [
            { texto: "Wikipedia: Wolfgang Amadeus Mozart", url: "https://es.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Wolfgang_Amadeus_Mozart" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Mozart,_Wolfgang_Amadeus" },
            { texto: "Digital Mozart Edition (Mozarteum)", url: "https://dme.mozarteum.at" },
            { texto: "Fundación Mozarteum de Salzburgo", url: "https://www.mozarteum.at" }
        ]
    },

    beethoven: {
        nombre: "Ludwig van Beethoven",
        imagen: "images/beethoven.jpg",
        obras: [
            "Sinfonía nº 9 en re menor «Coral», op. 125",
            "Sinfonía nº 5 en do menor, op. 67",
            "Sinfonía nº 3 «Heroica», op. 55",
            "Sinfonía nº 6 «Pastoral», op. 68",
            "Sinfonía nº 7 en la mayor, op. 92",
            "Concierto para piano nº 5 «Emperador», op. 73",
            "Concierto para violín en re mayor, op. 61",
            "Concierto para piano nº 3 en do menor, op. 37",
            "Fidelio, op. 72",
            "Missa solemnis, op. 123",
            "Sonata para piano «Claro de luna», op. 27 nº 2",
            "Sonata para piano «Patética», op. 13",
            "Sonata para piano «Appassionata», op. 57",
            "Sonata para piano «Waldstein», op. 53",
            "Sonata para piano «Hammerklavier», op. 106",
            "Para Elisa, WoO 59",
            "Obertura Egmont, op. 84",
            "Sonata para violín «Kreutzer», op. 47",
            "Cuarteto de cuerda nº 14 en do sostenido menor, op. 131",
            "Trío con piano «Archiduque», op. 97"
        ],
        links: [
            { texto: "Wikipedia: Ludwig van Beethoven", url: "https://es.wikipedia.org/wiki/Ludwig_van_Beethoven" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Ludwig_van_Beethoven" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Beethoven,_Ludwig_van" },
            { texto: "Beethoven-Haus Bonn", url: "https://www.beethoven.de" },
            { texto: "Beethoven Center (San José State University)", url: "https://www.sjsu.edu/beethoven/" }
        ]
    },

    vivaldi: {
        nombre: "Antonio Vivaldi",
        imagen: "images/vivaldi.jpg",
        obras: [
            "Las cuatro estaciones, op. 8 nº 1–4 (RV 269, 315, 293, 297)",
            "Gloria en re mayor, RV 589",
            "Stabat Mater, RV 621",
            "Concierto para dos violines en la menor, RV 522",
            "Concierto para cuatro violines en si menor, RV 580",
            "Concierto para mandolina en do mayor, RV 425",
            "Concierto para flautín en do mayor, RV 443",
            "Concierto para dos trompetas en do mayor, RV 537",
            "Concierto para violín en la menor, op. 3 nº 6, RV 356",
            "Concierto para violonchelo en si menor, RV 424",
            "Concierto para laúd y violín en re mayor, RV 93",
            "Concierto para oboe en la menor, RV 461",
            "Concierto para fagot en mi menor, RV 484",
            "Concierto para flauta «El jilguero», op. 10 nº 3, RV 428",
            "Concierto para violín «La tempestad de mar», op. 8 nº 5, RV 253",
            "Concierto para violín «El placer», op. 8 nº 6, RV 180",
            "Nisi Dominus, RV 608",
            "Magnificat, RV 610",
            "Juditha triumphans, RV 644",
            "Orlando furioso, RV 728"
        ],
        links: [
            { texto: "Wikipedia: Antonio Vivaldi", url: "https://es.wikipedia.org/wiki/Antonio_Vivaldi" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Antonio_Vivaldi" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Vivaldi,_Antonio" },
            { texto: "Istituto Italiano Antonio Vivaldi (Fondazione Giorgio Cini)", url: "https://www.cini.it/en/institutes-and-centres/antonio-vivaldi" },
            { texto: "Archivo del Istituto Italiano Antonio Vivaldi", url: "https://archivi.cini.it/antoniovivaldi/?lang=en" }
        ]
    },

    haendel: {
        nombre: "Georg Friedrich Händel",
        imagen: "images/haendel.jpg",
        obras: [
            "El Mesías, HWV 56",
            "Música acuática, HWV 348–350",
            "Música para los reales fuegos artificiales, HWV 351",
            "Zadok el sacerdote, HWV 258",
            "Giulio Cesare, HWV 17",
            "Rinaldo, HWV 7",
            "Serse, HWV 40 (con el «Ombra mai fu»)",
            "Alcina, HWV 34",
            "Rodelinda, HWV 19",
            "Orlando, HWV 31",
            "Israel en Egipto, HWV 54",
            "Judas Macabeo, HWV 63",
            "Saúl, HWV 53",
            "Salomón, HWV 67 (con la «Llegada de la reina de Saba»)",
            "Acis y Galatea, HWV 49",
            "Conciertos para órgano, op. 4, HWV 289–294",
            "Concerti grossi, op. 6, HWV 319–330",
            "Suites para clave de 1720, HWV 426–433",
            "Dixit Dominus, HWV 232",
            "Oda para el día de Santa Cecilia, HWV 76"
        ],
        links: [
            { texto: "Wikipedia: Georg Friedrich Händel", url: "https://es.wikipedia.org/wiki/Georg_Friedrich_H%C3%A4ndel" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_George_Frideric_Handel" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Handel,_George_Frideric" },
            { texto: "Handel & Hendrix in London", url: "https://handelhendrix.org" },
            { texto: "Händel-Haus de Halle", url: "https://www.haendelhaus.de" }
        ]
    },

    haydn: {
        nombre: "Joseph Haydn",
        imagen: "images/haydn.jpg",
        obras: [
            "La Creación, Hob. XXI:2",
            "Las estaciones, Hob. XXI:3",
            "Sinfonía nº 94 «La sorpresa», Hob. I:94",
            "Sinfonía nº 100 «Militar», Hob. I:100",
            "Sinfonía nº 101 «El reloj», Hob. I:101",
            "Sinfonía nº 104 «Londres», Hob. I:104",
            "Sinfonía nº 45 «Los adioses», Hob. I:45",
            "Sinfonía nº 92 «Oxford», Hob. I:92",
            "Sinfonía nº 103 «Redoble de timbal», Hob. I:103",
            "Sinfonía nº 82 «El oso», Hob. I:82",
            "Concierto para trompeta en mi bemol mayor, Hob. VIIe:1",
            "Concierto para violonchelo nº 1 en do mayor, Hob. VIIb:1",
            "Concierto para violonchelo nº 2 en re mayor, Hob. VIIb:2",
            "Cuarteto «El emperador», op. 76 nº 3, Hob. III:77",
            "Cuarteto «Las quintas», op. 76 nº 2, Hob. III:76",
            "Cuarteto «La alondra», op. 64 nº 5, Hob. III:63",
            "Las siete últimas palabras de Cristo en la cruz, Hob. XX:2",
            "Misa «Nelson», Hob. XXII:11",
            "Misa «Theresienmesse», Hob. XXII:12",
            "Sonata para piano en mi bemol mayor, Hob. XVI:52"
        ],
        links: [
            { texto: "Wikipedia: Joseph Haydn", url: "https://es.wikipedia.org/wiki/Joseph_Haydn" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Joseph_Haydn" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Haydn,_Joseph" },
            { texto: "Joseph Haydn Institut (Colonia)", url: "https://www.haydn-institut.de" },
            { texto: "Palacio Esterházy (Eisenstadt)", url: "https://www.esterhazy.at" }
        ]
    },

    schubert: {
        nombre: "Franz Schubert",
        imagen: "images/schubert.jpg",
        obras: [
            "Sinfonía nº 8 «Inacabada», D 759",
            "Sinfonía nº 9 «La Grande», D 944",
            "Quinteto «La trucha», D 667",
            "Quinteto de cuerda en do mayor, D 956",
            "Cuarteto «La muerte y la doncella», D 810",
            "Winterreise (Viaje de invierno), D 911",
            "Die schöne Müllerin (La bella molinera), D 795",
            "Schwanengesang (El canto del cisne), D 957",
            "Ave Maria, D 839",
            "El rey de los elfos (Erlkönig), D 328",
            "Margarita en la rueca (Gretchen am Spinnrade), D 118",
            "A la música (An die Musik), D 547",
            "Impromptus, D 899 y D 935",
            "Momentos musicales, D 780",
            "Sonata para piano nº 21 en si bemol mayor, D 960",
            "Sonata para piano nº 20 en la mayor, D 959",
            "Fantasía «El caminante» (Wanderer), D 760",
            "Octeto en fa mayor, D 803",
            "Trío con piano nº 2 en mi bemol mayor, D 929",
            "Fantasía en fa menor para piano a cuatro manos, D 940"
        ],
        links: [
            { texto: "Wikipedia: Franz Schubert", url: "https://es.wikipedia.org/wiki/Franz_Schubert" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Franz_Schubert" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Schubert,_Franz" },
            { texto: "Schubert Online", url: "https://www.schubert-online.at" },
            { texto: "Schubertiade", url: "https://www.schubertiade.at" }
        ]
    },

    wagner: {
        nombre: "Richard Wagner",
        imagen: "images/wagner.jpg",
        obras: [
            "El anillo del nibelungo (ciclo completo), WWV 86",
            "El oro del Rin, WWV 86A",
            "La valquiria, WWV 86B",
            "Sigfrido, WWV 86C",
            "El ocaso de los dioses, WWV 86D",
            "Tristán e Isolda, WWV 90",
            "Los maestros cantores de Núremberg, WWV 96",
            "Parsifal, WWV 111",
            "Lohengrin, WWV 75",
            "Tannhäuser, WWV 70",
            "El holandés errante, WWV 63",
            "Rienzi, WWV 49",
            "Idilio de Sigfrido, WWV 103",
            "Wesendonck-Lieder, WWV 91",
            "La cabalgata de las valquirias (La valquiria, acto III)",
            "Preludio y muerte de amor de Isolda (Tristán e Isolda)",
            "Marcha fúnebre de Sigfrido (El ocaso de los dioses)",
            "Obertura de Tannhäuser",
            "Preludio del acto I de Lohengrin",
            "El viaje de Sigfrido por el Rin (El ocaso de los dioses)"
        ],
        links: [
            { texto: "Wikipedia: Richard Wagner", url: "https://es.wikipedia.org/wiki/Richard_Wagner" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Richard_Wagner" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Wagner,_Richard" },
            { texto: "Festival de Bayreuth", url: "https://www.bayreuther-festspiele.de" },
            { texto: "Richard Wagner Museum (Bayreuth)", url: "https://www.wagnermuseum.de" }
        ]
    },

    brahms: {
        nombre: "Johannes Brahms",
        imagen: "images/brahms.jpg",
        obras: [
            "Sinfonía nº 1 en do menor, op. 68",
            "Sinfonía nº 2 en re mayor, op. 73",
            "Sinfonía nº 3 en fa mayor, op. 90",
            "Sinfonía nº 4 en mi menor, op. 98",
            "Un réquiem alemán, op. 45",
            "Concierto para piano nº 1 en re menor, op. 15",
            "Concierto para piano nº 2 en si bemol mayor, op. 83",
            "Concierto para violín en re mayor, op. 77",
            "Doble concierto para violín y violonchelo, op. 102",
            "Variaciones sobre un tema de Haydn, op. 56a",
            "Obertura para un festival académico, op. 80",
            "Obertura trágica, op. 81",
            "Danzas húngaras, WoO 1",
            "Quinteto con clarinete en si menor, op. 115",
            "Sonata para clarinete nº 1 en fa menor, op. 120 nº 1",
            "Sexteto de cuerda nº 1 en si bemol mayor, op. 18",
            "Cuarteto con piano nº 1 en sol menor, op. 25",
            "Trío con piano nº 1 en si mayor, op. 8",
            "Nana (Wiegenlied), op. 49 nº 4",
            "Variaciones sobre un tema de Händel, op. 24"
        ],
        links: [
            { texto: "Wikipedia: Johannes Brahms", url: "https://es.wikipedia.org/wiki/Johannes_Brahms" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Johannes_Brahms" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Brahms,_Johannes" },
            { texto: "Brahms-Institut (Lübeck)", url: "https://www.brahms-institut.de" },
            { texto: "Johannes Brahms Gesamtausgabe (Universidad de Kiel)", url: "https://www.brahmsausgabe.uni-kiel.de" }
        ]
    },

    tchaikovsky: {
        nombre: "Piotr Ilich Tchaikovsky",
        imagen: "images/tchaikovsky.jpg",
        obras: [
            "El lago de los cisnes, op. 20",
            "El cascanueces, op. 71",
            "La bella durmiente, op. 66",
            "Concierto para piano nº 1 en si bemol menor, op. 23",
            "Concierto para violín en re mayor, op. 35",
            "Sinfonía nº 6 «Patética», op. 74",
            "Sinfonía nº 5 en mi menor, op. 64",
            "Sinfonía nº 4 en fa menor, op. 36",
            "Obertura 1812, op. 49",
            "Romeo y Julieta, obertura-fantasía",
            "Eugenio Oneguin, op. 24",
            "La dama de picas, op. 68",
            "Capricho italiano, op. 45",
            "Serenata para cuerdas en do mayor, op. 48",
            "Variaciones sobre un tema rococó, op. 33",
            "Marcha eslava, op. 31",
            "Las estaciones, op. 37a",
            "Trío con piano en la menor, op. 50",
            "Cuarteto de cuerda nº 1 en re mayor, op. 11",
            "Manfred, sinfonía en cuatro cuadros, op. 58"
        ],
        links: [
            { texto: "Wikipedia: Piotr Ilich Chaikovski", url: "https://es.wikipedia.org/wiki/Piotr_Ilich_Chaikovski" },
            { texto: "Wikipedia: Lista de composiciones", url: "https://en.wikipedia.org/wiki/List_of_compositions_by_Pyotr_Ilyich_Tchaikovsky" },
            { texto: "Partituras en IMSLP", url: "https://imslp.org/wiki/Category:Tchaikovsky,_Pyotr" },
            { texto: "Tchaikovsky Research", url: "https://en.tchaikovsky-research.net" },
            { texto: "Concurso Internacional Chaikovski", url: "https://tchaikovskycompetition.com" }
        ]
    }

};

/* Imagen de partituras común a todos (cámbiala aquí) */
const IMAGEN_PARTITURAS = "images/partituras.jpg";
