const categoryConfig = {
  todos: {
    displayName: 'TODOS',
    description: 'Explora el catálogo completo de Bloopia. Todos nuestros productos disponibles en un solo lugar.',
    heroImage: 'assets/categorias/todos.webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  babies: {
    displayName: 'Bebés',
    description: 'Todo para el cuidado, comodidad y desarrollo de tu bebé, con la mejor calidad y diseño.',
    heroImage: 'assets/bebe.webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'coches', label: 'Coches',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Coches para Bebés',
          desc: 'Movilidad con estilo y seguridad para tu pequeño. Encuentra coches paseo, travel systems y más.',
          features: ['Diseño ergonómico', 'Sistema de seguridad', 'Plegable y compacto']
        }
      },
      {
        key: 'andaderas', label: 'Andaderas y Caminadores',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Andaderas y Caminadores',
          desc: 'Apoya sus primeros pasos con nuestras andaderas musicales y caminadores plegables.',
          features: ['Estimula el gateo', 'Música y luces', 'Plegable']
        }
      },
      {
        key: 'descanso', label: 'Descanso',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Descanso para Bebés',
          desc: 'Cunas colecho, colchones viscoelásticos y sábanas de algodón para el descanso perfecto.',
          features: ['Materiales hipoalergénicos', 'Transpirable', 'Máxima comodidad']
        }
      },
      {
        key: 'comederos', label: 'Comederos',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Comederos',
          desc: 'Sets de comedor infantil y platos de silicona para la hora de comer.',
          features: ['Silicona de grado alimenticio', 'Antideslizante', 'Fácil de limpiar']
        }
      },
      {
        key: 'montables', label: 'Montables',
        banner: {
          image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80&fm=webp',
          title: 'Juguetes Montables',
          desc: 'Diversión y desarrollo motor con nuestros caballos balancín, triciclos y coches eléctricos.',
          features: ['Estimula el equilibrio', 'Materiales seguros', 'Diseños coloridos']
        }
      },
      {
        key: 'maternidad', label: 'Maternidad',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Maternidad',
          desc: 'Cojines de lactancia, sillitas para coche y mochilas portabebés para mayor comodidad.',
          features: ['Ergonómico', 'Fácil de usar', 'Seguridad certificada']
        }
      },
      {
        key: 'seguridad', label: 'Seguridad',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Seguridad Infantil',
          desc: 'Protege a tu bebé con nuestras barras de cuna, protectores de enchufes y seguros para puertas.',
          features: ['Fácil instalación', 'Materiales resistentes', 'Diseño discreto']
        }
      },
      {
        key: 'higiene', label: 'Higiene',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Higiene para Bebés',
          desc: 'Kits de higiene, toallitas húmedas y sets de baño completos para el cuidado diario.',
          features: ['Libre de químicos', 'Hipoalergénico', 'Dermatológicamente probado']
        }
      },
      {
        key: 'juguetes', label: 'Juguetes',
        banner: {
          image: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=800&q=80&fm=webp',
          title: 'Juguetes para Bebés',
          desc: 'Juguetes sensoriales, mordederos y bloques apilables para estimular su desarrollo.',
          features: ['Estimulación temprana', 'Materiales seguros', 'Colores vibrantes']
        }
      },
      {
        key: 'muebles', label: 'Muebles',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'Muebles Infantiles',
          desc: 'Cunas cama, cambiadores plegables y estantes para juguetes. Muebles diseñados para crecer con ellos.',
          features: ['Diseño funcional', 'Materiales resistentes', 'Fácil montaje']
        }
      }
    ]
  },
  home: {
    displayName: 'Hogar',
    description: 'Transforma tu hogar con organización, estilo y confort. Encuentra todo para hacer de tu casa un espacio único.',
    heroImage: 'assets/hogar.webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'organizadores', label: 'Organizadores',
        banner: {
          image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80&fm=webp',
          title: 'Organizadores para el Hogar',
          desc: 'Mantén cada espacio en orden con nuestros organizadores versátiles y funcionales.',
          features: ['Aprovecha el espacio', 'Diseño moderno', 'Fácil de armar']
        }
      },
      {
        key: 'limpieza', label: 'Limpieza',
        banner: {
          image: 'https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=800&q=80&fm=webp',
          title: 'Productos de Limpieza',
          desc: 'Equipa tu hogar con las mejores herramientas para mantenerlo impecable.',
          features: ['Alta eficiencia', 'Fáciles de usar', 'Resultados profesionales']
        }
      },
      {
        key: 'humificadores', label: 'Humificadores',
        banner: {
          image: 'https://images.unsplash.com/photo-1625225233840-695456021cde?w=800&q=80&fm=webp',
          title: 'Humificadores',
          desc: 'Crea un ambiente saludable y confortable con nuestros humidificadores.',
          features: ['Silencioso', 'Fácil limpieza', 'Ideal para cualquier espacio']
        }
      },
      {
        key: 'iluminacion', label: 'Iluminación',
        banner: {
          image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80&fm=webp',
          title: 'Iluminación para el Hogar',
          desc: 'Ambienta cada rincón con nuestra colección de lámparas y luces LED.',
          features: ['Diseño único', 'Ahorro energético', 'Fácil instalación']
        }
      },
      {
        key: 'muebles', label: 'Muebles',
        banner: {
          image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&fm=webp',
          title: 'Muebles',
          desc: 'Sillas, mesas y escritorios diseñados para brindar comodidad y estilo a tu hogar.',
          features: ['Materiales resistentes', 'Diseño ergonómico', 'Estilo moderno']
        }
      },
      {
        key: 'decoracion', label: 'Decoración y Bienestar',
        banner: {
          image: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=800&q=80&fm=webp',
          title: 'Decoración y Bienestar',
          desc: 'Complementa tu hogar con accesorios que aportan personalidad y confort.',
          features: ['Estilo único', 'Bienestar integral', 'Calidad superior']
        }
      }
    ]
  },
  kitchen: {
    displayName: 'Cocina',
    description: 'Equipa tu cocina con los mejores utensilios, electrodomésticos y accesorios. Prepara platillos increíbles con estilo y funcionalidad.',
    heroImage: 'assets/cocina.webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'ollas', label: 'Ollas',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Ollas',
          desc: 'Ollas, sartenes y baterías de cocina en diferentes materiales y tamaños para tus preparaciones.',
          features: ['Materiales de calidad', 'Antiadherente', 'Distribución uniforme del calor']
        }
      },
      {
        key: 'cubiertos_utensilios', label: 'Cubiertos y Utensilios',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Cubiertos y Utensilios',
          desc: 'Cubiertos, juegos de cuchillos, espátulas y accesorios esenciales para tu cocina.',
          features: ['Acero inoxidable', 'Diseño ergonómico', 'Set completo']
        }
      },
      {
        key: 'organizadores', label: 'Organizadores',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Organizadores',
          desc: 'Organizadores de cocina, escurridores, porta utensilios y accesorios para mantener todo en orden.',
          features: ['Ahorra espacio', 'Fácil de limpiar', 'Diseño funcional']
        }
      }
    ]
  },
  solar: {
    displayName: 'Energía Solar',
    description: 'Aprovecha la energía del sol con nuestros paneles solares, reflectores LED y ventiladores solares. Eficiencia energética para tu hogar.',
    heroImage: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  pets: {
    displayName: 'Mascotas',
    description: 'Todo para la felicidad y bienestar de tu mejor amigo. Alimentación, higiene, paseo, seguridad y cuidado para perros y gatos.',
    heroImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'alimentacion', label: 'Alimentación',
        banner: {
          image: 'https://images.unsplash.com/photo-1565708097881-bbf62e01cfa4?w=800&q=80&fm=webp',
          title: 'Alimentación para Mascotas',
          desc: 'Comederos inteligentes, fuentes de agua y dispensadores automáticos para la alimentación de tus mascotas.',
          features: ['Automático', 'Fácil de limpiar', 'Materiales seguros']
        }
      },
      {
        key: 'higiene', label: 'Higiene',
        banner: {
          image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&q=80&fm=webp',
          title: 'Higiene para Mascotas',
          desc: 'Cepillos removedores de pelo, kits de peluquería y accesorios de aseo para mantener a tu mascota limpia.',
          features: ['Remueve el pelo', 'Fácil de usar', 'Resultados profesionales']
        }
      },
      {
        key: 'paseo', label: 'Paseo',
        banner: {
          image: 'https://images.unsplash.com/photo-1547203664-375c0e6b1db3?w=800&q=80&fm=webp',
          title: 'Paseo y Transporte',
          desc: 'Correas retráctiles, coches, mochilas y bolsos transportadores para pasear con tu mascota cómodamente.',
          features: ['Cómodo', 'Resistente', 'Seguro']
        }
      },
      {
        key: 'seguridad', label: 'Seguridad',
        banner: {
          image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80&fm=webp',
          title: 'Seguridad para Mascotas',
          desc: 'Cercas, corrales plegables y jaulas portátiles para mantener a tu mascota segura en todo momento.',
          features: ['Fácil instalación', 'Portátil', 'Materiales resistentes']
        }
      },
      {
        key: 'cuidado_gatos', label: 'Cuidado Gatos',
        banner: {
          image: 'https://images.unsplash.com/photo-1574231164645-d6f0e8553590?w=800&q=80&fm=webp',
          title: 'Cuidado para Gatos',
          desc: 'Areneros plegables, tapetes entrenadores y accesorios esenciales para el cuidado de tu gato.',
          features: ['Plegable', 'Antiderrames', 'Fácil limpieza']
        }
      }
    ]
  },
  entertainment: {
    displayName: 'Entretenimiento',
    description: 'Vive experiencias únicas desde la comodidad de tu hogar. Juegos de mesa, vehículos, arte, música y mucho más para toda la familia.',
    heroImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'juegos_mesa', label: 'Juegos de Mesa',
        banner: {
          image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800&q=80&fm=webp',
          title: 'Juegos de Mesa',
          desc: 'Diviértete en familia con nuestra colección de juegos de mesa, cartas y estrategia para todas las edades.',
          features: ['Diversión garantizada', 'Para toda la familia', 'Desarrolla la mente']
        }
      },
      {
        key: 'vehiculos', label: 'Vehículos',
        banner: {
          image: 'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&q=80&fm=webp',
          title: 'Vehículos',
          desc: 'Autos, motos y vehículos a control remoto para grandes y pequeños. Velocidad y diversión asegurada.',
          features: ['Control remoto', 'Alta velocidad', 'Diseños realistas']
        }
      },
      {
        key: 'arte_creatividad', label: 'Arte y Creatividad',
        banner: {
          image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80&fm=webp',
          title: 'Arte y Creatividad',
          desc: 'Libera tu imaginación con sets de arte, manualidades y creatividad para todas las edades.',
          features: ['Estimula la creatividad', 'Materiales seguros', 'Horas de diversión']
        }
      },
      {
        key: 'musica', label: 'Música',
        banner: {
          image: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80&fm=webp',
          title: 'Música',
          desc: 'Instrumentos musicales y accesorios para que descubras y disfrutes del mundo de la música.',
          features: ['Calidad de sonido', 'Fáciles de usar', 'Para principiantes y expertos']
        }
      },
      {
        key: 'roles_imaginacion', label: 'Roles e Imaginación',
        banner: {
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80&fm=webp',
          title: 'Roles e Imaginación',
          desc: 'Disfraces, accesorios y juguetes de rol para que los pequeños creen sus propias aventuras.',
          features: ['Fomenta la imaginación', 'Juego creativo', 'Disfraces divertidos']
        }
      },
      {
        key: 'deportivos', label: 'Deportivos',
        banner: {
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80&fm=webp',
          title: 'Juguetes Deportivos',
          desc: 'Pelotas, aros y accesorios deportivos para mantenerte activo mientras te diviertes.',
          features: ['Actividad física', 'Coordinación', 'Diversión al aire libre']
        }
      },
      {
        key: 'coleccionables', label: 'Coleccionables',
        banner: {
          image: 'https://images.unsplash.com/photo-1566576912321-b58f8b7e3cfe?w=800&q=80&fm=webp',
          title: 'Coleccionables',
          desc: 'Figuras, muñecos y artículos coleccionables que todo fanático debe tener.',
          features: ['Edición especial', 'Detalles únicos', 'Para coleccionistas']
        }
      },
      {
        key: 'construccion', label: 'Construcción',
        banner: {
          image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=800&q=80&fm=webp',
          title: 'Construcción',
          desc: 'Sets de construcción, bloques y pistas para crear y construir sin límites. Desarrolla habilidades mientras te diviertes.',
          features: ['Estimula la creatividad', 'Piezas ensamblables', 'Horas de construcción']
        }
      }
    ]
  },
  fitness: {
    displayName: 'Fitness',
    description: 'Alcanza tus metas de entrenamiento con equipamiento profesional, pesas, bandas de resistencia y accesorios para cardio, fuerza y yoga.',
    heroImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'cardio', label: 'Cardio',
        banner: {
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80&fm=webp',
          title: 'Cardio',
          desc: 'Equipo cardiovascular para mejorar tu resistencia y quemar calorías de forma eficiente.',
          features: ['Mejora tu condición física', 'Quema calorías', 'Bajo impacto']
        }
      },
      {
        key: 'fuerza', label: 'Fuerza',
        banner: {
          image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a67?w=800&q=80&fm=webp',
          title: 'Fuerza',
          desc: 'Pesas, mancuernas y equipamiento para desarrollar fuerza y tonificar tus músculos.',
          features: ['Desarrollo muscular', 'Resistencia progresiva', 'Material duradero']
        }
      },
      {
        key: 'abdominales', label: 'Abdominales',
        banner: {
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80&fm=webp',
          title: 'Abdominales',
          desc: 'Ruedas abdominales, tablas y accesorios para fortalecer tu core y definir tu abdomen.',
          features: ['Fortalecimiento del core', 'Ejercicios guiados', ' Resultados rápidos']
        }
      },
      {
        key: 'yoga', label: 'Yoga',
        banner: {
          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80&fm=webp',
          title: 'Yoga y Flexibilidad',
          desc: 'Mat, bloques y accesorios para tu práctica de yoga y estiramientos diarios.',
          features: ['Flexibilidad', 'Relajación', 'Bienestar integral']
        }
      },
      {
        key: 'resistencia', label: 'Resistencia',
        banner: {
          image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80&fm=webp',
          title: 'Resistencia',
          desc: 'Bandas, ligas y equipos de resistencia para potenciar tu entrenamiento funcional.',
          features: ['Entrenamiento funcional', 'Portátil', 'Versátil']
        }
      },
      {
        key: 'equipamiento', label: 'Equipamiento',
        banner: {
          image: 'https://images.unsplash.com/photo-1571902943202-025ec1bff0f2?w=800&q=80&fm=webp',
          title: 'Equipamiento',
          desc: 'Bancas, soportes y todo el equipamiento necesario para tu gimnasio en casa.',
          features: ['Estabilidad', 'Resistencia', 'Diseño profesional']
        }
      }
    ]
  },
  beauty: {
    displayName: 'Belleza',
    description: 'Resalta tu belleza natural con productos de alta calidad. Cuidado capilar, masajeadores y bienestar para consentirte.',
    heroImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'cabello', label: 'Cabello',
        banner: {
          image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=80&fm=webp',
          title: 'Cuidado Capilar',
          desc: 'Planchas, cepillos y masajeadores capilares para un cabello saludable y radiante.',
          features: ['Tecnología cerámica', 'Profesional', 'Resultados duraderos']
        }
      },
      {
        key: 'depilacion', label: 'Depilación y Afeitado',
        banner: {
          image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=800&q=80&fm=webp',
          title: 'Depilación y Afeitado',
          desc: 'Depiladores IPL, afeitadoras y shavers para una piel suave y libre de vello.',
          features: ['Tecnología IPL', 'Precisión', 'Piel suave']
        }
      },
      {
        key: 'espejos', label: 'Espejos',
        banner: {
          image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=800&q=80&fm=webp',
          title: 'Espejos de Belleza',
          desc: 'Espejos con luz LED y de mano para tu rutina de maquillaje y cuidado personal.',
          features: ['Luz LED integrada', 'Ampliación', 'Diseño elegante']
        }
      },
      {
        key: 'masajeadores', label: 'Masajeadores',
        banner: {
          image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?w=800&q=80&fm=webp',
          title: 'Masajeadores',
          desc: 'Masajeadores eléctricos, cojines y ventosas para aliviar tensiones y relajar tu cuerpo.',
          features: ['Multifuncional', 'Relajación profunda', 'Alivio muscular']
        }
      },
      {
        key: 'bienestar', label: 'Bienestar',
        banner: {
          image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80&fm=webp',
          title: 'Bienestar y Salud',
          desc: 'Almohadas ortopédicas, monitores de ultrasonido y accesorios para tu bienestar diario.',
          features: ['Ortopédico', 'Terapéutico', 'Descanso reparador']
        }
      },
      {
        key: 'cuidado_personal', label: 'Cuidado Personal',
        banner: {
          image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80&fm=webp',
          title: 'Cuidado Personal',
          desc: 'Lámparas LED faciales y sets de manicure para tu rutina de cuidado personal.',
          features: ['Tecnología LED', 'Kit completo', 'Uso profesional']
        }
      }
    ]
  },
  makeup: {
    displayName: 'Maquillaje',
    description: 'Organizadores, accesorios y herramientas profesionales para mantener tu maquillaje impecable y en orden.',
    heroImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'maquillaje', label: 'Maquillaje',
        banner: {
          image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80&fm=webp',
          title: 'Organizadores y Accesorios',
          desc: 'Organizadores acrílicos y limpiadores de brochas para mantener tus herramientas de maquillaje impecables.',
          features: ['Organización', 'Material acrílico', 'Fácil limpieza']
        }
      }
    ]
  },
  jewelry: {
    displayName: 'Joyería',
    description: 'Brilla con estilo. Aretes, collares, pulseras y accesorios que complementan cualquier ocasión.',
    heroImage: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  tools: {
    displayName: 'Herramientas',
    description: 'Las herramientas perfectas para cada proyecto del hogar. Encuentra calidad, durabilidad y rendimiento en un solo lugar.',
    heroImage: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  audio: {
    displayName: 'Sonido',
    description: 'Sumérgete en una experiencia sonora excepcional. Encuentra cabinas, parlantes y barras de sonido con la mejor calidad.',
    heroImage: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'cabinas', label: 'Cabinas',
        banner: {
          image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=800&q=80&fm=webp',
          title: 'Cabinas de Sonido',
          desc: 'Cabinas profesionales con potente sonido para tus eventos y celebraciones.',
          features: ['Sonido envolvente', 'Potencia superior', 'Conexión Bluetooth']
        }
      },
      {
        key: 'parlantes', label: 'Parlantes y Barras de Sonido',
        banner: {
          image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80&fm=webp',
          title: 'Parlantes y Barras de Sonido',
          desc: 'Parlantes portátiles y barras de sonido para disfrutar tu música favorita en cualquier lugar.',
          features: ['Portátil', 'Bluetooth', 'Calidad de audio']
        }
      }
    ]
  },
  tech: {
    displayName: 'Tecnología',
    description: 'Lo último en innovación tecnológica para tu día a día. Drones, proyectores, smartwatches, accesorios y más.',
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'drones_camaras', label: 'Drones y Cámaras',
        banner: {
          image: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=800&q=80&fm=webp',
          title: 'Drones y Cámaras',
          desc: 'Captura cada momento desde el aire con nuestros drones plegables y cámaras de acción.',
          features: ['Cámara HD', 'Plegable', 'Fácil de manejar']
        }
      },
      {
        key: 'tv_streaming', label: 'TV y Streaming',
        banner: {
          image: 'https://images.unsplash.com/photo-1593359677879-a4ca92ba5acb?w=800&q=80&fm=webp',
          title: 'TV y Streaming',
          desc: 'Dispositivos de streaming para convertir tu TV en un centro de entretenimiento inteligente.',
          features: ['Streaming HD', 'Fácil instalación', 'Control remoto']
        }
      },
      {
        key: 'computacion', label: 'Computación',
        banner: {
          image: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&q=80&fm=webp',
          title: 'Computación',
          desc: 'Bases refrigerantes, combos de teclado y mouse, escáneres y más para tu setup perfecto.',
          features: ['Ergonómico', 'Inalámbrico', 'Alto rendimiento']
        }
      },
      {
        key: 'iluminacion_contenido', label: 'Iluminación y Contenido',
        banner: {
          image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80&fm=webp',
          title: 'Iluminación y Contenido',
          desc: 'Aros de luz RGB, palos de selfie y lámparas LED para creadores de contenido.',
          features: ['Luz ajustable', 'RGB', 'Portátil']
        }
      },
      {
        key: 'proyectores', label: 'Proyectores',
        banner: {
          image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80&fm=webp',
          title: 'Proyectores',
          desc: 'Proyectores inteligentes Full HD y 4K para cine en casa y presentaciones.',
          features: ['Full HD 4K', 'Miracast', 'Sonido integrado']
        }
      },
      {
        key: 'smartwatch_gadgets', label: 'SmartWatch y Gadgets',
        banner: {
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&fm=webp',
          title: 'SmartWatch y Gadgets',
          desc: 'Relojes inteligentes, combos y gadgets tecnológicos para tu día a día.',
          features: ['Bluetooth', 'Notificaciones', 'Monitoreo']
        }
      },
      {
        key: 'energia_bienestar', label: 'Energía y Bienestar',
        banner: {
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80&fm=webp',
          title: 'Energía y Bienestar',
          desc: 'Baterías recargables, cargadores y accesorios de bienestar con calor terapéutico.',
          features: ['Recargable', 'Eficiente', 'Terapéutico']
        }
      },
      {
        key: 'accesorios', label: 'Accesorios',
        banner: {
          image: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=800&q=80&fm=webp',
          title: 'Accesorios Tecnológicos',
          desc: 'Soportes, bases, ventiladores y más accesorios para complementar tu experiencia tecnológica.',
          features: ['Versátil', 'Resistente', 'Fácil instalación']
        }
      }
    ]
  },
  plush: {
    displayName: 'Peluches',
    description: 'Peluches suaves y adorables con sorpresas, luces y música para regalar y abrazar.',
    heroImage: 'https://images.unsplash.com/photo-1602734846297-9299fc2d4703?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  appliances: {
    displayName: 'Electrodomésticos',
    description: 'Los mejores electrodomésticos para tu hogar con la mejor calidad y eficiencia.',
    heroImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' },
      {
        key: 'oster', label: 'Oster',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Oster',
          desc: 'Productos Oster: licuadoras, batidoras y electrodomésticos de calidad.',
          features: ['Calidad Oster', 'Durabilidad', 'Rendimiento']
        }
      },
      {
        key: 'coccion_hornos', label: 'Cocción y Hornos',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Cocción y Hornos',
          desc: 'Hornos eléctricos, microondas y freidoras de aire para cocinar de forma práctica.',
          features: ['Tecnología avanzada', 'Ahorro de tiempo', 'Resultados perfectos']
        }
      },
      {
        key: 'sanducheras', label: 'Sanducheras y Desayunos',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Sanducheras y Desayunos',
          desc: 'Sanducheras, tostadores y wafleras para desayunos deliciosos y rápidos.',
          features: ['Rápido', 'Antiadherente', 'Fácil almacenamiento']
        }
      },
      {
        key: 'preparacion', label: 'Preparación',
        banner: {
          image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80&fm=webp',
          title: 'Preparación',
          desc: 'Batidoras, procesadores y licuadoras para fácilitar tus labores en la cocina.',
          features: ['Potente', 'Versátil', 'Fácil de limpiar']
        }
      }
    ]
  },
  navidad: {
    displayName: 'Navidad',
    description: 'Vive la magia de la Navidad con ǭrboles, luces, adornos, pesebres y regalos para toda la familia.',
    heroImage: 'https://images.unsplash.com/photo-1703362557246-90a79dd73c63?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  },
  escolar: {
    displayName: 'Escolar',
    description: 'Todo lo que necesitas para el regreso a clases: útiles, mochilas y más para estudiantes.',
    heroImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&q=80&fm=webp',
    subcategories: [
      { key: 'todos', label: 'Todos' }
    ]
  }};

function getUrlParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// Desplaza un botón dentro del track sin mover la página entera
function scrollBtnIntoTrack(btn) {
  const track = document.getElementById('subcatTrack');
  if (!track || !btn) return;
  const trackRect = track.getBoundingClientRect();
  const btnRect = btn.getBoundingClientRect();
  const offset = btnRect.left - trackRect.left + track.scrollLeft - (trackRect.width / 2) + (btnRect.width / 2);
  track.scrollTo({ left: offset, behavior: 'smooth' });
}

let currentCategory = 'babies';
let currentSubcategory = 'todos';

function syncSubcategoriesFromProducts() {
  for (const p of products) {
    if (!p.category || !p.subcategory || p.subcategory === 'todos') continue;
    if (!categoryConfig[p.category]) {
      const displayName = p.categoryLabel || prettifyLabel(p.category);
      categoryConfig[p.category] = {
        displayName: displayName,
        description: `Explora todos nuestros productos de ${displayName}.`,
        heroImage: 'assets/categorias/todos.webp',
        subcategories: [{ key: 'todos', label: 'Todos' }]
      };
    }
    const config = categoryConfig[p.category];
    if (config.subcategories.some(s => s.key === p.subcategory)) continue;
    config.subcategories.push({
      key: p.subcategory,
      label: p.subcategoryLabel || prettifyLabel(p.subcategory)
    });
  }
}

