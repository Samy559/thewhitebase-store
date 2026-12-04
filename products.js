const PRODUCTS_DATA = [
  // =========================================================
  // ENTRY GRADE (PR001 - PR008)
  // =========================================================
  {
    id: "PR001",
    name: "Entry Grade 1/144 RX-78-2 Gundam (Full Weapon Set)",
    category: "Entry Grade",
    scale: "1/144",
    price: 399.00,
    stock: 25,
    image: "assets/products/PR001-1.jpg",
    desc: "Maqueta plástica a escala 1/144 fabricada en poliestireno multicolor con sistema touch-gate sin necesidad de herramientas ni pegamento. Incluye rifle de rayos, escudo, sables láser y bazuca para poses dinámicas de iniciación."
  },
  {
    id: "PR002",
    name: "Entry Grade 1/144 Strike Gundam",
    category: "Entry Grade",
    scale: "1/144",
    price: 349.00,
    stock: 22,
    image: "assets/products/PR002-1.jpg",
    desc: "Kit articulado a escala 1/144 en colores blanco, azul y rojo de plástico ABS y PS. Su ensamblaje a presión ofrece alta movilidad y acabados limpios ideales para constructores principiantes que buscan calidad Bandai Spirits."
  },
  {
    id: "PR003",
    name: "Entry Grade 1/144 Nu Gundam RX-93",
    category: "Entry Grade",
    scale: "1/144",
    price: 449.00,
    stock: 18,
    image: "assets/products/PR003-1.jpg",
    desc: "Modelo a escala 1/144 de 15 cm de altura en tonos blanco titanio y azul marino con marcas emblemáticas moldeadas. Permite un armado rápido sin alicates, brindando excelente estabilidad y fidelidad visual al diseño clásico."
  },
  {
    id: "PR004",
    name: "Entry Grade 1/144 Build Strike Exceed Galaxy",
    category: "Entry Grade",
    scale: "1/144",
    price: 429.00,
    stock: 16,
    image: "assets/products/PR004-1.jpg",
    desc: "Maqueta plástica escala 1/144 con puntos de conexión universales para personalización modular. Fabricada en plástico resistente multicolor con ensamble intuitivo que facilita el aprendizaje del modelismo estático sin adhesivos."
  },
  {
    id: "PR005",
    name: "Entry Grade 1/144 Lah Gundam",
    category: "Entry Grade",
    scale: "1/144",
    price: 419.00,
    stock: 15,
    image: "assets/products/PR005-1.jpg",
    desc: "Kit a escala 1/144 con diseño inspirado en armadura samurái en tonos rojo, blanco y dorado. Sus piezas de separación precisa eliminan el uso de calcomanías complejas y garantizan una figura articulada lista para exhibición."
  },
  {
    id: "PR006",
    name: "Entry Grade 1/144 Strike Rouge",
    category: "Entry Grade",
    scale: "1/144",
    price: 369.00,
    stock: 20,
    image: "assets/products/PR006-1.jpg",
    desc: "Modelo articulado escala 1/144 en tonos rosa carmesí y blanco fabricado en poliestireno de alta precisión. Incluye escudo, rifle y marcas de hombro impresas, ofreciendo un armado ágil y seguro para nuevos aficionados."
  },
  {
    id: "PR007",
    name: "Entry Grade 1/144 RX-78-2 Gundam (Versión Estándar)",
    category: "Entry Grade",
    scale: "1/144",
    price: 319.00,
    stock: 30,
    image: "assets/products/PR007-1.jpg",
    desc: "Maqueta clásica a escala 1/144 de 12.5 cm compuesta por 74 piezas multicolores de encaje perfecto. Brinda articulación completa en extremidades y torso sin requerir pintura, ideal como primer proyecto Gunpla."
  },
  {
    id: "PR008",
    name: "Entry Grade 1/144 Option Parts Set Gunpla 01 (Aile Striker)",
    category: "Entry Grade",
    scale: "1/144",
    price: 389.00,
    stock: 14,
    image: "assets/products/PR008-1.jpg",
    desc: "Paquete de expansión en plástico PS negro, blanco y rojo compatible con kits escala 1/144. Añade mochila propulsora alada y sables de energía para ampliar las opciones de pose y personalización de tus modelos."
  },

  // =========================================================
  // HIGH GRADE (PR009 - PR024)
  // =========================================================
  {
    id: "PR009",
    name: "High Grade 1/144 Gundam Aerial (The Witch from Mercury)",
    category: "High Grade",
    scale: "1/144",
    price: 589.00,
    stock: 24,
    image: "assets/products/PR009-1.jpg",
    desc: "Maqueta articulada escala 1/144 de 13 cm con piezas translúcidas en pecho y hombros que simulan circuitos luminosos. Incluye escudo divisible en once bits acoplables y rifle de rayos para exhibición versátil."
  },
  {
    id: "PR010",
    name: "High Grade 1/144 Gundam Calibarn",
    category: "High Grade",
    scale: "1/144",
    price: 699.00,
    stock: 19,
    image: "assets/products/PR010-1.jpg",
    desc: "Kit a escala 1/144 en acabado blanco perla con piezas iridiscentes moldeadas en molde especial y base de exhibición incluida. Equipa propulsor escoba variable y escudo defensivo con ingeniería moderna de alta movilidad."
  },
  {
    id: "PR011",
    name: "High Grade 1/144 Gundam EX (Requiem for Vengeance)",
    category: "High Grade",
    scale: "1/144",
    price: 680.00,
    stock: 15,
    image: "assets/products/PR011-1.jpg",
    desc: "Modelo escala 1/144 de 13.5 cm con detallado mecánico realista en tonos blanco táctico y gris oscuro. Incluye ametralladora rotativa de hombro, rifle de rayos y tres empuñaduras de sable almacenables en mochila."
  },
  {
    id: "PR012",
    name: "High Grade 1/144 Zaku II F Type Solari",
    category: "High Grade",
    scale: "1/144",
    price: 659.00,
    stock: 14,
    image: "assets/products/PR012-1.jpg",
    desc: "Maqueta articulada escala 1/144 en verde militar con texturas de blindaje de alta definición y tuberías flexibles. Incluye hacha térmica, ametralladora Zaku y escudo reforzado para recrear escenas de combate terrestre."
  },
  {
    id: "PR013",
    name: "High Grade 1/144 RX-78-2 Gundam (The Origin Ver.)",
    category: "High Grade",
    scale: "1/144",
    price: 689.00,
    stock: 17,
    image: "assets/products/PR013-1.jpg",
    desc: "Kit escala 1/144 con ingeniería superior de articulación en torso y rodillas, fabricado en plástico PS multicolor. Incluye armamento intercambiable de inicios y mediados de guerra más calcomanías de marcaje detallado."
  },
  {
    id: "PR014",
    name: "High Grade 1/144 MS-06S Char's Zaku II (Revive)",
    category: "High Grade",
    scale: "1/144",
    price: 549.00,
    stock: 21,
    image: "assets/products/PR014-1.jpg",
    desc: "Modelo escala 1/144 en icónico rojo salmón con faldón de cintura en material blando para mayor rango de movimiento. Equipa bazuca, ametralladora y hacha térmica con ensamble preciso sin necesidad de pegamento."
  },
  {
    id: "PR015",
    name: "High Grade 1/144 Gundam Barbatos Lupus Rex",
    category: "High Grade",
    scale: "1/144",
    price: 529.00,
    stock: 18,
    image: "assets/products/PR015-1.jpg",
    desc: "Maqueta articulada escala 1/144 con estructura interna parcial y acabado blanco, azul y amarillo. Incluye maza gigante ultrapesada, garras en antebrazos y cable para simular el ataque de la cola articulada."
  },
  {
    id: "PR016",
    name: "High Grade 1/144 Rising Freedom Gundam",
    category: "High Grade",
    scale: "1/144",
    price: 749.00,
    stock: 16,
    image: "assets/products/PR016-1.jpg",
    desc: "Kit a escala 1/144 equipado con sistema de articulación SEED Action System para poses aéreas extremas. Permite transformación parcial a modo vuelo e incluye alas desplegables, cañones de riel y escudo búmeran."
  },
  {
    id: "PR017",
    name: "High Grade 1/144 Mighty Strike Freedom Gundam",
    category: "High Grade",
    scale: "1/144",
    price: 799.00,
    stock: 20,
    image: "assets/products/PR017-1.jpg",
    desc: "Modelo escala 1/144 con piezas metálicas en dorado brillante para el armazón y mochila Proud Defender desplegable. Incluye katana física Futsunomitama y rifles combinables para máxima presencia en vitrina."
  },
  {
    id: "PR018",
    name: "High Grade 1/144 RX-0 Unicorn Gundam (Destroy Mode)",
    category: "High Grade",
    scale: "1/144",
    price: 619.00,
    stock: 13,
    image: "assets/products/PR018-1.jpg",
    desc: "Maqueta escala 1/144 de 15 cm en blanco puro con psico-armazón translúcido rojo fluorescente. Reproduce la silueta expandida con escudo desplegable y rifle Magnum, ofreciendo gran presencia visual para coleccionistas."
  },
  {
    id: "PR019",
    name: "High Grade 1/144 RX-105 Xi Gundam",
    category: "High Grade",
    scale: "1/144",
    price: 1499.00,
    stock: 7,
    image: "assets/products/PR019-1.jpg",
    desc: "Kit monumental escala 1/144 de más de 18 cm de altura con envergadura masiva en blanco, azul y rojo. Permite alternar entre modo vuelo y modo estándar con paneles articulados de gran envergadura."
  },
  {
    id: "PR020",
    name: "High Grade 1/144 MSN-04II Nightingale",
    category: "High Grade",
    scale: "1/144",
    price: 1899.00,
    stock: 5,
    image: "assets/products/PR020-1.jpg",
    desc: "Maqueta colosal escala 1/144 en acabado rojo carmesí con propulsores articulados y faldones móviles con brazos ocultos. Incluye rifle mega de rayos, hacha láser y diez embudos desmontables de alto impacto."
  },
  {
    id: "PR021",
    name: "High Grade 1/144 Zeta Gundam (U.C.0088 Revive)",
    category: "High Grade",
    scale: "1/144",
    price: 599.00,
    stock: 15,
    image: "assets/products/PR021-1.jpg",
    desc: "Modelo transformable escala 1/144 en blanco, azul y rojo que convierte a modo Waverider mediante piezas de intercambio. Incluye mega lanzador hiper, rifle de rayos y sables de energía."
  },
  {
    id: "PR022",
    name: "High Grade 1/144 MSZ-010 ZZ Gundam",
    category: "High Grade",
    scale: "1/144",
    price: 679.00,
    stock: 11,
    image: "assets/products/PR022-1.jpg",
    desc: "Maqueta escala 1/144 de 15.5 cm con blindaje robusto en blanco, azul y rojo capaz de separarse en naves Core Top y Core Base. Equipa doble rifle de rayos y sables hiper."
  },
  {
    id: "PR023",
    name: "High Grade 1/144 Gundam Schwarzette",
    category: "High Grade",
    scale: "1/144",
    price: 629.00,
    stock: 16,
    image: "assets/products/PR023-1.jpg",
    desc: "Kit a escala 1/144 con diseño elegante en blanco, negro y detalles púrpura translúcidos. Su arma multifunción Guardian se transforma en espada gigante o escudo flotante mediante piezas modulares de ensamble limpio."
  },
  {
    id: "PR024",
    name: "High Grade 1/144 RGM-79 GM (The Origin Ver.)",
    category: "High Grade",
    scale: "1/144",
    price: 589.00,
    stock: 19,
    image: "assets/products/PR024-1.jpg",
    desc: "Maqueta escala 1/144 de producción en serie en colores blanco y rojo con gran variedad de armamento táctico. Incluye cañón de hombro, rifle de rayos, escudo y calcomanías numéricas para escuadrones."
  },

  // =========================================================
  // REAL GRADE (PR025 - PR034)
  // =========================================================
  {
    id: "PR025",
    name: "Real Grade 1/144 RX-78-2 Gundam Ver. 2.0",
    category: "Real Grade",
    scale: "1/144",
    price: 1149.00,
    stock: 12,
    image: "assets/products/PR025-1.jpg",
    desc: "Maqueta avanzada escala 1/144 con esqueleto interno articulado de ingeniería moderna y paneles deslizantes que imitan pistones reales. Incluye Core Fighter transformable, rifle, bazuca y acabado mecánico hiperdetallado sin pintura."
  },
  {
    id: "PR026",
    name: "Real Grade 1/144 RX-93 Nu Gundam",
    category: "Real Grade",
    scale: "1/144",
    price: 1299.00,
    stock: 10,
    image: "assets/products/PR026-1.jpg",
    desc: "Kit de alto detalle escala 1/144 de 16 cm con separación de blindaje multicolor y seis Fin Funnels articulados en espalda. Ofrece estabilidad sobresaliente y mecanismos de expansión en piernas y hombros."
  },
  {
    id: "PR027",
    name: "Real Grade 1/144 RX-93-v2 Hi-Nu Gundam",
    category: "Real Grade",
    scale: "1/144",
    price: 1449.00,
    stock: 9,
    image: "assets/products/PR027-1.jpg",
    desc: "Modelo escala 1/144 en acabado blanco, azul cobalto y detalles plateados con alas propulsoras de apertura sincronizada. Incluye hiper mega bazuca, rifle, escudo con patrón moldeado y calcomanías realistas."
  },
  {
    id: "PR028",
    name: "Real Grade 1/144 MSN-04 Sazabi",
    category: "Real Grade",
    scale: "1/144",
    price: 1399.00,
    stock: 8,
    image: "assets/products/PR028-1.jpg",
    desc: "Maqueta de gran envergadura escala 1/144 de 18 cm en tres tonalidades de rojo con escotillas de mantenimiento desplegables. Equipa rifle de disparo largo, hacha de rayos y seis embudos con efectos."
  },
  {
    id: "PR029",
    name: "Real Grade 1/144 Gundam Epyon",
    category: "Real Grade",
    scale: "1/144",
    price: 1249.00,
    stock: 11,
    image: "assets/products/PR029-1.jpg",
    desc: "Kit transformable escala 1/144 en rojo carmesí y negro con látigo térmico articulado de segmentos móviles. Permite conversión completa a dragón bicéfalo y cuenta con espada de energía de gran escala."
  },
  {
    id: "PR030",
    name: "Real Grade 1/144 God Gundam (Burning Gundam)",
    category: "Real Grade",
    scale: "1/144",
    price: 1129.00,
    stock: 13,
    image: "assets/products/PR030-1.jpg",
    desc: "Maqueta escala 1/144 diseñada para máxima flexibilidad humana y poses de artes marciales. Incorpora halo solar translúcido en espalda, protectores de antebrazo deslizantes y piezas de efecto de energía brillante."
  },
  {
    id: "PR031",
    name: "Real Grade 1/144 Force Impulse Gundam Spec II",
    category: "Real Grade",
    scale: "1/144",
    price: 950.00,
    stock: 14,
    image: "assets/products/PR031-1.jpg",
    desc: "Modelo escala 1/144 con separación modular en Core Splendor, Chest Flyer y Leg Flyer en tonos azul marino y blanco. Incluye mochila Force Silhouette, rifle de rayos y espada láser antibuque."
  },
  {
    id: "PR032",
    name: "Real Grade 1/144 Wing Gundam Zero EW",
    category: "Real Grade",
    scale: "1/144",
    price: 879.00,
    stock: 15,
    image: "assets/products/PR032-1.jpg",
    desc: "Kit escala 1/144 en blanco perla y azul con alas emplumadas articuladas de movimiento independiente que protegen el fuselaje. Incluye doble rifle buster combinable y calcomanías metálicas de precisión."
  },
  {
    id: "PR033",
    name: "Real Grade 1/144 RX-0 Unicorn Gundam",
    category: "Real Grade",
    scale: "1/144",
    price: 1189.00,
    stock: 10,
    image: "assets/products/PR033-1.jpg",
    desc: "Maqueta transformable escala 1/144 capaz de cambiar entre modo Unicornio y modo Destrucción sin desmontar piezas. Presenta armazón interno avanzado, psico-frame rojo translúcido y acabado blanco de alta densidad."
  },
  {
    id: "PR034",
    name: "Real Grade 1/144 MSN-02 Zeong",
    category: "Real Grade",
    scale: "1/144",
    price: 1499.00,
    stock: 7,
    image: "assets/products/PR034-1.jpg",
    desc: "Modelo escala 1/144 con propulsores inferiores de movimiento sincronizado y manos con dedos articulados de cinco ejes. Incluye cables para ataques dirigidos y base de exhibición dinámica en plástico ABS."
  },

  // =========================================================
  // MASTER GRADE (PR035 - PR042)
  // =========================================================
  {
    id: "PR035",
    name: "Master Grade 1/100 RX-78-2 Gundam Ver. 3.0",
    category: "Master Grade",
    scale: "1/100",
    price: 1599.00,
    stock: 8,
    image: "assets/products/PR035-1.jpg",
    desc: "Maqueta de gran formato escala 1/100 de 18 cm con armazón interno articulado y blindaje en múltiples tonos de blanco y gris. Incluye Core Fighter interno, escotilla de cabina abatible y calcomanías detalladas."
  },
  {
    id: "PR036",
    name: "Master Grade 1/100 Gundam Barbatos",
    category: "Master Grade",
    scale: "1/100",
    price: 1649.00,
    stock: 9,
    image: "assets/products/PR036-1.jpg",
    desc: "Kit escala 1/100 de 18.5 cm con esqueleto Gundam Frame completo, pistones cromados funcionales y cilindros hidráulicos móviles. Incluye maza, espada larga, cañón de ánima lisa y acabado de alto realismo."
  },
  {
    id: "PR037",
    name: "Master Grade 1/100 Freedom Gundam Ver. 2.0",
    category: "Master Grade",
    scale: "1/100",
    price: 1699.00,
    stock: 7,
    image: "assets/products/PR037-1.jpg",
    desc: "Modelo escala 1/100 con alas desplegables de múltiples articulaciones, cañones de plasma ocultos y base de exhibición incluida. Sus detalles mecánicos esculpidos ofrecen una silueta imponente para vitrinas de colección."
  },
  {
    id: "PR038",
    name: "Master Grade 1/100 Zeta Gundam Ver.Ka",
    category: "Master Grade",
    scale: "1/100",
    price: 2199.00,
    stock: 6,
    image: "assets/products/PR038-1.jpg",
    desc: "Maqueta escala 1/100 diseñada por Hajime Katoki con proporciones estilizadas y transformación fluida a modo Waverider sin intercambio de piezas. Incluye calcomanías al agua y armamento completo de alta precisión."
  },
  {
    id: "PR039",
    name: "Master Grade 1/100 Narrative Gundam C-Packs Ver.Ka",
    category: "Master Grade",
    scale: "1/100",
    price: 2299.00,
    stock: 5,
    image: "assets/products/PR039-1.jpg",
    desc: "Kit escala 1/100 de 19 cm con armazón expuesto y placas de psico-frame rojo y gris intercambiables. Incluye mochila equipada con sables, escudo, rifle de rayos y calcomanías al agua oficiales."
  },
  {
    id: "PR040",
    name: "Master Grade 1/100 MSN-04 Sazabi Ver.Ka",
    category: "Master Grade",
    scale: "1/100",
    price: 2999.00,
    stock: 4,
    image: "assets/products/PR040-1.jpg",
    desc: "Maqueta monumental escala 1/100 de 23 cm en rojo carmesí con escotillas deslizables que revelan el esqueleto mecánico interno. Incluye manos totalmente articuladas, rifle de rayos, escudo gigante y seis embudos."
  },
  {
    id: "PR041",
    name: "Master Grade 1/100 Gundam Dynames",
    category: "Master Grade",
    scale: "1/100",
    price: 1549.00,
    stock: 8,
    image: "assets/products/PR041-1.jpg",
    desc: "Modelo escala 1/100 en verde táctico y blanco con escudos GN envolventes articulados y mira de francotirador desplegable en cabeza. Incluye rifle de francotirador GN con bípode y pistolas de funda."
  },
  {
    id: "PR042",
    name: "Master Grade Extreme (MGEX) 1/100 Strike Freedom Gundam",
    category: "Master Grade",
    scale: "1/100",
    price: 4499.00,
    stock: 3,
    image: "assets/products/PR042-1.jpg",
    desc: "Kit insignia escala 1/100 con esqueleto interno en seis acabados metálicos dorados distintos y piezas fotograbadas. Ofrece apertura extrema de armadura, alas desplegables de gran envergadura y presentación de lujo."
  },

  // =========================================================
  // HERRAMIENTAS Y ACCESORIOS (PR043 - PR050)
  // =========================================================
  {
    id: "PR043",
    name: "Alicate de Corte Fino Bandai Spirits Entry Nipper (Azul)",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 279.00,
    stock: 35,
    image: "assets/products/PR043-1.jpg",
    desc: "Pinza de corte lateral fabricada en acero al carbono templado con mango ergonómico antideslizante en color azul. Diseñada específicamente para separar piezas plásticas de los runners limpiamente reduciendo marcas de estrés."
  },
  {
    id: "PR044",
    name: "Alicate de Precisión Single-Blade GodHand Style",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 649.00,
    stock: 15,
    image: "assets/products/PR044-1.jpg",
    desc: "Herramienta profesional de hoja única ultradelgada en acero cromo-vanadio con funda protectora y tope limitador. Realiza cortes al ras casi invisibles sobre plástico PS y ABS, minimizando el lijado posterior."
  },
  {
    id: "PR045",
    name: "Gundam Marker Pour Type Set (Negro, Gris y Café)",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 329.00,
    stock: 28,
    image: "assets/products/PR045-1.jpg",
    desc: "Paquete de tres rotuladores de tinta capilar fluida para resaltar líneas de panelado en maquetas plásticas. Su punta fina permite que la tinta corra automáticamente por las ranuras, logrando profundidad realista."
  },
  {
    id: "PR046",
    name: "Gundam Marker GM300 Borrador de Tinta de Panelado",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 139.00,
    stock: 40,
    image: "assets/products/PR046-1.jpg",
    desc: "Marcador solvente con punta de fieltro biselada diseñado para limpiar excesos de tinta en líneas de panel sin dañar el plástico base. Facilita correcciones rápidas y acabados limpios en cualquier escala."
  },
  {
    id: "PR047",
    name: "Action Base 5 (Negro Translúcido) Escala 1/144",
    category: "Herramientas y Accesorios",
    scale: "1/144",
    price: 249.00,
    stock: 30,
    image: "assets/products/PR047-1.jpg",
    desc: "Base de exhibición articulada en policarbonato negro ahumado con brazo ajustable en altura y múltiples adaptadores. Sostiene firmemente modelos HG y RG en poses aéreas dinámicas con estabilidad total."
  },
  {
    id: "PR048",
    name: "Action Base 4 (Transparente) Escala 1/100 y 1/144",
    category: "Herramientas y Accesorios",
    scale: "1/100",
    price: 319.00,
    stock: 22,
    image: "assets/products/PR048-1.jpg",
    desc: "Soporte modular en plástico transparente cristalino compuesto por tres plataformas hexagonales conectables y brazos largos. Ideal para exhibir modelos Master Grade pesados o múltiples kits en combate aéreo."
  },
  {
    id: "PR049",
    name: "Set de Pinzas Antiestáticas de Precisión (Recta y Curva)",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 189.00,
    stock: 26,
    image: "assets/products/PR049-1.jpg",
    desc: "Par de pinzas de acero inoxidable antimagnético con recubrimiento negro mate y puntas finas calibradas. Indispensables para manipular y colocar calcomanías pequeñas y piezas diminutas con total exactitud."
  },
  {
    id: "PR050",
    name: "Kit de Esponjas de Lijado y Pulido (Granos 400 a 2000)",
    category: "Herramientas y Accesorios",
    scale: "Universal",
    price: 169.00,
    stock: 32,
    image: "assets/products/PR050-1.jpg",
    desc: "Juego de 6 esponjas abrasivas flexibles codificadas por color para desbaste progresivo y pulido espejo de rebabas plásticas. Se adaptan a superficies curvas del blindaje sin deformar los bordes originales."
  }
];