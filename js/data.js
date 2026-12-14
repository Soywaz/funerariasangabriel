/* ==========================================================================
   Funeraria San Gabriel — Datos de Obituarios, Regiones y Sedes Oficiales
   ========================================================================== */

window.SG_REGIONS = [
  'Todas',
  'Antioquia',
  'Cundinamarca',
  'Valle del Cauca',
  'Eje Cafetero',
  'Costa Caribe'
];

window.SG_ANTIOQUIA_SEDES = [
  {
    nombre: 'Itagüí',
    badge: 'Sede Principal',
    direccion: 'Cra 52 #50 – 33',
    mapaUrl: 'https://maps.app.goo.gl/3EgegPPJ7KJ3mcJS6'
  },
  {
    nombre: 'Envigado',
    badge: 'Sede Sur',
    direccion: 'Calle 39Sur #40-14',
    mapaUrl: 'https://maps.app.goo.gl/qWpVEvJdhAR7hkBA7'
  },
  {
    nombre: 'Caldas',
    badge: 'Sede Sur',
    direccion: 'Cra 50 # 126A Sur – 15',
    mapaUrl: 'https://maps.app.goo.gl/oUMeQAYhMABieuNR7'
  },
  {
    nombre: 'La Estrella',
    badge: 'Sede Sur',
    direccion: 'C.C. Venecia – Local 119',
    mapaUrl: 'https://maps.app.goo.gl/bDCU7fKv4Snt1f4G8'
  },
  {
    nombre: 'San Antonio de Prado',
    badge: 'Sede Valle de Aburrá',
    direccion: 'Cra 81 # 39Sur – 61',
    mapaUrl: 'https://maps.app.goo.gl/ZY14ag2yYDTN64R79'
  },
  {
    nombre: 'Armenia (Antioquia)',
    badge: 'Sede Occidente',
    direccion: 'Calle 10 # 7 – 03, Local 102',
    mapaUrl: 'https://maps.app.goo.gl/HKFuac6TZtfNKnVZA'
  }
];