function initCategoryPage() {
  syncSubcategoriesFromProducts();
  const cat = getUrlParam('category') || 'babies';
  currentCategory = cat;

  const config = categoryConfig[cat];
  if (!config) {
    window.location.href = 'index.html';
    return;
  }

  const subParam = getUrlParam('sub');
  currentSubcategory = config.subcategories.find(s => s.key === subParam) ? subParam : 'todos';

  document.title = `BLOOPIA — ${config.displayName}`;
  renderHero(config);
  renderSubcategoryNav(config);
  renderProducts();

  if (cat === 'navidad') {
    document.body.classList.add('theme-navidad');
    initSnowEffect();
  }
  if (cat === 'escolar') {
    document.body.classList.add('theme-escolar');
    initEscolarEffect();
  }

  const defaultSub = config.subcategories.find(s => s.key === currentSubcategory) || config.subcategories[0];
  if (defaultSub) activateSubcategory(defaultSub);
  if (subParam && subParam !== 'todos') {
    const activeBtn = document.querySelector(`.subcat-btn[data-sub="${subParam}"]`);
    if (activeBtn) setTimeout(() => scrollBtnIntoTrack(activeBtn), 100);
  }
}

function renderHero(config) {
  const bg = document.getElementById('catHeroBg');
  const badge = document.getElementById('catHeroBadge');
  const title = document.getElementById('catHeroTitle');
  const desc = document.getElementById('catHeroDesc');

  if (bg) bg.style.backgroundImage = `url('${config.heroImage}')`;
  if (badge) badge.textContent = 'Categoría';
  if (title) title.textContent = config.displayName;
  if (desc) desc.textContent = config.description;
}

