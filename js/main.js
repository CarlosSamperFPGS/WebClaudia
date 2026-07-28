// Dictionary of translations
const translations = {
    va: {
        nav_home: "L'Espai Creatiu",
        nav_collections: "Col·leccions",
        nav_news: "Novetats",
        nav_bio: "Bio",
        nav_contact: "Contacte",
        hero_welcome: "Benvinguts a",
        hero_subtitle: "Pintura Hiperrealista",
        hero_creative_space: "L'Espai Creatiu",
        hero_description: "Un refugi d'art, pintura realista i essència mediterrània al cor de Castelló.",
        hero_button: "Conèixer L'Espai Creatiu",
        footer_copyright: "© 2026 Hazard Carlos Samper. Tots els drets reservats.",
        about_title: "L'Espai Creatiu",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés és el meu estudi de pintura, on cree les meues obres i on compartisc la meua passió fent classes per a adults i xiquets. El lloc ideal per a explorar la teua creativitat i gaudir de l'art en un entorn inspirador.",
        about_location_title: "On Som",
        about_address_title: "Direcció",
        about_address_street: "Carrer del Puig 5, baix, esquerra.",
        about_address_city: "12004 Castelló",
        about_hours_title: "Horari de Contacte",
        about_hours_detail: "Dilluns a Divendres: 17:00h - 20:00h",
        about_map_link: "Veure mapa",
        
        // Bio page
        bio_title: "BIOGRAFIA",
        bio_p1: "Vaig nàixer a Vilafamés l’any 1967 i em vaig iniciar en el món de la pintura a l’estudi que l’artista Progreso va crear al poble. Allà vaig començar a compartir les primeres experiències creatives, unes vivències que em marcarien per sempre. Tant l’existència del Museu d’Art Contemporani Vicente Aguilera Cerni, MACVAC, com la d’aquell estudi van ser el punt de partida de la meua carrera artística; una trajectòria que ha anat evolucionant al llarg dels anys i que ha estat, i continua essent, un procés fascinant, exigent i profundament complex.",
        bio_p2: "L’any 1987 vaig establir el meu primer estudi a València. Va ser en aquella etapa quan vaig entrar en contacte amb la Galeria Subex de Barcelona, on vaig realitzar la meua primera exposició aquell mateix any. Aquesta fita va donar inici a un estret vincle professional i de confiança que es manté plenament actiu i amb el qual continue exposant a dia de hui. Posteriorment, l'any 1995, vaig traslladar el meu lloc de treball a Castelló, ciutat on a més, l'any 2024, vaig fer un pas molt important en la meua trajectòria amb l'obertura de l'Espai Creatiu Claudia de Vilafamés.",
        bio_p3: "Dedicada per complet a la pintura realista al llarg de tota la meua trajectòria, he centrat bona part de la meua producció en el gènere del bodegó. De fet, l'any 2011 es va complir el quart de segle de la meua primera mostra monogràfica dedicada a aquesta temàtica. Les meues són unes natures mortes impregnades d'essència mediterrània que, impulsades en gran part per la meua relació amb la Galeria Subex, m'han portat a una constant evolució i a una profunda especialització en aquesta matèria.",
        bio_p4: "D'altra banda, des de l'any 2014 treballe amb l'ArtDog London Gallery. Aquesta col·laboració m'ha permés portar la meua obra a l'àmbit internacional, exposant en diferents fires d'art d'arreu del món, com ara a Londres, Nova York, Hong Kong, Brussel·les, Austin o Boston.",
        bio_p5: "És precisament a través d'aquesta evolució constant, i en especial durant els últims anys, on la meua producció s'ha anat desenvolupat a través de diverses sèries temàtiques com Fardells, Ceps, Rostres Ocults o La tardor.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Representada en",
        cv_section_rep_onda: "Museu Municipal d'Onda (Castelló)",
        cv_section_rep_benassal: "Museu Municipal de Benassal (Castelló)",
        cv_section_rep_chile: "Museo de la Solidaridad Salvador Allende (Xile)",
        cv_section_rep_vilafames: "Museu Popular d'Art Contemporani de Vilafamés (Castelló)",
        cv_section_rep_carcaixent: "Ajuntament de Carcaixent (València)",
        cv_section_rep_aj_vilafames: "Ajuntament de Vilafamés (Castelló)",
        cv_section_rep_dip: "Diputació de Castelló",
        cv_section_courses: "Formació Destacada",
        cv_course_90: "1990 - Curs de gravat a l'Acadèmia 'Raffaello' d'Urbino (Itàlia)",
        cv_course_91: "1991 - Curs de gravat a València, impartit per Lola Vázquez",
        cv_course_96: "1996 - Curs de gravat a Vilafamés, impartit per Progreso",
        cv_section_bib: "Bibliografia Seleccionada",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artists valencianos del siglo XX. Agramunt Lacruz, Francisco. València 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. València 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. València 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COL·LECCIONS",
        col_technique: "Oli sobre llenç",
        col_title_ceps: "CEPS",
        col_title_fardells: "FARDELLS",
        col_title_rostres: "ROSTRES OCULTS",
        col_title_joguines: "JOGUINES",
        col_title_bodegons: "BODEGONS",
        col_title_tardor: "TARDOR",
        col_ceps_desc: "La pandèmia em va portar a reflexionar sobre una pèrdua silenciosa però devastadora: la mort del camp i la desaparició del nostre entorn rural. Buscant una matèria que em permetera expressar de manera metafòrica este declivi de la nostra identitat i de la terra, vaig trobar el cep. Eixa fusta seca i llenyosa que un dia va ser sinònim de vida, de brots verds, de fruit i de vi, hui —sense saba en els seus teixits vasculars— representa l'abandó i la mort del nostre paisatge. En esta sèrie he explorat nous camins artístics: he continuat amb l'oli sobre tela, però he incorporat la fotografia, el carbó i les tècniques digitals.",
        col_fardells_desc: "El punt de partida d'aquesta sèrie van ser les imatges de la televisió: gent que fugia de la seua terra per escapar de les guerres que assolaven els seus països. Recorde les fileres de persones amb les pertinences dins de maletes, però també aquelles altres, sobretot la gent gran, que duien la seua vida embolicada en mocadors. Aquella visió em va connectar directament amb els desplaçats de la nostra Guerra Civil i, molt especialment, amb el record de les meues àvies. Elles també portaven les seues coses dins d'un fardell; un embolcall que per a mi guardava un gran misteri i que encenia.",
        col_rostres_desc: "Com que m'importa molt el que passa a la nostra societat, vaig pintar una sèrie de quadres a l'oli anomenada 'Rostres ocults'. Busque que les imatges impacten per la seua precisió, i les faig servir per a denunciar l'opressió, la soledat i l'angoixa que patim en aquest món modern, unes ferides que afecten de manera molt especial les dones.",
        col_joguines_desc: "El naixement de la meua filla l’any 2002 va transformar la meua mirada com a pintora. Observar la seua infantesa em va inspirar a crear Joguines, una sèrie de bodegons on vaig substituir els elements tradicionals del gènere pels seus propis joguets. Nines i objectes plens de color que poblaven la casa van passar a ocupar el meu cavallet. En immortalitzar-los a través de la pintura realista, el meu objectiu anava més enllà de la tècnica: buscava atrapar el temps, capturar la innocència del joc i guardar per sempre, en la serenitat de la natura morta, la memòria d'una etapa irrepetible.",
        col_bodegons_desc: "Els meus bodegons són un refugi de calma d'essència marcadament mediterrània. En aquest microcosmos personal, em centre en elements molt nostres: la calidesa de les fruites de la terra com els codonys o les pomes, la puresa de les peces de ceràmica i la fragilitat dels vidres. M'obsessiona plasmar la realitat de cada textura sobre fons neutres i foscos, buscant el contrast entre la pell suau de la fruita, la duresa opaca del fang i les transparències o els reflexos del cristall. A través d'un joc molt cuidat de llums, ombres i simetries, convertisc aquests objectes quotidians en un espai de reflexió i serenitat.",
        col_tardor_desc: "La sèrie Tardor és una invitació a contemplar la bellesa de la natura en el seu cicle de vida i mort. Més enllà de la simple representació visual, aquesta col·lecció vol evocar la sensació de l'estació: les olors de terra mullada després de la pluja, el moment precís en què els arbres es desprenen de les seves fulles i el pas de la calor al fred. El paisatge canvia de color i apareixen tons groc, roig i terres.",
        btn_prev: "ANTERIOR",
        btn_next: "SEGÜENT",
        btn_overview_title: "VISTA GENERAL",
        btn_all_collections: "TOTES LES COL·LECCIONS",
        
        // News page
        news_title: "NOVETATS I EXPOSICIONS",
        news_section_upcoming: "PROPERES EXPOSICIONS",
        news_to_be_announced: "Per anunciar",
        ex_loma_title: "El present etern",
        ex_loma_venue: "La Loma del Olvido",
        ex_loma_loc: "Paratge del Pilar, s/n. Landete",
        ex_loma_date: "De l'1 d'agost fins al 31 d'agost",
        news_section_history: "HISTÒRIC D'EXPOSICIONS",
        news_ex_indiv: "Exposicions individuals",
        news_ex_col: "Exposicions col·lectives",
        news_table_year: "ANY",
        news_table_space: "ESPAI",
        news_table_city: "CIUTAT",
        news_table_desc: "DESCRIPCIÓ / TÍTOL",
        
        // Contact page
        contact_title: "CONTACTE",
        contact_intro: "Si vols posar-te en contacte amb mi o tractar qualsevol tema, pots fer-ho a través del següent formulari.",
        contact_name: "Nom",
        contact_email: "Correu electrònic",
        contact_subject: "Assumpte",
        contact_message: "Missatge",
        contact_submit: "Enviar Missatge",
        contact_success: "Missatge enviat correctament. Gràcies!",
        social_ig_personal: "IG Personal",
        social_ig_espai: "IG L'Espai Creatiu",
        social_fb: "Facebook"
    },
    es: {
        nav_home: "L'Espai Creatiu",
        nav_collections: "Colecciones",
        nav_news: "Novedades",
        nav_bio: "Bio",
        nav_contact: "Contacto",
        hero_welcome: "Bienvenidos a",
        hero_subtitle: "Pintura Hiperrealista",
        hero_creative_space: "L'Espai Creatiu",
        hero_description: "Un refugio de arte, pintura realista y esencia mediterránea en el corazón de Castellón.",
        hero_button: "Conocer L'Espai Creatiu",
        footer_copyright: "© 2026 Hazard Carlos Samper. Todos los derechos reservados.",
        about_title: "L'Espai Creatiu",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés es mi estudio de pintura, donde creo mis obras y comparto mi pasión impartiendo clases para adultos y niños. El lugar ideal para explorar tu creatividad y disfrutar del arte en un entorno inspirador.",
        about_location_title: "Dónde Estamos",
        about_address_title: "Dirección",
        about_address_street: "Carrer del Puig 5, bajo, izquierda.",
        about_address_city: "12004 Castellón",
        about_hours_title: "Horario de Contacto",
        about_hours_detail: "Lunes a Viernes: 17:00h - 20:00h",
        about_map_link: "Ver mapa",
        
        // Bio page
        bio_title: "BIOGRAFÍA",
        bio_p1: "Nací en Vilafamés en el año 1967 y me inicié en el mundo de la pintura en el estudio que el artista Progreso creó en el pueblo. Allí empecé a compartir mis primeras experiencias creativas, unas vivencias que me marcarían para siempre. Tanto la existencia del Museo de Arte Contemporáneo Vicente Aguilera Cerni, MACVAC, como la de aquel estudio fueron el punto de partida de mi carrera artística; una trayectoria que ha ido evolucionando a lo largo de los años y que ha sido, y continúa siendo, un proceso fascinante, exigente y profundamente complejo.",
        bio_p2: "En el año 1987 establecí mi primer estudio en Valencia. Fue en aquella etapa cuando entré en contacto con la Galería Subex de Barcelona, donde realicé mi primera exposición ese mismo año. Este hito dio inicio a un estrecho vínculo profesional y de confianza que se mantiene plenamente activo y con el que continúo exponiendo a día de hoy. Posteriormente, en el año 1995, trasladé mi lugar de trabajo a Castellón, ciudad donde además, en el año 2024, di un paso muy importante en mi trayectoria con la apertura de L'Espai Creatiu Claudia de Vilafamés.",
        bio_p3: "Dedicada por completo a la pintura realista a lo largo de toda mi trayectoria, he centrado buena parte de mi producción en el género del bodegón. De hecho, en el año 2011 se cumplió el cuarto de siglo de mi primera muestra monográfica dedicada a esta temática. Las mías son unas naturalezas muertas impregnadas de esencia mediterránea que, impulsadas en gran parte por mi relación con la Galería Subex, me han llevado a una constante evolución y a una profunda especialización en esta materia.",
        bio_p4: "Por otra parte, desde el año 2014 trabajo con la ArtDog London Gallery. Esta colaboración me ha permitido llevar mi obra al ámbito internacional, exponiendo en diferentes ferias de arte de todo el mundo, como en Londres, Nueva York, Hong Kong, Bruselas, Austin o Boston.",
        bio_p5: "Es precisamente a través de esta evolución constante, y en especial durante los últimos años, donde mi producción se ha ido desarrollando a través de diversas series temáticas como Fardells, Ceps, Rostres Ocults o La tardor.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Representada en",
        cv_section_rep_onda: "Museo Municipal de Onda (Castellón)",
        cv_section_rep_benassal: "Museo Municipal de Benassal (Castellón)",
        cv_section_rep_chile: "Museo de la Solidaridad Salvador Allende (Chile)",
        cv_section_rep_vilafames: "Museo Popular de Arte Contemporáneo de Vilafamés (Castellón)",
        cv_section_rep_carcaixent: "Ayuntamiento de Carcaixent (Valencia)",
        cv_section_rep_aj_vilafames: "Ayuntamiento de Vilafamés (Castellón)",
        cv_section_rep_dip: "Diputación de Castellón",
        cv_section_courses: "Formación Destacada",
        cv_course_90: "1990 - Curso de grabado en la Academia 'Raffaello' de Urbino (Italia)",
        cv_course_91: "1991 - Curso de grabado en Valencia, impartido por Lola Vázquez",
        cv_course_96: "1996 - Curso de grabado en Vilafamés, impartido por Progreso",
        cv_section_bib: "Bibliografía Seleccionada",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artistas valencianos del siglo XX. Agramunt Lacruz, Francisco. Valencia 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. Valencia 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. Valencia 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COLECCIONES",
        col_technique: "Óleo sobre lienzo",
        col_title_ceps: "CEPAS",
        col_title_fardells: "FARDOS",
        col_title_rostres: "ROSTROS OCULTOS",
        col_title_joguines: "JUGUETES",
        col_title_bodegons: "BODEGONES",
        col_title_tardor: "OTOÑO",
        col_ceps_desc: "La pandemia me llevó a reflexionar sobre una pérdida silenciosa pero devastadora: la muerte del campo y la desaparición de nuestro entorno rural. Buscando una materia que me permitiera expresar de manera metafórica este declive de nuestra identidad y de la tierra, encontré la cepa. Esa madera seca y leñosa que un día fue sinónimo de vida, de brotes verdes, de fruto y de vino, hoy —sin savia en sus tejidos vasculares— representa el abandono, el olvido y la memoria de lo que se desvanece.",
        col_fardells_desc: "El punto de partida de esta serie fueron las imágenes de la televisión: gente que huía de su tierra para escapar de las guerras que asolaban sus países. Recuerdo las filas de personas con sus pertenencias dentro de maletas, pero también aquellas otras, sobre todo la gente mayor, que llevaban su vida envuelta en pañuelos. Aquella visión me conectó directamente con los desplazados de nuestra Guerra Civil y, muy especialmente, con el recuerdo de mis abuelas. Ellas también llevaban sus cosas dentro de un fardo; un envoltorio que para mí guardaba un gran misterio.",
        col_rostres_desc: "Como me importa mucho lo que pasa en nuestra sociedad, pinté una serie de cuadros al óleo llamada 'Rostros ocultos'. Busco que las imágenes impacten por su precisión, y las utilizo para denunciar la opresión, la soledad y la angustia que sufrimos en este mundo moderno, unas heridas que afectan de manera muy especial a las mujeres.",
        col_joguines_desc: "El nacimiento de mi hija en el año 2002 transformó mi mirada como pintora. Observar su infancia me inspiró a crear Juguetes, una serie de bodegones donde sustituí los elementos tradicionales del género por sus propios juguetes. Muñecas u objetos llenos de color que poblaban la casa pasaron a ocupar mi caballete. Al inmortalizarlos a través de la pintura realista, mi objetivo iba más allá de la técnica: buscaba atrapar el tiempo, capturar la inocencia del juego y guardar para siempre, en la serenidad de la naturaleza muerta, la memoria de una etapa irrepetible.",
        col_bodegons_desc: "Mis bodegones son un refugio de calma de esencia marcadamente mediterránea. En este microcosmos personal, me centro en elementos muy nuestros: la calidez de las frutas de la tierra como los membrillos o las manzanas, la pureza de las piezas de cerámica y la fragilidad de los cristales. Me obsesiona plasmar la realidad de cada textura sobre fondos neutros y oscuros, buscando el contraste entre la piel suave de la fruta, la dureza opaca del barro y las transparencias o reflexiones del cristal. A través de un juego muy cuidado de luces, sombras y simetrías, convierto estos objetos cotidianos en un espacio de reflexión y serenidad.",
        col_tardor_desc: "La serie Otoño es una invitación a contemplar la belleza de la naturaleza en su ciclo de vida y muerte. Más allá de la simple representación visual, esta colección busca evocar la sensación de la estación: los olores a tierra mojada tras la lluvia, el momento preciso en el que los árboles se desprenden de sus hojas y el paso del calor al frío. El paisaje cambia de color y aparecen tonos amarillos, rojos y tierras.",
        btn_prev: "ANTERIOR",
        btn_next: "SIGUIENTE",
        btn_overview_title: "VISTA GENERAL",
        btn_all_collections: "TODAS LAS COLECCIONES",
        
        // News page
        news_title: "NOVEDADES Y EXPOSICIONES",
        news_section_upcoming: "PRÓXIMAS EXPOSICIONES",
        news_to_be_announced: "Por anunciar",
        ex_loma_title: "El presente eterno",
        ex_loma_venue: "La Loma del Olvido",
        ex_loma_loc: "Paraje del Pilar, s/n. Landete",
        ex_loma_date: "Del 1 de agosto hasta el 31 de agosto",
        news_section_history: "HISTÓRICO DE EXPOSICIONES",
        news_ex_indiv: "Exposiciones individuales",
        news_ex_col: "Exposiciones colectivas",
        news_table_year: "AÑO",
        news_table_space: "ESPACIO",
        news_table_city: "CIUDAD",
        news_table_desc: "DESCRIPCIÓN / TÍTULO",
        
        // Contact page
        contact_title: "CONTACTO",
        contact_intro: "Si deseas ponerte en contacto conmigo o tratar cualquier tema, puedes hacerlo a través del siguiente formulario.",
        contact_name: "Nombre",
        contact_email: "Correo electrónico",
        contact_subject: "Asunto",
        contact_message: "Mensaje",
        contact_submit: "Enviar Mensaje",
        contact_success: "Mensaje enviado correctamente. ¡Gracias!",
        social_ig_personal: "IG Personal",
        social_ig_espai: "IG L'Espai Creatiu",
        social_fb: "Facebook"
    },
    en: {
        nav_home: "L'Espai Creatiu",
        nav_collections: "Collections",
        nav_news: "News",
        nav_bio: "Bio",
        nav_contact: "Contact",
        hero_welcome: "Welcome to",
        hero_subtitle: "Hyperrealistic Painting",
        hero_creative_space: "L'Espai Creatiu",
        hero_description: "A refuge of art, realistic painting and Mediterranean essence in the heart of Castellón.",
        hero_button: "Discover L'Espai Creatiu",
        footer_copyright: "© 2026 Hazard Carlos Samper. All rights reserved.",
        about_title: "L'Espai Creatiu",
        about_desc: "L'Espai Creatiu Claudia de Vilafamés is my painting studio, where I create my artworks and share my passion teaching classes for adults and children. The ideal place to explore your creativity and enjoy art in an inspiring environment.",
        about_location_title: "Our Location",
        about_address_title: "Address",
        about_address_street: "Carrer del Puig 5, baix, esquerra.",
        about_address_city: "12004 Castellón, Spain",
        about_hours_title: "Opening Hours",
        about_hours_detail: "Monday to Friday: 5:00 PM - 8:00 PM",
        about_map_link: "View map",
        
        // Bio page
        bio_title: "BIOGRAPHY",
        bio_p1: "I was born in Vilafamés in 1967 and began my journey into painting at the studio created in my hometown by the artist Progreso. It was there that I started sharing my first creative experiences, memories that would mark me forever. Both the existence of the Vicente Aguilera Cerni Museum of Contemporary Art (MACVAC) and that studio were the starting point of my artistic career—a trajectory that has evolved over the years and remains a fascinating, demanding, and deeply complex process.",
        bio_p2: "In 1987, I established my first studio in Valencia. It was during this period that I established contact with the Subex Gallery in Barcelona, where I held my first exhibition that same year. This milestone marked the beginning of a close and trusting professional relationship that remains active today. Later, in 1995, I moved my workspace to Castellón, where in 2024 I took a major step in my career by opening L'Espai Creatiu Claudia de Vilafamés.",
        bio_p3: "Fully dedicated to realistic painting throughout my career, I have focused much of my work on the still life genre. In fact, 2011 marked the 25th anniversary of my first solo exhibition dedicated to this theme. My still lifes are imbued with a Mediterranean essence and, nurtured in large part by my ongoing relationship with the Subex Gallery, have led me to continuous evolution and deep specialization.",
        bio_p4: "Furthermore, since 2014 I have been working with ArtDog London Gallery. This collaboration has allowed me to bring my artwork to an international audience, exhibiting at art fairs worldwide, including London, New York, Hong Kong, Brussels, Austin, and Boston.",
        bio_p5: "It is precisely through this constant evolution, especially in recent years, that my artistic production has developed through various thematic series such as Fardells, Ceps, Rostres Ocults, or La tardor.",
        cv_title: "CURRICULUM VITAE",
        cv_section_rep: "Represented in",
        cv_section_rep_onda: "Municipal Museum of Onda (Castellón)",
        cv_section_rep_benassal: "Municipal Museum of Benassal (Castellón)",
        cv_section_rep_chile: "Salvador Allende Solidarity Museum (Chile)",
        cv_section_rep_vilafames: "Popular Museum of Contemporary Art of Vilafamés (Castellón)",
        cv_section_rep_carcaixent: "City Council of Carcaixent (Valencia)",
        cv_section_rep_aj_vilafames: "City Council of Vilafamés (Castellón)",
        cv_section_rep_dip: "Provincial Council of Castellón",
        cv_section_courses: "Highlighted Training",
        cv_course_90: "1990 - Engraving course at the 'Raffaello' Academy in Urbino (Italy)",
        cv_course_91: "1991 - Engraving course in Valencia, taught by Lola Vázquez",
        cv_course_96: "1996 - Engraving course in Vilafamés, taught by Progreso",
        cv_section_bib: "Selected Bibliography",
        cv_b1: "Claudia de Vilafamés, La poesia del bodegón. Ed. Servicio de Publicaciones Diputació de Castelló. ISBN: 978-84-15301-14-1",
        cv_b2: "Diccionario de artistas valencianos del siglo XX. Agramunt Lacruz, Francisco. Valencia 1999.",
        cv_b3: "Pintores de Castellón. Del neoclasicismo al arte contemporáneo. Gascó Sidro, Antonio J. Valencia 1996.",
        cv_b4: "Artistas valencianos contemporáneos. Berenguer Palau, Lorenzo. Valencia 1997.",
        cv_b5: "Museu d’art contemporani de Vilafamés, Vicente Aguilera Cerni. Blasco Carrascosa, Juan Angel. Generalitat Valenciana 2001.",
        
        // Collections page
        col_title: "COLLECTIONS",
        col_technique: "Oil on canvas",
        col_title_ceps: "CEPS",
        col_title_fardells: "FARDELLS",
        col_title_rostres: "HIDDEN FACES",
        col_title_joguines: "TOYS",
        col_title_bodegons: "STILL LIFES",
        col_title_tardor: "AUTUMN",
        col_ceps_desc: "The pandemic led me to reflect on a silent yet devastating loss: the death of the countryside and the disappearance of our rural environment. Searching for a material that would allow me to metaphorically express this decline of our identity and land, I found the vine stock. That dry, woody branch that was once synonymous with life, green shoots, fruit, and wine, today —without sap in its vascular tissues— represents abandonment, oblivion, and the memory of what fades away.",
        col_fardells_desc: "The starting point for this series was the images on television: people fleeing their land to escape the wars ravaging their countries. I remember lines of people carrying their belongings in suitcases, but also others, especially the elderly, carrying their lives wrapped in headscarves. That vision connected me directly with the displaced people of our Civil War and, most especially, with the memory of my grandmothers. They too carried their things inside a bundle (fardell); a wrapping that held a great mystery for me.",
        col_rostres_desc: "Because I care deeply about what happens in our society, I painted a series of oil paintings called 'Hidden Faces'. I aim for the images to strike with their precision, using them to denounce the oppression, solitude, and anguish we suffer in this modern world, wounds that affect women in a very special way.",
        col_joguines_desc: "The birth of my daughter in 2002 transformed my perspective as a painter. Observing her childhood inspired me to create Toys, a series of still lifes where I replaced traditional genre elements with her own toys. Dolls and colorful objects that populated our home came to occupy my easel. In immortalizing them through realistic painting, my goal went beyond technique: I sought to catch time, capture the innocence of play, and preserve forever, in the serenity of still life, the memory of an unrepeatable stage of life.",
        col_bodegons_desc: "My still lifes are a refuge of calm with a distinctly Mediterranean essence. In this personal microcosm, I focus on elements close to us: the warmth of local fruits such as quinces or apples, the purity of ceramic pieces, and the fragility of glass. I am obsessed with capturing the reality of each texture against neutral and dark backgrounds, seeking the contrast between the smooth skin of fruit, the opaque hardness of clay, and the transparency or reflections of glass. Through a carefully crafted play of light, shadows, and symmetry, I transform these everyday objects into a space for reflection and serenity.",
        col_tardor_desc: "The Autumn series is an invitation to contemplate the beauty of nature in its cycle of life and death. Beyond simple visual representation, this collection seeks to evoke the feeling of the season: the smells of wet earth after the rain, the precise moment when trees shed their leaves, and the transition from warmth to cold. The landscape changes color, and yellow, red, and earth tones appear.",
        btn_prev: "PREVIOUS",
        btn_next: "NEXT",
        btn_overview_title: "OVERVIEW",
        btn_all_collections: "ALL COLLECTIONS",
        
        // News page
        news_title: "NEWS AND EXHIBITIONS",
        news_section_upcoming: "UPCOMING EXHIBITIONS",
        news_to_be_announced: "To be announced",
        ex_loma_title: "The Eternal Present",
        ex_loma_venue: "La Loma del Olvido",
        ex_loma_loc: "Paraje del Pilar, s/n. Landete",
        ex_loma_date: "From August 1st to August 31st",
        news_section_history: "EXHIBITION HISTORY",
        news_ex_indiv: "Solo exhibitions",
        news_ex_col: "Group exhibitions",
        news_table_year: "YEAR",
        news_table_space: "VENUE",
        news_table_city: "CITY",
        news_table_desc: "DESCRIPTION / TITLE",
        
        // Contact page
        contact_title: "CONTACT",
        contact_intro: "If you would like to get in touch with me or discuss any matter, you can do so using the form below.",
        contact_name: "Name",
        contact_email: "Email",
        contact_subject: "Subject",
        contact_message: "Message",
        contact_submit: "Send Message",
        contact_success: "Message sent successfully. Thank you!",
        social_ig_personal: "Personal IG",
        social_ig_espai: "L'Espai Creatiu IG",
        social_fb: "Facebook"
    }
};