window.SG_OBITUARIES = [
  {
    id: 'arturo-restrepo-velez',
    nombre: 'Arturo Restrepo Vélez',
    fechaNacimiento: '14 de marzo de 1942',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1942 – 2026',
    foto: 'assets/img/portraits/p9.webp',
    region: 'Antioquia',
    ciudad: 'Itagüí, Antioquia',
    sede: 'Itagüí',
    estado: 'en-velacion',
    estadoLabel: 'En velación',
    epitafio:
      '“Tu ejemplo de trabajo honesto, ternura y unión familiar iluminará por siempre nuestro hogar.”',
    biografia:
      'Don Arturo dedicó más de cuarenta años a la educación y al servicio comunitario en el sur del Valle de Aburrá. Su familia agradece profundamente las oraciones, llamadas y manifestaciones de cariño en este momento.',
    velacion: {
      sala: 'Sala San Gabriel Arcángel (Sala 1)',
      lugar: 'Funeraria San Gabriel — Sede Principal Itagüí',
      direccion: 'Cra 52 #50 – 33, Itagüí, Antioquia',
      mapaUrl: 'https://maps.app.goo.gl/3EgegPPJ7KJ3mcJS6',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: 'Velación continua 24 horas'
    },
    exequias: {
      lugar: 'Parroquia Nuestra Señora del Rosario',
      direccion: 'Parque Principal de Itagüí, Antioquia',
      fecha: 'Lunes 14 de diciembre de 2026',
      hora: '3:00 p. m.'
    },
    destinoFinal: {
      tipo: 'Inhumación',
      lugar: 'Jardines Montesacro',
      ciudad: 'Itagüí, Antioquia',
      hora: '4:30 p. m.'
    },
    velasIniciales: 28,
    condolenciasIniciales: [
      {
        id: 'init-1',
        autor: 'Gloria Elena Montoya',
        relacion: 'Vecina',
        ciudad: 'Itagüí',
        mensaje:
          'Don Arturo fue un caballero ejemplar y un vecino siempre dispuesto a ayudar. Un abrazo solidario para doña Teresa y sus hijos.',
        fecha: '14 dic 2026, 08:15 a. m.',
        conVela: true
      },
      {
        id: 'init-2',
        autor: 'Familia Zapata Osorio',
        relacion: 'Amigos',
        ciudad: 'Medellín',
        mensaje:
          'Elevamos nuestras oraciones por su descanso eterno. Que la paz de Dios fortalezca a toda la familia Restrepo.',
        fecha: '13 dic 2026, 09:40 p. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'martha-lucia-arango-mesa',
    nombre: 'Martha Lucía Arango Mesa',
    fechaNacimiento: '22 de julio de 1949',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1949 – 2026',
    foto: 'assets/img/portraits/p7.webp',
    region: 'Antioquia',
    ciudad: 'Envigado, Antioquia',
    sede: 'Envigado',
    estado: 'exequias-hoy',
    estadoLabel: 'Exequias hoy',
    epitafio:
      '“Quien sembró tanto amor en la tierra, cosecha paz eterna en el cielo.”',
    biografia:
      'Madre amorosa, abuela entrañable y apasionada por las flores y la música tradicional antioqueña. Sus hijos, nietos y hermanos invitan a acompañarlos en la eucaristía de acción de gracias por su vida.',
    velacion: {
      sala: 'Sala La Esperanza',
      lugar: 'Funeraria San Gabriel — Sede Envigado',
      direccion: 'Calle 39Sur #40-14, Envigado, Antioquia',
      mapaUrl: 'https://maps.app.goo.gl/qWpVEvJdhAR7hkBA7',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: 'Hasta las 1:30 p. m.'
    },
    exequias: {
      lugar: 'Iglesia Santa Gertrudis La Magna',
      direccion: 'Parque Principal de Envigado, Antioquia',
      fecha: 'Lunes 14 de diciembre de 2026',
      hora: '2:00 p. m.'
    },
    destinoFinal: {
      tipo: 'Cremación',
      lugar: 'Parque Cementerio Campos de Paz',
      ciudad: 'Medellín, Antioquia',
      hora: '3:45 p. m.'
    },
    velasIniciales: 34,
    condolenciasIniciales: [
      {
        id: 'init-3',
        autor: 'Beatriz Eugenia Saldarriaga',
        relacion: 'Amiga',
        ciudad: 'Envigado',
        mensaje:
          'Martha querida, siempre recordaré nuestras tardes de café y tu sonrisa serena. Descansa en la gloria de Dios.',
        fecha: '14 dic 2026, 07:50 a. m.',
        conVela: true
      },
      {
        id: 'init-4',
        autor: 'Carlos Andrés Mejía',
        relacion: 'Sobrino',
        ciudad: 'Sabaneta',
        mensaje:
          'Tía Martha, gracias por cada consejo y por tanto cariño. Acompaño de corazón a mis primos en este momento.',
        fecha: '13 dic 2026, 08:10 p. m.',
        conVela: false
      }
    ]
  },
  {
    id: 'hernando-jose-cardona-gil',
    nombre: 'Hernando José Cardona Gil',
    fechaNacimiento: '05 de noviembre de 1946',
    fechaFallecimiento: '14 de diciembre de 2026',
    anios: '1946 – 2026',
    foto: 'assets/img/portraits/p6.webp',
    region: 'Antioquia',
    ciudad: 'Caldas, Antioquia',
    sede: 'Caldas',
    estado: 'en-velacion',
    estadoLabel: 'En velación',
    epitafio:
      '“Vivir en el corazón de quienes amamos es no partir jamás.”',
    biografia:
      'Comerciante respetado y hombre de palabra en el municipio de Caldas. Su rectitud, alegría y generosidad dejan una huella imborrable en su familia y en toda la comunidad.',
    velacion: {
      sala: 'Sala Los Pinos (Sala 2)',
      lugar: 'Funeraria San Gabriel — Sede Caldas',
      direccion: 'Cra 50 # 126A Sur – 15, Caldas, Antioquia',
      mapaUrl: 'https://maps.app.goo.gl/oUMeQAYhMABieuNR7',
      fecha: 'Lunes 14 y Martes 15 de diciembre de 2026',
      horario: 'Desde las 11:00 a. m.'
    },
    exequias: {
      lugar: 'Parroquia Nuestra Señora de las Mercedes',
      direccion: 'Parque Principal de Caldas, Antioquia',
      fecha: 'Martes 15 de diciembre de 2026',
      hora: '11:00 a. m.'
    },
    destinoFinal: {
      tipo: 'Inhumación',
      lugar: 'Cementerio Municipal de Caldas',
      ciudad: 'Caldas, Antioquia',
      hora: '12:15 p. m.'
    },
    velasIniciales: 19,
    condolenciasIniciales: [
      {
        id: 'init-5',
        autor: 'Cooperativa Comercial del Sur',
        relacion: 'Compañeros de trabajo',
        ciudad: 'Caldas',
        mensaje:
          'Lamentamos profundamente el fallecimiento de don Hernando y enviamos nuestras más sinceras condolencias a su esposa e hijos.',
        fecha: '14 dic 2026, 09:20 a. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'lucila-betancur-de-correa',
    nombre: 'Lucila Betancur de Correa',
    fechaNacimiento: '19 de abril de 1953',
    fechaFallecimiento: '12 de diciembre de 2026',
    anios: '1953 – 2026',
    foto: 'assets/img/portraits/p8.webp',
    region: 'Antioquia',
    ciudad: 'La Estrella, Antioquia',
    sede: 'La Estrella',
    estado: 'homenaje',
    estadoLabel: 'En memoria',
    epitafio:
      '“Tu dulzura, fe inquebrantable y abrazo cálido permanecerán por siempre con nosotros.”',
    biografia:
      'Mujer de profunda fe, dedicada al bienestar de su familia y al acompañamiento parroquial en La Estrella. Este espacio permanece abierto para recibir mensajes de homenaje y gratitud.',
    velacion: {
      sala: 'Sala Celestial',
      lugar: 'Funeraria San Gabriel — Atención La Estrella / Itagüí',
      direccion: 'C.C. Venecia – Local 119, La Estrella, Antioquia',
      mapaUrl: 'https://maps.app.goo.gl/bDCU7fKv4Snt1f4G8',
      fecha: '12 y 13 de diciembre de 2026',
      horario: 'Ceremonia realizada'
    },
    exequias: {
      lugar: 'Basílica Menor Nuestra Señora del Chiquinquirá',
      direccion: 'La Estrella, Antioquia',
      fecha: '13 de diciembre de 2026',
      hora: '4:00 p. m.'
    },
    destinoFinal: {
      tipo: 'Cenizario',
      lugar: 'Cenizario Parroquial La Estrella',
      ciudad: 'La Estrella, Antioquia',
      hora: '5:15 p. m.'
    },
    velasIniciales: 41,
    condolenciasIniciales: [
      {
        id: 'init-6',
        autor: 'Grupo Pastoral San José',
        relacion: 'Amigos',
        ciudad: 'La Estrella',
        mensaje:
          'Damos gracias a Dios por la vida de Lucila y su servicio incansable. Que brille para ella la luz perpetua.',
        fecha: '13 dic 2026, 06:30 p. m.',
        conVela: true
      },
      {
        id: 'init-7',
        autor: 'Santiago Correa Betancur',
        relacion: 'Familiar',
        ciudad: 'Medellín',
        mensaje:
          'Mamá, gracias por enseñarnos a amar sin medida. Te llevaremos en cada paso de nuestras vidas.',
        fecha: '13 dic 2026, 07:45 p. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'gabriel-alberto-pinzon-ruiz',
    nombre: 'Gabriel Alberto Pinzón Ruiz',
    fechaNacimiento: '08 de febrero de 1945',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1945 – 2026',
    foto: 'assets/img/portraits/p1.webp',
    region: 'Cundinamarca',
    ciudad: 'Bogotá D.C.',
    sede: 'Red Aliada Bogotá Norte',
    estado: 'en-velacion',
    estadoLabel: 'En velación',
    epitafio:
      '“Su serenidad y sabiduría fueron el pilar de nuestra familia.”',
    biografia:
      'Ingeniero civil jubilado, amante de la lectura y la música clásica. Gracias a la cobertura nacional de Funeraria San Gabriel, su familia recibe acompañamiento integral en la ciudad de Bogotá.',
    velacion: {
      sala: 'Sala Los Robles (Sala 4)',
      lugar: 'Capillas Aliadas San Gabriel — Bogotá Norte',
      direccion: 'Calle 98 # 18-35, Bogotá D.C.',
      mapaUrl: 'https://maps.google.com/?q=Calle+98+18-35+Bogota',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: '7:00 a. m. a 10:00 p. m.'
    },
    exequias: {
      lugar: 'Parroquia Santa María del Lago',
      direccion: 'Av. Calle 80 # 73A-15, Bogotá D.C.',
      fecha: 'Martes 15 de diciembre de 2026',
      hora: '10:30 a. m.'
    },
    destinoFinal: {
      tipo: 'Inhumación',
      lugar: 'Parque Cementerio Jardines de Paz',
      ciudad: 'Bogotá D.C.',
      hora: '12:30 p. m.'
    },
    velasIniciales: 22,
    condolenciasIniciales: [
      {
        id: 'init-8',
        autor: 'Ing. Mauricio Delgado',
        relacion: 'Compañero de trabajo',
        ciudad: 'Bogotá',
        mensaje:
          'Un maestro y amigo inolvidable. Mis condolencias para su esposa y sus hijas en estos momentos de duelo.',
        fecha: '14 dic 2026, 08:05 a. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'clara-ines-rodriguez-paez',
    nombre: 'Clara Inés Rodríguez Páez',
    fechaNacimiento: '30 de agosto de 1958',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1958 – 2026',
    foto: 'assets/img/portraits/p2.webp',
    region: 'Cundinamarca',
    ciudad: 'Chía, Cundinamarca',
    sede: 'Red Aliada Sabana Centro',
    estado: 'exequias-hoy',
    estadoLabel: 'Exequias hoy',
    epitafio:
      '“Tu sonrisa y nobleza seguirán floreciendo en nuestros corazones.”',
    biografia:
      'Enfermera vocacional recordada por su entrega humana y calidez con cada paciente. Sus familiares invitan a la ceremonia religiosa y agradecen sus mensajes de aliento.',
    velacion: {
      sala: 'Sala Azucena',
      lugar: 'Sede Exequial Aliada Sabana Centro',
      direccion: 'Cra 9 # 14-28, Chía, Cundinamarca',
      mapaUrl: 'https://maps.google.com/?q=Chia+Cundinamarca',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: 'Hasta las 2:30 p. m.'
    },
    exequias: {
      lugar: 'Parroquia Santa Lucía de Chía',
      direccion: 'Parque Santander, Chía, Cundinamarca',
      fecha: 'Lunes 14 de diciembre de 2026',
      hora: '3:00 p. m.'
    },
    destinoFinal: {
      tipo: 'Cremación',
      lugar: 'Jardines del Apogeo',
      ciudad: 'Bogotá D.C.',
      hora: '5:00 p. m.'
    },
    velasIniciales: 17,
    condolenciasIniciales: [
      {
        id: 'init-9',
        autor: 'Personal Clínico Sabana',
        relacion: 'Compañeros de trabajo',
        ciudad: 'Chía',
        mensaje:
          'Siempre admiramos tu vocación de servicio y ternura. Descansa en paz querida Clarita.',
        fecha: '14 dic 2026, 07:30 a. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'rodrigo-caicedo-holguin',
    nombre: 'Rodrigo Caicedo Holguín',
    fechaNacimiento: '11 de enero de 1948',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1948 – 2026',
    foto: 'assets/img/portraits/p3.webp',
    region: 'Valle del Cauca',
    ciudad: 'Cali, Valle del Cauca',
    sede: 'Red Aliada Cali Sur',
    estado: 'en-velacion',
    estadoLabel: 'En velación',
    epitafio:
      '“Alegre, generoso y leal; así te recordaremos todos los días.”',
    biografia:
      'Padre ejemplar, amante de la cultura vallecaucana y gestor de proyectos familiares. Su partida deja un profundo vacío, pero también el orgullo de su legado.',
    velacion: {
      sala: 'Sala San Gabriel Sur',
      lugar: 'Capillas Aliadas Cali Sur',
      direccion: 'Calle 5 # 42-18, Cali, Valle del Cauca',
      mapaUrl: 'https://maps.google.com/?q=Calle+5+42-18+Cali',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: 'Velación continua'
    },
    exequias: {
      lugar: 'Templo La Ermita',
      direccion: 'Centro Histórico de Cali',
      fecha: 'Martes 15 de diciembre de 2026',
      hora: '10:00 a. m.'
    },
    destinoFinal: {
      tipo: 'Inhumación',
      lugar: 'Cementerio Metropolitano del Sur',
      ciudad: 'Cali, Valle del Cauca',
      hora: '11:45 a. m.'
    },
    velasIniciales: 15,
    condolenciasIniciales: [
      {
        id: 'init-10',
        autor: 'Andrés Felipe Velasco',
        relacion: 'Amigo',
        ciudad: 'Cali',
        mensaje:
          'Un fuerte abrazo para toda la familia Caicedo. Don Rodrigo siempre nos recibió con una sonrisa.',
        fecha: '13 dic 2026, 10:15 p. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'beatriz-elena-giraldo-lopez',
    nombre: 'Beatriz Elena Giraldo López',
    fechaNacimiento: '27 de mayo de 1955',
    fechaFallecimiento: '12 de diciembre de 2026',
    anios: '1955 – 2026',
    foto: 'assets/img/portraits/p4.webp',
    region: 'Eje Cafetero',
    ciudad: 'Pereira, Risaralda',
    sede: 'Red Aliada Pereira Centro',
    estado: 'homenaje',
    estadoLabel: 'En memoria',
    epitafio:
      '“Tu bondad y alegría fueron un regalo para todos quienes te conocimos.”',
    biografia:
      'Caficultora y líder comunitaria en Risaralda. Sus hijos mantienen abierto este libro digital de condolencias para agradecer a amigos cercanos y lejanos.',
    velacion: {
      sala: 'Sala Cafetal',
      lugar: 'Sede Aliada Pereira Centro',
      direccion: 'Av. 30 de Agosto # 36-10, Pereira, Risaralda',
      mapaUrl: 'https://maps.google.com/?q=Pereira+Risaralda',
      fecha: '12 y 13 de diciembre de 2026',
      horario: 'Ceremonia realizada'
    },
    exequias: {
      lugar: 'Catedral Nuestra Señora de la Pobreza',
      direccion: 'Plaza de Bolívar, Pereira',
      fecha: '13 de diciembre de 2026',
      hora: '3:00 p. m.'
    },
    destinoFinal: {
      tipo: 'Cremación',
      lugar: 'Parque La Ofrenda',
      ciudad: 'Pereira, Risaralda',
      hora: '4:30 p. m.'
    },
    velasIniciales: 26,
    condolenciasIniciales: [
      {
        id: 'init-11',
        autor: 'Familia Botero Ospina',
        relacion: 'Familiares',
        ciudad: 'Manizales',
        mensaje:
          'Desde Manizales nos unimos en oración por el eterno descanso de nuestra querida Beatriz.',
        fecha: '13 dic 2026, 05:10 p. m.',
        conVela: true
      }
    ]
  },
  {
    id: 'eduardo-enrique-vargas-mendoza',
    nombre: 'Eduardo Enrique Vargas Mendoza',
    fechaNacimiento: '03 de octubre de 1950',
    fechaFallecimiento: '13 de diciembre de 2026',
    anios: '1950 – 2026',
    foto: 'assets/img/portraits/p5.webp',
    region: 'Costa Caribe',
    ciudad: 'Barranquilla, Atlántico',
    sede: 'Red Aliada Barranquilla Prado',
    estado: 'en-velacion',
    estadoLabel: 'En velación',
    epitafio:
      '“Navegas ahora en aguas tranquilas, pero tu recuerdo ancla en nuestros corazones.”',
    biografia:
      'Docente universitario y entusiasta de la cultura caribeña. Sus estudiantes, colegas y familiares rinden homenaje a una vida llena de enseñanzas.',
    velacion: {
      sala: 'Sala Coral',
      lugar: 'Capillas Aliadas El Prado',
      direccion: 'Cra 54 # 68-42, Barranquilla, Atlántico',
      mapaUrl: 'https://maps.google.com/?q=El+Prado+Barranquilla',
      fecha: 'Domingo 13 y Lunes 14 de diciembre de 2026',
      horario: '8:00 a. m. a 11:00 p. m.'
    },
    exequias: {
      lugar: 'Iglesia Nuestra Señora del Carmen',
      direccion: 'Barrio El Prado, Barranquilla',
      fecha: 'Martes 15 de diciembre de 2026',
      hora: '9:30 a. m.'
    },
    destinoFinal: {
      tipo: 'Inhumación',
      lugar: 'Jardines de la Eternidad',
      ciudad: 'Puerto Colombia, Atlántico',
      hora: '11:15 a. m.'
    },
    velasIniciales: 20,
    condolenciasIniciales: [
      {
        id: 'init-12',
        autor: 'Promoción Ingeniería 2012',
        relacion: 'Conocidos',
        ciudad: 'Barranquilla',
        mensaje:
          'Profesor Vargas, gracias por su paciencia, rigor y calidez humana. Siempre lo recordaremos.',
        fecha: '14 dic 2026, 08:40 a. m.',
        conVela: true
      }
    ]
  }
];