function renderSubcategoryNav(config) {
  const track = document.getElementById('subcatTrack');
  if (!track) return;

  track.innerHTML = config.subcategories.map(sub => `
    <button class="subcat-btn${sub.key === currentSubcategory ? ' active' : ''}" data-sub="${sub.key}">
      ${sub.label}
    </button>
  `).join('');

  track.querySelectorAll('.subcat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sub;
      currentSubcategory = key;
      track.querySelectorAll('.subcat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      scrollBtnIntoTrack(btn);

      const subData = config.subcategories.find(s => s.key === key);
      if (subData) activateSubcategory(subData);
      renderProducts();
    });
  });

  initSubcatArrows();
}

function initSubcatArrows() {
  const track = document.getElementById('subcatTrack');
  const leftArrow = document.getElementById('subcatArrowLeft');
  const rightArrow = document.getElementById('subcatArrowRight');
  if (!track || !leftArrow || !rightArrow) return;

  function updateArrows() {
    const atStart = track.scrollLeft <= 2;
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    leftArrow.classList.toggle('visible', !atStart);
    rightArrow.classList.toggle('visible', !atEnd);
  }

  leftArrow.addEventListener('click', () => {
    track.scrollBy({ left: -280, behavior: 'smooth' });
  });

  rightArrow.addEventListener('click', () => {
    track.scrollBy({ left: 280, behavior: 'smooth' });
  });

  track.addEventListener('scroll', updateArrows);
  window.addEventListener('resize', updateArrows);
  updateArrows();
}