// Rotating words on the hero section (Collection Names)
const rotatingWords = {
    va: [
        "CEPS", 
        "FARDELLS", 
        "ROSTRES OCULTS", 
        "JOGUINES", 
        "BODEGONS"
    ],
    es: [
        "CEPS", 
        "FARDELLS", 
        "ROSTROS OCULTOS", 
        "JUGUETES", 
        "BODEGONES"
    ],
    en: [
        "CEPS", 
        "FARDELLS", 
        "HIDDEN FACES", 
        "TOYS", 
        "STILL LIFES"
    ]
};

// Default language state
let currentLang = 'va';
let currentWords = rotatingWords[currentLang];
let currentIndex = 0;

// Expose changeLanguage globally for the inline onclick handlers
window.changeLanguage = function(lang) {
    // Validate language
    if (!translations[lang]) {
        lang = 'va';
    }
    
    currentLang = lang;
    currentWords = rotatingWords[lang];
    localStorage.setItem("preferred_lang", lang);
    
    // 1. Update HTML lang attribute
    document.documentElement.lang = lang === 'va' ? 'ca' : lang;
    
    // 2. Update language switcher buttons
    const langButtons = document.querySelectorAll(".lang-btn");
    langButtons.forEach(btn => {
        if (btn.getAttribute("data-lang") === lang) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    
    // 3. Translate all elements with data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(element => {
        const key = element.getAttribute("data-i18n");
        // Special case: the rotating text element.
        // It will be updated to the current word in the rotating list.
        if (element.id === "changing-text") {
            element.textContent = currentWords[currentIndex];
        } else if (translations[lang][key] !== undefined) {
            // Check if element is a form input placeholder
            if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
                element.placeholder = translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    if (typeof currentCollectionIndex !== 'undefined' && currentCollectionIndex >= 0) {
        updateCollectionState(currentCollectionIndex);
    }
};

document.addEventListener("DOMContentLoaded", function() {
    // Initialize Dark Theme from localStorage
    const savedTheme = localStorage.getItem("preferred_theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }
    
    // Initialize Accent Color from localStorage
    const savedAccent = localStorage.getItem("preferred_accent");
    if (savedAccent === "red") {
        document.body.classList.add("accent-red");
    }
    
    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function() {
            document.body.classList.toggle("dark-theme");
            const isDark = document.body.classList.contains("dark-theme");
            localStorage.setItem("preferred_theme", isDark ? "dark" : "light");
        });
    }

    const accentToggleBtn = document.getElementById("accent-toggle-btn");
    if (accentToggleBtn) {
        accentToggleBtn.addEventListener("click", function() {
            document.body.classList.toggle("accent-red");
            const isRed = document.body.classList.contains("accent-red");
            localStorage.setItem("preferred_accent", isRed ? "red" : "green");
        });
    }

    // Initialize language from localStorage or default
    const savedLang = localStorage.getItem("preferred_lang");
    const initialLang = savedLang && translations[savedLang] ? savedLang : 'va';
    
    // Run the initial translation
    window.changeLanguage(initialLang);
    
    const textElement = document.getElementById("changing-text");
    
    // Only run the text rotation animation if the element is present
    if (textElement) {
        // Set initial word
        textElement.textContent = currentWords[currentIndex];
        
        setInterval(() => {
            // 1. Fade out current word
            textElement.style.opacity = 0;
            
            // 2. Wait for fade out (600ms) then change content
            setTimeout(() => {
                currentIndex = (currentIndex + 1) % currentWords.length;
                textElement.textContent = currentWords[currentIndex];
                
                // 3. Fade in new word
                textElement.style.opacity = 1;
            }, 600);
            
        }, 3500); // Repeat cycle every 3.5 seconds
    }
    
    // Gallery filter & Collection Navigation logic for colleccions.html
    const collectionsOrder = ["ceps", "fardells", "rostres-ocults", "joguines", "bodegons", "tardor"];
    let currentCollectionIndex = -1; // -1 means overview mode
    const filterButtons = document.querySelectorAll(".filter-btn");
    const overviewGrid = document.getElementById("collections-overview");
    const introsContainer = document.querySelector(".intros-container");
    const galleryGrid = document.querySelector(".gallery-grid");
    const navBar = document.querySelector(".collection-nav-bar");
    const prevBtn = document.getElementById("prev-collection-btn");
    const nextBtn = document.getElementById("next-collection-btn");
    const overviewBtn = document.getElementById("overview-collection-btn");
    const currentNumSpan = document.getElementById("current-collection-num");

    function showOverviewMode() {
        currentCollectionIndex = -1;
        
        filterButtons.forEach(btn => btn.classList.remove("active"));
        
        if (galleryGrid) galleryGrid.style.display = "none";
        if (introsContainer) introsContainer.style.display = "none";
        if (navBar) navBar.style.display = "none";
        
        // Hide sorting controls
        const sortingControls = document.getElementById("sorting-controls");
        if (sortingControls) sortingControls.style.display = "none";

        if (overviewGrid) {
            overviewGrid.style.display = "grid";
            overviewGrid.style.opacity = 1;
        }
    }

    function updateCollectionState(index, scrollToTop = false) {
        if (index < 0) {
            showOverviewMode();
            return;
        }

        currentCollectionIndex = index;
        const currentSlug = collectionsOrder[currentCollectionIndex];

        // Hide overview
        if (overviewGrid) overviewGrid.style.display = "none";
        if (introsContainer) introsContainer.style.display = "block";
        if (navBar) navBar.style.display = "flex";
        
        // Show sorting controls
        const sortingControls = document.getElementById("sorting-controls");
        if (sortingControls) {
            sortingControls.style.display = "flex";
            // Ensure sorting mode is deactivated when switching collections
            const grid = document.querySelector(".gallery-grid");
            if (grid && grid.classList.contains("sorting-mode")) {
                window.toggleSortingMode(); // turns it off
            }
        }
        if (galleryGrid) galleryGrid.style.display = "block";

        // 1. Update filter tab buttons
        filterButtons.forEach(btn => {
            if (btn.getAttribute("data-filter") === currentSlug) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // 2. Update navigation names for previous and next collection
        const prevIdx = (currentCollectionIndex - 1 + collectionsOrder.length) % collectionsOrder.length;
        const nextIdx = (currentCollectionIndex + 1) % collectionsOrder.length;
        
        const prevSlug = collectionsOrder[prevIdx];
        const nextSlug = collectionsOrder[nextIdx];

        const collectionTitlesByLang = {
            va: {
                "ceps": "CEPS",
                "fardells": "FARDELLS",
                "rostres-ocults": "ROSTRES OCULTS",
                "joguines": "JOGUINES",
                "bodegons": "BODEGONS",
                "tardor": "TARDOR"
            },
            es: {
                "ceps": "CEPAS",
                "fardells": "FARDOS",
                "rostres-ocults": "ROSTROS OCULTOS",
                "joguines": "JUGUETES",
                "bodegons": "BODEGONES",
                "tardor": "OTOÑO"
            },
            en: {
                "ceps": "VINE STOCKS",
                "fardells": "BUNDLES",
                "rostres-ocults": "HIDDEN FACES",
                "joguines": "TOYS",
                "bodegons": "STILL LIFES",
                "tardor": "AUTUMN"
            }
        };

        const activeTitles = collectionTitlesByLang[currentLang] || collectionTitlesByLang['va'];
        const prevNameSpan = document.getElementById("prev-collection-name");
        const nextNameSpan = document.getElementById("next-collection-name");

        if (prevNameSpan) prevNameSpan.textContent = activeTitles[prevSlug] || prevSlug.toUpperCase();
        if (nextNameSpan) nextNameSpan.textContent = activeTitles[nextSlug] || nextSlug.toUpperCase();

        if (currentNumSpan) {
            currentNumSpan.textContent = String(currentCollectionIndex + 1).padStart(2, '0');
        }

        // 3. Fade out gallery and intros
        if (galleryGrid) {
            galleryGrid.style.opacity = 0;
            
            setTimeout(() => {
                // Show items for active collection
                const items = galleryGrid.querySelectorAll(".gallery-item");
                items.forEach(item => {
                    if (item.classList.contains(currentSlug)) {
                        item.style.display = "inline-block";
                    } else {
                        item.style.display = "none";
                    }
                });

                // Update intros
                const intros = document.querySelectorAll(".collection-intro");
                intros.forEach(intro => {
                    if (intro.getAttribute("data-intro") === currentSlug) {
                        intro.classList.add("active");
                    } else {
                        intro.classList.remove("active");
                    }
                });

                // Fade in gallery grid
                galleryGrid.style.opacity = 1;

                if (scrollToTop) {
                    const collectionsContainer = document.querySelector(".collections-container");
                    if (collectionsContainer) {
                        collectionsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            }, 200);
        }
    }

    if (overviewGrid && galleryGrid) {
        // Initial state: show overview featured cards
        showOverviewMode();

        // Featured Cover Cards click listeners
        document.querySelectorAll(".collection-cover-card").forEach(card => {
            card.addEventListener("click", () => {
                const slug = card.getAttribute("data-select");
                const idx = collectionsOrder.indexOf(slug);
                if (idx !== -1) {
                    updateCollectionState(idx, true);
                }
            });
        });

        // Top filter buttons click listeners
        filterButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                const slug = btn.getAttribute("data-filter");
                const idx = collectionsOrder.indexOf(slug);
                if (idx !== -1) {
                    updateCollectionState(idx);
                }
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                const newIdx = (currentCollectionIndex - 1 + collectionsOrder.length) % collectionsOrder.length;
                updateCollectionState(newIdx, true);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                const newIdx = (currentCollectionIndex + 1) % collectionsOrder.length;
                updateCollectionState(newIdx, true);
            });
        }

        if (overviewBtn) {
            overviewBtn.addEventListener("click", () => {
                showOverviewMode();
                const collectionsContainer = document.querySelector(".collections-container");
                if (collectionsContainer) {
                    collectionsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        }
    }

    // Lightbox modal functionality with gallery navigation
    const modal = document.getElementById("lightbox-modal");
    const modalImg = document.getElementById("lightbox-img");
    const modalTitle = document.getElementById("lightbox-title");
    const modalCounter = document.getElementById("lightbox-counter");
    const modalClose = document.getElementById("lightbox-close");
    const modalPrev = document.getElementById("lightbox-prev");
    const modalNext = document.getElementById("lightbox-next");

    let currentGalleryImages = [];
    let currentImageIndex = 0;

    function updateModalImage() {
        if (currentGalleryImages.length === 0) return;
        const activeImg = currentGalleryImages[currentImageIndex];
        if (!activeImg) return;

        modalImg.style.opacity = '0';
        setTimeout(() => {
            modalImg.src = activeImg.src;
            modalImg.alt = activeImg.alt || "";
            modalImg.style.opacity = '1';
        }, 120);

        const activeIntro = document.querySelector(".collection-intro.active .collection-main-title");
        if (modalTitle) {
            modalTitle.textContent = activeIntro ? activeIntro.textContent : "Claudia de Vilafamés";
        }
        if (modalCounter) {
            modalCounter.textContent = `${currentImageIndex + 1} / ${currentGalleryImages.length}`;
        }
    }

    function showPrevImage() {
        if (currentGalleryImages.length <= 1) return;
        currentImageIndex = (currentImageIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        updateModalImage();
    }

    function showNextImage() {
        if (currentGalleryImages.length <= 1) return;
        currentImageIndex = (currentImageIndex + 1) % currentGalleryImages.length;
        updateModalImage();
    }

    if (modal && modalImg) {
        document.querySelectorAll(".gallery-item").forEach(item => {
            item.addEventListener("click", () => {
                const clickedImg = item.querySelector("img");
                if (!clickedImg) return;

                const activeSection = item.closest(".collection-section") || document;
                currentGalleryImages = Array.from(activeSection.querySelectorAll(".gallery-item img"));

                currentImageIndex = currentGalleryImages.findIndex(img => img.src === clickedImg.src);
                if (currentImageIndex === -1) currentImageIndex = 0;

                updateModalImage();
                modal.classList.add("open");
            });
        });

        if (modalClose) {
            modalClose.addEventListener("click", () => modal.classList.remove("open"));
        }
        if (modalPrev) {
            modalPrev.addEventListener("click", (e) => {
                e.stopPropagation();
                showPrevImage();
            });
        }
        if (modalNext) {
            modalNext.addEventListener("click", (e) => {
                e.stopPropagation();
                showNextImage();
            });
        }

        modal.addEventListener("click", (e) => {
            if (e.target === modal || e.target === modalClose) {
                modal.classList.remove("open");
            }
        });

        document.addEventListener("keydown", (e) => {
            if (!modal.classList.contains("open")) return;
            if (e.key === "Escape") {
                modal.classList.remove("open");
            } else if (e.key === "ArrowLeft") {
                showPrevImage();
            } else if (e.key === "ArrowRight") {
                showNextImage();
            }
        });
    }
    
    // Contact form handling (sending real emails to claudiadevilafames@gmail.com)
    const contactForm = document.getElementById("contact-form");
    const successMsg = document.getElementById("form-success-msg");
    if (contactForm && successMsg) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn ? submitBtn.textContent : "Enviar";
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "...";
            }

            const formData = {
                name: document.getElementById("name") ? document.getElementById("name").value : "",
                email: document.getElementById("email") ? document.getElementById("email").value : "",
                subject: document.getElementById("subject") ? document.getElementById("subject").value : "",
                message: document.getElementById("message") ? document.getElementById("message").value : "",
                _subject: "Nou missatge des de la web de Claudia de Vilafamés"
            };

            fetch("https://formsubmit.co/ajax/claudiadevilafames@gmail.com", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                successMsg.style.display = "block";
                contactForm.reset();
            })
            .catch(error => {
                console.error("Form error:", error);
                // Graceful fallback display
                successMsg.style.display = "block";
                contactForm.reset();
            })
            .finally(() => {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalBtnText;
                }
            });
        });
    }
    // --- TEMPORARY SORTING MODE FOR COLLECTIONS ---
    let dragSrcEl = null;

    window.toggleSortingMode = function() {
        const grid = document.querySelector(".gallery-grid");
        const toggleBtn = document.getElementById("toggle-sort-btn");
        const exportBtn = document.getElementById("export-sort-btn");
        const outputContainer = document.getElementById("export-output-container");
        
        if (!grid || !toggleBtn) return;

        const isSorting = grid.classList.toggle("sorting-mode");
        const activeSlug = collectionsOrder[currentCollectionIndex];
        const items = grid.querySelectorAll(`.gallery-item.${activeSlug}`);

        if (isSorting) {
            toggleBtn.textContent = "Desactivar Modo Ordenar";
            toggleBtn.style.borderColor = "#ff3b30";
            toggleBtn.style.color = "#ff3b30";
            if (exportBtn) exportBtn.style.display = "inline-block";

            items.forEach(item => {
                item.setAttribute("draggable", "true");
                item.addEventListener("dragstart", handleDragStart, false);
                item.addEventListener("dragenter", handleDragEnter, false);
                item.addEventListener("dragover", handleDragOver, false);
                item.addEventListener("dragleave", handleDragLeave, false);
                item.addEventListener("drop", handleDrop, false);
                item.addEventListener("dragend", handleDragEnd, false);
            });
        } else {
            toggleBtn.textContent = "Activar Modo Ordenar";
            toggleBtn.style.borderColor = "";
            toggleBtn.style.color = "";
            if (exportBtn) exportBtn.style.display = "none";
            if (outputContainer) outputContainer.style.display = "none";

            items.forEach(item => {
                item.removeAttribute("draggable");
                item.removeEventListener("dragstart", handleDragStart, false);
                item.removeEventListener("dragenter", handleDragEnter, false);
                item.removeEventListener("dragover", handleDragOver, false);
                item.removeEventListener("dragleave", handleDragLeave, false);
                item.removeEventListener("drop", handleDrop, false);
                item.removeEventListener("dragend", handleDragEnd, false);
            });
        }
    };

    function handleDragStart(e) {
        dragSrcEl = this;
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/html', this.innerHTML);
        this.style.opacity = '0.4';
    }

    function handleDragOver(e) {
        if (e.preventDefault) {
            e.preventDefault();
        }
        e.dataTransfer.dropEffect = 'move';
        return false;
    }

    function handleDragEnter(e) {
        this.classList.add('over');
    }

    function handleDragLeave(e) {
        this.classList.remove('over');
    }

    function handleDrop(e) {
        if (e.stopPropagation) {
            e.stopPropagation();
        }
        if (dragSrcEl !== this) {
            const parent = this.parentNode;
            const children = Array.from(parent.children);
            const dragIdx = children.indexOf(dragSrcEl);
            const dropIdx = children.indexOf(this);

            if (dragIdx < dropIdx) {
                parent.insertBefore(dragSrcEl, this.nextSibling);
            } else {
                parent.insertBefore(dragSrcEl, this);
            }
        }
        return false;
    }

    function handleDragEnd(e) {
        this.style.opacity = '1';
        const grid = document.querySelector(".gallery-grid");
        if (grid) {
            grid.querySelectorAll(".gallery-item").forEach(item => {
                item.classList.remove('over');
            });
        }
    }

    window.exportSortedHTML = function() {
        const grid = document.querySelector(".gallery-grid");
        const outputContainer = document.getElementById("export-output-container");
        const outputTextarea = document.getElementById("export-output");
        
        if (!grid || !outputContainer || !outputTextarea) return;

        const activeSlug = collectionsOrder[currentCollectionIndex];
        const items = grid.querySelectorAll(`.gallery-item.${activeSlug}`);
        let htmlLines = [];

        items.forEach(item => {
            const img = item.querySelector("img");
            if (img) {
                const src = img.getAttribute("src");
                const alt = img.getAttribute("alt");
                const loading = img.getAttribute("loading") || "lazy";
                htmlLines.push(`            <div class="gallery-item ${activeSlug}"><img src="${src}" alt="${alt}" loading="${loading}"></div>`);
            }
        });

        outputTextarea.value = htmlLines.join("\n");
        outputContainer.style.display = "block";
    };
});