function activateSubcategory(subData) {
  const banner = document.getElementById('subcatBanner');
  const bg = document.getElementById('subcatBannerBg');
  const title = document.getElementById('subcatBannerTitle');
  const desc = document.getElementById('subcatBannerDesc');
  const features = document.getElementById('subcatBannerFeatures');

  if (!subData || !subData.banner) {
    if (banner) banner.style.display = 'none';
    return;
  }

  if (banner) banner.style.display = '';
  if (title) title.textContent = subData.banner.title;
  if (desc) desc.textContent = subData.banner.desc;
  if (features) {
    features.innerHTML = subData.banner.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('');
  }

  if (banner) {
    banner.classList.remove('reveal', 'reveal-up', 'active');
    void banner.offsetWidth;
    banner.classList.add('reveal', 'reveal-up');
    requestAnimationFrame(() => banner.classList.add('active'));
  }
}

function interleaveByCategory(list) {
  const buckets = new Map();
  for (const p of list) {
    const key = p.category || 'otros';
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push(p);
  }

  const queues = Array.from(buckets.values());
  const indices = queues.map(() => 0);
  const result = [];

  while (result.length < list.length) {
    let added = false;
    for (let q = 0; q < queues.length; q++) {
      if (indices[q] < queues[q].length) {
        result.push(queues[q][indices[q]]);
        indices[q]++;
        added = true;
      }
    }
    if (!added) break;
  }

  return result;
}

function renderProducts() {
  const grid = document.getElementById('categoryGrid');
  if (!grid) return;

  let filtered;
  if (currentCategory === 'blackfriday') {
    filtered = interleaveByCategory(products.filter(p => p.blackFriday));
  } else if (currentCategory === 'todos') {
    filtered = interleaveByCategory(products);
  } else if (currentSubcategory === 'todos') {
    filtered = products.filter(p => p.category === currentCategory);
  } else {
    filtered = products.filter(p => p.category === currentCategory && p.subcategory === currentSubcategory);
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="cat-empty">
        <i class="fas fa-box-open"></i>
        <p>No hay productos en esta subcategoría</p>
        <span>Pronto tendremos más productos disponibles.</span>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card" style="transition-delay:${i * 80}ms" data-category="${p.category}" data-id="${p.id}">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" decoding="async"${i < 4 ? ' fetchpriority="high"' : ''} class="product-img-default" onerror="this.style.display='none'" />
        ${p.hoverImage ? `<img src="${p.hoverImage}" alt="${p.name}" loading="lazy" decoding="async" class="product-img-hover" onerror="this.style.display='none'" />` : ''}
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        ${blackFridayRibbon(p)}
      </div>
      <div class="product-body">
        <h3 class="product-name">${p.name} <span class="product-codigo">${p.codigo || ''}</span></h3>
        <span class="product-category-tag">${categoryNames[p.category] || p.category}</span>
        <div class="product-pricing">
          <div class="product-price-row">
            <span class="product-price${p.blackFriday ? ' is-blackfriday' : ''}">${formatPrice(p.price)}</span>
            ${p.porcentaje ? `<span class="product-discount-pct">${p.porcentaje}</span>` : ''}
          </div>
          ${p.descuento ? `<span class="product-price-old">${formatPrice(p.descuento)}</span>` : ''}
        </div>
        ${p.agotado
          ? `<span class="out-of-stock"><i class="fas fa-ban"></i> AGOTADO</span>`
          : `<button class="add-to-cart" data-id="${p.id}">
          <i class="fas fa-plus"></i> Agregar al Carrito
        </button>`}
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-to-cart')) return;
      sessionStorage.setItem('scrollPos_' + window.location.pathname, window.scrollY);
      window.location.href = `detalle.html?id=${card.dataset.id}&sub=${currentSubcategory}`;
    });
  });

  grid.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => handleQuickAdd(parseInt(btn.dataset.id)));
  });

  const label = document.getElementById('productsLabel');
  const pTitle = document.getElementById('productsTitle');
  const pDesc = document.getElementById('productsDesc');

  if (label) label.textContent = 'Productos';
  if (pTitle) {
    const config = categoryConfig[currentCategory];
    const sub = config?.subcategories.find(s => s.key === currentSubcategory);
    const subName = currentSubcategory === 'todos' ? 'Todos' : (sub?.label || '');
    const titlePrefix = currentCategory === 'blackfriday'
      ? 'Black Friday'
      : currentCategory === 'todos'
      ? 'Todos los productos'
      : subName;
    pTitle.textContent = `${titlePrefix} — ${filtered.length} producto${filtered.length !== 1 ? 's' : ''}`;
  }
  if (pDesc) {
    pDesc.textContent = currentCategory === 'blackfriday'
      ? 'Productos seleccionados con descuentos especiales de Black Friday.'
      : currentCategory === 'todos'
      ? 'Explora todos nuestros productos disponibles.'
      : currentSubcategory === 'todos'
      ? 'Explora todos nuestros productos para esta categoría.'
      : `Descubre nuestra selección de ${categoryConfig[currentCategory]?.subcategories.find(s => s.key === currentSubcategory)?.label?.toLowerCase() || 'productos'}.`;
  }

  const saved = sessionStorage.getItem('scrollPos_' + window.location.pathname);
  if (saved !== null) {
    sessionStorage.removeItem('scrollPos_' + window.location.pathname);
    requestAnimationFrame(() => window.scrollTo(0, parseInt(saved)));
  }
}

function initPromoCarousel() {
  const track = document.getElementById('promoCarouselTrack');
  const slides = track?.querySelectorAll('.promo-carousel-slide');
  const dots = document.querySelectorAll('.promo-carousel-dot');
  const prevBtn = document.getElementById('promoCarouselPrev');
  const nextBtn = document.getElementById('promoCarouselNext');
  if (!slides?.length) return;

  let current = 0;
  let interval = null;
  const DELAY = 5000;

  function goTo(index) {
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    current = index;
  }

  function next() { goTo((current + 1) % slides.length); }
  function prev() { goTo((current - 1 + slides.length) % slides.length); }

  function startAuto() { stopAuto(); interval = setInterval(next, DELAY); }
  function stopAuto() { if (interval) { clearInterval(interval); interval = null; } }
  function restartAuto() { stopAuto(); startAuto(); }

  if (prevBtn) prevBtn.addEventListener('click', () => { prev(); restartAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { next(); restartAuto(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.index);
      if (idx !== current) { goTo(idx); restartAuto(); }
    });
  });

  const carousel = document.getElementById('promoCarousel');
  if (carousel) {
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);
  }

  startAuto();
}

document.addEventListener('DOMContentLoaded', async () => {
  initTopBar();

  const earlyCat = getUrlParam('category') || 'babies';
  const earlyConfig = categoryConfig[earlyCat];
  if (earlyConfig) renderHero(earlyConfig);

  await productsReady;
  initCategoryPage();
  initPromoCarousel();
});



function initEscolarEffect() {
  if (document.getElementById('escolarFxCanvas')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.id = 'escolarFxCanvas';
  canvas.className = 'escolar-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let items = [];
  let w = 0;
  let h = 0;
  const palettes = [
    { cover: '#f28b82', spine: '#d96a61', paper: '#fffaf5' },
    { cover: '#a7c7ff', spine: '#7ea6ea', paper: '#f7fbff' },
    { cover: '#b7e4a2', spine: '#8fc77a', paper: '#f8fff5' },
    { cover: '#ffd28a', spine: '#ebb45a', paper: '#fffaf0' },
    { cover: '#d4b3f7', spine: '#b68fe2', paper: '#fbf7ff' },
    { cover: '#9fdde8', spine: '#6ec4d3', paper: '#f3fcfe' }
  ];
  const pencilColors = ['#f4a96a', '#f28b82', '#8fb7ff', '#9fd89a', '#ffd07a', '#c9a3f0', '#8fd3de', '#ffb6c9', '#7fd0b6'];

  function makeItem(randomY) {
    const type = Math.random() < 0.55 ? 'notebook' : 'pencil';
    const scale = 0.65 + Math.random() * 0.9;
    const base = {
      type: type,
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -60 - Math.random() * h * 0.35,
      speed: 0.22 + Math.random() * 0.5,
      drift: (Math.random() - 0.5) * 0.35,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.009,
      sway: Math.random() * Math.PI * 2,
      swayAmp: 0.15 + Math.random() * 0.35,
      opacity: 0.22 + Math.random() * 0.2
    };
    if (type === 'notebook') {
      base.w = 26 * scale;
      base.h = 34 * scale;
      base.p = palettes[Math.floor(Math.random() * palettes.length)];
    } else {
      base.w = 7 * scale;
      base.h = 46 * scale;
      base.color = pencilColors[Math.floor(Math.random() * pencilColors.length)];
    }
    return base;
  }

  function createItems() {
    const count = Math.min(40, Math.max(18, Math.round((w * h) / 42000)));
    items = Array.from({ length: count }, function() { return makeItem(true); });
  }

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createItems();
  }

  function roundRect(ctx, x, y, rw, rh, r) {
    var tl, tr, br, bl;
    if (typeof r === 'number') { tl = tr = br = bl = r; }
    else { tl = r.tl || 0; tr = r.tr || 0; br = r.br || 0; bl = r.bl || 0; }
    ctx.beginPath();
    ctx.moveTo(x + tl, y);
    ctx.lineTo(x + rw - tr, y);
    ctx.quadraticCurveTo(x + rw, y, x + rw, y + tr);
    ctx.lineTo(x + rw, y + rh - br);
    ctx.quadraticCurveTo(x + rw, y + rh, x + rw - br, y + rh);
    ctx.lineTo(x + bl, y + rh);
    ctx.quadraticCurveTo(x, y + rh, x, y + rh - bl);
    ctx.lineTo(x, y + tl);
    ctx.quadraticCurveTo(x, y, x + tl, y);
    ctx.closePath();
  }

  function drawNotebook(it) {
    const bw = it.w;
    const bh = it.h;
    const r = Math.min(3, bw * 0.15);
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.rot);
    ctx.globalAlpha = it.opacity;
    ctx.fillStyle = it.p.cover;
    roundRect(ctx, -bw/2, -bh/2, bw, bh, r);
    ctx.fill();
    ctx.fillStyle = it.p.spine;
    roundRect(ctx, -bw/2, -bh/2, bw * 0.22, bh, {tl:r, bl:r, tr:0, br:0});
    ctx.fill();
    ctx.fillStyle = it.p.paper;
    ctx.fillRect(bw/2 - bw*0.12, -bh/2 + 2, bw*0.08, bh - 4);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    const holes = 5;
    for (let i = 0; i < holes; i++) {
      const hy = -bh/2 + 5 + i * ((bh - 10) / (holes - 1));
      ctx.beginPath();
      ctx.arc(-bw/2 + bw*0.11, hy, Math.max(0.8, bw*0.045), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    const lx = -bw/2 + bw*0.36;
    ctx.fillRect(lx, -bh*0.12, bw*0.42, Math.max(1, bh*0.05));
    ctx.fillRect(lx, bh*0.02, bw*0.28, Math.max(1, bh*0.05));
    ctx.restore();
  }

  function drawPencil(it) {
    const bw = it.w;
    const bh = it.h;
    const half = bh / 2;
    const bodyTop = -half + bh * 0.18;
    const tipStart = half - bh * 0.22;
    const tipEnd = half;
    ctx.save();
    ctx.translate(it.x, it.y);
    ctx.rotate(it.rot);
    ctx.globalAlpha = it.opacity;
    ctx.fillStyle = '#f2a6b3';
    roundRect(ctx, -bw/2, -half, bw, bh * 0.12, {tl:bw*0.3, tr:bw*0.3, br:0, bl:0});
    ctx.fill();
    ctx.fillStyle = '#d8dbe2';
    ctx.fillRect(-bw/2, -half + bh*0.12, bw, bh*0.06);
    ctx.fillStyle = '#bfc5cf';
    ctx.fillRect(-bw/2, -half + bh*0.14, bw, bh*0.015);
    ctx.fillStyle = it.color;
    ctx.fillRect(-bw/2, bodyTop, bw, tipStart - bodyTop);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(-bw/2, bodyTop, bw*0.28, tipStart - bodyTop);
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    ctx.fillRect(bw*0.18, bodyTop, bw*0.32, tipStart - bodyTop);
    ctx.beginPath();
    ctx.moveTo(-bw/2, tipStart);
    ctx.lineTo(bw/2, tipStart);
    ctx.lineTo(0, tipEnd);
    ctx.closePath();
    ctx.fillStyle = '#f3deb8';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-bw*0.18, tipStart + (tipEnd-tipStart)*0.62);
    ctx.lineTo(bw*0.18, tipStart + (tipEnd-tipStart)*0.62);
    ctx.lineTo(0, tipEnd);
    ctx.closePath();
    ctx.fillStyle = '#6b6f76';
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      it.sway += 0.008;
      it.y += it.speed;
      it.x += it.drift + Math.sin(it.sway) * it.swayAmp;
      it.rot += it.rotSpeed;
      if (it.y - it.h > h + 30) {
        items[i] = makeItem(false);
        items[i].x = Math.random() * w;
      }
      if (it.x < -70) it.x = w + 70;
      if (it.x > w + 70) it.x = -70;
      if (it.type === 'pencil') drawPencil(it); else drawNotebook(it);
    }
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
}
