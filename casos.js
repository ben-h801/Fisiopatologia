// =========================================================================
// BANCO DE CASOS EVOLUTIVOS EN 3 ETAPAS — FISIOPATOLOGÍA BIOQ276
// Para agregar un caso nuevo, busca la unidad (ej. "cardio: [...]") y añade
// un objeto { titulo, vinetaInicial, etapas: [{ fase, evolucion?, pregunta,
// opciones, respuesta, explicacion }] }. Recuerda añadir su botón en index.html
// con data-indice="2", etc.
// =========================================================================
window.bancoCasos = {
    // ==========================================
    // UNIDAD 1: BASES E INFLAMACIÓN
    // ==========================================
    bases: [
        {
            titulo: "Caso 1: Celulitis en extremidad inferior con deterioro rápido",
            vinetaInicial: "Hombre de 61 años consulta por una lesión infectada en la pierna derecha iniciada hace 48 horas. Al examen presenta placa eritematosa caliente, edematosa y muy dolorosa. Al puncionar un pequeño foco fluctuante se obtiene líquido turbio con proteínas de $4.8\\text{ g/dL}$ y abundantes polimorfonucleares.",
            etapas: [
                {
                    fase: "Evaluación inicial",
                    pregunta: "¿Qué combinación de mediadores explica simultáneamente el exudado rico en proteínas y el dolor intenso en esta fase?",
                    opciones: [
                        "Histamina y bradicinina inducen retracción endotelial en vénulas poscapilares (fuga proteica), mientras $PGE_2$ sensibiliza los nociceptores locales al estímulo de la bradicinina.",
                        "La histamina dilata las arteriolas elevando la presión hidrostática capilar (exudado por filtración), mientras $LTB_4$ activa directamente las fibras nociceptivas C tras atraer neutrófilos.",
                        "La bradicinina aumenta la permeabilidad arterial degradando la membrana basal endotelial, mientras la $PGI_2$ y la histamina bloquean la inhibición sináptica local del dolor.",
                        "El factor $C5a$ y el tromboxano $A_2$ abren brechas interendoteliales venulares permitiendo fuga de fibrinógeno, mientras $IL\\text{-}1\\beta$ despolariza los nociceptores sin mediación de prostaglandinas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la inflamación aguda, histamina y bradicinina retraen el endotelio venular formando brechas que dejan escapar albúmina y fibrinógeno (exudado); la $PGE_2$ por sí sola produce poco dolor directo, pero disminuye drásticamente el umbral de los nociceptores frente a la bradicinina.",
                        descarte: "El aumento aislado de presión hidrostática con endotelio sano produce un trasudado pobre en proteínas, no un exudado de $4.8\\text{ g/dL}$; por su parte, el tromboxano $A_2$ es vasoconstrictor y proagregante, y $LTB_4$ es principalmente quimiotáctico.",
                        perla: "La diferencia estructural entre trasudado y exudado radica en la pérdida de integridad de la barrera endotelial en las vénulas poscapilares."
                    }
                },
                {
                    fase: "Evolución a las 18 horas",
                    evolucion: "A las 18 horas evoluciona con fiebre de $39.4^\\circ\\text{C}$, frecuencia respiratoria de $26\\text{ rpm}$, PA de $84/48\\text{ mmHg}$, extremidades inicialmente tibias y lactato plasmático de $4.2\\text{ mmol/L}$.",
                    pregunta: "¿Qué mecanismo celular explica la caída de la resistencia vascular sistémica y la hiperlactatemia en esta descompensación?",
                    opciones: [
                        "La activación sistémica de $TLR$ y $NF\\text{-}\\kappa B$ eleva $TNF\\text{-}\\alpha$ e $IL\\text{-}1$, induciendo $iNOS$ vascular (exceso de $NO$ con vasoplejía) y combinando hipoperfusión con disfunción mitocondrial.",
                        "La liberación masiva de histamina y $LTB_4$ desencadena vasoconstricción arteriolar periférica refleja que cierra la microcirculación, elevando el lactato por hipoxia isquémica pura con congestión cutánea.",
                        "La activación del complemento ($C3a/C5a$) inhibe la enzima $eNOS$ endotelial y desvía el gasto cardíaco hacia la piel, provocando caída de la precarga venosa y acumulación de lactato por menor aclaramiento renal.",
                        "El aumento de $IL\\text{-}6$ y cortisol acelera la glucólisis aeróbica en neutrófilos y hepatocitos hasta saturar la piruvato deshidrogenasa, generando vasodilatación secundaria a la acidosis sin participación de $NO$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la sepsis, PAMPs y DAMPs activan $TLR/NF\\text{-}\\kappa B$ → tormenta de $TNF\\text{-}\\alpha$ e $IL\\text{-}1$ → sobreexpresión de óxido nítrico sintasa inducible ($iNOS$) → vasodilatación profunda (extremidades inicialmente tibias, shock distributivo) + fuga capilar → hipoperfusión e hipoxia citopática mitocondrial → lactato alto.",
                        descarte: "No se trata de inhibición de $eNOS$ ni de vasoconstricción arteriolar primaria (eso daría shock frío con $RVP$ alta); la vasoplejía séptica depende de la sobreproducción patológica de $NO$ por $iNOS$.",
                        perla: "En la sepsis coexiste hipoperfusión tisular con hipoxia citopática: incluso cuando llega oxígeno, el exceso de $NO$ y ROS inhibe complejos de la cadena respiratoria mitocondrial."
                    }
                },
                {
                    fase: "Evolución al séptimo día",
                    evolucion: "Tras drenaje quirúrgico y antibióticos adecuados, el paciente estabiliza su presión arterial y al séptimo día el eritema y el edema ceden progresivamente sin dejar abscesos residuales.",
                    pregunta: "¿Qué proceso biológico debe ocurrir para apagar la respuesta inflamatoria y restaurar la arquitectura del tejido?",
                    opciones: [
                        "Cambio lipídico hacia lipoxinas y resolvinas que frenan el reclutamiento neutrofílico, apoptosis con eferocitosis por macrófagos y giro hacia perfil M2 ($IL\\text{-}10$, $TGF\\text{-}\\beta$).",
                        "Ejecución de piroptosis controlada en los neutrófilos para liberar enzimas que degradan las citocinas remanentes, mientras linfocitos Th1 secretan $IFN\\text{-}\\gamma$ para sellar las uniones estrechas endoteliales.",
                        "Apagado pasivo por decaimiento de la vida media de histamina y $TNF\\text{-}\\alpha$ una vez eliminadas las bacterias, permitiendo que los neutrófilos viables retornen por vía linfática a la circulación sistémica.",
                        "Mantenimiento de macrófagos en fenotipo M1 moderado que degradan la matriz provisional mediante metaloproteinasas, mientras los mastocitos liberan $PGE_2$ para frenar la proliferación fibroblástica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La resolución inflamatoria es un programa activo: los leucocitos cambian de leucotrienos proinflamatorios a lipoxinas/resolvinas, los neutrófilos mueren limpiamente por apoptosis y son fagocitados por macrófagos (eferocitosis), lo que reprograma al macrófago hacia perfil reparativo M2 ($IL\\text{-}10$, $TGF\\text{-}\\beta$).",
                        descarte: "La piroptosis es una muerte proinflamatoria lítica (liberaría contenido intracelular y elastasas dañando el tejido), y el perfil M1/Th1 ($IFN\\text{-}\\gamma$) sostiene la inflamación en lugar de resolverla.",
                        perla: "Los neutrófilos tienen vida media corta en tejidos y mueren por apoptosis in situ; si mueren por necrosis masiva se forma pus y absceso."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Tos productiva crónica, sudoración nocturna y biopsia pulmonar",
            vinetaInicial: "Paciente de 34 años consulta por tos productiva de 3 meses, sudoración nocturna, baja de peso y febrícula vespertina. Una biopsia pulmonar muestra necrosis central rodeada por células grandes de citoplasma rosado (epitelioides), células gigantes multinucleadas y un collar externo de linfocitos.",
            etapas: [
                {
                    fase: "Hallazgo histopatológico inicial",
                    pregunta: "¿Por qué el sistema inmune organizó esta estructura tisular en lugar de resolver el cuadro mediante una respuesta neutrofílica aguda?",
                    opciones: [
                        "El agente agresor resiste la degradación fagolisosomal en los macrófagos, induciendo una respuesta celular adaptativa mediada por linfocitos T $CD4^+$ Th1 que contiene el foco de forma circunscrita.",
                        "La persistencia del estímulo agota el depósito medular de neutrófilos tras la primera semana, obligando a la inmunidad innata a sustituirlos por monocitos que se fusionan espontáneamente por estímulo de $C5a$.",
                        "La exposición prolongada a antígenos microbianos activa linfocitos T $CD4^+$ Th2 y células plasmáticas, cuyos complejos inmunes $IgG$ precipitan alrededor del foco necrótico atrayendo macrófagos epitelioides.",
                        "Las proteasas neutrofílicas iniciales destruyen el parénquima causando necrosis licuefactiva, la cual induce a los neumocitos tipo II sobrevivientes a diferenciarse en células gigantes multinucleadas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Cuando un patógeno intracelular (como Mycobacterium tuberculosis) o un cuerpo extraño resiste la digestión macrofágica, la inmunidad adaptativa celular (linfocitos T $CD4^+$ Th1) organiza un granuloma para aislar y contener el foco.",
                        descarte: "Las células gigantes multinucleadas derivan de la fusión de macrófagos activados (no de neumocitos tipo II ni de simple estímulo por $C5a$), y los granulomas inmunitarios dependen de respuesta celular Th1, no de complejos inmunes $IgG$ ni Th2.",
                        perla: "En tuberculosis la necrosis central es de tipo caseoso (aspecto blanquecino friable), a diferencia de la necrosis licuefactiva típica de los abscesos bacterianos piógenos."
                    }
                },
                {
                    fase: "Interacción celular en el foco",
                    evolucion: "El estudio inmunohistoquímico evidencia una intensa señalización bidireccional entre las células presentadoras de antígeno del centro y los linfocitos colaboradores del anillo periférico.",
                    pregunta: "¿Qué eje de citocinas sostiene el circuito de retroalimentación positiva entre ambas poblaciones celulares en esta lesión?",
                    opciones: [
                        "Los macrófagos secretan $IL\\text{-}12$ para diferenciar linfocitos $CD4^+$ a perfil Th1, y estos liberan $IFN\\text{-}\\gamma$ y $TNF\\text{-}\\alpha$ que potencian la actividad microbicida M1 y la transformación epitelioide.",
                        "Los macrófagos secretan $IL\\text{-}10$ y $TGF\\text{-}\\beta$ para reclutar linfocitos T reguladores al anillo periférico, los cuales liberan $IL\\text{-}2$ para inducir la fusión en células gigantes multinucleadas.",
                        "Los linfocitos T $CD8^+$ secretan $IL\\text{-}12$ para inducir apoptosis de los macrófagos infectados, mientras los macrófagos vecinos liberan $IL\\text{-}4$ e $IL\\text{-}13$ para estimular la actividad de $iNOS$.",
                        "Los macrófagos alveolares secretan $IL\\text{-}6$ e $IL\\text{-}23$ polarizando linfocitos hacia perfil Th17, y estos secretan $IL\\text{-}17$ que induce directamente la fusión macrofágica sin participación de $IFN\\text{-}\\gamma$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Macrófago presenta antígeno + secreta $IL\\text{-}12$ → diferenciación a linfocito Th1 → secreción de $IFN\\text{-}\\gamma$ (principal activador clásico M1: ↑$iNOS$, ↑ROS) y $TNF\\text{-}\\alpha$ (mantenimiento estructural del granuloma).",
                        descarte: "$IL\\text{-}4$ e $IL\\text{-}13$ polarizan macrófagos hacia perfil alternativo M2 (reparación/alergia, no activación clásica con $iNOS$), mientras $IL\\text{-}10$/$TGF\\text{-}\\beta$ son citocinas inmunosupresoras que frenan la respuesta Th1.",
                        perla: "Por el rol clave de $TNF\\text{-}\\alpha$ en mantener cohesivo el granuloma, las terapias biológicas anti-$TNF\\text{-}\\alpha$ pueden desarmar granulomas latentes y reactivar tuberculosis."
                    }
                },
                {
                    fase: "Control tomográfico a los 6 meses",
                    evolucion: "Tras meses de inflamación crónica activa, la tomografía de tórax muestra bandas densas de retracción parenquimatosa con pérdida permanente de distensibilidad del lóbulo comprometido.",
                    pregunta: "¿Qué mecanismo de remodelación tisular explica esta rigidez pulmonar irreversible?",
                    opciones: [
                        "La pérdida del andamiaje de la matriz extracelular impide la regeneración intacta, y macrófagos M2 secretan $TGF\\text{-}\\beta$ y $PDGF$ activando miofibroblastos y depósito de colágeno.",
                        "La activación sostenida de macrófagos M1 mantiene elevada la secreción de metaloproteinasas ($MMP\\text{-}2/9$) que degradan la elastina alveolar, reemplazándola por fibrina polimerizada sin síntesis de colágeno.",
                        "La obstrucción de vasos linfáticos peribronquiales por el infiltrado linfocitario provoca un edema intersticial rico en albúmina que se organiza y endurece de forma irreversible sin intervención fibroblástica.",
                        "La hipoxia crónica alrededor del foco necrótico induce metaplasia cartilaginosa de los neumocitos tipo I mediada por $VEGF$, reduciendo la distensibilidad pulmonar sin alterar el depósito de colágeno."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la inflamación crónica coexisten injuria activa y reparación: destruido el andamiaje de la membrana basal y la matriz, el tejido repara por cicatrización (fibrosis), donde $TGF\\text{-}\\beta$ y $PDGF$ reclutan fibroblastos/miofibroblastos que depositan colágeno tipo I.",
                        descarte: "La fibrina y el edema intersticial son fenómenos agudos o subagudos potencialmente reabsorbibles, y el $VEGF$ promueve angiogénesis, no metaplasia cartilaginosa de neumocitos.",
                        perla: "$TGF\\text{-}\\beta$ es la citocina profibrótica central: simultáneamente estimula la síntesis de colágeno e inhibe las metaloproteinasas que lo degradan."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Oclusión arterial aguda y revascularización de extremidad",
            vinetaInicial: "Hombre de 63 años con fibrilación auricular ingresa por dolor intenso, palidez y frialdad súbita en la pierna izquierda debido a una embolia femoral. A las 3 horas se logra extraer el trombo restaurando bruscamente el flujo arterial; sin embargo, durante las horas siguientes la extremidad desarrolla edema tenso, elevación marcada de creatina cinasa ($CK$) y deterioro funcional muscular.",
            etapas: [
                {
                    fase: "Fase previa a la extracción del trombo",
                    pregunta: "Durante los primeros 30 minutos de isquemia (aún reversible), ¿qué secuencia bioquímica explica la hinchazón celular y el descenso del pH intracelular en el miocito?",
                    opciones: [
                        "La caída de fosforilación oxidativa reduce el ATP e inactiva la $Na^+/K^+$-ATPasa (acumulando $Na^+$ y agua), mientras la glucólisis anaeróbica agota glucógeno y acumula lactato.",
                        "La hipoxia abre el poro $mPTP$ liberando calcio al citosol, lo que sobreactiva la $Na^+/K^+$-ATPasa para expulsar potasio e ingresar hidrogeniones ácidos.",
                        "La falta de oxígeno acelera el ciclo de Krebs por exceso de $NADH$ mitocondrial, elevando el $CO_2$ intracelular y rompiendo los lisosomas de forma reversible.",
                        "La interrupción del flujo impide el ingreso de glucosa al sarcoplasma, deteniendo la glucólisis anaeróbica y forzando la degradación proteica lisosomal que alcaliniza transitoriamente el citosol."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Sin $O_2$ se detiene la fosforilación oxidativa → ↓ATP → (1) falla la bomba $Na^+/K^+$-ATPasa → entra $Na^+$ y agua por ósmosis (edema celular reversible); (2) la célula activa glucólisis anaeróbica para compensar ATP → agota glucógeno y acumula ácido láctico (↓pH, condensación de cromatina).",
                        descarte: "La apertura sostenida del poro $mPTP$ y la ruptura lisosomal marcan la transición hacia la muerte irreversible (necrosis), no la lesión reversible inicial; además, la falta de $O_2$ detiene el ciclo de Krebs y potencia la glucólisis anaeróbica.",
                        perla: "El desprendimiento de ribosomas del retículo endoplásmico rugoso y la formación de ampollas en la membrana plasmática también son hallazgos propios de la fase reversible."
                    }
                },
                {
                    fase: "Descompensación tras restablecer el flujo",
                    evolucion: "Al restablecerse el flujo sanguíneo, la biopsia experimental del tejido reperfundido muestra peroxidación extensa de fosfolípidos (aumento de malondialdehído), depleción severa de glutatión reducido ($GSH$) y mayor daño necrótico que el observado justo antes de abrir la arteria.",
                    pregunta: "¿Por qué la reintroducción brusca de oxígeno agravó paradójicamente el daño celular en el músculo reperfundido?",
                    opciones: [
                        "Las mitocondrias dañadas reducen incompletamente el $O_2$ generando $O_2^{\\bullet -}$, $H_2O_2$ y $\\bullet OH$ vía Fenton, que agotan el $GSH$ y peroxidan los fosfolípidos.",
                        "El retorno de sangre oxigenada reanuda súbitamente la $Na^+/K^+$-ATPasa en exceso, expulsando demasiado sodio al intersticio y provocando contracción osmótica letal con rotura del sarcolema.",
                        "El oxígeno molecular inhibe directamente la superóxido dismutasa ($SOD$) y la catalasa endoteliales, acumulando glutatión reducido ($GSH$) tóxico que desnaturaliza las proteínas contráctiles.",
                        "La reperfusión arrastra lactato capilar provocando alcalosis intracelular aguda, lo que inactiva fosfolipasas dependientes de $Ca^{2+}$ y fragmenta el ADN."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Injuria por isquemia-reperfusión: el $O_2$ reingresa a una cadena de transporte electrónico ya alterada (y a xantina oxidasa y neutrófilos reclutados) → descarga masiva de $O_2^{\\bullet -}$ y $H_2O_2$ → en presencia de $Fe^{2+}$ (reacción de Fenton) se forma el radical hidroxilo ($\\bullet OH$), que propaga peroxidación lipídica y consume rápidamente las reservas antioxidantes de $GSH$.",
                        descarte: "El glutatión reducido ($GSH$) es un antioxidante protector que disminuye al oxidarse a $GSSG$ (no se acumula como toxina), y la sobrecarga de calcio activa —no inactiva— las fosfolipasas y proteasas citosólicas.",
                        perla: "El daño por reperfusión explica por qué en infartos o embolias parte del tejido viable en el borde isquémico muere tras recuperar el flujo; además de ROS, contribuyen la sobrecarga de $Ca^{2+}$ y el reclutamiento de neutrófilos."
                    }
                },
                {
                    fase: "Destino celular en la zona afectada",
                    evolucion: "Al examinar el tejido muscular a las 24 horas se distinguen dos zonas: en el centro isquémico hay lisis celular masiva con intenso infiltrado neutrofílico (elevación de $CK$ sérica), mientras en el margen periférico varias células presentan encogimiento nuclear sin ruptura de membrana ni inflamación vecina.",
                    pregunta: "¿Qué evento mitocondrial diferencia la muerte lítica proinflamatoria del centro frente a la muerte limpia observada en la periferia?",
                    opciones: [
                        "En el centro se abre el poro $mPTP$ colapsando $\\Delta\\Psi_m$ y el ATP (necrosis con lisis y fuga de $CK$), mientras en la periferia $Bax/Bak$ liberan citocromo c con ATP suficiente para activar caspasas.",
                        "En el centro la vía intrínseca por citocromo c y caspasa-9 causa estallido osmótico por exceso de ATP, mientras en la periferia el colapso de $\\Delta\\Psi_m$ detiene caspasas.",
                        "En el centro $Bcl\\text{-}2$ rompe la membrana mitocondrial externa liberando $CK$ al plasma, mientras en la periferia la falta total de ATP impide la lisis y preserva el sarcolema.",
                        "En ambas zonas ocurre apertura irreversible de $mPTP$ con agotamiento total de ATP, diferenciándose en que las células periféricas carecen de receptores $Fas$ capaces de reclutar neutrófilos circulantes."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La mitocondria decide el destino celular según la severidad del insulto y el ATP remanente: si se abre el $mPTP$ y colapsan $\\Delta\\Psi_m$ y ATP, la célula muere por necrosis (hinchazón, ruptura de membrana, fuga de $CK$ e inflamación). Si persiste ATP suficiente, la permeabilización mediada por $Bax/Bak$ libera citocromo c → apoptosoma/caspasa-9 → caspasa-3 → apoptosis sin ruptura de membrana ni inflamación.",
                        descarte: "La apoptosis es un proceso activo dependiente de ATP (sin ATP la célula deriva a necrosis), y $Bcl\\text{-}2$ es una proteína antiapoptótica que estabiliza —no rompe— la membrana mitocondrial externa.",
                        perla: "Las células apoptóticas exponen fosfatidilserina en la cara externa de su membrana intacta como señal para ser fagocitadas rápidamente sin liberar DAMPs al intersticio."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Dolor articular agudo recurrente y síndrome metabólico",
            vinetaInicial: "Hombre de 51 años con obesidad visceral (perímetro abdominal de $116\\text{ cm}$), glicemia de ayuno de $118\\text{ mg/dL}$ e hiperuricemia consulta por dolor intenso, eritema y aumento de volumen súbito en la primera articulación metatarsofalángica derecha. El líquido sinovial es estéril, con abundantes neutrófilos y cristales intracelulares en forma de aguja con birrefringencia negativa.",
            etapas: [
                {
                    fase: "Mecanismo de la inflamación articular estéril",
                    pregunta: "Pese a que el cultivo bacteriano es negativo, ¿cómo integran los macrófagos sinoviales la presencia de cristales de urato para liberar $IL\\text{-}1\\beta$ activa?",
                    opciones: [
                        "Requieren doble señal: DAMPs activan $TLR/NF\\text{-}\\kappa B$ transcribiendo $pro\\text{-}IL\\text{-}1\\beta$, y la fagocitosis de cristales daña lisosomas (eflujo de $K^+$ y ROS) ensamblando el inflamasoma $NLRP3$ que activa caspasa-1.",
                        "La unión directa de los cristales a receptores $TLR4$ activa inmediatamente la caspasa-1 preformada en la membrana plasmática, secretando $IL\\text{-}1\\beta$ madura sin necesidad de transcripción nuclear ni ensamblaje citosólico.",
                        "Los cristales de urato se unen a anticuerpos $IgE$ residentes en los mastocitos sinoviales, liberando histamina y activando la caspasa-3 para cortar $pro\\text{-}IL\\text{-}1\\beta$ y generar apoptosis silenciosa de macrófagos.",
                        "Los neutrófilos detectan los cristales mediante integrinas $\\beta_2$ y activan el receptor $IFN\\text{-}\\gamma$, induciendo la secreción directa de $IL\\text{-}1\\beta$ activa tras retener potasio intracelular y estabilizar los lisosomas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Activación del inflamasoma $NLRP3$ en dos pasos: Señal 1 (cebado): DAMPs/ácidos grasos activan $TLR \\to NF\\text{-}\\kappa B$, sintetizando $NLRP3$ y $pro\\text{-}IL\\text{-}1\\beta$ inactiva; Señal 2 (activación): los cristales rompen lisosomas, inducen eflujo de $K^+$ y ROS mitocondriales → ensamblaje de $NLRP3$ → caspasa-1 corta $pro\\text{-}IL\\text{-}1\\beta$ en $IL\\text{-}1\\beta$ activa (y gasdermina D → piroptosis).",
                        descarte: "La señal de $TLR$ por sí sola produce $pro\\text{-}IL\\text{-}1\\beta$ inactiva (necesita caspasa-1 para madurar), la caspasa-3 ejecuta apoptosis silenciosa (no madura $IL\\text{-}1\\beta$), y el gatillante iónico de $NLRP3$ es la salida (eflujo) de $K^+$, no su retención.",
                        perla: "El mismo mecanismo del inflamasoma $NLRP3$ explica la inflamación crónica estéril gatillada por cristales de colesterol en placas ateroscleróticas y por sílice o asbesto en pulmón."
                    }
                },
                {
                    fase: "Contexto metabólico sistémico",
                    evolucion: "Meses después, fuera de la crisis articular, el paciente persiste con proteína C reactiva ultrasensible elevada, insulinemia alta y adiponectina plasmática disminuida. Una biopsia de tejido adiposo visceral en estudios de esta condición muestra adipocitos hipertrofiados rodeados por coronas de macrófagos.",
                    pregunta: "¿Cómo se conectan la hipertrofia adipocitaria y la respuesta inmune local con la resistencia a la insulina observada en este paciente?",
                    opciones: [
                        "La hipoxia y muerte adipocitaria cambian macrófagos M2 a M1 ($\\uparrow TNF\\text{-}\\alpha/IL\\text{-}6$, $\\downarrow$adiponectina), activando $JNK/IKK\\beta$ que fosforilan en serina a $IRS\\text{-}1$.",
                        "La expansión adiposa polariza los macrófagos residentes hacia fenotipo M2 productor de $IL\\text{-}10$ y adiponectina en exceso, lo que degrada los receptores de insulina en el hepatocito e impide la translocación de $GLUT4$.",
                        "Los ácidos grasos saturados libres bloquean los receptores $TLR4$ del adipocito apagando la vía $NF\\text{-}\\kappa B$, lo que reduce la fosforilación en serina de $IRS\\text{-}1$ e hiperactiva la captación muscular de glucosa.",
                        "Los linfocitos $T_{reg}$ proliferan en la grasa visceral secretando $TNF\\text{-}\\alpha$ e induciendo fosforilación en tirosina de $IRS\\text{-}1$ que desacopla la vía $PI3K/AKT$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Metainflamación: hipertrofia adipocitaria → hipoxia local, estrés de retículo y ácidos grasos libres (DAMPs) → pérdida de $T_{reg}$ y giro de macrófagos M2 a M1 → ↑$TNF\\text{-}\\alpha$/$IL\\text{-}6$ y ↓adiponectina → activación de $JNK$ e $IKK\\beta$ → fosforilación inhibitoria en serina de $IRS\\text{-}1$ → falla de $PI3K/AKT$ y menor translocación de $GLUT4$.",
                        descarte: "La fosforilación fisiológica activadora de $IRS\\text{-}1$ ocurre en residuos de tirosina (la fosforilación en serina es la que bloquea la señal); además, $T_{reg}$, M2 y adiponectina protegen la sensibilidad a la insulina y disminuyen en la obesidad visceral.",
                        perla: "En la metainflamación no hay signos cardinales clásicos (rubor, calor), sino una inflamación crónica de bajo grado sostenida por insultos metabólicos."
                    }
                },
                {
                    fase: "Bioenergética del infiltrado inflamatorio crónico",
                    evolucion: "El análisis inmunometabólico de los macrófagos infiltrantes activados (fenotipo M1) revela una elevada captación de glucosa con producción de lactato incluso en presencia de oxígeno, junto con acumulación intracelular de succinato y citrato.",
                    pregunta: "¿Qué consecuencia funcional directa tiene esta reprogramación mitocondrial sobre la persistencia de la inflamación crónica?",
                    opciones: [
                        "El ciclo de Krebs interrumpido acumula succinato que estabiliza $HIF\\text{-}1\\alpha$ (induciendo $IL\\text{-}1\\beta$) y citrato usado para sintetizar prostaglandinas, $NO$ y ROS.",
                        "El predominio de glucólisis aeróbica agota el $NADPH$ citosólico impidiendo el ensamblaje de $NADPH$ oxidasa y $iNOS$, lo que obliga al macrófago M1 a convertirse rápidamente en fenotipo reparativo M2.",
                        "La acumulación de succinato acelera la fosforilación oxidativa y la $\\beta$-oxidación de ácidos grasos, suprimiendo los ROS mitocondriales y promoviendo la secreción antiinflamatoria de $IL\\text{-}10$ y $TGF\\text{-}\\beta$.",
                        "El bloqueo del ciclo de Krebs degrada al factor $HIF\\text{-}1\\alpha$ en el proteasoma, redirigiendo toda la glucosa captada hacia el almacenamiento de glucógeno sin afectar la producción de citocinas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Inmunometabolismo M1: glucólisis aeróbica rápida + cortes específicos en el ciclo de Krebs → (1) el succinato inhibe prolil-hidroxilasas y estabiliza $HIF\\text{-}1\\alpha$ → ↑$IL\\text{-}1\\beta$ y más enzimas glucolíticas; (2) el citrato se desvía a síntesis de ácidos grasos, prostaglandinas, $NO$ y ROS, perpetuando el estado proinflamatorio.",
                        descarte: "La dependencia de fosforilación oxidativa intacta y $\\beta$-oxidación de ácidos grasos con secreción de $IL\\text{-}10$/$TGF\\text{-}\\beta$ es propia del macrófago reparativo M2, no del macrófago proinflamatorio M1.",
                        perla: "La vía de las pentosas fosfato también se acelera en el macrófago M1 para proveer $NADPH$ indispensable para la $NADPH$ oxidasa y la $iNOS$."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Abscesos profundos recurrentes en la infancia",
            vinetaInicial: "Niño de 5 años con historia de abscesos cutáneos y hepáticos recurrentes por Staphylococcus aureus y una neumonía por Aspergillus. Al drenar el absceso actual se obtiene pus denso con abundantes neutrófilos viables. Una citometría de flujo con dihidrorrodamina (DHR) tras estimulación muestra ausencia casi total de estallido oxidativo.",
            etapas: [
                {
                    fase: "Interpretación del defecto inmune innato",
                    pregunta: "¿Por qué el paciente forma pus abundante y sufre infecciones graves por bacterias catalasa-positivas (S. aureus), pero suele controlar bien bacterias catalasa-negativas (como Streptococcus)?",
                    opciones: [
                        "Carece de $NADPH$ oxidasa (migra bien pero no genera $H_2O_2$ propio): la $MPO$ aprovecha el $H_2O_2$ producido por bacterias catalasa-negativas, mientras las catalasa-positivas lo degradan y sobreviven.",
                        "Presenta déficit de integrinas $\\beta_2$ ($CD18$) que frena el rodamiento y diapédesis al tejido, reteniendo neutrófilos en sangre mientras las bacterias degradan $C3b$.",
                        "Presenta deficiencia congénita de mieloperoxidasa ($MPO$) con $NADPH$ oxidasa hiperactiva, lo que acumula superóxido letal para estreptococos pero permite que la catalasa de S. aureus convierta $O_2^{\\bullet -}$ directamente en agua.",
                        "Sus neutrófilos fallan en la opsonización por falta de receptores $Fc\\gamma$ y $CR1$, impidiendo fagocitar gérmenes catalasa-positivos mientras los demás se lisan por complemento."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la enfermedad granulomatosa crónica falta $NADPH$ oxidasa funcional: los neutrófilos ruedan, se adhieren, migran y fagocitan normalmente (por eso sí hay pus), pero fallan en el estallido respiratorio ($O_2 \\to O_2^{\\bullet -} \\to H_2O_2$). Las bacterias catalasa-negativas producen su propio $H_2O_2$ que la $MPO$ del neutrófilo usa para fabricar $HOCl$ bactericida; las catalasa-positivas destruyen ese $H_2O_2$ y sobreviven dentro del fagocito.",
                        descarte: "En la deficiencia de adhesión leucocitaria (integrinas $\\beta_2$/$CD18$) hay neutrofilia extrema en sangre con ausencia de pus en los tejidos (no abscesos purulentos); y la catalasa degrada $H_2O_2$, no $O_2^{\\bullet -}$.",
                        perla: "La prueba de DHR mide por fluorescencia la oxidación dependiente de ROS dentro del neutrófilo y constituye el estándar diagnóstico de la falla del estallido respiratorio."
                    }
                },
                {
                    fase: "Complicación inflamatoria meses después",
                    evolucion: "Seis meses más tarde, sin infección activa detectable en cultivos, desarrolla obstrucción del tracto de salida gástrico. La biopsia endoscópica muestra granulomas no caseificantes densos compuestos por macrófagos activados y linfocitos T $CD4^+$.",
                    pregunta: "¿Qué desregulación del sistema inmune explica que un defecto en la muerte oxidativa produzca lesiones inflamatorias crónicas estériles?",
                    opciones: [
                        "La falla en degradar restos antigénicos y la pérdida de freno regulador por ROS sostienen hiperactivación de $NF\\text{-}\\kappa B$ y del inflamasoma, presentando antígenos en $MHC\\text{-}II$ a linfocitos $CD4^+$ Th1.",
                        "La ausencia de $NADPH$ oxidasa impide la selección negativa en el timo, liberando linfocitos T $CD8^+$ autorreactivos que lisan las células parietales gástricas y forman granulomas ricos en eosinófilos.",
                        "El exceso compensatorio de anticuerpos $IgE$ e $IgM$ forma inmunocomplejos circulantes que obstruyen las arteriolas submucosas gástricas, desencadenando vasculitis necrosante sin participación de linfocitos T.",
                        "La deficiencia de ROS bloquea completamente la expresión de moléculas $MHC\\text{-}II$ en los macrófagos, impidiendo activar linfocitos $CD4^+$ y provocando acumulación pasiva de neutrófilos apoptóticos."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Los ROS derivados de $NADPH$ oxidasa no solo matan microbios: también participan en apagar la respuesta inflamatoria y en la eferocitosis. Sin ellos, persisten restos antigénicos mal digeridos + sobreactivación de $NF\\text{-}\\kappa B$/inflamasoma → presentación sostenida por $MHC\\text{-}II$ a linfocitos $CD4^+$ Th1 → formación de granulomas obstructivos incluso sin infección activa.",
                        descarte: "El defecto no bloquea la expresión de $MHC\\text{-}II$ (al contrario, la presentación antigénica sostenida a Th1 impulsa el granuloma) ni corresponde a vasculitis por $IgE$ ni a falla tímica de linfocitos $CD8^+$.",
                        perla: "Este cuadro demuestra una regla clave de fisiopatología inmune: la falla de eliminación en la inmunidad innata suele derivar en hiperinflamación compensatoria crónica de la inmunidad adaptativa."
                    }
                },
                {
                    fase: "Estrategia inmunoprofiláctica integrada",
                    evolucion: "Como parte del manejo preventivo, el paciente mantiene su calendario de vacunación completo (induciendo títulos altos de $IgG$ específica) y recibe profilaxis con interferón gamma recombinante ($IFN\\text{-}\\gamma$) subcutáneo.",
                    pregunta: "¿Qué cooperación funcional entre la inmunidad adaptativa y la innata busca potenciar esta estrategia combinada?",
                    opciones: [
                        "La $IgG$ opsoniza patógenos y fija $C3b$ por vía clásica optimizando la fagocitosis ($Fc\\gamma/CR1$), mientras $IFN\\text{-}\\gamma$ potencia mecanismos microbicidas no oxidativos ($NO$, enzimas lisosomales).",
                        "La $IgG$ lisa directamente a S. aureus perforando su peptidoglicano mediante el complejo $C5b\\text{-}9$ sin ayuda celular, mientras $IFN\\text{-}\\gamma$ reemplaza enzimáticamente a la $NADPH$ oxidasa en la membrana del fagosoma.",
                        "El $IFN\\text{-}\\gamma$ polariza los macrófagos hacia fenotipo M2 productor de $IL\\text{-}10$ para evitar granulomas, mientras la vacunación estimula linfocitos $CD8^+$ citotóxicos capaces de destruir bacterias extracelulares sin anticuerpos.",
                        "La vacunación induce anticuerpos $IgA$ séricos que activan la vía alterna del complemento hacia anafilotoxinas $C5a$, mientras $IFN\\text{-}\\gamma$ suprime la expresión de $MHC\\text{-}II$ reduciendo la activación de linfocitos $CD4^+$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Puente innato-adaptativo: los anticuerpos $IgG$ (adaptativa humoral) recubren al microorganismo y activan la vía clásica del complemento generando $C3b$ → opsonización máxima reconocida por receptores $Fc\\gamma$ y $CR1$ de fagocitos. Paralelamente, $IFN\\text{-}\\gamma$ (citocina clave de Th1) amplifica la transcripción de vías microbicidas independientes de $NADPH$ oxidasa ($iNOS$, enzimas lisosomales) y la función oxidativa residual.",
                        descarte: "Las bacterias Gram positivas (como S. aureus) tienen pared gruesa de peptidoglicano resistente a la lisis directa por $C5b\\text{-}9$, los linfocitos $CD8^+$ atacan células infectadas intracelularmente (vía $MHC\\text{-}I$), y el $IFN\\text{-}\\gamma$ activa el fenotipo M1 y aumenta —no suprime— la expresión de $MHC\\text{-}II$.",
                        perla: "Recuerda las tres funciones centrales del complemento: opsonización ($C3b$), reclutamiento inflamatorio/anafilotoxinas ($C3a$, $C5a$) y lisis osmótica ($C5b\\text{-}9$, especialmente relevante contra Neisseria)."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 2: SISTEMA DIGESTIVO
    // ==========================================
    digestivo: [
        {
            titulo: "Caso 1: Distensión abdominal progresiva y estigmas cutáneos",
            vinetaInicial: "Hombre de 56 años con antecedente de consumo crónico de alcohol consulta por distensión abdominal progresiva, arañas vasculares en tórax, eritema palmar y esplenomegalia. La paracentesis diagnóstica muestra líquido claro con albúmina de $0.8\\text{ g/dL}$ (albúmina sérica: $2.5\\text{ g/dL}$).",
            etapas: [
                {
                    fase: "Análisis del líquido peritoneal",
                    pregunta: "Al calcular el gradiente de albúmina suero-ascitis ($GASA = 2.5 - 0.8 = 1.7\\text{ g/dL}$), ¿qué mecanismo fisiopatológico dominante confirma este valor?",
                    opciones: [
                        "Un $GASA \\ge 1.1\\text{ g/dL}$ confirma ascitis por hipertensión portal sinusoidal, donde la elevada presión hidrostática impulsa líquido pobre en proteínas y exige un gradiente oncótico alto para contrarrestarla.",
                        "Un $GASA \\ge 1.1\\text{ g/dL}$ refleja pérdida de integridad del endotelio capilar peritoneal (carcinomatosis o infección), ya que la fuga de albúmina sérica amplía la diferencia entre suero y ascitis.",
                        "Dado que la albúmina sérica está reducida ($2.5\\text{ g/dL}$), el gradiente de $1.7\\text{ g/dL}$ confirma ascitis secundaria a baja presión oncótica plasmática con presión sinusoidal portal preservada.",
                        "Un $GASA \\ge 1.1\\text{ g/dL}$ caracteriza a la obstrucción linfática mesentérica o al síndrome nefrótico, cuadros donde la presión venosa portal normal impide el paso de albúmina al peritoneo."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "$GASA = \\text{Alb}_{suero} - \\text{Alb}_{ascitis} = 1.7\\text{ g/dL}$ ($\\ge 1.1\\text{ g/dL}$). Cuando el motor es la alta presión hidrostática portal (cirrosis o IC derecha), la barrera endotelial conserva su selectividad y el líquido sale con poca albúmina, generando un gradiente alto.",
                        descarte: "Si el endotelio peritoneal estuviera roto (carcinomatosis, tuberculosis), la albúmina fugaría libremente igualando ambas concentraciones ($GASA < 1.1\\text{ g/dL}$); en el síndrome nefrótico sin hipertensión portal el $GASA$ también es $< 1.1\\text{ g/dL}$.",
                        perla: "El $GASA$ supera a la antigua clasificación trasudado/exudado por proteínas totales porque mantiene alta precisión diagnóstica (>95%) incluso tras el uso de diuréticos."
                    }
                },
                {
                    fase: "Hemorragia digestiva y laboratorio",
                    evolucion: "Semanas después ingresa por hematemesis abundante debida a rotura de várices esofágicas. Laboratorio: plaquetas de $62.000/\\mu\\text{L}$ y tiempo de protrombina prolongado ($INR = 2.3$). Tras administrar vitamina K endovenosa, el INR a las 48 horas apenas cambia ($2.1$).",
                    pregunta: "¿Qué combinación de mecanismos explica conjuntamente las várices, la trombocitopenia y la pobre respuesta del INR a la vitamina K?",
                    opciones: [
                        "La hipertensión portal abre colaterales esofágicas y produce hiperesplenismo congestivo (junto a menor trombopoyetina), mientras la falla hepatocitaria impide sintetizar factores II, VII, IX y X.",
                        "La hipertensión portal genera edema mucoso que impide utilizar la vitamina K en el íleon terminal, mientras el consumo plaquetario agudo en el lecho variceal sangrante explica la trombocitopenia.",
                        "La colestasis intrahepática bloquea la activación de la vitamina K administrada por vía endovenosa, mientras los niveles altos de bilirrubina indirecta suprimen la megacariopoyesis en la médula ósea.",
                        "El INR refractario responde al déficit aislado de factor VIII y fibrinógeno por daño endotelial esplácnico, mientras la trombocitopenia resulta de destrucción inmune periférica inducida por alcohol."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Hipertensión portal → apertura de colaterales portosistémicas (várices) + esplenomegalia congestiva (secuestro de plaquetas). Falla hepatocitaria → ↓trombopoyetina y ↓síntesis proteica de factores II, VII, IX y X (por eso la vitamina K parenteral no corrige el INR).",
                        descarte: "La vitamina K endovenosa evita por completo el tubo digestivo (por lo que no depende de absorción ileal ni de sales biliares), y el factor VIII es sintetizado principalmente por células endoteliales (suele estar normal o elevado en la cirrosis).",
                        perla: "En una colestasis obstructiva pura con hepatocitos sanos, la vitamina K parenteral sí corrige rápidamente el INR porque el problema era solo la malabsorción intestinal."
                    }
                },
                {
                    fase: "Compromiso neurológico a las 24 horas",
                    evolucion: "A las 24 horas de controlada la hemorragia digestiva, el paciente evoluciona con confusión, inversión del ciclo sueño-vigilia y temblor aleteante bilateral (asterixis).",
                    pregunta: "¿Por qué la hemorragia digestiva alta actuó como gatillante directo de este deterioro neurológico?",
                    opciones: [
                        "Las proteínas de la sangre retenida en el lumen son convertidas por la microbiota en $NH_3$, que elude el ciclo de la urea por shunts portosistémicos y forma glutamina osmótica en astrocitos.",
                        "La pérdida aguda de eritrocitos desvía el flujo sanguíneo cerebral hacia el lecho esplácnico vasodilatado, generando hipoxia selectiva de los ganglios basales y acumulación extracelular de lactato.",
                        "La digestión gástrica de la hemoglobina libera grandes cantidades de bilirrubina indirecta liposoluble que cruza la barrera hematoencefálica y desacopla la fosforilación oxidativa en neuronas piramidales.",
                        "La hipovolemia post-hemorrágica activa el eje SRAA causando acidosis metabólica hiperkalémica, lo que protona el amonio hacia la forma ionizada $NH_4^+$ facilitando su difusión pasiva al encéfalo."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Sangre intraluminal (alta carga proteica) → proteólisis bacteriana → gran flujo de $NH_3$ portal → bypass portosistémico + falla del ciclo de la urea → captación por astrocitos → ↑glutamina sintetasa → edema astrocitario y alteración del tono $GABA$.",
                        descarte: "En la relación $NH_4^+ \\rightleftharpoons NH_3 + H^+$, la forma que cruza fácilmente las membranas lipídicas es el gas no ionizado $NH_3$ (favorecido por alcalosis, no por acidosis), y la bilirrubina indirecta rara vez causa toxicidad cerebral en adultos (kernícterus es neonatal).",
                        perla: "Otros gatillantes frecuentes de encefalopatía hepática son infecciones, estreñimiento, diuréticos (hipokalemia/alcalosis) y sedantes benzodiacepínicos."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Deposiciones crónicas malolientes y baja de peso",
            vinetaInicial: "Mujer de 38 años consulta por 6 meses de deposiciones pastosas, abundantes, pálidas, muy fétidas y difíciles de limpiar en el inodoro (flotan), acompañadas de baja de peso de $7\\text{ kg}$ y distensión posprandial.",
            etapas: [
                {
                    fase: "Caracterización del cuadro diarreico",
                    pregunta: "¿Qué alteración digestivo-absortiva explica estas deposiciones y cómo se distingue su origen pancreático del mucoso intestinal?",
                    opciones: [
                        "Indica falla en la digestión o absorción lipídica: en la insuficiencia pancreática falla la hidrólisis luminal (lipasa), mientras en el daño mucoso fracasa la captación y formación de quilomicrones.",
                        "Indica falla en la absorción colónica de ácidos grasos de cadena larga y sales biliares secundarias, por lo que tanto las lesiones duodenales como la insuficiencia pancreática cursan sin pérdida lipídica.",
                        "Responde a secreción activa de cloruro y bicarbonato en las criptas duodenales mediada por $AMPc$, lo que diluye las sales biliares e impide la emulsificación gástrica de los triglicéridos ingeridos.",
                        "Refleja déficit selectivo de pepsina y ácido clorhídrico en el cuerpo gástrico, ya que la proteólisis ácida inicial resulta indispensable para formar micelas mixtas y transportar triglicéridos intactos."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La asimilación lipídica requiere tres fases: luminal (sales biliares + lipasa/colipasa pancreática), mucosa (captación por enterocito y ensamblaje de quilomicrones) y posmucosa (drenaje linfático). La falla en cualquiera genera esteatorrea.",
                        descarte: "El colon no absorbe triglicéridos ni ácidos grasos de cadena larga (eso ocurre en duodeno y yeyuno), y los triglicéridos deben hidrolizarse a monoglicéridos y ácidos grasos libres antes de entrar al enterocito.",
                        perla: "La prueba de D-xilosa ayuda a diferenciarlas: es normal en insuficiencia pancreática (no requiere digestión enzimática) y anormal en daño mucoso intestinal (requiere borde en cepillo intacto)."
                    }
                },
                {
                    fase: "Hallazgos hematológicos y bioquímicos",
                    evolucion: "El laboratorio muestra ferritina muy baja ($6\\text{ ng/mL}$), vitamina D baja, calcio en el límite inferior, $PTH$ elevada y tiempo de protrombina prolongado ($INR = 1.8$) con aparición reciente de equimosis espontáneas en brazos.",
                    pregunta: "¿Qué mecanismo fisiopatológico común vincula las equimosis (INR alto) con la elevación de $PTH$ en esta paciente?",
                    opciones: [
                        "La esteatorrea arrastra vitaminas liposolubles: el déficit de vitamina K bloquea la $\\gamma$-carboxilación de factores II, VII, IX y X, y el déficit de vitamina D más calcio induce hiperparatiroidismo secundario.",
                        "La malabsorción crónica de hierro y vitamina $B_{12}$ compromete la megacariopoyesis medular generando equimosis, mientras la hipoalbuminemia reduce el calcio unido a proteínas estimulando directamente la $PTH$.",
                        "La inflamación mucosa induce resistencia hepática a la vitamina K impidiendo sintetizar factor VIII, y la pérdida fecal de bicarbonato genera alcalosis metabólica que reduce el calcio iónico y eleva la $PTH$.",
                        "La menor recirculación de sales biliares causa colestasis hepatocitaria que frena la síntesis de fibrinógeno y bloquea la enzima $1\\alpha$-hidroxilasa hepática encargada de activar la vitamina D."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La malabsorción lipídica arrastra las vitaminas A, D, E y K: sin vitamina K los factores II, VII, IX y X no se $\\gamma$-carboxilan (pierden capacidad de unir $Ca^{2+}$ → INR prolongado y sangrado); sin vitamina D cae la absorción intestinal de calcio → ↓$Ca^{2+}$ libre → ↑$PTH$ secundaria.",
                        descarte: "La $PTH$ se regula por el calcio iónico libre (no por el calcio unido a albúmina), la pérdida fecal de bicarbonato causa acidosis (no alcalosis) y la $1\\alpha$-hidroxilasa que activa la vitamina D es renal, no hepática.",
                        perla: "El déficit aislado de hierro (ferritina muy baja) orienta específicamente a compromiso del duodeno proximal, sitio principal de absorción del hierro."
                    }
                },
                {
                    fase: "Respuesta al ayuno y conducta terapéutica",
                    evolucion: "Se confirman anticuerpos anti-transglutaminasa tisular $IgA$ positivos y atrofia vellositaria duodenal. Previamente, tras 36 horas de ayuno por un procedimiento, la paciente notó que la diarrea se detuvo casi por completo.",
                    pregunta: "¿Por qué la diarrea cedió durante el ayuno y qué respuesta tisular se espera al retirar estrictamente el gluten de la dieta?",
                    opciones: [
                        "Cede porque el componente osmótico depende del ingreso de nutrientes no digeridos; al retirar el gluten cesa la activación inmune $CD4^+$ en lámina propia y las criptas regeneran las vellosidades.",
                        "Cede porque el ayuno suprime la liberación duodenal de secretina y $CCK$, frenando la secreción pancreática; al retirar el gluten la atrofia duodenal persiste pero el yeyuno distal se hipertrofia compensatoriamente.",
                        "Al suspender la ingesta cesa la toxicidad osmótica directa de la gliadina sobre las uniones estrechas sin intervención inmune, permitiendo que los enterocitos maduros de las vellosidades reanuden su mitosis.",
                        "La mejoría con el ayuno descarta un mecanismo osmótico y confirma una diarrea secretora dependiente de gastrina, la cual remite al suprimir el estímulo antigénico sostenido sobre las células parietales."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Sin ingesta de carbohidratos ni lípidos desaparece la carga osmótica no absorbida en el lumen y la diarrea frena (sello de diarrea osmótica/malabsortiva). Al suprimir la gliadina, se apaga la respuesta inmune mediada por linfocitos T $CD4^+$ (HLA-DQ2/DQ8) y las células madre de las criptas reconstruyen el epitelio vellositario.",
                        descarte: "Los enterocitos maduros de las vellosidades son células posmitóticas que no se dividen (la regeneración ocurre desde las criptas), y una diarrea que cede con el ayuno orienta a mecanismo osmótico, nunca secretor puro.",
                        perla: "La intolerancia secundaria a la lactosa es muy común al diagnóstico de enfermedad celíaca por pérdida del borde en cepillo, y suele resolverse cuando se regeneran las vellosidades."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Epigastralgia crónica recurrente y hemorragia digestiva",
            vinetaInicial: "Hombre de 49 años consulta por 8 meses de dolor urente en epigastrio que aparece 2 a 3 horas después de comer y se alivia parcialmente al ingerir alimentos o antiácidos. La endoscopía muestra una úlcera en el bulbo duodenal y una biopsia del antro gástrico confirma gastritis crónica activa con abundantes bacilos espiralados en la capa de moco.",
            etapas: [
                {
                    fase: "Mecanismo de la hipersecreción inicial",
                    pregunta: "¿Qué alteración en el eje paracrino gástrico explica que una inflamación confinada al antro eleve la secreción ácida y origine una úlcera en el duodeno?",
                    opciones: [
                        "La gastritis antral reduce las células D (somatostatina), levantando el freno sobre las células G (hipergastrinemia) que estimulan las parietales del cuerpo.",
                        "La colonización antral estimula directamente las células parietales del antro mediante amonio ($NH_3$), elevando el $HCl$ local y suprimiendo por retroalimentación la gastrina sérica.",
                        "La inflamación antral induce hiperplasia de células D y somatostatina, frenando el vaciamiento gástrico y prolongando el contacto ácido en el bulbo duodenal.",
                        "La ureasa bacteriana neutraliza el pH del cuerpo gástrico y activa el nervio vago, provocando secreción de histamina por células G sin participación del eje somatostatina-gastrina."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Helicobacter pylori en el antro genera amonio ($NH_3$) y gastritis antral → daño y pérdida de células D (somatostatina) → se pierde la inhibición paracrina sobre las células G antrales → hipergastrinemia → hiperestimulación de células parietales sanas del cuerpo/fondo → ↑$HCl$ → sobrecarga ácida y metaplasia gástrica en el duodeno proximal → úlcera duodenal.",
                        descarte: "Las células parietales habitan el cuerpo y fondo gástrico (no el antro), la somatostatina frena —no estimula— la secreción ácida, y las células G secretan gastrina (la histamina proviene de células enterocromafines ECL).",
                        perla: "En la úlcera duodenal el dolor suele aliviarse temporalmente al comer porque el alimento amortigua el ácido y cierra el píloro; en la úlcera gástrica el dolor suele empeorar poco después de comer."
                    }
                },
                {
                    fase: "Complicación hemorrágica tras automedicación",
                    evolucion: "Antes de iniciar erradicación, el paciente toma diclofenaco en dosis altas durante 3 semanas por una lumbalgia e ingresa por melena y anemia aguda. Una nueva endoscopía evidencia múltiples erosiones difusas en cuerpo y antro además de la úlcera sangrante.",
                    pregunta: "¿Qué efecto sistémico del diclofenaco debilitó la barrera defensiva mucosa frente a la retrodifusión de hidrogeniones ($H^+$)?",
                    opciones: [
                        "La inhibición de $COX\\text{-}1$ suprime prostaglandinas ($PGE_2/PGI_2$), reduciendo moco, bicarbonato y flujo sanguíneo submucoso mientras retira su freno inhibitorio sobre la célula parietal.",
                        "La inhibición selectiva de $COX\\text{-}2$ bloquea la bomba $H^+/K^+$-ATPasa y eleva el pH intraluminal, pero acumula leucotrienos vasoconstrictores que necrosan directamente el epitelio superficial.",
                        "El fármaco ejerce un daño puramente tópico por acidez directa al contactar la mucosa, de modo que su administración endovenosa evita el descenso de bicarbonato y del flujo sanguíneo mucoso.",
                        "La inhibición de $COX\\text{-}1$ eleva la síntesis de tromboxano $A_2$ plaquetario y acelera la secreción de moco espeso, pero cierra los capilares submucosos por exceso de óxido nítrico endotelial."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Las prostaglandinas constitutivas derivadas de $COX\\text{-}1$ ($PGE_2$, $PGI_2$) mantienen la citoprotección gástrica: estimulan secreción de moco y $HCO_3^-$, sostienen el flujo sanguíneo mucoso (que retira los $H^+$ que retrodifunden) y frenan la célula parietal vía proteína $G_i$. Al bloquearlas con AINEs, la barrera colapsa.",
                        descarte: "El daño por AINEs es primariamente sistémico (incluso por vía parenteral o rectal reducen $PGE_2$ mucosa), no bloquean la $H^+/K^+$-ATPasa, y la inhibición de $COX\\text{-}1$ disminuye —no eleva— el tromboxano $A_2$ plaquetario (lo que además agrava el sangrado).",
                        perla: "El flujo sanguíneo submucoso es un pilar silencioso de la defensa gástrica: aporta oxígeno y bicarbonato para neutralizar y barrer los $H^+$ que atraviesan la capa de moco."
                    }
                },
                {
                    fase: "Evolución tras supresión ácida prolongada sin erradicación",
                    evolucion: "El paciente abandona el seguimiento antibiótico y permanece 5 años tomando omeprazol en dosis altas. Reconsulta por parestesias en pies y anemia macrocítica ($VCM = 112\\text{ fL}$). Sus exámenes muestran gastrina sérica muy elevada, pH gástrico de $6.2$ y biopsia con atrofia severa del cuerpo gástrico.",
                    pregunta: "¿Cómo se conectan la aclorhidria, la anemia macrocítica y la persistencia de gastrina muy elevada en esta etapa tardía?",
                    opciones: [
                        "La atrofia del cuerpo destruyó células parietales causando aclorhidria y déficit de factor intrínseco (malabsorción ileal de $B_{12}$), mientras el pH alto mantiene suprimida la somatostatina y dispara la gastrina.",
                        "La supresión prolongada con omeprazol destruye las células G antrales reduciendo el factor intrínseco, mientras la elevación del pH gástrico estimula la secreción ectópica de gastrina desde el páncreas.",
                        "El exceso crónico de gastrina bloquea el receptor cubilina en el íleon terminal impidiendo absorber vitamina $B_{12}$, aunque la masa de células parietales del cuerpo permanece aumentada por hiperplasia.",
                        "La atrofia del cuerpo afecta las células principales reduciendo el pepsinógeno, lo que impide liberar folato de la dieta y eleva la gastrina por falta de retroalimentación directa de la pepsina sobre el antro."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La supresión ácida sostenida sin erradicar la infección favorece la migración de la gastritis hacia el cuerpo (pangastritis atrófica, análoga en sus consecuencias a la gastritis autoinmune): se pierden células parietales → ↓$HCl$ (↑pH) y ↓factor intrínseco (↓absorción ileal de vitamina $B_{12}$ → anemia megaloblástica y neuropatía). Al faltar ácido en el antro, no se libera somatostatina y las células G mantienen hipergastrinemia marcada.",
                        descarte: "El déficit causante de anemia macrocítica con parestesias es de vitamina $B_{12}$ (por pérdida de factor intrínseco producido por células parietales, no por células G ni por bloqueo de cubilina por gastrina), y el freno fisiológico de la gastrina es el pH ácido ($H^+$), no la pepsina.",
                        perla: "Tanto la gastritis antral con úlcera duodenal (↑$HCl$) como la gastritis atrófica del cuerpo (↓$HCl$) cursan con hipergastrinemia: la diferencia está en si las células parietales están intactas o destruidas."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Ictericia progresiva, prurito intenso y fiebre en urgencias",
            vinetaInicial: "Mujer de 53 años consulta por 5 días de dolor en hipocondrio derecho seguido de ictericia progresiva, prurito generalizado intenso, orina color té oscuro y deposiciones blanquecinas. Laboratorio: bilirrubina total $10.2\\text{ mg/dL}$ (directa $8.6\\text{ mg/dL}$), fosfatasa alcalina y GGT elevadas 6 veces sobre el límite normal, y transaminasas (AST/ALT) discretamente altas.",
            etapas: [
                {
                    fase: "Interpretación del perfil biliar y urinario",
                    pregunta: "¿Qué propiedades fisicoquímicas y fisiopatológicas explican simultáneamente la orina oscura (coluria), las heces pálidas (acolia) y el prurito?",
                    opciones: [
                        "La obstrucción refluye bilirrubina conjugada hidrosoluble (filtra por el glomérulo causando coluria) y sales biliares al plasma (prurito), mientras la falta de bilis en el duodeno impide formar estercobilina.",
                        "La obstrucción bloquea la enzima UDP-glucuronosiltransferasa elevando la bilirrubina indirecta libre en plasma, que atraviesa la barrera glomerular tiñendo la orina mientras la estercobilina se reabsorbe en el colon.",
                        "La colestasis aumenta la hemólisis intravascular elevando el urobilinógeno urinario responsable de la coluria, mientras el exceso de sales biliares en el lumen duodenal decolora las heces y activa nociceptores cutáneos.",
                        "La bilirrubina conjugada viaja unida covalentemente a la albúmina impidiendo su filtración renal, por lo que la coluria se debe a excreción tubular de sales biliares y la acolia a exceso de urobilinógeno fecal."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Colestasis extrahepática obstructiva (cálculo en colédoco): el hepatocito conjuga normalmente la bilirrubina, pero al estar bloqueada la excreción biliar refluyen a sangre bilirrubina conjugada (directa, hidrosoluble → sí se filtra en el glomérulo → coluria) y sales biliares/pruritógenos. Como no llega bilirrubina al intestino, cae la formación bacteriana de urobilinógeno y estercobilina (acolia).",
                        descarte: "La bilirrubina indirecta (no conjugada) es liposoluble y viaja fuertemente unida a la albúmina, por lo que nunca filtra en el glomérulo (la hemólisis cursa sin coluria y con heces oscuras por exceso de estercobilina).",
                        perla: "La elevación desproporcionada de fosfatasa alcalina y GGT respecto a AST/ALT define un patrón bioquímico colestásico, orientando a lesión de vía biliar antes que a necrosis hepatocitaria masiva."
                    }
                },
                {
                    fase: "Evaluación de coagulación y respuesta terapéutica",
                    evolucion: "La ecografía confirma un cálculo impactado en el colédoco distal con dilatación biliar. Su tiempo de protrombina está prolongado ($INR = 1.9$). Se administra vitamina K endovenosa y a las 24 horas el INR se normaliza completamente a $1.1$.",
                    pregunta: "¿Por qué el INR respondió de forma rápida y completa a la vitamina K endovenosa, a diferencia de lo que ocurre en una cirrosis descompensada?",
                    opciones: [
                        "La masa hepatocitaria está intacta y el déficit era por falta de micelas biliares; al aportar vitamina K endovenosa se reactiva la $\\gamma$-carboxilación de factores II, VII, IX y X.",
                        "La vitamina K endovenosa reduce la estasis biliar y la presión canalicular, permitiendo que los factores II, VII, IX y X retenidos retornen hacia los sinusoides.",
                        "En la obstrucción biliar aguda los hepatocitos sobreexpresan factor VIII y fibrinógeno dependientes de vitamina K, mientras en cirrosis sobran sales biliares.",
                        "La respuesta rápida demuestra que la prolongación inicial del INR se debía a inhibición competitiva de la trombina por bilirrubina conjugada, efecto que la vitamina K parenteral neutraliza directamente en el plasma."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Prueba terapéutica de Koller (vitamina K parenteral): en colestasis obstructiva pura, los hepatocitos están sanos y sintetizan las proteínas precursoras de factores II, VII, IX y X, pero carecen del cofactor vitamina K (porque sin sales biliares en el duodeno no se absorben grasas ni vitaminas A, D, E, K). Al saltar el intestino por vía EV, el hígado sano corrige el INR en 24 horas.",
                        descarte: "En la cirrosis avanzada falla la maquinaria sintética del hepatocito (por eso la vitamina K EV no normaliza el INR), y ni el factor VIII ni el fibrinógeno son dependientes de vitamina K.",
                        perla: "El factor VII tiene la vida media más corta ($4\\text{–}6\\text{ horas}$), motivo por el cual el tiempo de protrombina (INR) es el primer parámetro de coagulación que se altera y el primero en corregirse."
                    }
                },
                {
                    fase: "Descompensación séptica y patrón de necrosis",
                    evolucion: "Antes de la descompresión biliar, la paciente desarrolla fiebre de $39.5^\\circ\\text{C}$, confusión e hipotensión sostenida ($PA\\text{ }78/46\\text{ mmHg}$) por colangitis ascendente. Al día siguiente, sus transaminasas saltan bruscamente de $95$ a $2.400\\text{ U/L}$ (hepatitis isquémica aguda).",
                    pregunta: "Según la arquitectura funcional del acino hepático de Rappaport, ¿qué región del lobulillo sufre necrosis precoz en este episodio y por qué?",
                    opciones: [
                        "La zona 3 (pericentral o centrolobulillar), porque recibe la sangre al final del recorrido sinusoidal con menor presión de $O_2$ y concentra además alta actividad del sistema citocromo $P450$.",
                        "La zona 1 (periportal), porque los hepatocitos cercanos a la tríada portal tienen la mayor demanda metabólica oxidativa y reciben sangre venosa portal desoxigenada antes de mezclarse con la arteria hepática.",
                        "La zona 2 (intermedia), porque en ese segmento se cierra el flujo arterial hepático durante el shock séptico mientras las zonas 1 y 3 mantienen perfusión retrógrada desde la vena central.",
                        "La zona 1 (periportal), porque la presión retrógrada biliar comprime selectivamente las ramas de la arteria hepática en el espacio porta preservando intacta la oxigenación alrededor de la vena central."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En el acino hepático, la sangre mezclada de la arteria hepática y la vena porta entra por la tríada portal (zona 1, la mejor oxigenada) y fluye hacia la vena central (zona 3). Al ser la última en recibir $O_2$, la zona 3 es la más vulnerable a la hipoxia (shock/isquemia, insuficiencia cardíaca derecha) y también a tóxicos bioactivados por $CYP450$ (como paracetamol).",
                        descarte: "La zona 1 es la primera en recibir sangre oxigenada y nutrientes (sufre primero frente a tóxicos directos que no requieren bioactivación o en colestasis crónica, pero resiste mejor la isquemia que la zona 3).",
                        perla: "Un salto súbito de AST/ALT por encima de $1.000\\text{–}2.000\\text{ U/L}$ tras hipotensión se conoce como 'hígado de shock' (necrosis isquémica centrolobulillar) y refleja lisis aguda de hepatocitos de zona 3."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Dolor en fosa ilíaca derecha, diarrea crónica y fístula perianal",
            vinetaInicial: "Hombre de 26 años consulta por 9 meses de diarrea crónica, dolor cólico en fosa ilíaca derecha, baja de peso y aparición reciente de una fístula perianal secretante. La colonoscopía revela úlceras lineales profundas alternadas con mucosa preservada ('lesiones en parche'), compromiso marcado del íleon terminal y granulomas no caseificantes en la biopsia.",
            etapas: [
                {
                    fase: "Patrón inflamatorio y diferenciación anatómica",
                    pregunta: "¿Qué característica fisiopatológica de la inflamación intestinal explica la formación de fístulas y estenosis en este paciente frente a una colitis ulcerosa?",
                    opciones: [
                        "Respuesta inmune Th1/Th17 que genera inflamación transmural (compromete toda la pared hasta la serosa) en segmentos discontinuos, favoreciendo fisuras profundas, fístulas y estenosis.",
                        "Respuesta Th2 con inflamación continua desde el recto limitada a mucosa y submucosa, donde las criptas dilatadas perforan la serosa originando fístulas ileales.",
                        "Depósito subepitelial de inmunocomplejos frente a proteínas dietarias que atrofia las vellosidades sin comprometer la capa muscular ni activar fibroblastos.",
                        "Vasculitis isquémica de la arteria mesentérica inferior que necrosa el epitelio superficial colónico, generando granulomas caseificantes y fístulas sin microbiota."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la enfermedad de Crohn, una respuesta inmune aberrante (predominio Th1/Th17) frente a la microbiota comensal en huéspedes susceptibles (ej. mutaciones $NOD2$) produce inflamación crónica transmural en parches. Al atravesar toda la pared hasta la serosa, las úlceras fisurantes se adhieren a estructuras vecinas formando fístulas y la cicatrización induce estenosis.",
                        descarte: "La colitis ulcerosa es continua desde el recto hacia proximal, se restringe a mucosa y submucosa (por lo que rara vez produce fístulas ni granulomas) y no compromete el intestino delgado.",
                        perla: "La presencia de granulomas no caseificantes, lesiones discontinuas y enfermedad perianal fistulizante son marcas diferenciales de Crohn frente a colitis ulcerosa."
                    }
                },
                {
                    fase: "Consecuencias tras resección ileal limitada",
                    evolucion: "Por una estenosis fibrosa refractaria se realiza una resección limitada de $60\\text{ cm}$ del íleon terminal. Meses después, el paciente presenta anemia megaloblástica ($VCM = 114\\text{ fL}$) y diarrea acuosa frecuente que persiste parcialmente durante el ayuno, sin esteatorrea franca.",
                    pregunta: "¿Qué funciones especializadas del íleon terminal explican conjuntamente la anemia macrocítica y esta diarrea acuosa posquirúrgica?",
                    opciones: [
                        "El íleon terminal absorbe el complejo $B_{12}$-factor intrínseco y sales biliares; al perderlo, las sales biliares caen al colon y activan secreción de $Cl^-$ y agua.",
                        "La resección ileal elimina las células parietales que sintetizan factor intrínseco y las enzimas disacaridasas del borde en cepillo, provocando malabsorción osmótica pura de lactosa que persiste durante el ayuno.",
                        "La pérdida de $60\\text{ cm}$ impide absorber hierro y folato (anemia macrocítica) y bloquea canales $CFTR$ del colon, reteniendo bicarbonato con diarrea osmótica.",
                        "La resección ileal destruye el plexo mientérico del colon descendente acelerando el tránsito colónico, mientras el exceso de síntesis hepática de sales biliares quela la vitamina $B_{12}$ en el duodeno."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "El íleon terminal es el sitio exclusivo de dos absorciones críticas: (1) complejo vitamina $B_{12}$-factor intrínseco (su pérdida causa anemia megaloblástica); (2) recirculación enterohepática de sales biliares (vía transportador $ASBT$). En una resección corta ($<100\\text{ cm}$), el hígado logra compensar sintetizando más sales biliares (no hay gran esteatorrea), pero las sales biliares no absorbidas caen al colon, elevan $AMPc$ y gatillan secreción activa de $Cl^-$ y agua (diarrea colerética).",
                        descarte: "El hierro y el folato se absorben en duodeno y yeyuno proximal (no en el íleon terminal), el factor intrínseco se sintetiza en el estómago, y las diarreas puramente osmóticas ceden con el ayuno.",
                        perla: "La diarrea colerética tras resecciones ileales cortas responde bien a resinas secuestradoras de ácidos biliares (como colestiramina), que impiden su acción secretora sobre el colon."
                    }
                },
                {
                    fase: "Complicación metabólica tras una segunda resección extensa",
                    evolucion: "Cuatro años más tarde requiere una segunda resección más amplia (acumulando $>120\\text{ cm}$ de íleon resecado). Desde entonces desarrolla deposiciones grasosas (esteatorrea) y dos episodios de cólico renal por cálculos de oxalato de calcio.",
                    pregunta: "¿Qué mecanismo intestinal explica el paso de diarrea acuosa a esteatorrea y la aparición de nefrolitiasis por oxalato de calcio?",
                    opciones: [
                        "La pérdida extensa de sales biliares supera la síntesis hepática (agotando micelas y causando esteatorrea); los ácidos grasos saponifican el $Ca^{2+}$ colónico y dejan oxalato libre absorbible.",
                        "La resección extensa duplica la absorción ileal de calcio dietético causando hipercalcemia e hipercalciuria renal, mientras los ácidos grasos libres se precipitan directamente en el uréter formando cálculos de oxalato.",
                        "Al agotarse las sales biliares aumenta la absorción duodenal de vitamina D y calcio, mientras las bacterias colónicas convierten triglicéridos en ácido oxálico excretado por vía biliar.",
                        "La esteatorrea eleva el pH colónico favoreciendo la precipitación fecal de oxalato cálcico, lo que genera hipocalcemia crónica, hiperparatiroidismo secundario y litiasis renal por exceso de fosfato urinario."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En resecciones ileales extensas ($>100\\text{ cm}$), la pérdida de sales biliares sobrepasa la capacidad máxima de síntesis hepática → se depleta el pool biliar → fallan las micelas en el duodeno → esteatorrea. Normalmente el calcio intestinal se une al oxalato dietético formando oxalato cálcico insoluble que se elimina en heces; con esteatorrea, los ácidos grasos libres secuestran el $Ca^{2+}$ (saponificación), dejando el oxalato libre y soluble para absorberse en el colon (hiperoxaluria entérica) y precipitar en el riñón.",
                        descarte: "En la malabsorción grasa el calcio absorbido y la vitamina D en realidad bajan (no hay hipercalcemia), y los cálculos se forman por exceso de oxalato urinario absorbido en un colon intacto, no por excreción biliar de triglicéridos.",
                        perla: "La hiperoxaluria entérica requiere tener el colon intacto (donde ocurre la hiperabsorción de oxalato libre); los pacientes con ileostomía total no presentan esta complicación."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 3: BIOLOGÍA DEL CÁNCER
    // ==========================================
    cancer: [
        {
            titulo: "Caso 1: Masa pulmonar en paciente no fumadora",
            vinetaInicial: "Mujer de 54 años, no fumadora, consulta por tos persistente y disnea leve. La tomografía revela un adenocarcinoma pulmonar avanzado. La secuenciación genómica tumoral identifica una mutación activadora en el dominio tirosina cinasa del gen $EGFR$ (deleción del exón 19).",
            etapas: [
                {
                    fase: "Hallazgo genómico inicial",
                    pregunta: "¿Cómo se clasifica funcionalmente esta alteración en $EGFR$ y por qué confiere alta sensibilidad a un inhibidor oral de tirosina cinasa (TKI)?",
                    opciones: [
                        "Opera como oncogén dominante por ganancia de función (basta un alelo mutado); genera adicción oncogénica, por lo que bloquear la cinasa hiperactiva desencadena apoptosis selectiva en las células tumorales.",
                        "Opera como gen supresor tumoral con pérdida bialélica de función; el inhibidor oral bloquea la degradación proteasomal de $p53$ y restaura el punto de control $G_1/S$ en el epitelio neoplásico.",
                        "Constituye una mutación pasajera ('passenger') secundaria a inestabilidad genómica; el TKI resulta eficaz porque inhibe de forma general la replicación del ADN en fase S de células en mitosis rápida.",
                        "Induce inactivación constitutiva del receptor $EGFR$ y desvío obligado hacia la señal de $VEGF$; el TKI bloquea selectivamente la angiogénesis estromal sin ejercer efecto directo sobre la célula tumoral."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La mutación activadora convierte al proto-oncogén $EGFR$ en oncogén dominante (ganancia de función con 1 alelo). Cuando las vías de supervivencia tumoral ($PI3K/AKT$, $MAPK$) dependen críticamente de esa señal ('adicción oncogénica'), apagarla con un TKI induce muerte celular masiva.",
                        descarte: "No es un supresor tumoral recesivo (como $RB1$ o $TP53$) ni una mutación pasajera sin función, y los TKI de $EGFR$ actúan directamente sobre el dominio catalítico del receptor en la célula tumoral.",
                        perla: "Las mutaciones activadoras de $EGFR$ son mucho más frecuentes en adenocarcinomas pulmonares de pacientes no fumadores que en carcinomas escamosos asociados al tabaquismo."
                    }
                },
                {
                    fase: "Control a los 13 meses",
                    evolucion: "La paciente logra una reducción del $70\\%$ de la masa tumoral durante 11 meses, pero en el control del mes 13 el tumor vuelve a crecer. Una biopsia líquida (ADN tumoral circulante) detecta una segunda mutación en el mismo receptor ($EGFR\\text{ }T790M$).",
                    pregunta: "¿Qué fenómeno biológico del cáncer explica la progresión tumoral pese a mantener el tratamiento?",
                    opciones: [
                        "Selección darwiniana de subclones resistentes dentro de un tumor heterogéneo: la mutación $T790M$ modifica estéricamente el bolsillo de unión al ATP, impidiendo el acople del TKI mientras preserva la señal proliferativa.",
                        "Inducción enzimática crónica del citocromo hepático $P450$ por el uso prolongado del TKI, lo que acelera su depuración sistémica y permite que el clon original reactive la señalización sin cambios estructurales.",
                        "Pérdida completa por deleción del gen $EGFR$ mutado ($T790M$), lo que independiza al tumor de las vías de tirosina cinasa y obliga a las células a proliferar mediante autofagia sostenida.",
                        "Desarrollo de anticuerpos neutralizantes del sistema inmune adaptativo contra el inhibidor oral de molécula pequeña, bloqueando su entrada al microambiente tumoral tras un año de exposición."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La inestabilidad genómica genera heterogeneidad clonal intratumoral: el fármaco erradica los clones sensibles y selecciona positivamente a un subclón portador de la mutación 'gatekeeper' $T790M$ (que aumenta la afinidad por ATP y bloquea el TKI de primera generación).",
                        descarte: "Las moléculas pequeñas orales rara vez inducen anticuerpos neutralizantes (eso ocurre con anticuerpos monoclonales proteicos), y $T790M$ es una mutación puntual de resistencia en el propio receptor, no una deleción del gen.",
                        perla: "La biopsia líquida detecta ADN tumoral circulante ($ctDNA$) liberado por apoptosis/necrosis tumoral, permitiendo identificar mutaciones de resistencia sin repetir biopsias invasivas."
                    }
                },
                {
                    fase: "Abordaje en un tumor sin mutaciones dirigibles",
                    evolucion: "En otro paciente con carcinoma pulmonar sin alteraciones dirigibles, pero con alta carga mutacional (abundantes neoantígenos) y expresión de $PD\\text{-}L1$ en el $80\\%$ de las células tumorales, se inicia un anticuerpo monoclonal anti-$PD\\text{-}1$.",
                    pregunta: "¿Cuál es el mecanismo antitumoral de este anticuerpo y qué perfil de toxicidad característica exige vigilancia?",
                    opciones: [
                        "Bloquea la vía inhibitoria $PD\\text{-}1/PD\\text{-}L1$ reactivando linfocitos T $CD8^+$ frente a neoantígenos tumorales; su riesgo característico son eventos inmunomediados por pérdida de tolerancia periférica.",
                        "Se une directamente a $PD\\text{-}L1$ en la membrana tumoral activando la vía clásica del complemento ($C5b\\text{-}9$) con lisis osmótica; su toxicidad limitante principal es la aplasia medular aguda por daño a progenitores.",
                        "Inhibe la expresión de $MHC\\text{-}I$ en el tumor para redirigir la citotoxicidad hacia células Natural Killer (NK); su complicación más característica es el síndrome de lisis tumoral acompañado de hipokalemia.",
                        "Bloquea la señal de $VEGF$ y el reclutamiento de fibroblastos asociados a cáncer en el estroma tumoral; su efecto adverso principal consiste en hipertensión maligna acompañada de proteinuria de rango nefrótico."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Los inhibidores de puntos de control ($anti\\text{-}PD\\text{-}1$) no destruyen directamente al tumor ni activan el complemento sobre él: levantan el freno fisiológico que mantiene agotados a los linfocitos T $CD8^+$. Al debilitar la tolerancia periférica, pueden gatillar reacciones autoinmunes contra órganos sanos.",
                        descarte: "La hipertensión y proteinuria son toxicidades clásicas de anti-$VEGF$ (como bevacizumab), y la aplasia medular es propia de quimioterapia citotóxica; además, el síndrome de lisis tumoral cursa con hiperkalemia, no hipokalemia.",
                        perla: "Una carga mutacional tumoral (TMB) alta genera mayor variedad de péptidos anómalos (neoantígenos) presentables en $MHC\\text{-}I$, prediciendo mejor respuesta a inmunoterapia."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Baja de peso acelerada e ictericia indolora",
            vinetaInicial: "Hombre de 66 años consulta por baja de peso involuntaria de $12\\text{ kg}$ en 4 meses, pérdida severa de masa muscular (sarcopenia), astenia intensa e ictericia indolora. Se diagnostica adenocarcinoma de cabeza de páncreas con intenso estroma fibroso denso alrededor de las glándulas malignas.",
            etapas: [
                {
                    fase: "Características del tejido tumoral",
                    pregunta: "¿Qué componente del microambiente genera esta densa matriz fibrosa y de qué manera condiciona la biología del tumor?",
                    opciones: [
                        "Fibroblastos asociados a cáncer (CAFs), activados por $TGF\\text{-}\\beta$ y $PDGF$, depositan colágeno rígido que eleva la presión intersticial, induce hipoxia y bloquea el acceso de fármacos y linfocitos T.",
                        "La obstrucción biliar crónica desencadena fibrosis reactiva del parénquima sano que encapsula mecánicamente al tumor, reduciendo la presión intersticial y frenando progresivamente su capacidad de invasión vascular.",
                        "Las propias células neoplásicas epiteliales sustituyen la síntesis de citoqueratina por colágeno tipo I para anclarse a la membrana basal, lo que mejora la oxigenación capilar y facilita la difusión de quimioterapia.",
                        "Los macrófagos infiltrantes polarizados a fenotipo M1 secretan $IFN\\text{-}\\gamma$ y fibrina para aislar los nidos malignos, formando un estroma hipervascularizado que acelera el reclutamiento de linfocitos $CD8^+$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La desmoplasia tumoral resulta de la activación paracrina de fibroblastos estromales en CAFs ($TGF\\text{-}\\beta$, $PDGF$): el depósito masivo de colágeno rígido aumenta la presión intersticial, colapsa la microvasculatura (hipoxia → selección de clones agresivos) y actúa como escudo frente a fármacos y linfocitos T.",
                        descarte: "El estroma desmoplásico no es una cápsula defensiva que frena al tumor ni mejora la llegada de fármacos; en el cáncer de páncreas suele representar más del $70\\%$ del volumen de la masa y explica su alta quimiorresistencia.",
                        perla: "Los CAFs no solo fabrican matriz: también secretan factores de crecimiento e $IL\\text{-}6$ que promueven la invasión y la inmunosupresión local."
                    }
                },
                {
                    fase: "Hallazgos en el frente de invasión y resonancia",
                    evolucion: "La resonancia identifica múltiples nódulos metastásicos en el parénquima hepático. En el frente invasivo del tumor primario, las células pierden su polaridad apicobasal y adoptan forma alargada migratoria.",
                    pregunta: "¿Qué reprogramación molecular en las uniones celulares es el sello distintivo de este fenotipo previo a la diseminación?",
                    opciones: [
                        "Represión de E-cadherina (vía $SNAIL/TWIST$) acompañada de ganancia de N-cadherina, vimentina y metaloproteinasas ($MMP$), facilitando el desprendimiento e intravasación hacia el sistema porta.",
                        "Sobreexpresión de E-cadherina y desmosomas acoplada a inhibición de metaloproteinasas, lo que permite que el epitelio migre como una lámina rígida intacta a través de los conductos biliares hacia el hígado.",
                        "Activación de la proteína $RB$ hipofosforilada y supresión transitoria de la telomerasa, deteniendo la mitosis para reorganizar el citoesqueleto de actina y cruzar la membrana basal sin sufrir apoptosis.",
                        "Aumento de la adhesión a la laminina mediante integrinas $\\alpha_6\\beta_4$ junto con degradación citosólica de $\\beta$-catenina, induciendo migración selectiva a través de la circulación arterial sistémica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La transición epitelio-mesénquima (EMT) reprime E-cadherina (rompiendo las uniones adherentes y liberando $\\beta$-catenina), induce marcadores mesenquimáticos (N-cadherina, vimentina) y eleva $MMP\\text{-}2/9$ para degradar la membrana basal e intravasarse.",
                        descarte: "La proteína $RB$ hipofosforilada frena el ciclo celular (supresor tumoral), y la sobreexpresión de E-cadherina retiene a las células cohesionadas en lugar de facilitar su desprendimiento individual.",
                        perla: "El drenaje venoso del páncreas desemboca directamente en la vena porta, razón anatómica por la que el hígado es el primer órgano filtro de metástasis digestivas."
                    }
                },
                {
                    fase: "Evolución nutricional del paciente",
                    evolucion: "A pesar de recibir soporte nutricional hipercalórico controlado, el paciente continúa perdiendo masa muscular esquelética y tejido adiposo de manera progresiva.",
                    pregunta: "¿Por qué este desgaste sistémico no se revierte aumentando el aporte calórico como ocurre en el ayuno simple?",
                    opciones: [
                        "Es un síndrome hipermetabólico inflamatorio impulsado por $TNF\\text{-}\\alpha$ e $IL\\text{-}6$ que mantiene alto el gasto basal y activa la vía ubiquitina-proteasoma muscular junto con la lipólisis.",
                        "El consumo masivo de glucosa por efecto Warburg de la masa tumoral absorbe más del $60\\%$ de las calorías ingeridas, induciendo una adaptación idéntica al ayuno simple con caída del gasto energético basal.",
                        "La insuficiencia pancreática exocrina impide digerir proteínas y carbohidratos, de modo que la pérdida de masa muscular se revertiría por completo al reemplazar la vía oral por nutrición parenteral hipercalórica.",
                        "La supresión tumoral del eje HPA y la caída del cortisol circulante inducen resistencia hipotalámica a la leptina, generando anorexia aislada sin aumento de la proteólisis muscular periférica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "A diferencia del ayuno simple (donde baja el gasto basal y se preserva el músculo usando cuerpos cetónicos), en la caquexia tumoral $TNF\\text{-}\\alpha$, $IL\\text{-}6$ e $IFN\\text{-}\\gamma$ mantienen alto el gasto basal y activan vías catabólicas ($NF\\text{-}\\kappa B$ → proteólisis muscular ubiquitina-proteasoma + lipólisis adiposa).",
                        descarte: "Incluso tumores de pocos gramos desencadenan caquexia severa (no es simple 'robo mecánico' de calorías) y el cuadro persiste pese a nutrición parenteral adecuada si no se controla el tumor.",
                        perla: "En la caquexia se pierde simultáneamente músculo esquelético y grasa (sarcopenia), mientras en el ayuno simple el organismo prioriza conservar la masa proteica muscular."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Masa mamaria en mujer joven con antecedentes familiares",
            vinetaInicial: "Mujer de 33 años, cuya madre y tía materna tuvieron cáncer de ovario y mama antes de los 45 años, consulta por un nódulo mamario de rápido crecimiento. La biopsia confirma carcinoma ductal invasor triple negativo y el estudio genético identifica una mutación patogénica germinal en $BRCA1$ con pérdida del alelo sano en el tejido tumoral.",
            etapas: [
                {
                    fase: "Mecanismo de susceptibilidad hereditaria",
                    pregunta: "¿Por qué heredar una copia mutada de $BRCA1$ predispone a tumores precoces y qué vía de mantenimiento genómico fracasa al perderse el segundo alelo?",
                    opciones: [
                        "Opera como gen supresor recesivo a nivel celular (dos golpes): al perder ambos alelos falla la reparación por recombinación homóloga de roturas dobles, disparando inestabilidad.",
                        "Opera como oncogén dominante en línea germinal: una copia alterada activa la telomerasa e induce proliferación ductal sin perder el alelo sano.",
                        "La pérdida de $BRCA1$ inactiva el sistema de reparación de apareamientos erróneos ($MMR$), generando inestabilidad de microsatélites por errores de la ADN polimerasa sin afectar las roturas de doble hebra.",
                        "La mutación germinal de $BRCA1$ suprime la transcripción del gen $RB1$ en todas las células somáticas, permitiendo cruzar el punto de control $G_1/S$ mientras mantiene intacta la reparación homóloga del ADN."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "$BRCA1$ y $BRCA2$ son genes supresores tumorales de tipo 'cuidador' (caretakers): requieren perder ambos alelos en la célula diana (hipótesis de los dos golpes de Knudson). Su pérdida inactiva la recombinación homóloga (reparación fiel de roturas de doble hebra), obligando a usar vías propensas a error (unión de extremos no homólogos) y acumulando reordenamientos cromosómicos masivos.",
                        descarte: "El sistema de reparación de apareamientos erróneos ($MMR$: $MLH1/MSH2$, síndrome de Lynch) repara errores de bases individuales y produce inestabilidad de microsatélites, mientras $BRCA1/2$ repara roturas de doble hebra.",
                        perla: "Los genes supresores se dividen funcionalmente en guardianes del ciclo ('gatekeepers', como $RB1$ y $APC$) y cuidadores del genoma ('caretakers', como $BRCA1$, $BRCA2$ y $MMR$)."
                    }
                },
                {
                    fase: "Evolución molecular del tumor",
                    evolucion: "La secuenciación del tumor detecta además pérdida bialélica de $TP53$. Pese a presentar múltiples fracturas cromosómicas visibles en la histología, las células neoplásicas continúan dividiéndose rápidamente sin detenerse ni sufrir muerte celular masiva.",
                    pregunta: "¿Qué consecuencia molecular directa de perder $p53$ permite que una célula con grave daño genómico sobreviva y complete la mitosis?",
                    opciones: [
                        "Deja de transcribir $p21$ (permitiendo que ciclinas-CDK fosforilen $RB$ y liberen $E2F$ hacia fase S) y fracasa en inducir genes proapoptóticos como $BAX$ y $PUMA$ ante el daño irreparable.",
                        "Aumenta la expresión de $p21$ y mantiene hipofosforilada la proteína $RB$, lo que secuestra a $E2F$ y desvía a la célula hacia una fase $G_0$ resistente que impide la acción de caspasas ejecutoras.",
                        "Sobreactiva la transcripción de $BAX$ y $BAK$ pero bloquea el proteasoma celular, acumulando complejos ciclina-CDK que reparan las roturas de doble hebra durante la fase M sin detener el ciclo.",
                        "Inhibe directamente la expresión de $MYC$ y $BCL2$, acelerando el acortamiento de los telómeros para forzar una división celular rápida antes de que actúen las nucleasas apoptóticas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En una célula normal, el daño de ADN activa sensores ($ATM/ATR$) que estabilizan $p53$ → (1) $p53$ induce $p21$ (inhibidor de CDK) manteniendo $RB$ hipofosforilada para frenar en $G_1/S$ y reparar; (2) si el daño es irreparable, induce $BAX/PUMA$ (apoptosis) o senescencia. Sin $p53$, la célula ignora ambos frenos y hereda genomas fracturados.",
                        descarte: "La proteína $RB$ detiene el ciclo cuando está hipofosforilada (secuestrando $E2F$); al perderse $p53/p21$, $RB$ queda hiperfosforilada y libera $E2F$ para entrar a fase S.",
                        perla: "La pérdida combinada de un cuidador del genoma ($BRCA1$) y del guardián apoptótico ($TP53$) explica la agresividad y alta inestabilidad cromosómica de los carcinomas triple negativos."
                    }
                },
                {
                    fase: "Estrategia terapéutica de precisión",
                    evolucion: "Tras la quimioterapia inicial, la paciente recibe mantenimiento con un fármaco oral inhibidor de la enzima $PARP$ (olaparib), logrando una respuesta selectiva notable sobre las células tumorales con toxicidad moderada en tejidos sanos.",
                    pregunta: "¿Cómo explota el inhibidor de $PARP$ el defecto previo en $BRCA1$ mediante el principio de letalidad sintética?",
                    opciones: [
                        "Bloquea la reparación de roturas de hebra simple (que al replicarse devienen roturas dobles): la célula sana las repara con su alelo $BRCA1$, pero la tumoral sin recombinación homóloga colapsa.",
                        "Se une selectivamente al dominio mutado de $p53$ para restaurar su conformación activa en el tumor, induciendo $p21$ y apoptosis sin afectar a las células sanas que expresan $p53$ normal.",
                        "Inhibe directamente la recombinación homóloga en todo el organismo, volviendo más vulnerables a las células tumorales debido a que su tasa mitótica supera a la de la médula ósea.",
                        "Aumenta la degradación de los complejos $PARP$ unidos al $ARN$ mensajero de $BRCA1$, impidiendo la traducción de receptores hormonales en el tumor mientras preserva la síntesis proteica en tejido sano."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Letalidad sintética: las células dependen de $PARP$ para reparar roturas de hebra simple y de $BRCA1/2$ (recombinación homóloga) para roturas de doble hebra. Al inhibir $PARP$, las roturas simples persisten y colapsan las horquillas de replicación en roturas dobles: la célula sana ($BRCA1^{+/-}$) sobrevive usando su alelo sano; la tumoral ($BRCA1^{-/-}$) acumula roturas letales y muere.",
                        descarte: "Los inhibidores de $PARP$ no reactivan la proteína $p53$ mutada ni inhiben directamente la recombinación homóloga; su selectividad nace de bloquear la vía de rescate complementaria en un tumor ya deficiente en $BRCA$.",
                        perla: "El mecanismo más común de resistencia adquirida a inhibidores de $PARP$ son mutaciones secundarias de reversión en $BRCA1/2$ que restauran parcialmente el marco de lectura y la recombinación homóloga."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Masa sólida hipervascular y estudio por PET-CT",
            vinetaInicial: "Hombre de 61 años consulta por hematuria indolora y dolor lumbar. La tomografía revela un tumor renal sólido de $7\\text{ cm}$ con un centro necrótico rodeado por un anillo intensamente vascularizado. Un PET-CT con fluorodesoxiglucosa ($^{18}\\text{F-FDG}$) muestra captación muy elevada de glucosa en la periferia tumoral bien perfundida.",
            etapas: [
                {
                    fase: "Interpretación del metabolismo tumoral",
                    pregunta: "¿Por qué las células tumorales bien oxigenadas mantienen una glucólisis acelerada con producción de lactato (efecto Warburg) pese a rendir mucho menos ATP por glucosa?",
                    opciones: [
                        "La alta velocidad glucolítica permite desviar intermediarios (glucosa-6-fosfato, 3-fosfoglicerato) hacia ribosa, $NADPH$, aminoácidos y lípidos para biosíntesis celular, mientras el lactato acidifica el microambiente.",
                        "Porque todas las células malignas pierden irreversiblemente sus mitocondrias y enzimas del ciclo de Krebs durante la transformación inicial, quedando obligadas a depender de fermentación láctica para obtener ATP.",
                        "Porque el efecto Warburg produce más ATP neto por mol de glucosa que la fosforilación oxidativa cuando la expresión de $GLUT1$ supera la capacidad de transporte de oxígeno de la hemoglobina.",
                        "Porque la captación masiva de glucosa inhibe la vía de las pentosas fosfato y reduce el $NADPH$, generando estrés oxidativo controlado que acelera el paso de la fase $G_2$ hacia la mitosis."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Una célula en proliferación rápida necesita duplicar ADN, membranas y proteínas (biomasa), no solo maximizar ATP. Impulsadas por oncogenes ($MYC$, $PI3K/AKT/mTOR$), las células tumorales sobreexpresan $GLUT1$ y desvían intermediarios glucolíticos a la vía de las pentosas fosfato (ribosa y $NADPH$) y síntesis lipídica/aminoacídica; además, el lactato exportado baja el pH extracelular y suprime linfocitos T.",
                        descarte: "Las células tumorales conservan mitocondrias funcionales (usan el ciclo de Krebs para generar citrato y precursores biosintéticos), y la glucólisis rinde mucho menos ATP por glucosa ($2$ vs. $\\sim 32$) que la fosforilación oxidativa.",
                        perla: "La alta expresión de $GLUT1$ y hexocinasa II atrapa la $^{18}\\text{F-FDG}$ fosforilada dentro de las células neoplásicas, fundamento diagnóstico del PET-CT oncológico."
                    }
                },
                {
                    fase: "Análisis de la región central y neovasculatura",
                    evolucion: "El análisis genético del tumor renal detecta pérdida del gen supresor $VHL$ (von Hippel-Lindau). La histología muestra vasos tumorales dilatados, tortuosos, con escasos pericitos y fuga de plasma que eleva notablemente la presión intersticial.",
                    pregunta: "¿Qué circuito molecular explica la hipervascularización desorganizada de este tumor y qué paradoja terapéutica genera esa neovasculatura?",
                    opciones: [
                        "Perder $VHL$ impide degradar $HIF\\text{-}1\\alpha$ y dispara $VEGF$; los vasos inmaduros y permeables elevan la presión intersticial, sostienen focos hipóxicos y frenan la entrega de fármacos.",
                        "La pérdida de $VHL$ acelera la degradación proteasomal de $HIF\\text{-}1\\alpha$ reduciendo $VEGF$, lo que fuerza a las arteriolas sanas vecinas a hipertrofiarse y formar vasos maduros que impiden la intravasación tumoral.",
                        "El exceso sostenido de $VEGF$ recluta gran densidad de pericitos y engruesa la membrana basal capilar, reduciendo la permeabilidad vascular y bloqueando el paso de anticuerpos hacia el intersticio tumoral.",
                        "La hipoxia nuclear induce trombospondina-1 y angiostatina en los fibroblastos estromales, generando vasos tortuosos de baja presión intersticial que aumentan la sensibilidad del centro tumoral a la radioterapia."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En normoxia, $HIF\\text{-}1\\alpha$ es hidroxilado y marcado para degradación proteasomal por el complejo $VHL$. Si hay hipoxia o pérdida de $VHL$ (clásico del carcinoma renal de células claras), $HIF\\text{-}1\\alpha$ se acumula y dispara $VEGF\\text{-}A$ y enzimas glucolíticas. El desequilibrio angiogénico crea vasos sin pericitos, permeables y caóticos que elevan la presión intersticial, agravan la hipoxia local (resistencia a radioterapia) y frenan la entrada uniforme de fármacos.",
                        descarte: "La trombospondina-1 y la angiostatina son factores antiangiogénicos (no proangiogénicos), y los vasos tumorales carecen de cobertura madura de pericitos (por eso fugan plasma y facilitan la intravasación metastásica).",
                        perla: "El oxígeno es necesario para fijar el daño por radicales libres de la radioterapia; por eso las zonas hipóxicas intratumorales son hasta 3 veces más radiorresistentes."
                    }
                },
                {
                    fase: "Respuesta y adaptación frente a terapia antiangiogénica",
                    evolucion: "El paciente inicia un fármaco anti-$VEGF$ combinado con terapia sistémica. Durante las primeras semanas mejora el flujo efectivo hacia el tumor, pero desarrolla hipertensión arterial ($164/98\\text{ mmHg}$) y proteinuria; meses después el tumor reanuda su crecimiento invadiendo tejidos vecinos.",
                    pregunta: "¿Qué explica la mejoría transitoria inicial de perfusión, la hipertensión como efecto adverso de clase y el posterior escape tumoral?",
                    opciones: [
                        "Bloquear $VEGF$ normaliza vasos transitoriamente (baja la presión intersticial), pero reduce $NO$ endotelial y daña podocitos (HTA/proteinuria); luego la hipoxia selecciona vías alternas ($FGF/PDGF$).",
                        "El anti-$VEGF$ cierra el $100\\%$ de los capilares tumorales desde el primer día impidiendo toda llegada de fármacos, causa HTA por liberación de renina tumoral y fracasa porque el tumor deja de usar glucólisis.",
                        "La hipertensión arterial refleja un efecto inótropo positivo directo del anticuerpo sobre receptores $\\beta_1$ cardíacos, mientras el escape tumoral ocurre al reactivarse el gen supresor $VHL$ en las células hipóxicas.",
                        "Bloquear $VEGF$ dilata la vasculatura sistémica activando el eje SRAA (HTA refleja), y el tumor escapa al diferenciarse los fibroblastos estromales en eritrocitos que oxigenan directamente el núcleo necrótico."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fisiopatología de terapias anti-$VEGF$: (1) Ventana de normalización vascular: podar vasos inmaduros permeables baja la presión intersticial y mejora temporalmente la oxigenación y entrega de otros fármacos; (2) Toxicidad de mecanismo: $VEGF$ mantiene fisiológicamente la síntesis endotelial de $NO$ y la salud podocitaria glomerular (su bloqueo causa vasoconstricción/HTA y proteinuria); (3) Escape: la hipoxia sostenida selecciona factores angiogénicos alternos ($FGF$, $PDGF$, $ANG2$) y mayor invasividad.",
                        descarte: "La HTA por anti-$VEGF$ se debe a pérdida de vasodilatación dependiente de $NO$ y rarefacción capilar (no a estímulo $\\beta_1$ cardíaco ni vasodilatación sistémica), y un gen supresor delecionado como $VHL$ no se reactiva espontáneamente.",
                        perla: "En terapias dirigidas modernas, los efectos adversos frecuentes suelen ser 'on-target' (consecuencia directa de inhibir la función fisiológica normal del blanco en tejidos sanos)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Adenopatías generalizadas progresivas y terapia celular avanzada",
            vinetaInicial: "Hombre de 58 años consulta por adenopatías cervicales y axilares indoloras de 2 años de evolución que aumentan progresivamente de tamaño. La biopsia ganglionar muestra proliferación nodular de linfocitos B $CD19^+$ con bajo índice mitótico ($Ki\\text{-}67$ bajo), translocación $t(14;18)$ con sobreexpresión de $BCL2$ y alta actividad de telomerasa ($TERT$).",
            etapas: [
                {
                    fase: "Cinética tumoral e inmortalidad replicativa",
                    pregunta: "¿Cómo logra crecer progresivamente esta neoplasia pese a tener un índice mitótico bajo, y qué función cumple la reactivación de telomerasa ($TERT$)?",
                    opciones: [
                        "$BCL2$ estabiliza la membrana mitocondrial bloqueando $BAX/BAK$ (acumulación celular por evasión de apoptosis), mientras $TERT$ mantiene la longitud telomérica evitando senescencia y crisis cromosómica.",
                        "$BCL2$ acelera el paso por el punto de control $G_2/M$ elevando la tasa de división sin modificar la apoptosis, mientras $TERT$ degrada los telómeros acortados para impedir la activación del receptor $Fas$.",
                        "$BCL2$ bloquea la vía extrínseca mediada por caspasa-8 en la membrana plasmática, mientras $TERT$ sustituye a la ADN polimerasa reparando roturas de doble hebra en linfocitos que ya superaron la crisis.",
                        "El bajo índice $Ki\\text{-}67$ demuestra que el crecimiento ganglionar se debe a edema exudativo por citocinas, mientras $BCL2$ y $TERT$ mantienen a los linfocitos B detenidos permanentemente en fase $G_0$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Dos pilares (hallmarks) clave del cáncer: (1) Evasión de muerte celular: la translocación $t(14;18)$ coloca $BCL2$ bajo el promotor de inmunoglobulinas → bloqueo de $BAX/BAK$ y de la salida de citocromo c (vía intrínseca) → el tumor crece por acumulación de células longevas aunque se dividan lento; (2) Inmortalidad replicativa: reactivar telomerasa ($TERT$) compensa el acortamiento telomérico en cada ciclo y evita el límite de Hayflick (senescencia/crisis).",
                        descarte: "$BCL2$ actúa sobre la vía intrínseca mitocondrial (no sobre caspasa-8 de la vía extrínseca) y no acelera el ciclo mitótico; la telomerasa alarga las repeticiones $TTAGGG$ de los extremos cromosómicos, no los degrada.",
                        perla: "Los fármacos miméticos de BH3 (como venetoclax) se unen directamente al bolsillo de $BCL2$ liberando proteínas proapoptóticas para desbloquear la vía intrínseca."
                    }
                },
                {
                    fase: "Transformación refractaria y diseño de terapia celular",
                    evolucion: "Tres años después el linfoma se transforma en una variante agresiva refractaria a quimioterapia. La biopsia evidencia pérdida completa de expresión de $MHC\\text{-}I$ en las células tumorales, aunque conservan intensa expresión superficial de $CD19$. Se indica terapia con linfocitos T autólogos modificados ($CAR\\text{-}T$ anti-$CD19$).",
                    pregunta: "¿Por qué la pérdida de $MHC\\text{-}I$ permitía al tumor evadir linfocitos T citotóxicos endógenos y cómo logra la tecnología $CAR\\text{-}T$ superar este obstáculo?",
                    opciones: [
                        "Sin $MHC\\text{-}I$ el tumor oculta neoantígenos al receptor $TCR$ convencional; el receptor quimérico $CAR$ usa un dominio de anticuerpo que reconoce $CD19$ de superficie de forma independiente de $MHC$ y activa $CD3\\zeta$ más coestimulación.",
                        "La pérdida de $MHC\\text{-}I$ impide la acción de los linfocitos B plasmáticos; las células $CAR\\text{-}T$ superan el bloqueo secretando $IFN\\text{-}\\gamma$ para reinducir $MHC\\text{-}II$ antes de destruir el tumor mediante anticuerpos $IgG$.",
                        "Sin $MHC\\text{-}I$ el tumor activa receptores inhibitorios $PD\\text{-}1$ en células NK; la terapia $CAR\\text{-}T$ inserta copias sanas del gen $MHC\\text{-}I$ en las células malignas para que vuelvan a ser reconocidas por linfocitos $CD4^+$.",
                        "El receptor $CAR$ reemplaza al $TCR$ uniéndose a fragmentos peptídicos de $CD19$ presentados en $MHC\\text{-}II$ tumoral, omitiendo la necesidad de dominios coestimuladores ($CD28/4\\text{-}1BB$) para expandirse in vivo."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Los linfocitos T $CD8^+$ endógenos solo reconocen péptidos presentados en $MHC\\text{-}I$; perder $MHC\\text{-}I$ (ej. mutación en $\\beta_2$-microglobulina) es un escape inmune clásico. El receptor quimérico $CAR$ fusiona un fragmento de anticuerpo extracelular (scFv anti-$CD19$, reconocimiento directo sin $MHC$) con dominios intracelulares de señalización ($CD3\\zeta$) y coestimulación ($CD28$ o $4\\text{-}1BB$), permitiendo activación, expansión y citólisis masiva.",
                        descarte: "Sin dominios coestimuladores ($CD28/4\\text{-}1BB$) las células $CAR\\text{-}T$ de primera generación fracasaban en expandirse y persistir; además, perder $MHC\\text{-}I$ quita una señal inhibitoria sobre células NK (en realidad las desinhibe), y la terapia $CAR\\text{-}T$ modifica linfocitos T del paciente, no edita genes del tumor.",
                        perla: "El principal mecanismo de recaída tras terapia $CAR\\text{-}T$ anti-$CD19$ es la selección de clones tumorales que pierden o mutan el epítopo $CD19$ ('escape antigénico')."
                    }
                },
                {
                    fase: "Complicaciones agudas post-infusión",
                    evolucion: "Cuatro días tras la infusión de $CAR\\text{-}T$, el paciente desarrolla fiebre de $40.1^\\circ\\text{C}$, hipotensión ($80/44\\text{ mmHg}$), hipoxemia y ferritina muy elevada. En paralelo, su laboratorio muestra ácido úrico de $13.5\\text{ mg/dL}$, fosfato de $7.8\\text{ mg/dL}$, potasio de $6.1\\text{ mEq/L}$ y calcio de $6.9\\text{ mg/dL}$.",
                    pregunta: "¿Qué dos síndromes fisiopatológicos coexisten en este paciente y cómo se explica la caída del calcio sérico junto con la fiebre y el shock?",
                    opciones: [
                        "Síndrome de liberación de citocinas (tormenta macrofágica de $IL\\text{-}6$ con fiebre/vasoplejía, tratable anti-$IL\\text{-}6R$) más síndrome de lisis tumoral (fuga de $K^+$, purinas y $PO_4^{3-}$ que precipita $Ca^{2+}$).",
                        "Shock anafiláctico mediado por $IgE$ contra el vector viral (fiebre e hipotensión) más hiperparatiroidismo agudo inducido por las células $CAR\\text{-}T$, que eleva el fosfato y el potasio provocando hipocalcemia secundaria.",
                        "Síndrome de liberación de citocinas mediado por histamina mastocitaria más insuficiencia suprarrenal aguda por infiltración tumoral, explicando la hiperkalemia, la hiperuricemia y la caída del calcio iónico.",
                        "Aplasia de linfocitos B con hipogammaglobulinemia fulminante causando sepsis bacteriana (fiebre/shock), sumada a falla renal prerrenal pura que explica la hiperfosfemia y la hipocalcemia sin lisis celular."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Doble emergencia oncológica real: (1) Síndrome de liberación de citocinas (CRS): el $IFN\\text{-}\\gamma$ y $GM\\text{-}CSF$ de las células $CAR\\text{-}T$ activan macrófagos del huésped liberando torrentes de $IL\\text{-}6$ e $IL\\text{-}1$ → fiebre, fuga capilar y shock vasodilatado (se controla con anti-$IL\\text{-}6R$, tocilizumab); (2) Síndrome de lisis tumoral (SLT): la destrucción masiva de linfocitos libera $K^+$, purinas (→ ácido úrico) y $PO_4^{3-}$ intracelular; el exceso de fosfato forma complejos con el $Ca^{2+}$ plasmático causando hipocalcemia secundaria.",
                        descarte: "La combinación exacta de ↑$K^+$, ↑$PO_4^{3-}$, ↑ácido úrico y ↓$Ca^{2+}$ es la tétrada bioquímica clásica del síndrome de lisis tumoral (el hiperparatiroidismo cursaría con ↑$Ca^{2+}$ y ↓$PO_4^{3-}$), y el CRS es una tormenta inflamatoria macrofágica ($IL\\text{-}6$), no una anafilaxia por $IgE$.",
                        perla: "Recordar la tétrada de lisis tumoral por origen intracelular: sube todo lo que abunda dentro de la célula ($K^+$, $PO_4^{3-}$, ADN → ácido úrico) y baja el $Ca^{2+}$ al precipitar con el fosfato."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 4: CARDIOVASCULAR
    // ==========================================
    cardio: [
        {
            titulo: "Caso 1: Dolor torácico opresivo en reposo",
            vinetaInicial: "Hombre de 60 años, diabético y fumador, consulta en urgencias por dolor torácico opresivo intenso de 90 minutos de evolución en reposo, irradiado al brazo izquierdo, acompañado de diaforesis y náuseas. El ECG muestra elevación del segmento ST en $V_1\\text{-}V_4$ y la troponina I de alta sensibilidad se encuentra muy elevada.",
            etapas: [
                {
                    fase: "Evaluación en urgencias",
                    pregunta: "¿Qué evento coronario explica el supradesnivel del ST y la elevación enzimática frente a una angina estable?",
                    opciones: [
                        "Ruptura o erosión de una placa aterosclerótica vulnerable con trombosis coronaria oclusiva completa, causando isquemia transmural severa y pérdida irreversible de integridad de membrana en los cardiomiocitos.",
                        "Crecimiento lento y concéntrico de una placa fibrosa estable hasta superar el $80\\%$ de la luz, generando isquemia subendocárdica reversible con fuga transitoria de troponinas sin muerte celular.",
                        "Vasoespasmo focal transitorio de las arteriolas subendocárdicas sin lesión endotelial ni trombo epicárdico, que eleva el segmento ST por hiperpolarización diastólica de las fibras de Purkinje.",
                        "Aumento brusco de la demanda miocárdica de oxígeno en una coronaria con estenosis fija del $50\\%$, provocando necrosis subendocárdica limitada que se manifiesta clásicamente con supradesnivel del ST."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Supradesnivel del ST + troponina alta = infarto agudo de miocardio transmural (IAMCEST). Su mecanismo es la ruptura de una placa vulnerable rica en lípidos y macrófagos con formación de un trombo oclusivo total en la arteria epicárdica (descendente anterior en $V_1\\text{-}V_4$).",
                        descarte: "Una placa estable fija produce angina de esfuerzo con troponinas negativas, y la isquemia/necrosis limitada al subendocardio produce infradesnivel del ST (IAMSEST), no supradesnivel transmural.",
                        perla: "La elevación de troponinas cardíacas refleja ruptura del sarcolema (necrosis irreversible), diferenciando infarto de angina inestable."
                    }
                },
                {
                    fase: "Evolución a las 16 horas",
                    evolucion: "A las 16 horas, pese a la reperfusión tardía, el paciente presenta disnea súbita, $FR\\text{ }32\\text{ rpm}$, $PA\\text{ }92/60\\text{ mmHg}$, extremidades frías, crepitaciones hasta campos pulmonares medios y $SatO_2\\text{ }87\\%$.",
                    pregunta: "¿Qué mecanismo hemodinámico explica simultáneamente las extremidades frías y las crepitaciones pulmonares?",
                    opciones: [
                        "La pérdida aguda de miocardio funcional causa falla anterógrada (caída del gasto cardíaco con vasoconstricción simpática periférica: extremidades frías) y falla retrógrada (aumento de $PTDVI$ y $PCP$ con edema pulmonar hidrostático).",
                        "La necrosis miocárdica libera citocinas que inducen $iNOS$ sistémica y shock distributivo vasodilatado (piel fría por fuga capilar), mientras el daño inflamatorio rompe la barrera alveolocapilar generando edema exudativo con $PCP$ normal.",
                        "La disfunción aguda del ventrículo derecho eleva la presión venosa central congestionando retrógradamente los capilares pulmonares, mientras cae la resistencia vascular periférica enfriando las extremidades.",
                        "La liberación masiva de péptido natriurético tipo B ($BNP$) produce vasodilatación esplácnica severa con hipotensión y trasudación alveolar secundaria a caída aguda de la presión oncótica plasmática."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "El infarto extenso desplaza hacia abajo la curva de Frank-Starling del VI: hacia adelante cae el gasto cardíaco → activación simpática y vasoconstricción periférica (piel fría/oliguria); hacia atrás sube la $PTDVI$ → ↑$P_{AI}$ → ↑$PCP > 25\\text{ mmHg}$ → edema pulmonar hidrostático (crepitaciones).",
                        descarte: "La falla derecha pura congestiona el territorio venoso sistémico (yugulares, hígado, tobillos), no el lecho pulmonar; y el shock cardiogénico cursa con $RVP$ alta y $PCP$ elevada (al contrario del shock séptico vasodilatado).",
                        perla: "Este perfil hemodinámico se clasifica como paciente frío (hipoperfundido) y húmedo (congestivo), el escenario de mayor mortalidad en falla cardíaca aguda."
                    }
                },
                {
                    fase: "Seguimiento a los 3 meses",
                    evolucion: "A los 3 meses el paciente está estable con $FEVI\\text{ }36\\%$. Se mantiene terapia con un inhibidor de la ECA (enalapril), un betabloqueador (bisoprolol) y un antagonista del receptor mineralocorticoide (espironolactona).",
                    pregunta: "¿Por qué esta combinación farmacológica modifica favorablemente el remodelado ventricular post-infarto?",
                    opciones: [
                        "Reduce la poscarga y precarga y bloquea los estímulos tróficos, profibróticos y arritmogénicos de Angiotensina II, aldosterona y catecolaminas sobre el miocardio viable, frenando la dilatación progresiva.",
                        "Aumenta de forma sostenida la disponibilidad intracelular de $Ca^{2+}$ y el inotropismo del miocardio remanente, elevando la frecuencia cardíaca basal para normalizar el gasto cardíaco en reposo.",
                        "Estimula la entrada en fase S y mitosis de los cardiomiocitos del borde de la cicatriz (hiperplasia compensatoria) mientras dilata de forma preferencial la circulación pulmonar sin alterar la poscarga sistémica.",
                        "Eleva la resistencia vascular periférica para sostener la presión de perfusión coronaria diastólica, impidiendo la activación compensatoria de los péptidos natriuréticos auriculares y ventriculares."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La cicatriz fibrosa no se contrae y sobrecarga el miocardio sano restante. Bloquear el eje SRAA (IECA + espironolactona) y el exceso adrenérgico (betabloqueador) reduce estrés parietal, fibrosis intersticial, consumo de $O_2$ y muerte súbita arrítmica.",
                        descarte: "Los cardiomiocitos adultos responden por hipertrofia (no hiperplasia regenerativa masiva), y estimular crónicamente el inotropismo/frecuencia cardíaca aumenta la demanda de $O_2$, las arritmias y la mortalidad.",
                        perla: "Los mecanismos compensatorios neurohumorales (SNS y SRAA) salvan la presión en un sangrado agudo, pero cronificados en la insuficiencia cardíaca se vuelven el motor principal del deterioro."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Disnea de esfuerzo en paciente con hipertensión de larga data",
            vinetaInicial: "Hombre de 64 años con hipertensión arterial severa sin adherencia al tratamiento desde hace 14 años consulta por disnea al subir un piso de escaleras. Su ecocardiograma informa engrosamiento marcado del tabique y pared posterior del VI, cavidad ventricular pequeña, aurícula izquierda dilatada y $FEVI$ de $64\\%$.",
            etapas: [
                {
                    fase: "Interpretación ecocardiográfica",
                    pregunta: "¿Cómo se explica la presencia de síntomas congestivos de insuficiencia cardíaca pese a una fracción de eyección de $64\\%$?",
                    opciones: [
                        "Disfunción diastólica ($FEVI$ preservada): la hipertrofia concéntrica y la fibrosis vuelven rígido al VI, exigiendo presiones de llenado altas que se transmiten a la aurícula izquierda y capilares pulmonares.",
                        "Falla ventricular derecha aislada (cor pulmonale), ya que una $FEVI$ de $64\\%$ descarta compromiso hemodinámico del corazón izquierdo y atribuye la disnea a hipertensión arterial pulmonar primaria.",
                        "Insuficiencia cardíaca por remodelado excéntrico temprano: la sobrecarga crónica de presión añadió sarcómeros en serie reduciendo el espesor parietal y generando insuficiencia mitral con cavidad dilatada.",
                        "Estado hiperdinámico de alto gasto en el que una $FEVI$ de $64\\%$ acorta excesivamente la sístole e impide el vaciamiento completo de la aurícula izquierda hacia la aorta durante la fase diastólica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "HTA crónica (sobrecarga de presión) → sarcómeros en paralelo (hipertrofia concéntrica) + fibrosis intersticial → ventrículo rígido que requiere presiones diastólicas muy altas para llenarse → dilatación de la aurícula izquierda y congestión venosa pulmonar, aun cuando el porcentaje expulsado ($FEVI$) sea normal.",
                        descarte: "La sobrecarga de presión induce hipertrofia concéntrica (sarcómeros en paralelo, pared gruesa y cavidad pequeña), no excéntrica; y una $FEVI$ preservada no descarta en absoluto insuficiencia cardíaca.",
                        perla: "La dilatación de la aurícula izquierda funciona como marcador estructural de presiones telediastólicas del VI crónicamente elevadas."
                    }
                },
                {
                    fase: "Consulta en urgencias meses después",
                    evolucion: "Meses después ingresa a urgencias por dolor torácico anterior súbito de intensidad máxima, descrito como desgarrante, irradiado a la región interescapular. Presenta $PA\\text{ }210/118\\text{ mmHg}$ en brazo derecho, $168/94\\text{ mmHg}$ en brazo izquierdo y un soplo diastólico nuevo en foco aórtico.",
                    pregunta: "¿Qué evento vascular agudo explica el dolor desgarrante, la asimetría de presiones entre brazos y el soplo diastólico aórtico?",
                    opciones: [
                        "Disección aórtica proximal: un desgarro intimal permite que la sangre separe la capa media debilitada, comprometiendo la subclavia izquierda y dilatando la raíz aórtica (insuficiencia aórtica aguda).",
                        "Rotura contenida de un aneurisma aterosclerótico de la aorta abdominal infrarrenal que transmite retrógradamente la onda de pulso, provocando estenosis funcional de la válvula aórtica y asimetría braquial.",
                        "Infarto agudo de miocardio de pared inferior con rotura de músculo papilar, generando un soplo diastólico regurgitante en foco aórtico y vasoconstricción refleja unilateral de la arteria humeral izquierda.",
                        "Vasculitis aguda de grandes vasos que ocluye por infiltrado granulomatoso la arteria subclavia izquierda y calcifica súbitamente las valvas aórticas, sin formación de falsa luz en la túnica media."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La HTA crónica debilita la túnica media aórtica: el estrés pulsátil desgarra la íntima y diseca la media formando una falsa luz. Si compromete la aorta ascendente (tipo A) puede ocluir ramas (subclavia izquierda → asimetría de PA), dilatar el anillo aórtico (soplo diastólico de insuficiencia) o romperse al pericardio (taponamiento).",
                        descarte: "La rotura de músculo papilar produce insuficiencia mitral aguda (soplo sistólico en foco mitral, no diastólico aórtico), y los aneurismas ateroscleróticos abdominales no producen soplo aórtico proximal ni asimetría de brazos.",
                        perla: "Diferencia clave: el aneurisma verdadero dilata lentamente las tres capas del vaso; la disección aguda desgarra la íntima y separa bruscamente la capa media."
                    }
                },
                {
                    fase: "Compromiso de órgano blanco durante crisis hipertensiva",
                    evolucion: "Durante la hospitalización con cifras persistentes sobre $200/120\\text{ mmHg}$, desarrolla elevación aguda de creatinina, hematuria microscópica y edema de papila en el fondo de ojo.",
                    pregunta: "¿Qué lesión histopatológica arteriolar caracteriza esta fase acelerada y por qué perpetúa la hipertensión?",
                    opciones: [
                        "Arteriolosclerosis hiperplásica ('capas de cebolla') con necrosis fibrinoide parietal; la estenosis crítica provoca isquemia glomerular que dispara renina y perpetúa la hipertensión.",
                        "Arteriolosclerosis hialina por depósito lento de proteínas plasmáticas en la íntima sin necrosis vascular, que dilata la arteriola aferente y suprime por retroalimentación la secreción renal de renina.",
                        "Trombosis venosa renal bilateral por hipercoagulabilidad que eleva la presión oncótica glomerular, provocando proteinuria masiva de rango nefrótico con preservación intacta de la pared arteriolar.",
                        "Aterosclerosis calcificada focal de las arterias renales principales que reduce la resistencia vascular periférica y bloquea la liberación de aldosterona por atrofia del aparato yuxtaglomerular."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la hipertensión maligna el daño endotelial extremo permite fuga de fibrina a la pared (necrosis fibrinoide) y proliferación concéntrica de músculo liso ('capas de cebolla') → estenosis severa de arteriolas renales → isquemia glomerular → activación masiva de renina y Angiotensina II (círculo vicioso).",
                        descarte: "La arteriolosclerosis hialina corresponde a la HTA crónica benigna y diabetes (sin necrosis fibrinoide ni edema de papila), y la isquemia renal estimula —no suprime— la secreción de renina.",
                        perla: "El edema de papila (retinopatía grado IV) más daño agudo de órgano blanco define clínicamente la emergencia hipertensiva maligna."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Masa abdominal pulsátil y dolor torácico de esfuerzo",
            vinetaInicial: "Hombre de 70 años, fumador pesado e hipertenso, acude a control por una masa abdominal pulsátil indolora detectada en el examen físico. Una ecografía revela un aneurisma verdadero de la aorta abdominal infrarrenal de $4.4\\text{ cm}$ de diámetro con trombo mural adherido a una placa aterosclerótica extensa.",
            etapas: [
                {
                    fase: "Fisiopatología de la pared vascular",
                    pregunta: "¿Qué combinación estructural y celular explica por qué la aorta abdominal infrarrenal es el sitio predilecto para desarrollar aneurismas ateroscleróticos?",
                    opciones: [
                        "La inflamación transmural de la placa activa metaloproteinasas ($MMP\\text{-}2/9$) que degradan elastina en una túnica media que carece de vasa vasorum propios, causando isquemia y adelgazamiento parietal.",
                        "La alta densidad de vasa vasorum en la aorta abdominal infrarrenal favorece hemorragias intraparietales que separan la íntima de la media formando una falsa luz presurizada.",
                        "El flujo laminar acelerado en la bifurcación ilíaca estimula la proliferación de músculo liso en la capa media, engrosando la pared hasta volverla rígida y frágil frente a la presión diastólica.",
                        "La placa aterosclerótica bloquea la síntesis endotelial de endotelina-1 y eleva el óxido nítrico en la adventicia, induciendo dilatación funcional reversible sin degradación de elastina ni colágeno."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la aorta abdominal infrarrenal la capa media depende de difusión luminal de nutrientes (escasez de vasa vasorum). Una placa aterosclerótica gruesa bloquea esa difusión (isquemia de músculo liso) y recluta macrófagos/linfocitos que liberan $MMP\\text{-}2$ y $MMP\\text{-}9$, degradando fibras elásticas y colágeno → adelgazamiento de la media y dilatación de las tres capas (aneurisma verdadero).",
                        descarte: "La separación de la íntima y la media formando una falsa luz corresponde a disección aórtica (no a aneurisma aterosclerótico verdadero), y la pared aneurismática se adelgaza por pérdida de elastina y músculo liso, no se engruesa.",
                        perla: "Un aneurisma verdadero compromete las tres túnicas del vaso (íntima, media y adventicia); un pseudoaneurisma es una rotura de la pared contenida por tejido conectivo perivascular o coágulo."
                    }
                },
                {
                    fase: "Seguimiento ecográfico a los 18 meses",
                    evolucion: "En el control a los 18 meses el aneurisma alcanzó $6.1\\text{ cm}$ pese a que su presión arterial se mantuvo estable alrededor de $138/84\\text{ mmHg}$. El cirujano vascular indica reparación prioritaria por alto riesgo de rotura espontánea.",
                    pregunta: "Aplicando la Ley de Laplace ($T = \\frac{P \\cdot r}{h}$), ¿por qué el riesgo de expansión acelerada y rotura se dispara aunque la presión arterial no haya subido?",
                    opciones: [
                        "Al crecer el radio luminal ($r$) y adelgazarse la media ($h$), la tensión parietal ($T$) sube proporcionalmente a presión constante, generando un círculo vicioso mecánico.",
                        "Al aumentar el radio ($r$) disminuye la velocidad del flujo axial y cae la presión lateral sobre la pared, pero el trombo mural absorbe toda la tensión impidiendo la llegada de oxígeno a la adventicia.",
                        "Al dilatarse el segmento aórtico la tensión parietal ($T$) disminuye por la Ley de Laplace, pero el incremento de la resistencia vascular distal eleva la presión diastólica por encima de la sistólica.",
                        "El riesgo de rotura depende del aumento exponencial de la viscosidad sanguínea dentro del saco dilatado, ya que la tensión parietal ($T$) permanece constante mientras la presión arterial ($P$) no varíe."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Ley de Laplace para un cilindro: $T = \\frac{P \\cdot r}{h}$. Incluso con $P$ constante, cada centímetro que aumenta el radio $r$ (mientras se adelgaza la pared $h$) multiplica la tensión parietal $T$ que soporta el colágeno remanente, acelerando la expansión hasta superar la resistencia mecánica (rotura).",
                        descarte: "La tensión parietal no permanece constante al cambiar el radio ni disminuye al dilatarse el vaso; precisamente por la relación directa con $r$ e inversa con $h$, los aneurismas mayores de $5.5\\text{ cm}$ crecen más rápido y se rompen con mayor frecuencia.",
                        perla: "El trombo mural laminado dentro del saco aneurismático no protege mecánicamente contra la rotura y además aumenta la hipoxia y proteólisis inflamatoria de la pared subyacente."
                    }
                },
                {
                    fase: "Evaluación cardiovascular preoperatoria",
                    evolucion: "Durante la evaluación preoperatoria el paciente refiere dolor opresivo retroesternal cada vez que sube dos pisos rápido, cediendo a los 3 minutos de reposo. La coronariografía muestra una placa fibrosa estable que obstruye el $80\\%$ de la arteria coronaria derecha, con troponinas negativas.",
                    pregunta: "¿Por qué este paciente tolera el reposo sin dolor pero desarrolla isquemia subendocárdica predecible al aumentar la frecuencia cardíaca durante el esfuerzo?",
                    opciones: [
                        "En reposo las arteriolas distales ya agotaron su reserva vasodilatadora; al ejercitarse sube la demanda ($MVO_2$) y la taquicardia acorta la diástole, fase crítica de perfusión del miocardio subendocárdico.",
                        "La placa estable del $80\\%$ sufre ruptura y trombosis transitoria en cada esfuerzo por elevación de catecolaminas, lisándose el trombo espontáneamente a los 3 minutos de reposo sin liberar troponinas.",
                        "Durante el esfuerzo la taquicardia prolonga la fase diastólica y comprime las arterias epicárdicas externas, desviando la perfusión desde el epicardio hacia el subendocardio sin modificar la demanda de oxígeno.",
                        "El subendocardio se perfunde principalmente durante la sístole isovolumétrica, por lo que al aumentar la contractilidad en ejercicio cae la presión intracavitaria y disminuye el gradiente de flujo coronario."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Angina estable (balance oferta/demanda): tras una estenosis fija del $80\\%$, las arteriolas distales ya están máximamente dilatadas por metabolitos locales (adenosina) en reposo. Al hacer ejercicio sube $MVO_2$ (FC, contractilidad, tensión parietal) y la taquicardia acorta preferentemente la diástole (cuando se irriga el VI, pues en sístole la presión intramiocárdica comprime los vasos subendocárdicos).",
                        descarte: "La ruptura de placa con trombosis corresponde a síndromes coronarios agudos (angina inestable/IAM), no a angina de esfuerzo reproducible; y la taquicardia acorta la diástole, reduciendo el tiempo de perfusión coronaria.",
                        perla: "Los betabloqueadores alivian la angina estable por doble vía fisiológica: reducen la demanda de $O_2$ (↓FC y contractilidad) y prolongan la diástole aumentando el tiempo de llenado coronario."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Compromiso inflamatorio vascular en dos perfiles clínicos",
            vinetaInicial: "Mujer de 73 años consulta por cefalea temporal unilateral reciente, dolor mandibular al masticar (claudicación mandibular), febrícula y un episodio transitorio de pérdida visual en el ojo derecho. Presenta VHS de $102\\text{ mm/h}$ y la biopsia de arteria temporal evidencia inflamación granulomatosa transmural con fragmentación de la lámina elástica interna.",
            etapas: [
                {
                    fase: "Mecanismo de isquemia en grandes vasos",
                    pregunta: "¿Qué mecanismo inmunopatológico explica la obstrucción arterial y el riesgo de ceguera irreversible en esta paciente?",
                    opciones: [
                        "Respuesta inmune celular mediada por linfocitos T $CD4^+$ (Th1/Th17) y macrófagos contra la pared arterial genera inflamación granulomatosa y proliferación intimal estenosante en ramas carotídeas y oftálmica.",
                        "Depósito subendotelial masivo de complejos inmunes $IgA$ y activación del complemento $C5b\\text{-}9$ lisa las células musculares lisas de la arteria temporal formando trombos rojos sin infiltrado linfocitario.",
                        "Autoanticuerpos $c\\text{-}ANCA$ activan neutrófilos circulantes dentro de los capilares retinianos causando necrosis fibrinoide pauciinmune sin comprometer la arteria temporal ni las ramas carotídeas.",
                        "Hiperplasia fibromuscular no inflamatoria inducida por hipertensión arterial calcifica la lámina elástica interna y eleva secundariamente la VHS por isquemia del músculo masetero."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Arteritis de células gigantes (vasculitis de grandes vasos): células dendríticas residentes en la pared arterial activan linfocitos T $CD4^+$ (Th1/Th17) y reclutan macrófagos (células gigantes multinucleadas) → fragmentación de la lámina elástica interna + hiperplasia miointimal estenosante → isquemia de ramas de la carótida externa (claudicación mandibular) y arteria oftálmica (ceguera).",
                        descarte: "Las vasculitis asociadas a ANCA y por complejos inmunes $IgA$ afectan vasos pequeños (capilares, vénulas, arteriolas), no grandes ramas carotídeas con inflamación granulomatosa de células gigantes.",
                        perla: "El compromiso de la arteria temporal es segmentario ('en parches'), por lo que una biopsia negativa corta no descarta completamente el diagnóstico si la sospecha clínica es alta."
                    }
                },
                {
                    fase: "Contraste con compromiso de pequeños vasos",
                    evolucion: "En la misma semana ingresa un hombre de 54 años con púrpura palpable en extremidades inferiores, epistaxis crónica destructiva, nódulos pulmonares cavitados y glomerulonefritis rápidamente progresiva. La biopsia renal muestra necrosis fibrinoide con escaso depósito de inmunoglobulinas (pauciinmune) y serología positiva para $c\\text{-}ANCA$ (anti-proteinasa 3).",
                    pregunta: "¿Cómo desencadenan los anticuerpos ANCA la destrucción vascular necrosante en ausencia de grandes depósitos de inmunocomplejos?",
                    opciones: [
                        "Citocinas exponen enzimas granulares ($PR3/MPO$) en la membrana del neutrófilo; los ANCA las entrecruzan activando desgranulación y estallido oxidativo sobre el endotelio.",
                        "Los anticuerpos ANCA se depositan primero en la membrana basal glomerular formando complejos inmunes densos que atraen linfocitos T $CD8^+$ citotóxicos encargados de inducir apoptosis endotelial limpia.",
                        "Los ANCA bloquean directamente las integrinas $\\beta_2$ impidiendo la migración neutrofílica hacia el riñón, lo que provoca trombosis microvascular secundaria a neutropenia tisular e isquemia tubular.",
                        "Los anticuerpos anti-proteinasa 3 actúan como agonistas de los receptores de endotelina-1 en arteriolas pulmonares y renales, produciendo vasoespasmo prolongado y necrosis isquémica sin desgranulación."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Vasculitis asociada a ANCA (pequeños vasos, pauciinmune): estímulos inflamatorios 'ceban' (priming) a los neutrófilos exponiendo $PR3$ o $MPO$ en su membrana plasmática → los ANCA se unen y entrecruzan esos antígenos (y receptores $Fc$) → activación intravascular prematura del neutrófilo adherido al endotelio → descarga de ROS, proteasas y NETs → necrosis fibrinoide de capilares y arteriolas.",
                        descarte: "El término 'pauciinmune' significa precisamente ausencia o escasez de depósitos de inmunoglobulinas y complemento en la pared del vaso (lo que distingue las vasculitis ANCA de las mediadas por inmunocomplejos).",
                        perla: "Los tres grandes mecanismos inmunes de vasculitis no infecciosa son: (1) complejos inmunes (vasos pequeños/medianos), (2) autoanticuerpos ANCA (pequeños vasos pauciinmunes) y (3) respuesta celular T granulomatosa (grandes vasos)."
                    }
                },
                {
                    fase: "Repercusión estructural en arterias musculares medianas",
                    evolucion: "Un tercer paciente con vasculitis necrosante segmentaria de arterias musculares medianas (poliarteritis nodosa, asociada a infección previa por virus de hepatitis B) desarrolla hipertensión arterial de inicio reciente y dolor abdominal posprandial. La angiografía renal muestra dilataciones saculares alternadas con estenosis ('en rosario').",
                    pregunta: "¿Qué secuencia fisiopatológica explica simultáneamente la aparición de microaneurismas en rosario y la hipertensión arterial en este cuadro?",
                    opciones: [
                        "La necrosis fibrinoide transmural segmentaria debilita focalmente la media (formando microaneurismas) mientras la trombosis y fibrosis estenosante causan isquemia renal que dispara la renina.",
                        "El depósito difuso de complejos inmunes en los capilares glomerulares causa síndrome nefrótico puro sin compromiso de arterias renales medianas, elevando la presión arterial por supresión de renina.",
                        "La inflamación granulomatosa engruesa uniformemente la aorta abdominal comprimiendo la vena renal izquierda, lo que genera dilataciones venosas en rosario e hipertensión por déficit de $BNP$.",
                        "La activación de linfocitos Th2 deposita colágeno en la adventicia evitando la dilatación arterial, mientras los anticuerpos anti-HBs bloquean directamente los receptores de Angiotensina II en el riñón."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la poliarteritis nodosa (vasos medianos, sin compromiso glomerular ni pulmonar clásico), la inflamación necrosante transmural segmentaria destruye la lámina elástica y la media en puntos focales → dilataciones microaneurismáticas ('cuentas de rosario'). La curación fibrosa y trombosis estenosan ramas arteriales renales → isquemia renal → ↑renina → hipertensión arterial secundaria.",
                        descarte: "La poliarteritis nodosa respeta los capilares glomerulares (no produce glomerulonefritis ni síndrome nefrótico clásico), y la isquemia renal por estenosis arterial eleva —no suprime— la actividad de renina plasmática.",
                        perla: "En una misma biopsia de poliarteritis nodosa coexisten lesiones en distintas etapas evolutivas (necrosis fibrinoide aguda, trombosis reciente y fibrosis cicatricial crónica)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Hipertensión resistente en adulto joven y congestión sistémica tardía",
            vinetaInicial: "Hombre de 41 años con hipertensión arterial severa ($178/110\\text{ mmHg}$) resistente a tres fármacos consulta por debilidad muscular y calambres frecuentes. Su laboratorio muestra $K^+ = 2.8\\text{ mEq/L}$, $HCO_3^- = 30\\text{ mEq/L}$, aldosterona plasmática marcadamente elevada y actividad de renina plasmática suprimida.",
            etapas: [
                {
                    fase: "Diferenciación fisiopatológica de la hipertensión",
                    pregunta: "¿Qué diagnóstico etiológico confirma la combinación de aldosterona elevada con renina suprimida, y cómo se distingue de una estenosis de arteria renal?",
                    opciones: [
                        "Hiperaldosteronismo primario (producción suprarrenal autónoma): la retención distal de $Na^+$ expande el volumen plasmático frenando la renina, mientras en la estenosis renal la renina está elevada.",
                        "Hipertensión renovascular bilateral (hiperaldosteronismo secundario): la hipoperfusión glomerular suprime la secreción de renina y estimula de forma directa la zona glomerulosa suprarrenal.",
                        "Feocromocitoma medular: la descarga sostenida de noradrenalina bloquea las células yuxtaglomerulares (suprimiendo renina) y activa directamente los canales ENaC del túbulo colector causando hipokalemia.",
                        "Hipertensión primaria esencial avanzada: el exceso de presión arterial dilata las arteriolas aferentes elevando la aldosterona plasmática por mecanismo independiente de volumen, con acidosis metabólica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Aldosterona alta + renina baja (razón aldosterona/renina muy alta) = producción autónoma en la corteza suprarrenal (adenoma o hiperplasia: hiperaldosteronismo primario). La aldosterona aumenta reabsorción de $Na^+$ vía ENaC (expansión de volumen e HTA → feedback negativo que suprime la renina) y secreción de $K^+$ y $H^+$ en el túbulo colector (hipokalemia + alcalosis metabólica).",
                        descarte: "En la estenosis de arteria renal también hay HTA, aldosterona alta e hipokalemia, pero el motor inicial es la isquemia renal, por lo que la renina está elevada (hiperaldosteronismo secundario); además, las catecolaminas estimulan renina vía receptores $\\beta_1$ yuxtaglomerulares.",
                        perla: "Pese a la retención de sodio, el hiperaldosteronismo primario rara vez produce edema franco gracias al fenómeno de 'escape de aldosterona' mediado por natriuresis de presión y péptido natriurético atrial ($ANP$)."
                    }
                },
                {
                    fase: "Mecanismos vasculares de la hipertensión sostenida",
                    evolucion: "Tras varios años con presión arterial mal controlada antes del diagnóstico, los estudios funcionales muestran aumento marcado de la resistencia vascular periférica total, engrosamiento de las arteriolas de resistencia y aumento de la velocidad de onda de pulso aórtica.",
                    pregunta: "¿Qué alteraciones endoteliales y parietales fijan la elevación crónica de la resistencia vascular periférica y reducen la distensibilidad aórtica?",
                    opciones: [
                        "El estrés oxidativo inactiva el $NO$ endotelial predominando endotelina-1 y remodelado arteriolar (mayor relación pared/luz), mientras la aorta pierde elastina y gana colágeno.",
                        "La hipertensión crónica aumenta la biodisponibilidad de $NO$ endotelial para compensar la presión, pero la dilatación persistente adelgaza las arteriolas y reduce la relación pared/luz elevando la resistencia.",
                        "El remodelado arteriolar aumenta el diámetro luminal interno y la distensibilidad de las grandes arterias elásticas, obligando al ventrículo izquierdo a sostener un gasto cardíaco elevado para mantener la $PA$.",
                        "La aldosterona inhibe la síntesis de colágeno en la pared aórtica y arteriolar, volviendo excesivamente distensibles las arterias musculares y disminuyendo la presión de pulso sistólica-diastólica."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la HTA crónica establecida confluyen: (1) disfunción endotelial (↑ROS por $NADPH$ oxidasa vascular que neutralizan $NO$ + ↑endotelina-1/Angiotensina II → vasoconstricción); (2) remodelado arteriolar eutrófico/hipertrófico (↑relación pared/luz, estrechando el radio $r$ y disparando $RVP \\propto 1/r^4$ según Poiseuille); (3) rigidez aórtica por degradación de elastina y fibrosis colágena (↑velocidad de onda de pulso y presión de pulso).",
                        descarte: "Por la ley de Poiseuille, la resistencia sube cuando el diámetro luminal se estrecha (mayor relación pared/luz) y cae la biodisponibilidad de $NO$, mientras la rigidez arterial aumenta la presión de pulso.",
                        perla: "La aldosterona en exceso no solo actúa en el riñón: estimula directamente receptores mineralocorticoides vasculares y miocárdicos promoviendo estrés oxidativo, disfunción endotelial y fibrosis."
                    }
                },
                {
                    fase: "Evolución tardía hacia congestión venosa sistémica",
                    evolucion: "Años después, tras desarrollar insuficiencia cardíaca izquierda crónica por cardiopatía hipertensiva e isquémica, el paciente acude por hepatomegalia dolorosa, ingurgitación yugular marcada, ascitis y edema maleolar bilateral con fóvea (insuficiencia cardíaca biventricular).",
                    pregunta: "¿Cómo desencadenó la falla izquierda previa este compromiso del ventrículo derecho y qué diferencia hemodinámica caracteriza la congestión derecha?",
                    opciones: [
                        "La hipertensión venosa pulmonar transmitida retrógradamente eleva la poscarga del ventrículo derecho hasta hacerlo claudicar, aumentando la presión auricular derecha y venosa central ($PVC$) con edema sistémico.",
                        "La falla izquierda reduce la resistencia vascular pulmonar y vacía la arteria pulmonar, provocando atrofia por desuso del ventrículo derecho y caída de la presión venosa central con edema periférico.",
                        "La ingurgitación yugular y la hepatomegalia se deben directamente a la elevación de la presión capilar pulmonar en cuña ($PCP$) sin participación del ventrículo derecho ni cambios en la presión venosa central.",
                        "El exceso de péptido natriurético tipo B ($BNP$) dilata selectivamente las venas hepáticas y yugulares generando congestión periférica, incluso con presiones telediastólicas normales en ambos ventrículos."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La causa más frecuente de insuficiencia cardíaca derecha es la insuficiencia cardíaca izquierda previa: ↑$PTDVI$ → ↑$P_{AI}$ → hipertensión pulmonar poscapilar (y remodelado vascular pulmonar) → ↑poscarga del VD → falla del VD → ↑$PTDVD$ y ↑$PVC$ → congestión venosa sistémica (ingurgitación yugular, hígado congestivo 'en nuez moscada', ascitis y edema maleolar).",
                        descarte: "En la falla derecha aislada (ej. cor pulmonale por EPOC), la $PVC$ sube y hay edema periférico/yugulares, pero la $PCP$ pulmonar permanece normal; en cambio, aquí el daño partió en el corazón izquierdo y escaló retrógradamente hacia el VD.",
                        perla: "Mientras la falla ventricular izquierda se manifiesta clínicamente hacia atrás en el pulmón (ortopnea, crepitaciones, edema pulmonar), la falla derecha se expresa hacia atrás en el territorio venoso sistémico (yugulares, hígado, extremidades)."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 5: RENAL Y SALINO
    // ==========================================
    renal: [
        {
            titulo: "Caso 1: Taquipnea, deshidratación y compromiso de conciencia",
            vinetaInicial: "Hombre de 28 años ingresa a urgencias confuso, con piel seca, FC $118\\text{ lpm}$, PA $94/60\\text{ mmHg}$ y FR $30\\text{ rpm}$ (respiraciones profundas). Gases arteriales: $pH = 7.18$, $PaCO_2 = 22\\text{ mmHg}$, $HCO_3^- = 8\\text{ mEq/L}$. Electrolitos: $Na^+ = 138\\text{ mEq/L}$, $Cl^- = 98\\text{ mEq/L}$, $K^+ = 5.4\\text{ mEq/L}$.",
            etapas: [
                {
                    fase: "Interpretación inicial de gases y electrolitos",
                    pregunta: "Al calcular la brecha aniónica ($AG = Na^+ - [Cl^- + HCO_3^-]$), ¿qué trastorno primario explica este perfil?",
                    opciones: [
                        "Acidosis metabólica con brecha aniónica elevada ($AG = 32\\text{ mEq/L}$) por ganancia neta de ácidos fijos cuyos aniones no medidos reemplazan al bicarbonato consumido.",
                        "Acidosis metabólica hiperclorémica con brecha aniónica normal ($AG = 10\\text{ mEq/L}$), característica de la pérdida directa de bicarbonato por vía intestinal o tubular renal.",
                        "Alcalosis respiratoria primaria por hiperventilación central ($PaCO_2 = 22\\text{ mmHg}$) con compensación renal máxima que ha descendido el bicarbonato hasta $8\\text{ mEq/L}$.",
                        "Acidosis mixta metabólica y respiratoria, donde la caída de $HCO_3^-$ se acompaña de retención relativa de $CO_2$ y aumento compensatorio del cloruro plasmático."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "$pH = 7.18$ (acidemia) con $HCO_3^- = 8$ confirma acidosis metabólica primaria. $AG = 138 - (98 + 8) = 32\\text{ mEq/L}$ (normal $8\\text{–}12$), demostrando acumulación de aniones no medidos (como cetoácidos o lactato).",
                        descarte: "Una alcalosis respiratoria primaria jamás sobrecompensa produciendo acidemia ($pH = 7.18$), y el cloruro está normal ($98\\text{ mEq/L}$), descartando acidosis hiperclorémica.",
                        perla: "En toda acidosis metabólica, el segundo paso obligatorio tras identificarla es calcular el Anion Gap para separar ganancia de ácidos fijos (AG alto) de pérdida de $HCO_3^-$ (AG normal)."
                    }
                },
                {
                    fase: "Evaluación de la respuesta ventilatoria",
                    evolucion: "El paciente mantiene respiraciones rápidas y profundas (respiración de Kussmaul) con una $PaCO_2$ medida de $22\\text{ mmHg}$.",
                    pregunta: "Aplicando la fórmula de Winter ($PaCO_2\\text{ esperada} = 1.5 \\times HCO_3^- + 8 \\pm 2$), ¿cómo interpretas su respuesta ventilatoria?",
                    opciones: [
                        "Compensación respiratoria fisiológicamente adecuada: la acidemia estimula quimiorreceptores reduciendo la $PaCO_2$ dentro del rango esperado ($20 \\pm 2\\text{ mmHg}$).",
                        "Alcalosis respiratoria primaria sobreagregada, ya que el descenso de la $PaCO_2$ hasta $22\\text{ mmHg}$ excede la respuesta esperada por la fórmula de Winter ($28 \\pm 2\\text{ mmHg}$).",
                        "Acidosis respiratoria concomitante por fatiga muscular inicial, pues ante un bicarbonato de $8\\text{ mEq/L}$ la $PaCO_2$ debería descender bajo $15\\text{ mmHg}$ para compensar el pH.",
                        "Compensación predominante por vía renal sin respuesta ventilatoria significativa, ya que los quimiorreceptores centrales son poco sensibles a los hidrogeniones derivados de ácidos fijos."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fórmula de Winter: $1.5(8) + 8 = 20 \\pm 2\\text{ mmHg}$ (rango esperado $18\\text{–}22\\text{ mmHg}$). Como la $PaCO_2$ real es $22\\text{ mmHg}$, la compensación respiratoria es adecuada y no hay trastorno respiratorio agregado.",
                        descarte: "Una $PaCO_2$ menor a $18\\text{ mmHg}$ indicaría alcalosis respiratoria agregada; una $PaCO_2$ mayor a $22\\text{ mmHg}$ indicaría acidosis respiratoria agregada (fatiga ventilatoria).",
                        perla: "Aunque los $H^+$ cruzan lentamente la barrera hematoencefálica, estimulan rápidamente los quimiorreceptores periféricos (cuerpos carotídeos y aórticos) gatillando la hiperventilación."
                    }
                },
                {
                    fase: "Manejo inicial y riesgo electrolítico",
                    evolucion: "Se confirma cetoacidosis diabética (glicemia $520\\text{ mg/dL}$) y se inicia reposición de volumen e infusión de insulina endovenosa sin suplementar potasio inicialmente.",
                    pregunta: "Pese a haber ingresado con $K^+ = 5.4\\text{ mEq/L}$, ¿cuál es el mayor riesgo electrolítico tras iniciar insulina y corregir la acidosis?",
                    opciones: [
                        "Hipokalemia severa con riesgo arrítmico, pues el potasio corporal total está depletado por diuresis osmótica y la insulina más la corrección del pH desplazan el $K^+$ al espacio intracelular.",
                        "Hiperkalemia progresiva de rebote, debido a que la expansión de volumen aumenta la filtración glomerular de cetoácidos y desplaza aún más $K^+$ desde el músculo hacia el plasma al normalizarse el $Na^+$.",
                        "Hipocalcemia sintomática severa con tetania, ya que la insulina estimula la entrada directa de calcio iónico al hepatocito junto con la glucosa mientras el bicarbonato precipita fosfato cálcico.",
                        "Hipernatremia osmótica progresiva al detenerse la diuresis osmótica, pues el ingreso intracelular de glucosa mediado por insulina arrastra agua hacia el espacio extracelular y concentra el $Na^+$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La acidosis y el déficit de insulina sacan $K^+$ desde las células hacia el plasma, enmascarando un gran déficit corporal total (pérdida renal por diuresis osmótica). Al administrar insulina y subir el pH, la $Na^+/K^+$-ATPasa reingresa $K^+$ bruscamente y precipita hipokalemia grave.",
                        descarte: "Al ingresar glucosa a las células con insulina, el agua sigue a la glucosa hacia el espacio intracelular (lo que tiende a subir el $Na^+$ corregido que estaba diluido, pero no explica hiperkalemia ni tetania por entrada hepática de $Ca^{2+}$).",
                        perla: "En cetoacidosis diabética, la kalemia de ingreso normal o levemente alta es una 'falsa tranquilidad': siempre se repone potasio en cuanto la diuresis es adecuada y el $K^+$ baja de $5.2\\text{ mEq/L}$."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Oliguria postoperatoria y cambios electrocardiográficos",
            vinetaInicial: "Hombre de 68 años sometido a cirugía aórtica compleja presenta hipotensión intraoperatoria prolongada. Al segundo día postoperatorio evoluciona con diuresis de $180\\text{ mL/24 h}$ y creatinina de $4.1\\text{ mg/dL}$. Orina: $Na^+ = 58\\text{ mEq/L}$, $FE_{Na} = 3.4\\%$, osmolaridad $295\\text{ mOsm/kg}$ y cilindros granulosos pardos ('en barro') en el sedimento.",
            etapas: [
                {
                    fase: "Análisis de índices urinarios",
                    pregunta: "¿Qué patrón de daño renal confirman conjuntamente estos índices urinarios y el sedimento?",
                    opciones: [
                        "Necrosis tubular aguda isquémica (IRA intrínseca): el epitelio dañado pierde capacidad de reabsorber $Na^+$ ($FE_{Na} > 2\\%$) y concentrar la orina (isostenuria), formando cilindros granulosos.",
                        "Injuria renal aguda prerrenal persistente por hipovolemia no corregida, donde la activación máxima de aldosterona y ADH eleva la excreción fraccionada de sodio por encima del $2\\%$ para defender la volemia.",
                        "Glomerulonefritis aguda post-isquémica (síndrome nefrítico), cuya firma diagnóstica en el sedimento son los cilindros granulosos pardos acompañados de $FE_{Na} > 2\\%$ y función tubular conservada.",
                        "Injuria renal aguda posrenal por obstrucción ureteral bilateral temprana, caracterizada en sus primeras 24 horas por isostenuria fija, $Na^+$ urinario superior a $40\\text{ mEq/L}$ y cilindros pardos por estasis."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Hipotensión prolongada → necrosis isquémica del túbulo proximal y rama ascendente gruesa → incapacidad de reabsorber $Na^+$ ($FE_{Na} > 2\\%$, $Na^+_u > 40$) y de concentrar la orina ($Osm_u \\approx 300$, isostenuria) + cilindros granulosos de células epiteliales descamadas.",
                        descarte: "En la IRA prerrenal la aldosterona y ADH bajan el $Na^+$ urinario ($FE_{Na} < 1\\%$) y concentran la orina ($>500\\text{ mOsm/kg}$); el síndrome nefrítico presenta cilindros hemáticos (eritrocitarios), no granulosos pardos isquémicos.",
                        perla: "Los cilindros granulosos pardos ('en barro') son patognomónicos de necrosis tubular aguda."
                    }
                },
                {
                    fase: "Repercusión cardíaca al tercer día",
                    evolucion: "Al tercer día persiste oligúrico y su potasio sérico asciende a $7.1\\text{ mEq/L}$. El monitor electrocardiográfico muestra ondas T altas y picudas, aplanamiento de la onda P y ensanchamiento progresivo del complejo QRS.",
                    pregunta: "¿Qué efecto bioeléctrico produce este exceso de $K^+$ extracelular sobre la membrana de los cardiomiocitos?",
                    opciones: [
                        "Vuelve el potencial de reposo menos negativo (despolarización parcial), inactivando compuertas de canales rápidos de $Na^+$, enlenteciendo la fase 0 (QRS ancho) y predisponiendo a fibrilación ventricular.",
                        "Hiperpolariza el potencial de membrana en reposo alejándolo del umbral (más negativo que $-100\\text{ mV}$), lo que retarda el inicio de la despolarización ventricular y ensancha progresivamente el complejo QRS.",
                        "Acorta drásticamente el potencial de acción al bloquear la entrada de $Ca^{2+}$ en la fase 2 de meseta, acelerando la conducción por el sistema His-Purkinje hasta desencadenar taquicardia supraventricular.",
                        "Desplaza el potencial umbral hacia valores más negativos manteniendo inalterado el potencial de reposo, lo que induce automatismo anormal en el nodo AV sin comprometer los canales de $Na^+$ dependientes de voltaje."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Al subir $[K^+]_e$, cae la razón $[K^+]_i/[K^+]_e$ → según la ecuación de Nernst el potencial de reposo pasa de $-90\\text{ mV}$ a valores menos negativos (ej. $-75\\text{ mV}$). Esta despolarización sostenida cierra las compuertas de inactivación de canales de $Na^+$, reduciendo la velocidad de despolarización fase 0 (QRS ancho) hasta la asistolia o fibrilación ventricular.",
                        descarte: "La hiperpolarización ocurre en la hipokalemia (no en hiperkalemia), y el QRS ancho traduce conducción ventricular enlentecida por inactivación de canales de $Na^+$, no acelerada.",
                        perla: "Progresión electrocardiográfica clásica de hiperkalemia: ondas T picudas → PR prolongado y pérdida de onda P → QRS ancho → patrón sinusoidal → fibrilación ventricular/asistolia."
                    }
                },
                {
                    fase: "Conducta terapéutica de emergencia",
                    evolucion: "El equipo administra de inmediato gluconato de calcio endovenoso seguido de insulina con glucosa endovenosa y nebulización con salbutamol ($\\beta_2$-agonista).",
                    pregunta: "¿Cuál es la diferencia mecanística fundamental entre el gluconato de calcio y la combinación insulina más salbutamol?",
                    opciones: [
                        "El calcio estabiliza el miocardio haciendo el umbral menos negativo (sin bajar el $K^+$ sérico), mientras insulina y salbutamol activan la $Na^+/K^+$-ATPasa para redistribuir $K^+$ hacia las células.",
                        "El gluconato de calcio quela el potasio extracelular promoviendo su excreción glomerular inmediata, mientras insulina y salbutamol bloquean los canales lentos de $Ca^{2+}$ del nodo sinusal para prevenir bradicardia.",
                        "El calcio hiperpolariza directamente el potencial de reposo abriendo canales rectificadores de $K^+$, mientras insulina y salbutamol aumentan la secreción distal en el túbulo colector reduciendo el potasio corporal total.",
                        "Tanto el gluconato de calcio como el salbutamol estabilizan el potencial de membrana sin modificar la kalemia, reservándose la insulina para estimular la eliminación fecal de $K^+$ en el colon distal."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Tres pasos fisiológicos en hiperkalemia grave: (1) Proteger membrana cardíaca: $Ca^{2+}$ EV hace el umbral menos negativo, restaurando la brecha reposo-umbral en segundos sin alterar la kalemia; (2) Redistribuir al espacio intracelular: insulina y $\\beta_2$-agonistas activan la $Na^+/K^+$-ATPasa; (3) Eliminar del organismo: diuréticos de asa, quelantes intestinales o diálisis.",
                        descarte: "Ninguno de los tres fármacos administrados reduce el potasio corporal total: si el paciente sigue anúrico, el $K^+$ volverá a elevarse cuando pase el efecto redistributivo de la insulina y el salbutamol.",
                        perla: "Los cambios en el ECG (en especial ensanchamiento del QRS o pérdida de onda P) son la indicación inmediata de gluconato de calcio endovenoso."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Edema periorbitario matutino y orina espumosa",
            vinetaInicial: "Mujer de 40 años consulta por 3 semanas de edema periorbitario al despertar, edema maleolar blando con fóvea y orina persistentemente espumosa. Su PA es $122/76\\text{ mmHg}$. Laboratorio: proteinuria de $6.2\\text{ g/24 h}$, albúmina sérica de $1.9\\text{ g/dL}$, colesterol LDL de $248\\text{ mg/dL}$ y sedimento urinario con cuerpos ovales grasos, sin cilindros hemáticos.",
            etapas: [
                {
                    fase: "Mecanismo del edema y perfil lipídico",
                    pregunta: "¿Qué alteración en la barrera de filtración explica conjuntamente la proteinuria masiva, el edema blando y la hiperlipidemia severa?",
                    opciones: [
                        "Lesión podocitaria con pérdida de la barrera de carga/tamaño: la albuminuria desploma la presión oncótica plasmática (edema) y estimula la síntesis hepática compensatoria de lipoproteínas.",
                        "Proliferación inflamatoria endocapilar con rotura de capilares glomerulares: la caída abrupta de la $VFG$ retiene sodio y agua (edema) mientras bloquea la excreción renal de colesterol LDL.",
                        "Daño tubular proximal que impide reabsorber proteínas de bajo peso molecular: el aumento de presión oncótica intersticial drena lípidos hacia el plasma desde el tejido adiposo periférico.",
                        "Hiperfiltración glomerular por vasodilatación aferente que arrastra albúmina intacta y lipoproteínas por presión hidrostática, activando la lipólisis muscular para sostener la volemia."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Síndrome nefrótico clásico: daño de podocitos y pérdida de cargas negativas (heparán sulfato) → proteinuria masiva ($>3.5\\text{ g/24 h}$) → hipoalbuminemia → cae la presión oncótica plasmática ($\\pi_c$) → paso de líquido al intersticio (edema) + activación secundaria de SRAA. Como respuesta a la baja presión oncótica, el hígado incrementa la síntesis global de proteínas, incluyendo apolipoproteínas y VLDL/LDL (hiperlipidemia y lipiduria con cuerpos ovales grasos).",
                        descarte: "La inflamación endocapilar con caída de $VFG$ y retención primaria de sodio/HTA corresponde al síndrome nefrítico (no cursa con proteinuria de $6.2\\text{ g/24 h}$ ni cuerpos ovales grasos), y el riñón no excreta colesterol LDL intacto.",
                        perla: "Además de la caída oncótica ('underfill'), en muchos pacientes nefróticos existe activación directa de canales ENaC en el túbulo colector por proteasas urinarias ('overfill'), agravando la retención de sodio."
                    }
                },
                {
                    fase: "Complicación aguda en la hospitalización",
                    evolucion: "Al décimo día de evolución, la paciente presenta súbitamente dolor intenso en flanco izquierdo, hematuria macroscópica nueva y deterioro rápido de la creatinina. Una angio-TC confirma trombosis aguda de la vena renal izquierda.",
                    pregunta: "¿Qué consecuencia directa de la pérdida proteica glomerular predispone a este estado protrombótico severo?",
                    opciones: [
                        "Pérdida urinaria de anticoagulantes naturales de tamaño similar a la albúmina (especialmente antitrombina III), sumada a mayor síntesis hepática de fibrinógeno y factores procoagulantes.",
                        "La hipoalbuminemia activa directamente la cascada extrínseca al exponer factor tisular en los podocitos, mientras el exceso de colesterol LDL precipita en el lumen venoso formando el trombo.",
                        "La retención urinaria de antitrombina III y proteína S por caída de la $VFG$ inhibe la fibrinólisis endotelial, elevando la viscosidad sanguínea en la vena renal por exceso de albúmina.",
                        "La depleción de volumen extracelular induce trombocitopenia severa por hiperesplenismo, lo que dispara una activación refleja del factor VIII en la arteria renal izquierda."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La barrera glomerular rota no pierde solo albúmina: deja escapar proteínas plasmáticas de peso molecular similar o menor, entre ellas antitrombina III, proteína C y proteína S (anticoagulantes fisiológicos) e inmunoglobulinas $IgG$ (riesgo de infecciones por gérmenes encapsulados). Simultáneamente el hígado sobreactivo fabrica más fibrinógeno y factores V/VIII → estado de hipercoagulabilidad (trombosis de vena renal y TEP).",
                        descarte: "La antitrombina III se pierde por la orina (no se retiene), la albúmina plasmática está baja (no elevada) y el síndrome nefrótico cursa con agregabilidad plaquetaria aumentada, no trombocitopenia por hiperesplenismo.",
                        perla: "La trombosis de vena renal es especialmente característica de la nefropatía membranosa y debe sospecharse ante dolor lumbar agudo + hematuria nueva en un paciente nefrótico."
                    }
                },
                {
                    fase: "Contraste con un segundo perfil glomerular",
                    evolucion: "En la sala contigua se atiende a un niño de 10 años que, dos semanas tras una faringitis estreptocócica, consulta por orina color café oscuro, PA de $146/94\\text{ mmHg}$, creatinina elevada, proteinuria moderada ($1.1\\text{ g/24 h}$) y sedimento con eritrocitos dismórficos y cilindros hemáticos.",
                    pregunta: "¿Qué diferencia fisiopatológica central distingue este cuadro del de la paciente anterior respecto al origen de la hipertensión y el hallazgo urinario?",
                    opciones: [
                        "El depósito de inmunocomplejos gatilla inflamación proliferativa que rompe capilares glomerulares (eritrocitos dismórficos/cilindros hemáticos) y reduce la $VFG$, causando retención primaria de $Na^+$ y agua (HTA).",
                        "La fusión aislada de pedicelos sin inflamación permite el paso pasivo de eritrocitos intactos al espacio de Bowman, elevando la presión arterial por activación refleja de renina ante la hipoalbuminemia.",
                        "La infección estreptocócica produce necrosis tubular aguda tóxica con cilindros hemáticos por descamación epitelial, elevando la presión arterial mediante hiperaldosteronismo primario suprarrenal.",
                        "El sangrado proviene de la mucosa vesical irritada por complejos inmunes circulantes, mientras la hipertensión resulta de vasoconstricción aferente mediada por pérdida masiva de proteínas en la orina."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Síndrome nefrítico agudo (glomerulonefritis postestreptocócica): complejos inmunes activan complemento (↓$C3$) y reclutan neutrófilos/proliferación celular → (1) rotura de la pared capilar glomerular → eritrocitos deformados al cruzar las brechas (dismórficos/acantocitos) que se moldean en el túbulo formando cilindros hemáticos; (2) caída aguda del área de filtración ($\\downarrow VFG$) → retención primaria de $Na^+$ y agua → expansión de volemia e HTA.",
                        descarte: "La hematuria de vía urinaria baja (vejiga/próstata) muestra eritrocitos de forma normal sin cilindros hemáticos; y en el síndrome nefrítico la HTA es volumen-dependiente (con renina habitualmente baja o suprimida), no por hipoalbuminemia masiva.",
                        perla: "Resumen diferencial clave: Nefrótico = daño podocitario → proteinuria $>3.5\\text{ g/d}$, hipoalbuminemia, edema intenso, hiperlipidemia y trombosis; Nefrítico = inflamación capilar → hematuria dismórfica/cilindros hemáticos, oliguria, ↓$VFG$ e HTA."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Deterioro renal progresivo en paciente con diabetes de larga data",
            vinetaInicial: "Hombre de 61 años con diabetes mellitus tipo 2 e hipertensión de 16 años de evolución acude a control de nefrología. En los últimos 4 años su $VFG$ ha caído progresivamente desde $62$ hasta $24\\text{ mL/min/1.73 m}^2$, con albuminuria persistente de $1.4\\text{ g/día}$.",
            etapas: [
                {
                    fase: "Mecanismo de progresión y protección glomerular",
                    pregunta: "¿Por qué la pérdida inicial de nefronas acelera por sí sola el daño de las nefronas sanas remanentes, y cómo frena este proceso un antagonista del receptor de Angiotensina II (ARA-II)?",
                    opciones: [
                        "Las nefronas remanentes compensan con hiperfiltración e hipertensión intraglomerular (barotrauma y esclerosis); el ARA-II dilata la arteriola eferente bajando esa presión.",
                        "Las nefronas sanas sufren vasoconstricción aferente crónica por falta de prostaglandinas causando atrofia isquémica; el ARA-II dilata la arteriola aferente aumentando la $VFG$ y el flujo plasmático.",
                        "La pérdida de nefronas suprime el eje SRAA local reduciendo la presión de filtración en las nefronas remanentes; el ARA-II contrae la arteriola eferente para restaurar el gradiente de presión capilar.",
                        "La hiperfiltración protege mecánicamente a los podocitos al barrer proteínas acumuladas, por lo que el ARA-II beneficia al riñón al inhibir la reabsorción proximal de glucosa y bajar la glicemia."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Hipótesis de la hiperfiltración adaptativa (Brenner): al perder masa nefronal, las nefronas restantes dilatan su arteriola aferente y contraen la eferente (vía Angiotensina II) para sostener la $VFG$ total. Esa hipertensión intraglomerular crónica genera barotrauma podocitario, proteinuria tóxica para el túbulo y glomeruloesclerosis progresiva. Bloquear Angiotensina II (IECA o ARA-II) dilata preferentemente la arteriola eferente, baja la presión intraglomerular y frena la progresión.",
                        descarte: "Bloquear Angiotensina II dilata la arteriola eferente (lo que suele causar un descenso inicial leve y esperable de la $VFG$ a cambio de preservar nefronas a largo plazo), no la contrae ni baja la glicemia.",
                        perla: "La proteinuria no es solo un marcador de daño: las proteínas filtradas en exceso son endocitadas por el túbulo proximal y activan vías inflamatorias y profibróticas ($NF\\text{-}\\kappa B$, $TGF\\text{-}\\beta$) que aceleran la fibrosis intersticial."
                    }
                },
                {
                    fase: "Complicaciones endocrino-metabólicas en estadio 4",
                    evolucion: "Un año después su $VFG$ llega a $16\\text{ mL/min}$. Presenta fatiga y palidez con hemoglobina de $9.1\\text{ g/dL}$ ($VCM = 88\\text{ fL}$, normocítica normocrómica), fosfato de $6.3\\text{ mg/dL}$, calcio de $8.1\\text{ mg/dL}$ y $PTH$ de $340\\text{ pg/mL}$.",
                    pregunta: "¿Qué fallas endocrinas y excretoras del parénquima renal explican conjuntamente la anemia normocítica y la elevación marcada de $PTH$?",
                    opciones: [
                        "Cae la $EPO$ intersticial causando anemia hipoproliferativa, mientras retener fosfato ($\\uparrow FGF\\text{-}23$) y perder $1\\alpha$-hidroxilasa ($\\downarrow$calcitriol) bajan el $Ca^{2+}$ libre disparando $PTH$.",
                        "La uremia produce hemólisis intravascular acelerada (anemia normocítica), mientras el exceso de calcitriol producido por las nefronas hiperfiltrantes estimula directamente las paratiroides para retener fosfato.",
                        "La pérdida urinaria de vitamina $B_{12}$ y folato impide la maduración eritroide, mientras la hiperexcreción de fosfato por exceso de $FGF\\text{-}23$ induce hipocalcemia y bloquea la secreción de $PTH$.",
                        "La insuficiencia renal suprime la producción hepática de eritropoyetina y eleva la absorción intestinal de calcio, provocando hiperparatiroidismo primario por calcificación de las glándulas paratiroides."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "El riñón cumple funciones endocrinas esenciales que claudican en la IRC avanzada: (1) células intersticiales peritubulares dejan de producir $EPO$ → menor estímulo de progenitores eritroides medulares → anemia normocítica normocrómica; (2) cae la excreción de $PO_4^{3-}$ (↑$FGF\\text{-}23$ temprano) y falla la $1\\alpha$-hidroxilasa renal (↓calcitriol activo) → menor absorción intestinal de $Ca^{2+}$ y formación de complejos $Ca\\text{-}PO_4$ → ↓$Ca^{2+}$ libre → hiperparatiroidismo secundario (osteodistrofia renal).",
                        descarte: "El déficit de $B_{12}$/folato da anemia macrocítica ($VCM > 100\\text{ fL}$), no normocítica ($88\\text{ fL}$); la $EPO$ en el adulto se produce mayoritariamente en el riñón (no en el hígado); y el calcitriol está disminuido, no aumentado.",
                        perla: "El $FGF\\text{-}23$ (secretado por osteocitos) sube incluso antes que la $PTH$ en la IRC para forzar fosfaturia, pero tiene el efecto colateral de inhibir aún más la $1\\alpha$-hidroxilasa renal."
                    }
                },
                {
                    fase: "Alteración ácido-base en enfermedad renal crónica avanzada",
                    evolucion: "Sus exámenes actuales también revelan $pH = 7.31$, $HCO_3^- = 16\\text{ mEq/L}$, $PaCO_2 = 33\\text{ mmHg}$ y $Na^+ = 139\\text{ mEq/L}$, $Cl^- = 105\\text{ mEq/L}$ ($AG = 18\\text{ mEq/L}$), sin diarrea ni cetoacidosis.",
                    pregunta: "¿Qué falla tubular renal sostiene esta acidosis metabólica crónica y por qué empeora simultáneamente la pérdida de masa ósea y muscular?",
                    opciones: [
                        "Cae la masa tubular capaz de generar $NH_4^+$ para excretar ácidos fijos (más retención de sulfatos/fosfatos); la acidemia moviliza tampón cálcico óseo y activa proteólisis muscular.",
                        "El daño glomerular impide filtrar ácidos orgánicos volátiles ($CO_2$), obligando al hueso a captar bicarbonato plasmático y acelerando la mineralización ósea a expensas del calcio sérico.",
                        "La hiperfiltración remanente provoca bicarbonaturia masiva por fallo de la anhidrasa carbónica distal, elevando la excreción de $NH_4^+$ por encima de lo normal y generando una acidosis sin repercusión ósea.",
                        "El exceso de $PTH$ bloquea la compensación respiratoria manteniendo la $PaCO_2$ en $33\\text{ mmHg}$, mientras la retención de sodio desplaza los hidrogeniones desde el músculo hacia el plasma."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Cada día el metabolismo proteico produce $\\sim 1\\text{ mEq/kg}$ de ácidos fijos que el riñón debe eliminar excretando $NH_4^+$ y acidez titulable para regenerar $HCO_3^-$. Al caer las nefronas funcionales fracasa la amoniogénesis total (acidosis inicial hiperclorémica que al bajar la $VFG < 20$ suma aniones urémicos retenidos como sulfatos y fosfatos → $AG$ elevado). Como tampón crónico, el organismo libera sales alcalinas del hueso (agravando la desmineralización) y activa degradación proteica muscular.",
                        descarte: "El $CO_2$ es un ácido volátil eliminado por los pulmones (no por filtración glomerular), la compensación respiratoria aquí es adecuada (Winter: $1.5[16]+8 = 32 \\pm 2\\text{ mmHg}$), y en la IRC la excreción total de $NH_4^+$ está disminuida, no aumentada.",
                        perla: "Corregir la acidosis metabólica crónica en la IRC con bicarbonato oral ayuda a frenar la pérdida de masa muscular, proteger el hueso y enlentecer la caída de la $VFG$."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Confusión aguda, hiponatremia severa y manejo del agua libre",
            vinetaInicial: "Mujer de 66 años hospitalizada por neumonía grave evoluciona a lo largo de 4 días con náuseas, cefalea y confusión progresiva. Al examen presenta PA $126/78\\text{ mmHg}$, mucosas húmedas, sin ortostatismo ni edemas periféricos (clínicamente euvolémica). Laboratorio: $Na^+ = 114\\text{ mEq/L}$, osmolaridad plasmática $242\\text{ mOsm/kg}$, osmolaridad urinaria $540\\text{ mOsm/kg}$ y $Na^+$ urinario $68\\text{ mEq/L}$.",
            etapas: [
                {
                    fase: "Interpretación osmolar y urinaria",
                    pregunta: "Pese a que el sodio plasmático está muy bajo ($114\\text{ mEq/L}$), ¿por qué la orina está concentrada ($540\\text{ mOsm/kg}$) y excreta abundante sodio ($68\\text{ mEq/L}$) sin que la paciente presente edemas?",
                    opciones: [
                        "La ADH no osmótica inserta $AQP2$ reteniendo agua libre (plasma diluido y orina concentrada); la leve expansión inicial inhibe el SRAA y eleva $ANP$, excretando sodio sin edema.",
                        "La hiponatremia se debe a hipovolemia oculta por la neumonía, situación en la que el exceso de aldosterona retiene agua libre vía $AQP2$ mientras fuerza la excreción urinaria de sodio sobre $60\\text{ mEq/L}$.",
                        "Se trata de polidipsia primaria por ingesta excesiva de agua, cuadro donde la supresión total de ADH concentra la orina por encima de $500\\text{ mOsm/kg}$ y aumenta la natriuresis.",
                        "La paciente presenta pseudohiponatremia por hiperglicemia o hiperlipidemia con osmolaridad plasmática normal, en la que el riñón excreta sodio normalmente sin intervención de la ADH."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fisiopatología del SIADH (secreción inapropiada de ADH, ej. por patología pulmonar o SNC): ADH alta independiente de osmolaridad → inserción sostenida de canales $AQP2$ en el túbulo colector → reabsorción de agua libre → cae la osmolaridad plasmática ($242$) mientras la orina queda inapropiadamente concentrada ($540$). La discreta expansión de volumen inhibe renina/aldosterona y activa péptidos natriuréticos ($ANP$) → natriuresis ($Na^+_u > 40\\text{ mEq/L}$) → euvolemia clínica (sin edemas).",
                        descarte: "En la hipovolemia real la aldosterona está alta y el $Na^+$ urinario es bajo ($<20\\text{ mEq/L}$); en la polidipsia primaria la ADH se suprime produciendo orina muy diluida ($<100\\text{ mOsm/kg}$); y la osmolaridad plasmática medida de $242\\text{ mOsm/kg}$ confirma hiponatremia hipotónica verdadera (descarta pseudohiponatremia).",
                        perla: "Regla diagnóstica del SIADH: hiponatremia hipotónica + paciente euvolémico + orina inapropiadamente concentrada ($>100\\text{ mOsm/kg}$) + $Na^+$ urinario elevado ($>40\\text{ mEq/L}$), descartando falla renal, tiroidea y suprarrenal."
                    }
                },
                {
                    fase: "Efecto paradójico de la fluidoterapia isotónica",
                    evolucion: "Antes de confirmar el diagnóstico, un médico indica $1\\text{ litro}$ de solución salina isotónica ($NaCl\\text{ }0.9\\%$, osmolaridad $\\sim 308\\text{ mOsm/kg}$). Seis horas después, el sodio sérico no sube sino que desciende de $114$ a $111\\text{ mEq/L}$.",
                    pregunta: "¿Qué mecanismo nefronal explica que administrar solución salina al $0.9\\%$ haya empeorado paradójicamente la hiponatremia?",
                    opciones: [
                        "Al superar la osmolaridad urinaria fija ($540\\text{ mOsm/kg}$) a la del suero ($308\\text{ mOsm/kg}$), el riñón excreta el $NaCl$ infundido en menor volumen y retiene el agua libre sobrante (desalación).",
                        "La solución salina al $0.9\\%$ estimula los osmorreceptores hipotalámicos inhibiendo la ADH de golpe, lo que produce una diuresis acuosa masiva que arrastra sodio plasmático y baja la natremia.",
                        "El exceso de cloruro del suero fisiológico bloquea los canales $AQP2$ del colector generando alcalosis metabólica, lo que desplaza sodio masivamente hacia el interior de los eritrocitos y neuronas.",
                        "Al ser una solución hipotónica respecto al plasma de la paciente ($242\\text{ mOsm/kg}$), el suero fisiológico diluye directamente el compartimiento intravascular sin ser procesado por el riñón."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fenómeno de desalación en el SIADH: al infundir $1\\text{ L}$ de $NaCl\\text{ }0.9\\%$ ingresan $\\sim 308\\text{ mOsm}$ de solutos en $1\\text{ L}$ de agua. Como el paciente está euvolémico, el riñón excreta esos $308\\text{ mOsm}$ de $NaCl$, pero al tener la orina fijada por la ADH en $540\\text{ mOsm/kg}$, solo necesita $\\sim 570\\text{ mL}$ de agua para eliminarlos → los restantes $\\sim 430\\text{ mL}$ de agua libre quedan retenidos en el cuerpo, bajando aún más el $Na^+$ sérico.",
                        descarte: "Si se inhibiera la ADH y ocurriera diuresis acuosa, el $Na^+$ plasmático subiría rápidamente (no bajaría); y el suero salino al $0.9\\%$ ($308\\text{ mOsm/kg}$) es en realidad hipertónico respecto al plasma diluido ($242\\text{ mOsm/kg}$), pero sigue siendo menos concentrado que la orina ($540\\text{ mOsm/kg}$).",
                        perla: "Por este principio fisiológico, en el SIADH el tratamiento base es la restricción de agua libre (y en casos sintomáticos graves, pequeños bolos controlados de solución salina hipertónica al $3\\%$, cuya osmolaridad de $1.026\\text{ mOsm/kg}$ sí supera a la urinaria)."
                    }
                },
                {
                    fase: "Adaptación cerebral y límite de velocidad de corrección",
                    evolucion: "Al tratarse de una hiponatremia instaurada a lo largo de 4 días (crónica, $>48\\text{ horas}$), el equipo calcula cuidadosamente la reposición con solución salina hipertónica al $3\\%$ para no elevar el $Na^+$ sérico más de $6\\text{–}8\\text{ mEq/L}$ en las primeras $24\\text{ horas}$.",
                    pregunta: "¿Qué mecanismo previo de defensa osmótica del encéfalo obliga a limitar estrictamente la velocidad de ascenso del sodio en esta paciente?",
                    opciones: [
                        "Para evitar edema durante esos 4 días, las neuronas expulsaron electrolitos y osmolitos orgánicos; subir el $Na^+$ rápido las deshidrata bruscamente causando desmielinización osmótica.",
                        "Durante la hiponatremia crónica las neuronas acumulan exceso de sodio y osmolitos orgánicos intracelulares, de modo que una corrección rápida induce entrada súbita de agua y herniación cerebral por edema.",
                        "La hiponatremia sostenida destruye las uniones estrechas de la barrera hematoencefálica permitiendo que el suero hipertónico al $3\\%$ ingrese libremente al líquido cefalorraquídeo y precipite hemorragia pontina.",
                        "La restricción de velocidad busca impedir que el riñón sufra necrosis tubular aguda por hiperosmolaridad medular, ya que el encéfalo reabsorbe los osmolitos perdidos en menos de dos horas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Adaptación osmótica cerebral en dos fases: en hiponatremia aguda ($<48\\text{ h}$) el agua entra a las neuronas causando riesgo de edema cerebral. Si persiste $>48\\text{ h}$ (crónica), el encéfalo se adapta expulsando $K^+$, $Cl^-$ y osmolitos orgánicos (glutamato, taurina, mioinositol) para igualar la baja osmolaridad plasmática y recuperar su volumen normal. Recuperar esos osmolitos tarda días: corregir el $Na^+$ demasiado rápido ($>8\\text{–}10\\text{ mEq/L/24 h}$) extrae agua abruptamente de las células cerebrales, causando contracción osmótica, apoptosis de oligodendrocitos y síndrome de desmielinización osmótica (mielinólisis pontina).",
                        descarte: "El edema y la herniación son el peligro de la hiponatremia aguda sin tratar, mientras que la desmielinización osmótica es el peligro de la corrección demasiado rápida de una hiponatremia crónica (por deshidratación celular, no por edema).",
                        perla: "Si una paciente con hiponatremia crónica comienza inesperadamente a orinar abundante agua diluida (caída súbita de ADH al resolverse la causa), el $Na^+$ puede autocorregirse peligrosamente rápido y a veces requiere incluso desmopresina o dextrosa para frenar el ascenso."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 6: SISTEMA RESPIRATORIO
    // ==========================================
    respiratorio: [
        {
            titulo: "Caso 1: Disnea progresiva y sibilancias en fumador crónico",
            vinetaInicial: "Hombre de 69 años, ex fumador pesado con EPOC severo, consulta por 3 días de aumento de disnea, tos con expectoración purulenta y sibilancias difusas. Al ingreso respirando aire ambiental ($FiO_2\\text{ }0.21$) presenta: $pH = 7.36$, $PaCO_2 = 54\\text{ mmHg}$, $HCO_3^- = 30\\text{ mEq/L}$ y $PaO_2 = 52\\text{ mmHg}$.",
            etapas: [
                {
                    fase: "Interpretación de gases basales",
                    pregunta: "¿Qué revelan conjuntamente la $PaCO_2$ de $54\\text{ mmHg}$, el $HCO_3^-$ de $30\\text{ mEq/L}$ y el $pH$ de $7.36$ sobre el estado ventilatorio del paciente?",
                    opciones: [
                        "Acidosis respiratoria crónica compensada: la obstrucción crónica al flujo espiratorio e hiperinsuflación sostienen hipoventilación alveolar que el riñón ha compensado elevando la reabsorción de $HCO_3^-$ durante días.",
                        "Acidosis respiratoria aguda iniciada en las últimas horas de la exacerbación, ya que el aumento rápido de $CO_2$ genera $HCO_3^-$ instantáneamente vía anhidrasa carbónica eritrocitaria elevándolo hasta $30\\text{ mEq/L}$.",
                        "Alcalosis metabólica primaria compensada por hipoventilación alveolar, ya que el bicarbonato elevado ($30\\text{ mEq/L}$) frena los quimiorreceptores centrales y retiene $CO_2$ hasta aproximar el pH a $7.36$.",
                        "Trastorno restrictivo puro con hiperventilación compensatoria, donde la caída de $PaO_2$ estimula la amoniogénesis renal para elevar el bicarbonato y contrarrestar la alcalemia inicial."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En una acidosis respiratoria aguda, el $HCO_3^-$ sube solo $\\sim 1\\text{ mEq/L}$ por cada $10\\text{ mmHg}$ de $PaCO_2$ (llegaría a $\\sim 25.4\\text{ mEq/L}$). En la forma crónica (3–5 días de compensación renal) sube $\\sim 3.5\\text{–}4\\text{ mEq/L}$ por cada $10\\text{ mmHg}$ (llegando a $\\sim 30\\text{ mEq/L}$ con pH cercano a $7.36$).",
                        descarte: "En una alcalosis metabólica primaria el pH estaría del lado alcalino ($>7.40$, nunca $7.36$), porque la compensación fisiológica no sobrecorrige el pH hacia el lado opuesto.",
                        perla: "El valor del $HCO_3^-$ en gases arteriales permite estimar si la hipercapnia es aguda (horas) o crónica (días/semanas)."
                    }
                },
                {
                    fase: "Análisis del intercambio gaseoso",
                    evolucion: "La ecuación del gas alveolar arroja $PAO_2 \\approx 82.5\\text{ mmHg}$, dando un gradiente alvéolo-arterial $P(A\\text{-}a)O_2 = 30.5\\text{ mmHg}$ (elevado para su edad). Al administrar $O_2$ controlado al $28\\%$, su $PaO_2$ sube rápidamente a $72\\text{ mmHg}$.",
                    pregunta: "¿Qué mecanismo de hipoxemia confirman el gradiente $P(A\\text{-}a)O_2$ elevado y la rápida respuesta al oxígeno al $28\\%$?",
                    opciones: [
                        "Existe desajuste $V/Q$ bajo (unidades hipoventiladas pero abiertas por broncoespasmo y secreciones) sumado a la hipoventilación; la buena respuesta al $O_2$ descarta que predomine un shunt verdadero.",
                        "La hipoxemia obedece a hipoventilación alveolar pura con parénquima preservado, mecanismo que se caracteriza por ensanchar el gradiente $P(A\\text{-}a)O_2$ y corregir fácilmente al incrementar la $FiO_2$.",
                        "Predomina un cortocircuito (shunt) intrapulmonar derecha-izquierda ($V/Q = 0$) por atelectasias basales, el cual eleva el gradiente $P(A\\text{-}a)O_2$ y responde proporcionalmente al subir la $FiO_2$ al $28\\%$.",
                        "Existe una alteración primaria de la difusión por engrosamiento intersticial sin compromiso de $V/Q$, hallazgo compatible con la elevación típica del gradiente $P(A\\text{-}a)O_2$ cuando la $PaCO_2$ supera $50\\text{ mmHg}$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Dos pasos diagnósticos: (1) Gradiente $P(A\\text{-}a)O_2$ elevado ($30.5\\text{ mmHg}$) demuestra alteración intrínseca del intercambio (no solo hipoventilación pura); (2) La excelente corrección con $FiO_2\\text{ }0.28$ confirma que el $O_2$ logra llegar a los alvéolos mal ventilados (desajuste $V/Q$ bajo), descartando shunt verdadero.",
                        descarte: "La hipoventilación pura mantiene un gradiente $P(A\\text{-}a)O_2$ normal (como en sobredosis de opioides), mientras el shunt verdadero ($V/Q = 0$) es refractario al oxígeno suplementario.",
                        perla: "El límite superior normal del gradiente $P(A\\text{-}a)O_2$ en aire ambiental se aproxima por $\\text{Edad}/4 + 4$ (hasta $\\sim 21\\text{ mmHg}$ a los 69 años)."
                    }
                },
                {
                    fase: "Deterioro tras cambio de dispositivo",
                    evolucion: "Durante el traslado se cambia inadvertidamente a una mascarilla con reservorio ($FiO_2 > 0.80$). Una hora después está obnubilado, con $SatO_2$ de $99\\%$, pero los nuevos gases muestran $pH = 7.21$ y $PaCO_2 = 76\\text{ mmHg}$.",
                    pregunta: "¿Qué mecanismos fisiopatológicos explican este aumento agudo de la $PaCO_2$ tras administrar oxígeno en exceso?",
                    opciones: [
                        "La hiperoxia revierte la vasoconstricción pulmonar hipóxica (empeorando $V/Q$ y aumentando el espacio muerto) y activa el efecto Haldane (la oxihemoglobina libera $CO_2$ al plasma), elevando la $PaCO_2$.",
                        "El efecto Bohr desplaza la curva de disociación hacia la derecha, aumentando la afinidad de la hemoglobina saturada por el $CO_2$ e impidiendo su descarga hacia el alvéolo durante el paso capilar.",
                        "La elevada $FiO_2$ desencadena vasoconstricción pulmonar refleja generalizada que sobrecarga al ventrículo derecho y reduce el gasto cardíaco, impidiendo el transporte venoso de $CO_2$ hacia el pulmón.",
                        "La toxicidad aguda por radicales libres de oxígeno inactiva el surfactante en menos de una hora provocando edema alveolar masivo, causando retención de $CO_2$ por engrosamiento agudo de la barrera de difusión."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En EPOC retenedor crónico, el exceso de $O_2$ dilata capilares de alvéolos mal ventilados (revierte la vasoconstricción hipóxica → empeora $V/Q$ y eleva el espacio muerto), potencia el efecto Haldane (la hemoglobina oxigenada tiene menor afinidad por $CO_2$ y lo libera a la sangre) y atenúa parcialmente el impulso ventilatorio hipóxico.",
                        descarte: "La hiperoxia dilata —no contrae— las arteriolas pulmonares hipóxicas, y el efecto que describe cómo la oxigenación de la hemoglobina reduce su afinidad por el $CO_2$ es el efecto Haldane (el efecto Bohr describe cómo el $CO_2$/pH afecta la afinidad por el $O_2$).",
                        perla: "Por este riesgo de narcosis hipercápnica, en exacerbaciones de EPOC se titula el oxígeno hacia una meta de $SatO_2$ de $88\\text{–}92\\%$."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Infección viral aguda con desaturación marcada",
            vinetaInicial: "Hombre de 59 años con obesidad e HTA cursa su octavo día de infección confirmada por SARS-CoV-2. Ingresa tranquilo y conversando sin gran sensación subjetiva de ahogo, pero el oxímetro marca $SatO_2\\text{ }82\\%$ con $FR\\text{ }28\\text{ rpm}$.",
            etapas: [
                {
                    fase: "Fisiopatología temprana",
                    pregunta: "¿Qué interacción molecular inicial explica el tropismo alveolar y vascular del virus y la pérdida precoz de homeostasis pulmonar?",
                    opciones: [
                        "La unión de la proteína Spike al receptor $ACE2$ daña neumocitos tipo II (reduciendo el surfactante) y disminuye la degradación local de Angiotensina II, promoviendo inflamación endotelial y pérdida de regulación vasomotora pulmonar.",
                        "La infección viral bloquea los quimiorreceptores carotídeos impidiendo cualquier aumento de la frecuencia respiratoria, mientras la unión a receptores $\\beta_2$ bronquiales causa broncoespasmo difuso con retención precoz de $CO_2$.",
                        "La proteína Spike sobreexpresa la enzima $ACE2$ en la membrana capilar elevando la producción de Ang-(1-7), lo que induce vasodilatación sistémica y oxida el hierro de la hemoglobina a metahemoglobina.",
                        "El virus infecta selectivamente los neumocitos tipo I sin comprometer la síntesis de surfactante, provocando inicialmente una fibrosis intersticial rígida que limita la expansión torácica y eleva precozmente la $PaCO_2$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "SARS-CoV-2 ingresa vía receptor $ACE2$ (y proteasa $TMPRSS2$) en neumocitos tipo II y endotelio. Al internalizarse $ACE2$ cae la conversión de Angiotensina II a Ang-(1-7) antiinflamatoria, predominando Angiotensina II (inflamación, vasoconstricción, fuga capilar) junto con pérdida de surfactante.",
                        descarte: "El paciente sí tiene taquipnea ($FR\\text{ }28\\text{ rpm}$, descartando bloqueo completo de quimiorreceptores), y el daño inicial cursa con $PaCO_2$ baja o normal, no con retención precoz de $CO_2$ ni metahemoglobinemia.",
                        perla: "La llamada 'hipoxemia silenciosa' temprana se vincula a una distensibilidad pulmonar inicialmente preservada (bajo trabajo respiratorio mecánico) y ausencia de hipercapnia, amortiguando la sensación cortical de disnea."
                    }
                },
                {
                    fase: "Evolución a las 48 horas",
                    evolucion: "A las 48 horas empeora drásticamente: la radiografía muestra opacidades bilaterales difusas en los cuatro cuadrantes. Intubado y ventilado con $FiO_2\\text{ }1.0$ ($100\\%$), sus gases muestran $PaO_2 = 68\\text{ mmHg}$ ($PaO_2/FiO_2 = 68$) y distensibilidad estática pulmonar de $26\\text{ mL/cmH}_2\\text{O}$.",
                    pregunta: "¿Por qué la $PaO_2$ permanece en apenas $68\\text{ mmHg}$ a pesar de entregar oxígeno puro al $100\\%$?",
                    opciones: [
                        "Predomina un shunt intrapulmonar masivo ($V/Q = 0$): la lesión inflamatoria alveolocapilar inunda y colapsa alvéolos con exudado, haciendo que sangre venosa atraviese capilares sin contactar el $O_2$ inspirado.",
                        "Predomina un aumento aislado del espacio muerto fisiológico ($V/Q = \\infty$) sin colapso alveolar, mecanismo en el que la administración de $O_2$ al $100\\%$ fracasa porque la sangre no difunde a través del gas alveolar.",
                        "La infección desencadenó falla sistólica aguda del ventrículo izquierdo elevando la presión capilar pulmonar sobre $30\\text{ mmHg}$, generando un edema alveolar trasudativo que colapsa la distensibilidad pulmonar.",
                        "Se trata de un desajuste $V/Q$ bajo moderado con barrera alveolocapilar intacta, donde la $PaO_2$ permanece en $68\\text{ mmHg}$ porque la hemoglobina pierde afinidad por el oxígeno cuando se administra $FiO_2$ de $1.0$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Cuadro clásico de SDRA grave ($PaO_2/FiO_2 < 100$): el daño endotelial y epitelial inunda alvéolos con exudado proteico e inactiva el surfactante → colapso difuso (pulmón rígido, baja distensibilidad) → sangre venosa atraviesa áreas no ventiladas ($V/Q = 0$, shunt verdadero) sin oxigenarse pese a $FiO_2\\text{ }1.0$.",
                        descarte: "El espacio muerto puro ($V/Q = \\infty$) significa alvéolos ventilados sin sangre (no sangre sin oxigenarse), el edema de SDRA es exudativo no cardiogénico ($PCP$ normal) y subir $FiO_2$ sí corrige el desajuste $V/Q$ bajo.",
                        perla: "En el SDRA, la presión positiva al final de la espiración (PEEP) mejora la $PaO_2$ al reclutar alvéolos colapsados y disminuir la fracción de shunt."
                    }
                },
                {
                    fase: "Hallazgos en el día 12",
                    evolucion: "En el día 12 presenta dímero D muy elevado ($8.400\\text{ ng/mL}$), aumento progresivo de la $PaCO_2$ pese a ventilación minuto alta y signos ecocardiográficos de sobrecarga aguda del ventrículo derecho.",
                    pregunta: "¿Qué fenómeno microvascular explica simultáneamente el dímero D extremo, la dificultad para eliminar $CO_2$ y la sobrecarga del ventrículo derecho?",
                    opciones: [
                        "Endotelitis e inmunotrombosis microvascular: los microtrombos ocluyen capilares de alvéolos ventilados creando espacio muerto fisiológico (dificultando depurar $CO_2$) y elevando la poscarga del VD.",
                        "La coagulopatía de consumo reduce la viscosidad sanguínea y dilata la arteria pulmonar, provocando un estado de alto gasto cardíaco que sobrecarga por volumen al ventrículo derecho y eleva la $PaCO_2$ por mayor metabolismo.",
                        "La fibrosis alveolar temprana comprime las venas pulmonares elevando la presión auricular izquierda, lo que dispara el dímero D por congestión hepática secundaria e impide la espiración pasiva del $CO_2$.",
                        "La activación masiva de neutrófilos induce broncoconstricción refractaria con atrapamiento aéreo puro, elevando el dímero D por daño muscular diafragmático sin oclusión real del lecho capilar pulmonar."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La endotelitis viral y las trampas extracelulares de neutrófilos (NETs) gatillan trombosis in situ en la microvasculatura pulmonar (↑dímero D) → oclusión capilar ($Q \\to 0$) → ↑espacio muerto alveolar ($V/Q = \\infty$, impidiendo eliminar $CO_2$ pese a alta ventilación minuto) + ↑$RVP$ (sobrecarga aguda de presión del VD).",
                        descarte: "El dímero D es un producto de degradación de fibrina entrecruzada (trombosis activa, no daño muscular diafragmático), y el ventrículo derecho claudica por aumento de poscarga ($RVP$ alta), no por vasodilatación pulmonar.",
                        perla: "La coexistencia de shunt ($V/Q = 0$ en zonas inundadas) y espacio muerto ($V/Q = \\infty$ en zonas trombosadas) explica la gravedad ventilatoria de las neumonías virales emergentes."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Disnea de esfuerzo progresiva, tos seca y desaturación al caminar",
            vinetaInicial: "Hombre de 67 años consulta por 14 meses de disnea progresiva al caminar y tos seca persistente, sin sibilancias ni antecedente de tabaquismo. A la auscultación se oyen crepitaciones finas teleinspiratorias bibasales tipo velcro. Sus pruebas funcionales muestran $CPT = 61\\%$ del predicho, $FVC = 64\\%$, $FEV_1 = 68\\%$, relación $FEV_1/FVC = 84\\%$ y $DLCO = 46\\%$.",
            etapas: [
                {
                    fase: "Interpretación mecánica y espirométrica",
                    pregunta: "¿Qué patrón funcional confirman estos volúmenes pulmonares y cómo se compara la distensibilidad (compliance) pulmonar de este paciente frente a un enfisema?",
                    opciones: [
                        "Patrón restrictivo parenquimatoso ($\\downarrow CPT$ con $FEV_1/FVC$ preservada): la fibrosis eleva la retracción elástica y reduce la distensibilidad, al contrario del enfisema donde esta sube.",
                        "Patrón ventilatorio normal por presentar una relación $FEV_1/FVC$ superior al $80\\%$: la caída de $CPT$ y $DLCO$ refleja debilidad muscular diafragmática con distensibilidad pulmonar aumentada igual que en el enfisema.",
                        "Patrón obstructivo incipiente de pequeña vía aérea: el colapso bronquiolar temprano reduce la $FVC$ y eleva la relación $FEV_1/FVC$ manteniendo una distensibilidad pulmonar elevada con atrapamiento aéreo.",
                        "Patrón restrictivo extrapulmonar de pared torácica: la rigidez costal reduce la $CPT$ y la distensibilidad, razón por la cual la capacidad de difusión ($DLCO$) cae por debajo del $50\\%$ del predicho."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Enfermedad pulmonar intersticial (fibrosis pulmonar): el depósito de colágeno en los tabiques vuelve al pulmón rígido ($\\downarrow$distensibilidad / compliance y $\\uparrow$retracción elástica) → caen proporcionalmente $CPT$, $FVC$ y $FEV_1$, manteniendo la relación $FEV_1/FVC \\ge 70\\%$ (a menudo $>80\\%$ por mayor tracción elástica que mantiene abiertas las vías aéreas). Por el contrario, en el enfisema se destruye elastina y la distensibilidad aumenta ($\\uparrow$compliance, $\\uparrow CPT$, $FEV_1/FVC < 70\\%$).",
                        descarte: "Una relación $FEV_1/FVC$ normal o alta no descarta enfermedad si la $CPT$ está reducida ($<80\\%$); además, en las restricciones extrapulmonares puras (cifoescoliosis, debilidad neuromuscular) el parénquima está sano y la $DLCO$ ajustada al volumen alveolar suele estar preservada.",
                        perla: "Clave diferencial de la curva presión-volumen: la fibrosis desplaza la curva hacia abajo y a la derecha (pulmón rígido, difícil de inflar); el enfisema la desplaza hacia arriba y a la izquierda (pulmón flácido, fácil de inflar pero difícil de vaciar)."
                    }
                },
                {
                    fase: "Hallazgo durante la prueba de marcha de 6 minutos",
                    evolucion: "Sentado en reposo el paciente mantiene $SatO_2$ de $95\\%$ y $PaCO_2$ de $37\\text{ mmHg}$. Sin embargo, tras caminar 3 minutos en la prueba de marcha su saturación cae a $83\\%$ con amplio aumento del gradiente $P(A\\text{-}a)O_2$, mientras su $PaCO_2$ desciende levemente a $34\\text{ mmHg}$.",
                    pregunta: "Según la Ley de Fick ($\\dot{V}_{gas} \\propto \\frac{A \\cdot D \\cdot \\Delta P}{\\Delta x}$), ¿por qué aparece hipoxemia severa en el ejercicio sin retención simultánea de $CO_2$?",
                    opciones: [
                        "El engrosamiento ($\\uparrow \\Delta x$) retrasa la difusión de $O_2$: en reposo ($0.75\\text{ s}$) equilibra, pero en ejercicio ($\\sim 0.25\\text{ s}$) no alcanza, mientras el $CO_2$ difunde $\\sim 20$ veces más rápido.",
                        "En ejercicio aumenta el gasto cardíaco prolongando el tiempo de tránsito capilar pulmonar a $1.5\\text{ s}$, lo que permite eliminar exceso de $CO_2$ pero satura la difusión facilitada de $O_2$ a través del colágeno intersticial.",
                        "La fibrosis reduce el coeficiente de difusión ($D$) del $CO_2$ veinte veces más que el del $O_2$, pero la hiperventilación inducida por el ejercicio logra lavar el $CO_2$ mientras colapsa los capilares oxigenados.",
                        "Durante la marcha disminuye el área alveolar ($A$) por broncoespasmo reflejo creando hipoventilación alveolar pura, mecanismo que desploma la $PaO_2$ en ejercicio manteniendo normal el gradiente $P(A\\text{-}a)O_2$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En un pulmón sano el eritrocito tarda $\\sim 0.75\\text{ s}$ en cruzar el capilar pulmonar y logra equilibrar el $O_2$ en los primeros $0.25\\text{ s}$ (amplia reserva). Al engrosarse la barrera alveolocapilar ($\\uparrow \\Delta x$) en la fibrosis, la difusión se vuelve lenta: en reposo ($0.75\\text{ s}$) aún logra equilibrarse, pero en ejercicio el mayor gasto cardíaco acorta el tránsito capilar a $\\sim 0.25\\text{ s}$, saliendo sangre incompletamente oxigenada (limitación a la difusión). Como el $CO_2$ es $\\sim 20$ veces más soluble/difusible que el $O_2$, no se retiene y la hiperventilación incluso baja levemente la $PaCO_2$.",
                        descarte: "Al aumentar el gasto cardíaco en ejercicio el tiempo de tránsito capilar disminuye (no aumenta), el $O_2$ cruza por difusión pasiva simple (no facilitada), y el gradiente $P(A\\text{-}a)O_2$ se ensancha notablemente (descartando hipoventilación pura).",
                        perla: "En la fibrosis pulmonar la desaturación de esfuerzo suele aparecer mucho antes que la hipoxemia de reposo, motivo por el cual la prueba de marcha de 6 minutos es clave en su seguimiento."
                    }
                },
                {
                    fase: "Repercusión hemodinámica a los 2 años",
                    evolucion: "Dos años después el compromiso fibroso progresa y el paciente presenta hipoxemia crónica incluso en reposo ($PaO_2 = 54\\text{ mmHg}$). Al examen se detecta segundo ruido pulmonar reforzado, ingurgitación yugular y edema maleolar, con fracción de eyección del ventrículo izquierdo preservada.",
                    pregunta: "¿Qué adaptación vascular pulmonar propia de la hipoxia alveolar crónica explica la claudicación progresiva del corazón derecho?",
                    opciones: [
                        "La hipoxia alveolar difusa induce vasoconstricción pulmonar hipóxica sostenida (vía inhibición de canales de $K^+$ en músculo liso arterial) y remodelado vascular, elevando la resistencia vascular pulmonar y la poscarga del VD.",
                        "La hipoxia alveolar crónica estimula la liberación masiva de óxido nítrico endotelial pulmonar para reclutar capilares, generando sobrecarga de volumen sobre el ventrículo derecho con caída de la resistencia vascular pulmonar.",
                        "La rigidez intersticial comprime las arterias coronarias epicárdicas causando isquemia selectiva del ventrículo derecho, mientras la resistencia vascular pulmonar cae por apertura de cortocircuitos arteriovenosos.",
                        "La hipoxemia crónica dilata las venas pulmonares elevando la presión telediastólica del ventrículo izquierdo, lo que transmite hipertensión venosa poscapilar hacia el ventrículo derecho y las venas yugulares."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Desarrollo de cor pulmonale (hipertensión pulmonar grupo 3): la vasoconstricción pulmonar hipóxica (VPH) —útil cuando es focal para desviar sangre desde un alvéolo mal ventilado— se vuelve difusa y crónica en toda la red pulmonar (despolarización de músculo liso arteriolar por cierre de canales de $K^+$ + entrada de $Ca^{2+}$), sumada a obliteración capilar por fibrosis y remodelado muscular arteriolar → ↑↑$RVP$ → hipertrofia y falla del ventrículo derecho (↑$PVC$, yugulares, edemas).",
                        descarte: "A diferencia de la circulación sistémica (donde la hipoxia dilata arteriolas para aportar más sangre), en la circulación pulmonar la hipoxia alveolar produce vasoconstricción; además, aquí el VI está sano (es hipertensión pulmonar precapilar, no poscapilar por falla izquierda).",
                        perla: "La oxigenoterapia domiciliaria continua en pacientes con hipoxemia crónica severa ($PaO_2 \\le 55\\text{ mmHg}$) mejora la sobrevida precisamente porque atenúa la vasoconstricción pulmonar hipóxica y frena la progresión del cor pulmonale."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Disnea súbita y taquicardia en el periodo postoperatorio",
            vinetaInicial: "Mujer de 58 años en su quinto día postoperatorio de prótesis de rodilla (con inmovilización prolongada) presenta súbitamente disnea intensa, dolor torácico pleurítico y taquicardia de $124\\text{ lpm}$. Gases en aire ambiental: $pH = 7.49$, $PaCO_2 = 28\\text{ mmHg}$, $HCO_3^- = 21\\text{ mEq/L}$ y $PaO_2 = 57\\text{ mmHg}$ (gradiente $P(A\\text{-}a)O_2 = 58\\text{ mmHg}$).",
            etapas: [
                {
                    fase: "Análisis de ventilación/perfusión y gases iniciales",
                    pregunta: "La angio-TC confirma un tromboembolismo pulmonar (TEP) bilateral. ¿Cómo explica la fisiología del intercambio gaseoso la coexistencia de espacio muerto alveolar ($V/Q \\to \\infty$), hipoxemia y $PaCO_2$ baja ($28\\text{ mmHg}$)?",
                    opciones: [
                        "El trombo crea espacio muerto ($Q \\to 0$), pero la sangre desviada sobrecarga capilares sanos ($V/Q$ bajo e hipoxemia) mientras receptores J e hipoxemia gatillan hiperventilación ($\\downarrow PaCO_2$).",
                        "El espacio muerto alveolar puro ($V/Q \\to \\infty$) reduce directamente la $PaO_2$ sin alterar los capilares sanos, y la alcalosis respiratoria ($PaCO_2 = 28\\text{ mmHg}$) ocurre porque el trombo bloquea la llegada de $CO_2$ venoso al corazón.",
                        "La oclusión arterial colapsa primero los bronquios generando hipoventilación alveolar global, mecanismo que eleva el gradiente $P(A\\text{-}a)O_2$ a $58\\text{ mmHg}$ y baja la $PaCO_2$ por compensación renal inmediata.",
                        "Los trombos pulmonares generan un cortocircuito exclusivo de izquierda a derecha que oxigena en exceso la arteria pulmonar, deprimiendo la ventilación minuto y causando alcalosis metabólica descompensada."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En el TEP confluyen dos alteraciones $V/Q$: (1) En los alvéolos embolizados ($Q = 0$, $V > 0$) aparece espacio muerto alveolar ($V/Q \\to \\infty$); (2) El gasto cardíaco entero debe desviarse hacia los vasos no obstruidos, sobrecargando capilares vecinos (unidades de $V/Q$ bajo + pérdida local de surfactante/atelectasias) → cae $PaO_2$ y se ensancha el gradiente $P(A\\text{-}a)O_2$. Simultáneamente, la estimulación de receptores J pulmonares y la hipoxemia disparan hiperventilación intensa, logrando lavar $CO_2$ (alcalosis respiratoria aguda: $pH = 7.49$, $PaCO_2 = 28\\text{ mmHg}$).",
                        descarte: "Un error frecuente es creer que todo TEP sube inmediatamente la $PaCO_2$: en fases iniciales el paciente hiperventila intensamente y cursa con $PaCO_2$ baja; el $CO_2$ solo sube si el espacio muerto es masivo o sobreviene fatiga/shock.",
                        perla: "El hallazgo gasométrico más clásico en un TEP agudo es la tríada de hipoxemia + hipocapnia (alcalosis respiratoria) + gradiente $P(A\\text{-}a)O_2$ elevado."
                    }
                },
                {
                    fase: "Deterioro hemodinámico súbito",
                    evolucion: "A la hora siguiente la paciente presenta un síncope y cae su presión arterial a $78/48\\text{ mmHg}$ con presión venosa yugular muy elevada. El ecocardiograma portátil muestra dilatación severa del ventrículo derecho y desplazamiento del tabique interventricular hacia la cavidad del ventrículo izquierdo (forma de 'D').",
                    pregunta: "¿Qué secuencia hemodinámica conecta la oclusión arterial pulmonar con el colapso de la presión arterial sistémica (shock obstructivo)?",
                    opciones: [
                        "La obstrucción y vasoconstricción ($TXA_2$/serotonina) disparan la $RVP$ y dilatan el VD, abombando el tabique hacia el VI (interdependencia) y desplomando su precarga y gasto cardíaco.",
                        "El trombo libera histamina y óxido nítrico en el lecho arterial pulmonar causando vasodilatación sistémica refleja (shock distributivo), lo que vacía el ventrículo izquierdo y permite que el VD se expanda pasivamente.",
                        "La obstrucción pulmonar eleva bruscamente el retorno venoso hacia la aurícula izquierda generando edema pulmonar masivo, el cual comprime extrínsecamente al ventrículo derecho impidiendo su llenado diastólico.",
                        "El abombamiento del tabique interventricular hacia la izquierda aumenta la precarga y contractilidad del ventrículo izquierdo (Frank-Starling), causando hipotensión por obstrucción dinámica del tracto de salida aórtico."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Espiral mortal del TEP masivo: obstrucción mecánica ($>30\\text{–}50\\%$ del lecho) + vasoconstricción refleja mediada por tromboxano $A_2$ y serotonina plaquetaria → ↑↑$RVP$ → el VD (de pared delgada, adaptado a bajas presiones) se dilata bruscamente y entra en isquemia → (1) cae el flujo enviado hacia el corazón izquierdo; (2) dentro del saco pericárdico inextensible, el VD dilatado empuja el tabique hacia el VI (interdependencia ventricular) restringiendo aún más su llenado → desplome de precarga del VI y shock obstructivo.",
                        descarte: "No se trata de shock distributivo por vasodilatación ni de sobrecarga de volumen en la aurícula izquierda (el corazón izquierdo está en realidad vacío / hipoperfundido), y el abombamiento septal reduce —no aumenta— la precarga del VI.",
                        perla: "La elevación de troponinas y $BNP$ en un TEP agudo indica estrés parietal e isquemia del ventrículo derecho y se asocia con mayor riesgo de descompensación hemodinámica."
                    }
                },
                {
                    fase: "Contraste en otra paciente postoperatoria con hipoxemia",
                    evolucion: "En la cama vecina, otra mujer postoperada recibe una dosis excesiva de morfina endovenosa. Presenta somnolencia, $FR$ de $6\\text{ rpm}$ y una $PaO_2$ idéntica de $57\\text{ mmHg}$, pero sus gases muestran $pH = 7.23$, $PaCO_2 = 66\\text{ mmHg}$ y un gradiente $P(A\\text{-}a)O_2$ de $10.5\\text{ mmHg}$ (normal).",
                    pregunta: "Contrastando ambos casos con igual $PaO_2$ ($57\\text{ mmHg}$), ¿por qué esta segunda paciente tiene gradiente $P(A\\text{-}a)O_2$ normal y qué implica para su respuesta al oxígeno?",
                    opciones: [
                        "Presenta hipoventilación alveolar pura con parénquima sano: la $PaCO_2$ de $66\\text{ mmHg}$ baja proporcionalmente $PAO_2$ y $PaO_2$ (gradiente normal), corrigiendo rápido con $O_2$ pero requiriendo revertir el opioide.",
                        "Presenta un shunt anatómico agudo inducido por el opioide que cierra la vasculatura pulmonar de forma simétrica, manteniendo un gradiente $P(A\\text{-}a)O_2$ normal pero haciéndola completamente refractaria al oxígeno suplementario.",
                        "El gradiente $P(A\\text{-}a)O_2$ es normal porque la morfina duplica la difusión alveolocapilar ($DLCO$) compensando un TEP oculto, de modo que administrar oxígeno normalizaría la $PaCO_2$ sin necesidad de naloxona.",
                        "La hipoxemia con $PaCO_2$ de $66\\text{ mmHg}$ y gradiente normal confirma daño parenquimatoso con pérdida de surfactante, donde el oxígeno corrige la $PaO_2$ si se administra junto con presión positiva."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Ecuación del gas alveolar a nivel del mar ($FiO_2\\text{ }0.21$): $PAO_2 = 150 - \\frac{PaCO_2}{0.8} = 150 - \\frac{66}{0.8} = 67.5\\text{ mmHg}$. Como la membrana alveolocapilar está intacta, $PaO_2 = 57\\text{ mmHg}$ y $P(A\\text{-}a)O_2 = 67.5 - 57 = 10.5\\text{ mmHg}$ (normal). Dar $O_2$ corrige rápido la $PaO_2$ (al subir $PAO_2$), pero no corrige la causa primaria (hipoventilación central por opioides → requiere antagonista naloxona y soporte ventilatorio).",
                        descarte: "Tanto el shunt como el daño parenquimatoso o el TEP elevan el gradiente $P(A\\text{-}a)O_2$; además, administrar $O_2$ corrige la oxigenación pero no elimina el $CO_2$ retenido si el paciente sigue ventilando a $6\\text{ rpm}$.",
                        perla: "El gradiente $P(A\\text{-}a)O_2$ es el filtro matemático más limpio en fisiopatología respiratoria: si es normal ante hipoxemia, el pulmón está sano (hipoventilación pura o gran altitud); si está elevado, falla el intercambio ($V/Q$, shunt o difusión)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Sibilancias agudas, hiperinsuflación y agotamiento respiratorio",
            vinetaInicial: "Joven de 23 años con asma mal controlada ingresa a urgencias tras exposición a polvo y un cuadro viral, con disnea intensa, habla entrecortada, uso de músculos accesorios, $FR$ de $32\\text{ rpm}$ y sibilancias espiratorias difusas. Gases iniciales en aire ambiental: $pH = 7.47$, $PaCO_2 = 29\\text{ mmHg}$, $HCO_3^- = 21\\text{ mEq/L}$ y $PaO_2 = 66\\text{ mmHg}$.",
            etapas: [
                {
                    fase: "Fisiopatología obstructiva aguda inicial",
                    pregunta: "¿Qué cambios en la vía aérea explican las sibilancias, la caída de $PaO_2$ y la alcalosis respiratoria ($PaCO_2 = 29\\text{ mmHg}$) observadas al ingreso?",
                    opciones: [
                        "Histamina y leucotrienos ($LTC_4/LTD_4$) causan broncoespasmo, edema y moco disparando la resistencia ($R \\propto 1/r^4$); esto genera zonas de $V/Q$ bajo (hipoxemia) e hiperventilación refleja en áreas abiertas.",
                        "La inflamación eosinofílica destruye permanentemente los tabiques alveolares elevando la distensibilidad pulmonar y reduciendo la $DLCO$, lo que genera un espacio muerto difuso que fuerza la caída de $PaCO_2$.",
                        "El broncoespasmo ocurre en los bronquios principales sin comprometer la resistencia laminar ni la relación $V/Q$, causando hipoxemia por engrosamiento agudo de la membrana alveolocapilar y alcalosis metabólica por estrés.",
                        "La obstrucción bronquial impide el paso de aire hacia el $100\\%$ de los alvéolos desde el inicio, generando un shunt verdadero refractario al oxígeno acompañado de retención compensatoria de bicarbonato."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Crisis asmática aguda: activación de mastocitos (histamina, $PGD_2$, leucotrienos cisteinílicos $LTC_4/LTD_4/LTE_4$) y eosinófilos → contracción del músculo liso bronquial + edema de mucosa + hipersecreción de moco → reducción crítica del radio bronquial ($r$) → según Poiseuille ($R \\propto 1/r^4$), la resistencia se dispara exponencialmente. La distribución desigual de la obstrucción crea zonas de bajo $V/Q$ (hipoxemia), mientras las zonas abiertas hiperventilan por reflejos de estiramiento/hipoxemia lavando $CO_2$ ($PaCO_2 = 29\\text{ mmHg}$, alcalosis respiratoria).",
                        descarte: "En el asma no hay destrucción de tabiques alveolares (eso define al enfisema; en el asma la $DLCO$ suele ser normal o incluso alta), y el pH de $7.47$ con $PaCO_2$ baja es alcalosis respiratoria, no metabólica.",
                        perla: "Por la ley de Poiseuille ($R \\propto 1/r^4$), reducir a la mitad el diámetro interno de un bronquiolo multiplica por $16$ la resistencia al flujo aéreo."
                    }
                },
                {
                    fase: "Reevaluación crítica a las 2 horas",
                    evolucion: "Tras dos horas de escasa respuesta inicial, el paciente luce exhausto, sudoroso, con tórax casi silencioso (disminuyeron las sibilancias) y respiración superficial. Los nuevos gases arteriales muestran $pH = 7.31$, $PaCO_2 = 44\\text{ mmHg}$ y $PaO_2 = 58\\text{ mmHg}$.",
                    pregunta: "¿Cómo debe interpretarse fisiopatológicamente que la $PaCO_2$ esté en $44\\text{ mmHg}$ (rango de referencia normal) mientras disminuyeron las sibilancias?",
                    opciones: [
                        "Señal ominosa de fatiga muscular e insuficiencia ventilatoria: la hiperinsuflación dinámica (auto-PEEP) aplana el diafragma y reduce tanto el flujo que cesan las sibilancias y se retiene $CO_2$.",
                        "Indica resolución favorable de la crisis broncoespástica, ya que la disminución de sibilancias demuestra apertura de la vía aérea y la normalización de la $PaCO_2$ a $44\\text{ mmHg}$ confirma retorno a ventilación basal.",
                        "Corresponde a acidosis metabólica pura por exceso de ácido láctico generado en los músculos accesorios, con compensación respiratoria adecuada que mantiene la $PaCO_2$ en $44\\text{ mmHg}$.",
                        "Traduce una sobrecarga aguda de líquido intersticial por retención renal de bicarbonato que suprime el centro respiratorio, corrigiendo la alcalosis previa sin deterioro real de la ventilación alveolar."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Signo de alarma máximo en crisis asmática ('pseudonormalización' de la $PaCO_2$ + tórax silencioso): el paciente tenía $PaCO_2$ de $29\\text{ mmHg}$ y al agotarse los músculos respiratorios —sobrecargados por la hiperinsuflación dinámica (auto-PEEP) que deja al diafragma aplanado en desventaja mecánica— cae la ventilación alveolar y la $PaCO_2$ sube a $44\\text{ mmHg}$ desplomando el pH a $7.31$. Las sibilancias disminuyen no por mejoría, sino porque el flujo aéreo ya es mínimo para hacer vibrar las paredes bronquiales.",
                        descarte: "Una $PaCO_2$ de $44\\text{ mmHg}$ jamás indica mejoría cuando viene subiendo desde $29\\text{ mmHg}$ con $pH = 7.31$ y agotamiento clínico; y en una acidosis metabólica pura, la compensación bajaría la $PaCO_2$ por debajo de $35\\text{ mmHg}$.",
                        perla: "En una crisis asmática grave con taquipnea intensa, pasar de hipocapnia a normocapnia ($PaCO_2 \\ge 40\\text{–}45\\text{ mmHg}$) predice paro respiratorio inminente si no se escala el soporte."
                    }
                },
                {
                    fase: "Bases moleculares del tratamiento combinado",
                    evolucion: "El equipo administra nebulizaciones repetidas con salbutamol ($\\beta_2$-agonista) más bromuro de ipratropio (antimuscarínico $M_3$) junto con hidrocortisona endovenosa. La broncodilatación mejora en minutos con las nebulizaciones, mientras el efecto pleno del corticoide se consolida tras varias horas.",
                    pregunta: "¿Qué mecanismos celulares complementarios explican el alivio rápido de los broncodilatadores y el efecto tardío esencial del corticoide sistémico?",
                    opciones: [
                        "Los $\\beta_2$-agonistas ($G_{\\alpha s} \\to \\uparrow AMPc$) relajan el músculo liso y el ipratropio bloquea el tono vagal ($M_3/G_q$); el corticoide reprime transcripción inflamatoria y restaura receptores $\\beta_2$.",
                        "El salbutamol bloquea directamente los receptores de leucotrienos $LTC_4$ y el ipratropio abre canales de calcio en el músculo liso, mientras la hidrocortisona relaja mecánicamente los bronquios en 5 minutos sin modificar la expresión génica.",
                        "Tanto los $\\beta_2$-agonistas como los antimuscarínicos actúan inhibiendo la proteína $G_q$ para reducir el $AMPc$ intracelular, mientras el corticoide lisa los tapones de moco al activar metaloproteinasas epiteliales.",
                        "Los $\\beta_2$-agonistas estimulan la fosfolipasa $A_2$ produciendo prostaglandinas broncodilatadoras, mientras el corticoide acelera la degradación de receptores $\\beta_2$ para evitar taquifilaxia en las primeras horas."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fisiología aplicada al manejo del asma aguda: (1) Alivio inmediato: $\\beta_2$-agonistas activan $G_{\\alpha s}$ → adenilato ciclasa → ↑$AMPc$ → $PKA$ fosforila la cinasa de cadena ligera de miosina (inactivándola) y baja el $Ca^{2+}$ citosólico → broncodilatación; el ipratropio antagoniza receptores muscarínicos $M_3$ ($G_q/IP_3/Ca^{2+}$) frenando el tono colinérgico broncoconstrictor. (2) Control de fondo (tarda 4–6 horas): los corticoides se unen a receptores intracelulares que reprimen $NF\\text{-}\\kappa B$ (↓citocinas, ↓eosinófilos, ↓edema/moco, ↑anexina-1 anti-$PLA_2$) y aumentan la transcripción de receptores $\\beta_2$ (revirtiendo su desensibilización).",
                        descarte: "Subir el $AMPc$ (no bajarlo) es lo que relaja el músculo liso bronquial, los corticoides no broncodilatan en 5 minutos porque requieren regulación transcripcional génica, y los corticoides aumentan —no degradan— la expresión de receptores $\\beta_2$.",
                        perla: "En crisis asmáticas severas, la inflamación sostenida desensibiliza los receptores $\\beta_2$; por eso los corticoides sistémicos son indispensables incluso cuando la broncodilatación inicial parece responder."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 7: SISTEMA ENDOCRINO
    // ==========================================
    endocrino: [
        {
            titulo: "Caso 1: Fatiga progresiva, aumento de peso y bradicardia",
            vinetaInicial: "Mujer de 48 años consulta por fatiga progresiva de 10 meses, ganancia de $6\\text{ kg}$, intolerancia al frío, constipación, piel seca, voz ronca y bradicardia ($52\\text{ lpm}$). En su examen físico los reflejos osteotendinosos muestran una fase de relajación notoriamente lenta.",
            etapas: [
                {
                    fase: "Interpretación del perfil hormonal",
                    pregunta: "Los exámenes informan $TSH = 38.5\\text{ mUI/L}$ (normal $0.4\\text{–}4.0$) y $T_4$ libre $= 0.4\\text{ ng/dL}$ (baja). ¿Dónde se localiza el defecto y qué explica esta combinación?",
                    opciones: [
                        "Hipotiroidismo primario (falla intrínseca de la glándula tiroides): la baja $T_4/T_3$ libera el freno de retroalimentación negativa sobre hipotálamo e hipófisis, disparando la secreción compensatoria de $TSH$.",
                        "Hipotiroidismo secundario (adenoma hipofisario no funcionante): la compresión de los tirotrofos altera su pulsatilidad normal y libera $TSH$ biológicamente inactiva en concentraciones muy elevadas frente a $T_4$ baja.",
                        "Hipotiroidismo terciario de origen hipotalámico: el déficit crónico de $TRH$ elimina la inhibición tónica sobre la adenohipófisis, elevando la $TSH$ plasmática mientras cae la síntesis periférica de $T_4$.",
                        "Resistencia periférica a hormonas tiroideas por mutación en receptores nucleares $TR\\beta$, cuadro que se caracteriza clásicamente por $TSH$ muy elevada acompañada de $T_4$ libre intensamente disminuida."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Hormona periférica baja ($T_4$ libre) + hormona trófica hipofisaria alta ($TSH$) = falla primaria en la glándula blanco (como tiroiditis de Hashimoto): la hipófisis sana detecta la falta de $T_3/T_4$ y responde elevando $TSH$.",
                        descarte: "En el hipotiroidismo central (secundario/terciario), tanto $TSH$ como $T_4$ libre están bajas (o $TSH$ inapropiadamente normal); en la resistencia a hormonas tiroideas ($TR\\beta$), tanto $TSH$ como $T_4$ libre están elevadas (no $T_4$ baja).",
                        perla: "La $TRH$ hipotalámica tiene efecto estimulador —no inhibitorio— sobre los tirotrofos; la única hormona adenohipofisaria bajo freno tónico hipotalámico es la prolactina (vía dopamina)."
                    }
                },
                {
                    fase: "Correlación clínica y metabólica",
                    evolucion: "Además presenta edema facial y pretibial firme que no deja fóvea al presionarlo y un perfil lipídico con colesterol LDL elevado en $215\\text{ mg/dL}$.",
                    pregunta: "¿Qué mecanismos celulares mediados por receptores nucleares de $T_3$ explican simultáneamente este tipo de edema y la elevación del LDL?",
                    opciones: [
                        "La menor señalización nuclear de $T_3$ reduce la degradación dérmica de glucosaminoglucanos (ácido hialurónico que retiene agua formando un gel sin fóvea) y disminuye la expresión hepática de receptores de LDL.",
                        "La bradicardia reduce la presión hidrostática venosa generando acumulación linfática rica en proteínas (edema sin fóvea), mientras la caída de $T_4$ acelera la síntesis hepática de colesterol vía $HMG\\text{-}CoA$ reductasa.",
                        "El exceso sostenido de $TSH$ activa receptores vasculares en la dermis aumentando la permeabilidad capilar a la albúmina, y bloquea la excreción biliar de colesterol al inhibir la síntesis de sales biliares.",
                        "El déficit de $T_3$ estimula la lipólisis en el tejido adiposo elevando la producción hepática de VLDL/LDL, mientras la retención renal de sodio por hiperaldosteronismo secundario produce edema subcutáneo duro."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "$T_3$ actúa sobre receptores nucleares ($TR\\alpha/TR\\beta$) regulando transcripción génica: su déficit frena la depuración de mucopolisacáridos/ácido hialurónico en dermis (mixedema firme, sin fóvea) y baja la densidad hepática de receptores de LDL (menor aclaramiento plasmático → hipercolesterolemia).",
                        descarte: "En el hipotiroidismo la síntesis de colesterol y la lipólisis en realidad disminuyen, pero la caída de receptores de LDL es proporcionalmente mayor, causando acumulación plasmática; el edema por retención hidrosalina pura sí deja fóvea.",
                        perla: "La relajación lenta de los reflejos osteotendinosos (signo de Woltman) se debe a la menor expresión de la bomba $SERCA$ de recaptación de calcio en el retículo sarcoplásmico muscular."
                    }
                },
                {
                    fase: "Descompensación grave en paciente anciano",
                    evolucion: "En otro paciente anciano con hipotiroidismo no tratado que sufre una neumonía en invierno, se observa hipotermia ($34.1^\\circ\\text{C}$), hipoventilación ($PaCO_2 = 58\\text{ mmHg}$), $Na^+ = 121\\text{ mEq/L}$ y compromiso profundo de conciencia.",
                    pregunta: "¿Por qué el déficit extremo de hormona tiroidea genera simultáneamente hipotermia, hipercapnia e hiponatremia?",
                    opciones: [
                        "Cae la termogénesis basal ($Na^+/K^+$-ATPasa), se deprime la respuesta quimiorreceptora central a hipoxia/hipercapnia (hipoventilación) y disminuye la excreción renal de agua libre con exceso relativo de ADH (hiponatremia dilucional).",
                        "La hipotermia induce vasoconstricción renal que bloquea los canales $AQP2$ del túbulo colector (pérdida renal de sodio por natriuresis osmótica), mientras la debilidad diafragmática causa hiperventilación con acidosis metabólica.",
                        "La infección pulmonar dispara un aumento brusco del metabolismo cerebral que agota la glucosa y el sodio sérico, provocando retención de $CO_2$ por bloqueo directo de los receptores nicotínicos intercostales.",
                        "La elevación extrema de $TSH$ inhibe el centro termorregulador hipotalámico y suprime completamente la secreción de ADH, generando hiponatremia por pérdida urinaria masiva de sodio e hipotensión."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En el coma mixedematoso falla la homeostasis dependiente de $T_3$: sin calorigénesis → hipotermia; menor sensibilidad central a hipoxia/$CO_2$ → hipoventilación e hipercapnia; caída del gasto cardíaco y liberación no osmótica de ADH → retención de agua libre (hiponatremia dilucional).",
                        descarte: "Bloquear canales $AQP2$ o suprimir ADH produciría pérdida de agua libre con hipernatremia (diabetes insípida), exactamente lo opuesto a la hiponatremia dilucional observada.",
                        perla: "En el coma mixedematoso se administran glucocorticoides empíricos junto con levotiroxina ante el riesgo de insuficiencia suprarrenal coexistente (dar $T_4$ acelera el aclaramiento de cortisol y podría precipitar shock)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Hipotensión refractaria tras cuadro gastrointestinal",
            vinetaInicial: "Paciente de 37 años con lupus eritematoso sistémico ha recibido prednisona oral en dosis altas ($40\\text{ mg/día}$) de forma continua durante 8 meses. Al sentirse asintomática, suspende el fármaco bruscamente hace 4 días y hoy inicia vómitos y diarrea febril.",
            etapas: [
                {
                    fase: "Estado basal previo a la suspensión",
                    pregunta: "Antes de suspender la prednisona, ¿en qué estado funcional y estructural se encontraba su eje hipotálamo-hipófisis-suprarrenal tras 8 meses de tratamiento?",
                    opciones: [
                        "Supresión crónica de $CRH$ y $ACTH$ por retroalimentación negativa, con atrofia de la zona fasciculada y preservación relativa de la zona glomerulosa (regulada por Angiotensina II y $K^+$).",
                        "Supresión crónica de $CRH$ y $ACTH$ que provoca atrofia uniforme de toda la corteza suprarrenal, aboliendo la síntesis de aldosterona y generando hiperkalemia basal persistente con hipotensión.",
                        "Elevación compensatoria sostenida de $ACTH$ hipofisaria por desensibilización de receptores de glucocorticoides, generando hiperplasia bilateral difusa de la zona fasciculada y reticular.",
                        "Atrofia selectiva de la médula suprarrenal con caída marcada de catecolaminas basales, manteniendo intacta la secreción pulsátil de cortisol endógeno en la corteza suprarrenal."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Los glucocorticoides exógenos frenan $CRH$ y $ACTH$ → sin estímulo trófico de $ACTH$, la zona fasciculada (cortisol) y reticular se atrofian, mientras la zona glomerulosa (aldosterona) conserva su trofismo gracias al eje renina-angiotensina.",
                        descarte: "Un error frecuente es asumir que toda insuficiencia suprarrenal destruye la aldosterona (como en el Addison primario); en la supresión por corticoides el eje mineralocorticoide suele mantenerse funcional.",
                        perla: "La recuperación del eje HPA tras corticoides prolongados puede tardar meses, recuperándose primero la secreción de $ACTH$ y mucho más tarde la capacidad secretora de cortisol."
                    }
                },
                {
                    fase: "Descompensación en urgencias",
                    evolucion: "Ingresa deshidratada, febril, con dolor abdominal difuso, glicemia de $52\\text{ mg/dL}$ y $PA\\text{ }76/42\\text{ mmHg}$ que persiste baja tras administrar $2\\text{ L}$ de suero fisiológico e iniciar infusión de noradrenalina.",
                    pregunta: "¿Qué mecanismos explican simultáneamente que el shock no responda a noradrenalina y que presente hipoglicemia?",
                    opciones: [
                        "La falta de cortisol elimina su efecto permisivo sobre receptores $\\alpha_1$-adrenérgicos vasculares (vasoplejía resistente) y reduce la gluconeogénesis y glucogenólisis hepáticas.",
                        "El retiro brusco de prednisona desencadena una descarga rebote de $ACTH$ que dilata directamente las arteriolas periféricas e incrementa la captación muscular de glucosa mediada por $GLUT4$.",
                        "La pérdida aguda de aldosterona genera natriuresis masiva con shock hipovolémico puro, mientras una descarga reactiva de insulina pancreática agota las reservas hepáticas de glucógeno.",
                        "La exposición previa a corticoides internalizó los receptores $\\beta_1$ cardíacos de forma sostenida, impidiendo aumentar la frecuencia y el gasto cardíaco frente al estrés infeccioso."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Sin cortisol, el músculo liso vascular pierde respuesta contráctil a las catecolaminas (efecto permisivo sobre receptores $\\alpha_1$) y el hígado no logra sostener la glicemia durante el ayuno y el estrés infeccioso.",
                        descarte: "Aunque existe hipovolemia por los vómitos, la clave de que el shock sea refractario a volumen y noradrenalina es la ausencia de cortisol (no un efecto vasodilatador de $ACTH$ ni internalización de receptores $\\beta_1$).",
                        perla: "Por este mecanismo, la administración inmediata de hidrocortisona endovenosa restaura en pocas horas la respuesta presora a las catecolaminas."
                    }
                },
                {
                    fase: "Diagnóstico diferencial de falla endocrina",
                    evolucion: "En el box contiguo se evalúa a un paciente con hipocalcemia ($6.8\\text{ mg/dL}$) e hiperfosfemia ($6.1\\text{ mg/dL}$) que presenta $PTH$ plasmática muy elevada ($310\\text{ pg/mL}$) y función renal normal (seudohipoparatiroidismo tipo 1a por mutación con pérdida de función en $G_{\\alpha s}$).",
                    pregunta: "Contrastando la falta de hormona (caso anterior) frente a este defecto de transducción, ¿qué ocurre al administrar $PTH$ recombinante exógena a este segundo paciente?",
                    opciones: [
                        "El $AMPc$ urinario y la calcemia no suben significativamente porque el bloqueo reside aguas abajo del receptor (en la proteína $G_{\\alpha s}$ acoplada a adenilato ciclasa), confirmando resistencia.",
                        "El $AMPc$ urinario se eleva de inmediato y corrige la hipocalcemia, ya que la dosis farmacológica de $PTH$ satura los receptores intactos y compensa la menor afinidad de la proteína $G_{\\alpha s}$.",
                        "La $PTH$ exógena suprime la secreción paratiroidea endógena y eleva la fosfaturia al activar una vía compensatoria tubular acoplada de forma independiente a canales de calcio.",
                        "Se produce hipercalcemia aguda de rebote porque las células del túbulo proximal habían sobreexpresado receptores $PTH1R$ en la membrana ante la falta crónica de señalización intracelular."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En patologías por resistencia de receptor o proteína $G_{\\alpha s}$, la hormona endógena ya está elevada sin lograr respuesta; inyectar hormona exógena tampoco activa la adenilato ciclasa ni eleva el $AMPc$ nefrogénico.",
                        descarte: "Si el paciente tuviera déficit de síntesis hormonal (hipoparatiroidismo verdadero, con $PTH$ baja), la $PTH$ exógena sí elevaría drásticamente el $AMPc$ urinario y la fosfaturia.",
                        perla: "Perfil universal de resistencia hormonal: clínica de déficit biológico + niveles plasmáticos elevados de la hormona + falla de respuesta en el segundo mensajero."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Hiperglicemia progresiva, dislipidemia y descompensación aguda",
            vinetaInicial: "Hombre de 54 años con obesidad abdominal, acantosis nigricans en pliegues cervicales e hipertensión acude a control preventivo. Su laboratorio muestra glicemia de ayuno de $124\\text{ mg/dL}$, insulinemia basal elevada, triglicéridos de $320\\text{ mg/dL}$ y colesterol HDL bajo.",
            etapas: [
                {
                    fase: "Mecanismo de la resistencia insulínica temprana",
                    pregunta: "¿Por qué el paciente desarrolla hiperglicemia, hipertrigliceridemia y acantosis nigricans simultáneamente si su páncreas todavía secreta insulina en exceso?",
                    opciones: [
                        "Fosforilar en serina a $IRS\\text{-}1$ bloquea $PI3K/AKT$ (falla $GLUT4$ y gluconeogénesis), pero la hiperinsulinemia sigue activando lipogénesis ($SREBP\\text{-}1c$) y receptores $IGF\\text{-}1$ dérmicos.",
                        "El exceso crónico de insulina fosforila en tirosina a $IRS\\text{-}1$ apagando por igual las vías metabólicas y mitogénicas, lo que activa la lipasa sensible a hormonas e impide la síntesis hepática de triglicéridos.",
                        "La resistencia periférica destruye inicialmente las células $\\beta$ reduciendo la insulina portal, lo que dispara la secreción de $GH$ responsable directa de la acantosis nigricans y del aumento de VLDL.",
                        "El déficit de receptores $GLUT2$ en el hepatocito bloquea la entrada de glucosa y desvía el exceso de insulina hacia el músculo esquelético, donde suprime el catabolismo de triglicéridos y eleva el HDL."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Resistencia selectiva a la insulina: los ácidos grasos libres y citocinas acumulan DAG/ceramidas que activan $PKC/JNK$, fosforilando en serina a $IRS\\text{-}1$ y bloqueando la rama $PI3K/AKT$ (menor translocación de $GLUT4$ y falla en frenar la producción hepática de glucosa). Sin embargo, la hiperinsulinemia compensatoria mantiene activa la rama lipogénica hepática ($SREBP\\text{-}1c$ → ↑VLDL/triglicéridos, hígado graso) y la vía mitogénica/cruce con receptores $IGF\\text{-}1$ en queratinocitos y fibroblastos (acantosis nigricans).",
                        descarte: "La fosforilación en tirosina de $IRS\\text{-}1$ es la señal fisiológica activadora (no inhibitoria); además, en esta etapa temprana la insulinemia está elevada (no caída por destrucción total de células $\\beta$) y el HDL disminuye.",
                        perla: "La resistencia selectiva explica por qué los pacientes con DM2 temprana suelen presentar dislipidemia aterogénica (triglicéridos altos y HDL bajo) e hígado graso antes de desarrollar hiperglicemia severa."
                    }
                },
                {
                    fase: "Descompensación hiperosmolar años después",
                    evolucion: "Ocho años más tarde, tras una infección urinaria febril sin hidratación adecuada, ingresa obnubilado y muy deshidratado. Laboratorio: glicemia de $860\\text{ mg/dL}$, osmolaridad efectiva de $360\\text{ mOsm/kg}$, $pH = 7.36$, $HCO_3^- = 21\\text{ mEq/L}$ y $\\beta$-hidroxibutirato casi negativo.",
                    pregunta: "¿Por qué alcanzó una glicemia y osmolaridad extremas con compromiso de conciencia sin desarrollar cetoacidosis metabólica severa?",
                    opciones: [
                        "La insulina portal residual basta para frenar lipólisis y cetogénesis, pero no evita hiperglicemia ni diuresis osmótica, cuya hipovolemia baja la $VFG$ impidiendo eliminar glucosa.",
                        "El estado hiperosmolar bloquea directamente las enzimas de la $\\beta$-oxidación mitocondrial hepática por deshidratación celular, impidiendo formar cuerpos cetónicos aunque exista déficit absoluto de insulina.",
                        "La infección urinaria suprime el glucagón y el cortisol plasmático, lo que mantiene normal el pH y el bicarbonato mientras la entrada pasiva de agua a las neuronas produce edema cerebral y coma.",
                        "El exceso de glucosa supera el umbral renal pero aumenta de forma sostenida la $VFG$, compensando la acidosis mediante excreción masiva de cetoácidos por la orina hasta normalizar el $HCO_3^-$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Estado hiperosmolar hiperglucémico (típico de DM2): frenar la lipólisis adiposa y la cetogénesis requiere concentraciones de insulina mucho menores que estimular $GLUT4$ o suprimir la gluconeogénesis. Esa insulina residual frena la cetosis, pero la diuresis osmótica prolongada provoca gran déficit de agua ($8\\text{–}10\\text{ L}$) → cae la $VFG$ (se pierde la válvula de escape renal de glucosa) → la glicemia y osmolaridad se disparan → deshidratación neuronal y coma.",
                        descarte: "En el coma hiperosmolar las neuronas sufren deshidratación por hiperosmolaridad extracelular (no edema cerebral por entrada de agua), y las infecciones elevan —no suprimen— el cortisol y glucagón.",
                        perla: "El compromiso de conciencia en emergencias diabéticas se correlaciona mucho más con la osmolaridad plasmática efectiva ($>320\\text{ mOsm/kg}$) que con la cifra aislada de glicemia o pH."
                    }
                },
                {
                    fase: "Contraste metabólico en el box contiguo",
                    evolucion: "Al lado se atiende a un adolescente con DM1 que suspendió su insulina basal hace 72 horas. Presenta glicemia de $440\\text{ mg/dL}$, pero con $pH = 7.14$, $HCO_3^- = 9\\text{ mEq/L}$, aliento cetónico y $\\beta$-hidroxibutirato muy elevado.",
                    pregunta: "¿Qué cambio enzimático hepático inducido por la caída extrema de la relación insulina/glucagón desbloquea la cetogénesis masiva en este segundo paciente?",
                    opciones: [
                        "Se activa la lipasa sensible a hormonas (aportando ácidos grasos masivos) y cae el malonil-CoA hepático, lo que desbloquea la $CPT\\text{-}1$ mitocondrial acelerando la $\\beta$-oxidación hacia cuerpos cetónicos.",
                        "El exceso de glucagón eleva el malonil-CoA citosólico para activar la carnitina palmitoiltransferasa-1 ($CPT\\text{-}1$), desviando el piruvato de la glucólisis hacia síntesis de $\\beta$-hidroxibutirato.",
                        "La falta absoluta de insulina inhibe la lipasa sensible a hormonas y activa el ciclo de Krebs al máximo, agotando el acetil-CoA mitocondrial y forzando la conversión de aminoácidos musculares en lactato.",
                        "El déficit insulínico suprime la gluconeogénesis hepática y acumula oxaloacetato libre en la mitocondria, el cual se condensa directamente en acetoacetato al faltar glucosa intracelular."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la cetoacidosis diabética (déficit absoluto de insulina + exceso de glucagón): (1) en el adipocito se desinhibe la lipasa sensible a hormonas (LSH) liberando ácidos grasos masivos al hígado; (2) en el hepatocito el glucagón inhibe la acetil-CoA carboxilasa → cae el malonil-CoA (freno fisiológico de la $CPT\\text{-}1$) → los ácidos grasos entran masivamente a la mitocondria → exceso de acetil-CoA (mientras el oxaloacetato se desvía a gluconeogénesis) → síntesis acelerada de acetoacetato y $\\beta$-hidroxibutirato.",
                        descarte: "El malonil-CoA es un inhibidor de $CPT\\text{-}1$ (por lo que debe bajar —no subir— para que haya cetogénesis), y en la cetoacidosis el oxaloacetato mitocondrial se agota al desviarse hacia gluconeogénesis, impidiendo que todo el acetil-CoA entre al ciclo de Krebs.",
                        perla: "Los cuerpos cetónicos son ácidos orgánicos fuertes que disocian $H^+$ al pH fisiológico, consumiendo $HCO_3^-$ y elevando la brecha aniónica (Anion Gap)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Cefalea, alteración del campo visual y cambios acrales",
            vinetaInicial: "Hombre de 39 años consulta por cefalea frontal progresiva, tropiezos con objetos en sus costados (hemianopsia bitemporal), aumento del tamaño de manos, pies y mandíbula en los últimos 4 años e intolerancia a la glucosa. La resonancia muestra un macroadenoma hipofisario que comprime el quiasma óptico y el tallo hipofisario.",
            etapas: [
                {
                    fase: "Evaluación del eje somatotropo",
                    pregunta: "El laboratorio muestra $IGF\\text{-}1$ muy elevado y $GH$ que no se suprime tras una sobrecarga oral de glucosa. ¿Por qué no aumentó su estatura longitudinal pero sí el tamaño acral y la glicemia?",
                    opciones: [
                        "Con placas epifisarias cerradas, el $IGF\\text{-}1$ hepático induce crecimiento óseo por aposición y partes blandas (acromegalia), mientras la $GH$ tiene efecto antiinsulínico.",
                        "Porque el exceso autónomo de $GH$ suprime la síntesis hepática de $IGF\\text{-}1$ tras la pubertad, actuando directamente sobre cartílagos cerrados y estimulando la secreción pancreática de glucagón.",
                        "Porque la sobrecarga oral de glucosa eleva fisiológicamente la $GH$ en adultos sanos y el crecimiento acral se debe al aumento compensatorio de $GHRH$ hipotalámica frente al tumor.",
                        "Porque el macroadenoma bloquea los receptores de insulina en los condrocitos epifisarios impidiendo el crecimiento en longitud, mientras la $GH$ aumenta la captación muscular de glucosa vía $GLUT4$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Adenoma somatotrofo en el adulto: la secreción autónoma de $GH$ estimula la producción hepática de $IGF\\text{-}1$ (efector directo del crecimiento). Como los cartílagos epifisarios ya están fusionados, no hay gigantismo longitudinal sino engrosamiento óseo por aposición y crecimiento de tejidos blandos (acromegalia). Además, la $GH$ es contrarreguladora: aumenta lipólisis, resistencia insulínica y gluconeogénesis (diabetes secundaria).",
                        descarte: "En sujetos sanos la sobrecarga oral de glucosa suprime la $GH$ (no la eleva), la $GHRH$ hipotalámica está frenada por retroalimentación negativa (mientras sube la somatostatina), y la $GH$ reduce —no aumenta— la acción de $GLUT4$.",
                        perla: "El $IGF\\text{-}1$ sérico es el mejor examen inicial de tamizaje para acromegalia porque refleja la secreción integrada de $GH$ (que es pulsátil y varía mucho minuto a minuto)."
                    }
                },
                {
                    fase: "Compromiso del tallo hipofisario y eje gonadal",
                    evolucion: "El paciente refiere además disminución marcada de la libido y disfunción eréctil. Sus exámenes muestran prolactina moderadamente elevada ($78\\text{ ng/mL}$), testosterona total baja y niveles bajos de $LH$ y $FSH$.",
                    pregunta: "¿Qué mecanismo neuroendocrino explica conjuntamente la elevación de prolactina y la caída de $LH$, $FSH$ y testosterona?",
                    opciones: [
                        "La compresión del tallo corta la dopamina tuberoinfundibular (freno $D_2$ sobre lactotrofos) elevando la prolactina, que inhibe la pulsatilidad de $GnRH$ y causa hipogonadismo hipogonadotrópico.",
                        "La compresión del tallo bloquea la llegada de $TRH$ estimuladora elevando la prolactina por rebote, mientras la destrucción testicular secundaria hace caer la testosterona y dispara las gonadotropinas $LH$ y $FSH$.",
                        "El exceso de $GH$ activa directamente los receptores $D_2$ hipofisarios estimulando la secreción de prolactina, y la hiperprolactinemia destruye las células de Leydig manteniendo elevadas la $LH$ y la $FSH$.",
                        "La lesión del tallo hipofisario eleva de forma paralela todas las hormonas adenohipofisarias ($GH$, $TSH$, $ACTH$, prolactina), causando resistencia periférica de los receptores testiculares a la $LH$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Efecto tallo ('stalk effect'): a diferencia de las demás hormonas adenohipofisarias (que requieren factores liberadores hipotalámicos para secretarse), la prolactina está bajo control tónico inhibitorio por dopamina vía receptores $D_2$. Al comprimirse el tallo hipofisario se corta ese freno y la prolactina sube moderadamente (habitualmente $<150\\text{ ng/mL}$). La hiperprolactinemia inhibe las neuronas hipotalámicas de kisspeptina/$GnRH$ → ↓$LH$/$FSH$ → ↓testosterona (hipogonadismo secundario/hipogonadotrópico).",
                        descarte: "En un hipogonadismo primario (daño testicular) las gonadotropinas $LH$ y $FSH$ están altas (hipergonadotrópico), no bajas; y activar receptores $D_2$ inhibe la prolactina (base del tratamiento con cabergolina).",
                        perla: "El mismo eje explica por qué una mujer con prolactinoma presenta galactorrea y amenorrea secundaria con riesgo de osteoporosis por hipoestrogenismo."
                    }
                },
                {
                    fase: "Contraste pediátrico de transducción de señal",
                    evolucion: "En la unidad de endocrinología pediátrica se estudia a un niño de 6 años con talla muy baja armónica que presenta $GH$ basal elevada, $IGF\\text{-}1$ muy bajo y ausencia de elevación de $IGF\\text{-}1$ tras recibir $GH$ recombinante exógena (síndrome de Laron).",
                    pregunta: "¿En qué eslabón exacto de la vía de señalización del eje de crecimiento reside el defecto que genera este perfil hormonal invertido?",
                    opciones: [
                        "Pérdida de función en el receptor hepático de $GH$ ($JAK2/STAT5$): fracasa la síntesis de $IGF\\text{-}1$ (talla baja sin respuesta a $GH$) y se pierde el feedback negativo ($\\uparrow GH$).",
                        "Deficiencia hipotalámica aislada de $GHRH$ con receptores hepáticos intactos, cuadro caracterizado por $GH$ basal elevada, $IGF\\text{-}1$ suprimido y rápida normalización tras inyectar $GH$ recombinante.",
                        "Mutación activadora en el receptor $FGFR3$ de los condrocitos de crecimiento (acondroplasia), que bloquea la vía $JAK2/STAT5$ hepática causando talla baja armónica y caída marcada de $IGF\\text{-}1$.",
                        "Hipersecreción autónoma de somatostatina pancreática que inhibe directamente la síntesis de $IGF\\text{-}1$ en el cartílago epifisario mientras estimula la liberación hipofisaria de $GH$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Eje de crecimiento y transducción: $GHRH \\to GH \\to \\text{Receptor de } GH \\text{ (citocina clase I acoplado a } JAK2/STAT5) \\to \\text{síntesis hepática de } IGF\\text{-}1$. Al estar mutado el receptor de $GH$ (enanismo de Laron), ni la $GH$ endógena ni la exógena logran generar $IGF\\text{-}1$, y la falta de $IGF\\text{-}1$ elimina la retroalimentación negativa sobre la hipófisis, disparando la $GH$ sérica.",
                        descarte: "En el déficit hipotalámico de $GHRH$ la $GH$ está baja y sí responde a $GH$ recombinante; la acondroplasia ($FGFR3$) produce talla baja disarmónica (acortamiento rizomélico de extremidades) con eje $GH/IGF\\text{-}1$ normal.",
                        perla: "El tratamiento fisiológico del síndrome de Laron consiste en administrar directamente $IGF\\text{-}1$ recombinante para sortear el receptor de $GH$ defectuoso."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Crisis hipertensivas paroxísticas, hipercalcemia y diagnóstico suprarrenal",
            vinetaInicial: "Hombre de 42 años consulta por episodios súbitos de palpitaciones, cefalea pulsátil intensa, sudoración profusa y alzas de presión arterial hasta $216/128\\text{ mmHg}$, acompañados de glicemias de $195\\text{ mg/dL}$ durante las crisis. Las metanefrinas fraccionadas plasmáticas están 7 veces sobre el valor normal y la TC muestra un tumor en la médula suprarrenal derecha.",
            etapas: [
                {
                    fase: "Fisiopatología catecolaminérgica y manejo preoperatorio",
                    pregunta: "¿Qué receptores adrenérgicos explican la hiperglicemia paroxística y por qué está contraindicado administrar un betabloqueador aislado antes de bloquear receptores $\\alpha$?",
                    opciones: [
                        "Las catecolaminas inhiben insulina ($\\alpha_2$) y activan glucogenólisis ($\\beta_2$); un betabloqueador aislado anula la vasodilatación $\\beta_2$ dejando vasoconstricción $\\alpha_1$ pura (crisis hipertensiva).",
                        "La adrenalina estimula la secreción de insulina ($\\beta_2$) causando resistencia aguda; bloquear primero receptores $\\beta_1$ eleva bruscamente la frecuencia cardíaca y el gasto cardíaco por reflejo vagal.",
                        "Las catecolaminas bloquean la gluconeogénesis hepática vía $\\alpha_1$; iniciar un betabloqueador aislado abre canales de calcio vasculares produciendo shock distributivo refractario durante la cirugía.",
                        "La hiperglicemia responde a secreción ectópica de $ACTH$ por la médula suprarrenal, y el betabloqueador aislado precipita hipokalemia severa al hiperactivar la bomba $Na^+/K^+$-ATPasa muscular."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Feocromocitoma (tumor cromafín de la médula suprarrenal): secreta descargas de adrenalina y noradrenalina → (1) taquicardia/palpitaciones ($\\beta_1$), vasoconstricción/HTA ($\\alpha_1$); (2) hiperglicemia por inhibición de la secreción de insulina (receptores $\\alpha_2$ en célula $\\beta$) más glucogenólisis/gluconeogénesis ($\\beta_2$). Regla farmacofisiológica obligatoria: bloquear primero receptores $\\alpha$ (ej. doxazosina/fenoxibenzamina) y solo después $\\beta$; si se bloquea $\\beta_2$ primero, desaparece su vasodilatación muscular y queda vasoconstricción $\\alpha_1$ pura sin freno → crisis hipertensiva fulminante.",
                        descarte: "Los $\\beta_2$-agonistas son los que meten $K^+$ a la célula (un betabloqueador tiende a subir —no bajar— el potasio y frena la frecuencia cardíaca vía $\\beta_1$), y las metanefrinas son metabolitos continuos de catecolaminas generados dentro del tumor vía COMT.",
                        perla: "En la preparación preoperatoria del feocromocitoma también se expande el volumen plasmático con sal y líquidos, pues la vasoconstricción crónica mantiene el lecho vascular contraído y al extirpar el tumor puede caer bruscamente la PA."
                    }
                },
                {
                    fase: "Hallazgo fosfocálcico en el estudio genético asociado",
                    evolucion: "Por sospecha de síndrome hereditario (neoplasia endocrina múltiple tipo 2A), se solicita perfil fosfocálcico que revela calcio sérico de $12.2\\text{ mg/dL}$, fosfato bajo ($2.1\\text{ mg/dL}$), $PTH$ elevada ($172\\text{ pg/mL}$), calcitriol alto y calciuria elevada de 24 horas.",
                    pregunta: "¿Qué acciones celulares de la $PTH$ explican simultáneamente la hipofosfemia y el hallazgo aparentemente paradójico de hipercalciuria pese a que la $PTH$ reabsorbe calcio renal?",
                    opciones: [
                        "Inhibe $Na^+/PO_4^{3-}$ proximal (fosfaturia), activa osteoblastos vía $RANKL$ e induce $1\\alpha$-hidroxilasa; la alta carga filtrada de $Ca^{2+}$ sobrepasa la reabsorción distal causando hipercalciuria.",
                        "Actúa directamente sobre receptores $PTH1R$ en los osteoclastos maduros liberando fosfato al lumen tubular, mientras bloquea la reabsorción de $Ca^{2+}$ en el túbulo distal para evitar calcificaciones vasculares.",
                        "Inhibe la $1\\alpha$-hidroxilasa renal reduciendo el calcitriol y la absorción intestinal de fosfato, mientras el exceso de calcio sérico suprime la $PTH$ endógena y aumenta la excreción proximal de calcio.",
                        "Estimula la reabsorción proximal de fosfato junto con sodio provocando hipercalciuria por arrastre osmótico, fenómeno idéntico al observado en la hipercalcemia tumoral con $PTH$ suprimida por $PTHrP$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Hiperparatiroidismo primario: la secreción autónoma de $PTH$ (desplazamiento del punto de ajuste del receptor $CaSR$) ejerce tres efectos clave: (1) Hueso: actúa sobre osteoblastos (↑$RANKL$ / ↓OPG) que reclutan osteoclastos liberando $Ca^{2+}$ y $PO_4^{3-}$; (2) Riñón: inhibe $Na^+/PO_4^{3-}$ en túbulo proximal (fosfaturia → hipofosfemia), induce $1\\alpha$-hidroxilasa (↑calcitriol → ↑absorción intestinal de $Ca^{2+}$) y estimula reabsorción distal de $Ca^{2+}$; (3) Sin embargo, la hipercalcemia eleva tanto la carga filtrada glomerular de $Ca^{2+}$ que sobrepasa la capacidad tubular distal → hipercalciuria y nefrolitiasis.",
                        descarte: "Los osteoclastos maduros no tienen receptores directos para $PTH$ (la señal pasa por los osteoblastos vía $RANKL$), y la $PTH$ estimula —no inhibe— la $1\\alpha$-hidroxilasa y la reabsorción distal de calcio.",
                        perla: "Distinción rápida frente a hipercalcemia humoral maligna por $PTHrP$: ambas elevan $Ca^{2+}$ y bajan $PO_4^{3-}$, pero en el hiperparatiroidismo primario la $PTH$ está alta (y suele subir calcitriol), mientras por $PTHrP$ la $PTH$ endógena está suprimida."
                    }
                },
                {
                    fase: "Contraste con hipertensión de la corteza suprarrenal",
                    evolucion: "En contraste con la hipertensión paroxística de la médula suprarrenal, otro paciente de la consulta presenta obesidad central, debilidad muscular proximal, estrías abdominales violáceas, HTA sostenida, $K^+ = 2.9\\text{ mEq/L}$, aldosterona normal-baja y cortisol plasmático muy elevado (síndrome de Cushing severo).",
                    pregunta: "¿Qué mecanismo molecular nefronal explica que el exceso de cortisol produzca hipertensión con hipokalemia incluso cuando la aldosterona plasmática no está elevada?",
                    opciones: [
                        "El cortisol une al receptor mineralocorticoide pero la enzima $11\\beta\\text{-}HSD2$ lo inactiva a cortisona; en el Cushing severo esta se satura y el cortisol activa canales ENaC y excreción de $K^+$.",
                        "El exceso de cortisol induce hipertrofia de la zona glomerulosa suprarrenal elevando masivamente la renina plasmática, lo que abre canales de sodio en el túbulo proximal sin requerir unión al receptor mineralocorticoide.",
                        "La enzima $11\\beta\\text{-}HSD2$ renal convierte el exceso de cortisol circulante en aldosterona activa dentro de las células principales del colector, explicando la hipokalemia y la alcalosis metabólica.",
                        "El cortisol activa directamente receptores de glucocorticoides en la mácula densa suprimiendo la excreción de $H^+$ y provocando acidosis metabólica hipokalémica por pérdida tubular proximal de potasio."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Especificidad mineralocorticoide prerreceptora: el receptor mineralocorticoide (MR) del túbulo colector une con igual afinidad a la aldosterona y al cortisol (que circula en concentraciones $100\\text{–}1.000$ veces mayores). En condiciones normales, la enzima $11\\beta$-hidroxiesteroide deshidrogenasa tipo 2 ($11\\beta\\text{-}HSD2$) protege al MR convirtiendo cortisol en cortisona inactiva. En el hipercortisolismo severo (especialmente $ACTH$ ectópica o Cushing grave), la $11\\beta\\text{-}HSD2$ se satura → el cortisol activa directamente el MR → retención de $Na^+$ (HTA) y secreción distal de $K^+$ y $H^+$ (hipokalemia y alcalosis metabólica).",
                        descarte: "La enzima $11\\beta\\text{-}HSD2$ inactiva cortisol a cortisona (jamás lo convierte en aldosterona), el exceso de actividad mineralocorticoide produce alcalosis metabólica (no acidosis) y suprime la renina por expansión de volumen.",
                        perla: "El mismo mecanismo de inhibición de $11\\beta\\text{-}HSD2$ explica la hipertensión con hipokalemia y aldosterona suprimida causada por el consumo excesivo de regaliz negro (ácido glicirrícico)."
                    }
                }
            ]
        }
    ],

    // ==========================================
    // UNIDAD 8: SISTEMA NERVIOSO
    // ==========================================
    nervioso: [
        {
            titulo: "Caso 1: Evaluación comparativa de debilidad motora",
            vinetaInicial: "Se evalúan dos pacientes con debilidad en el brazo derecho. El Paciente A sufrió un infarto en la corteza motora primaria izquierda hace 3 meses: presenta hiperreflexia, espasticidad en navaja, signo de Babinski positivo y escasa atrofia muscular. El Paciente B tiene degeneración selectiva del asta anterior medular: presenta arreflexia, hipotonía marcada, fasciculaciones visibles y atrofia severa.",
            etapas: [
                {
                    fase: "Correlación clínica y localización",
                    pregunta: "¿Qué sustrato anatómico y fisiopatológico explica la hiperreflexia y espasticidad del Paciente A frente a las fasciculaciones y arreflexia del Paciente B?",
                    opciones: [
                        "Paciente A tiene lesión de motoneurona superior (pérdida del freno inhibitorio descendente sobre el arco reflejo medular); Paciente B tiene lesión de motoneurona inferior (interrupción de la vía final común y del soporte trófico muscular).",
                        "Paciente A presenta lesión cerebelosa ipsilateral con pérdida del tono regulador sobre el huso muscular (espasticidad); Paciente B presenta lesión de los ganglios basales con hipocinesia, flacidez y fasciculaciones por denervación.",
                        "Paciente A tiene lesión de motoneurona inferior en fase crónica compensada por reinervación colateral (hiperreflexia); Paciente B tiene lesión aguda de motoneurona superior en fase de shock espinal con atrofia rápida por desuso.",
                        "Ambos corresponden a lesiones de la vía corticoespinal a distinto nivel anatómico: el daño cortical libera los reflejos (hiperreflexia), mientras el daño del asta anterior compromete las fibras sensitivas aferentes."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Motoneurona superior (corteza → cápsula interna → haz corticoespinal) modula e inhibe los reflejos espinales: su lesión libera el arco reflejo (hiperreflexia, espasticidad, Babinski). Motoneurona inferior (asta anterior → raíz → nervio periférico) ejecuta el arco reflejo y nutre tróficamente al músculo: su lesión produce flacidez, arreflexia, fasciculaciones y atrofia severa.",
                        descarte: "Las lesiones cerebelosas producen hipotonía y ataxia (no espasticidad piramidal), y las fasciculaciones más atrofia denervatoria son propias de la motoneurona inferior (en el shock espinal agudo hay arreflexia transitoria pero no fasciculaciones ni atrofia severa inmediata).",
                        perla: "La esclerosis lateral amiotrófica (ELA) es la patología prototípica que combina signos de motoneurona superior e inferior en un mismo paciente con preservación sensitiva."
                    }
                },
                {
                    fase: "Segundo perfil clínico de debilidad",
                    evolucion: "En una tercera paciente (mujer de 31 años), los reflejos osteotendinosos son completamente normales y no hay atrofia ni alteración sensitiva, pero presenta ptosis palpebral y diplopía mínimas al despertar que empeoran marcadamente hacia la tarde o al sostener la mirada hacia arriba.",
                    pregunta: "¿Qué defecto molecular en la transmisión neuromuscular explica esta debilidad fluctuante con fatigabilidad?",
                    opciones: [
                        "Autoanticuerpos $IgG$ contra receptores nicotínicos postsinápticos ($AChR$) los internalizan y activan complemento, reduciendo el margen de seguridad sináptica de modo que ante estímulos repetidos el potencial de placa cae bajo el umbral.",
                        "Autoanticuerpos $IgG$ contra canales de calcio dependientes de voltaje presinápticos ($P/Q$) impiden la exocitosis inicial de acetilcolina, provocando debilidad que empeora progresivamente con las contracciones repetidas y respeta los reflejos.",
                        "Desmielinización autoinmune segmentaria de las raíces motoras craneales (variante de Guillain-Barré), que enlentece la conducción saltatoria hacia la tarde manteniendo preservados los reflejos osteotendinosos.",
                        "Degeneración selectiva de interneuronas colinérgicas del tronco encefálico que reduce la síntesis presináptica de acetilcolina, generando fatigabilidad ocular acompañada de pérdida progresiva de receptores muscarínicos musculares."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la miastenia gravis, autoanticuerpos anti-$AChR$ destruyen y simplifican los pliegues postsinápticos: con los primeros potenciales aún se supera el umbral, pero al disminuir fisiológicamente la liberación de vesículas ante estímulos repetidos, el margen de seguridad reducido fracasa (fatigabilidad).",
                        descarte: "Los anticuerpos contra canales presinápticos de $Ca^{2+}$ corresponden al síndrome de Lambert-Eaton, donde la fuerza suele mejorar tras contracciones repetidas (acumulación de $Ca^{2+}$) y los reflejos están disminuidos; el músculo esquelético expresa receptores nicotínicos, no muscarínicos.",
                        perla: "La preservación de reflejos y sensibilidad junto con fatigabilidad ocular/bulbar orienta directamente a la unión neuromuscular."
                    }
                },
                {
                    fase: "Respuesta a prueba farmacológica",
                    evolucion: "Al administrar a esta paciente un inhibidor reversible de la acetilcolinesterasa (piridostigmina), su ptosis palpebral y fuerza muscular mejoran notablemente en menos de una hora.",
                    pregunta: "¿Cómo compensa este fármaco el defecto sináptico sin eliminar los autoanticuerpos circulantes?",
                    opciones: [
                        "Inhibe la hidrólisis enzimática de acetilcolina en la hendidura sináptica, prolongando su permanencia y concentración para maximizar la probabilidad de activar los receptores nicotínicos funcionales remanentes.",
                        "Actúa como agonista alostérico directo sobre los receptores nicotínicos dañados desplazando a los autoanticuerpos $IgG$, lo que restaura el flujo de sodio sin modificar la concentración sináptica de acetilcolina.",
                        "Estimula la apertura prolongada de canales de calcio presinápticos en la terminal nerviosa, duplicando la cantidad de vesículas de acetilcolina liberadas por cada potencial de acción motor.",
                        "Induce la translocación rápida hacia el sarcolema de receptores nicotínicos de reserva almacenados en vesículas intracelulares, compensando la degradación mediada por el complemento en menos de una hora."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Frenar la acetilcolinesterasa ($AChE$) aumenta el tiempo de residencia de $ACh$ en la hendidura → mayor probabilidad de encuentro con los $AChR$ sanos restantes → restaura el potencial de placa por encima del umbral contráctil.",
                        descarte: "La piridostigmina no se une como agonista directo al receptor nicotínico, no desplaza anticuerpos ni aumenta la exocitosis presináptica de vesículas.",
                        perla: "Una sobredosis de piridostigmina mantiene la placa continuamente despolarizada e inactiva canales de $Na^+$ vecinos, generando debilidad paradójica (crisis colinérgica con miosis, bradicardia y salivación)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 2: Abstinencia prolongada y recaída en trastorno por uso de sustancias",
            vinetaInicial: "Hombre de 25 años con antecedente de consumo intenso de estimulantes (cocaína y anfetamina) durante 3 años lleva 4 meses en abstinencia sostenida en un programa residencial. Refiere sentirse estable en el centro, sin síntomas físicos de abstinencia aguda.",
            etapas: [
                {
                    fase: "Mecanismo sináptico de los estimulantes",
                    pregunta: "¿Qué diferencia farmacodinámica clave distingue cómo elevan la dopamina sináptica la cocaína y la anfetamina en el núcleo accumbens?",
                    opciones: [
                        "La cocaína bloquea la recaptación inhibiendo el transportador $DAT$, mientras la anfetamina ingresa a la terminal presináptica, desplaza dopamina de vesículas ($VMAT2$) e invierte la dirección del $DAT$ promoviendo liberación masiva.",
                        "La cocaína actúa como agonista directo de los receptores postsinápticos $D_1$ y $D_2$, mientras la anfetamina inhibe de forma irreversible la enzima monoaminooxidasa ($MAO$) frenando la degradación extrasináptica de dopamina.",
                        "Ambas bloquean el transportador vesicular $VMAT2$ impidiendo el almacenamiento presináptico, pero la cocaína activa además interneuronas $GABA$érgicas del área tegmental ventral para frenar la recaptación.",
                        "La anfetamina bloquea competitivamente el transportador $DAT$ sin ingresar a la neurona, mientras la cocaína despolariza directamente los somas del ATV mediante la activación de receptores opioides $\\mu$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Ambas disparan dopamina en el núcleo accumbens (vía mesolímbica desde el ATV), pero por mecanismos distintos: la cocaína es un bloqueador del transportador de recaptación $DAT$, mientras la anfetamina entra por $DAT$, vacía las vesículas ($VMAT2$) e invierte el transporte del $DAT$ hacia afuera.",
                        descarte: "Los opioides (no la cocaína) desinhiben el ATV vía receptores $\\mu$ en interneuronas $GABA$érgicas, y ni cocaína ni anfetamina actúan como agonistas directos primarios de $D_1/D_2$.",
                        perla: "Pese a tener blancos moleculares distintos, todas las drogas con potencial adictivo convergen en elevar la dopamina fásica en el núcleo accumbens."
                    }
                },
                {
                    fase: "Episodio agudo al cuarto mes de abstinencia",
                    evolucion: "Al salir de permiso y pasar frente a la esquina donde solía comprar droga, sin haber probado nada, experimenta súbitamente taquicardia, ansiedad extrema y un impulso casi irresistible de consumir ('craving').",
                    pregunta: "¿Por qué ocurre esta respuesta compulsiva intensa 4 meses después de superada la abstinencia física inicial?",
                    opciones: [
                        "Por plasticidad sináptica duradera ($\\Delta FosB$, cambios epigenéticos y aferencias glutamatérgicas desde amígdala/hipocampo al accumbens): la clave contextual supera un control prefrontal debilitado.",
                        "Por liberación tardía de metabolitos liposolubles de cocaína almacenados en el tejido adiposo y la mielina cerebral, que reactivan físicamente el bloqueo del transportador $DAT$ ante descargas simpáticas.",
                        "Por sobreexpresión persistente (up-regulation) de receptores dopaminérgicos $D_2$ en el estriado ventral durante la abstinencia, lo que vuelve hiperreactiva a la corteza prefrontal y dispara el deseo compulsivo.",
                        "Por persistencia de la hipertrofia aguda de la vía $AMPc/CREB$ en el locus coeruleus durante meses, generando un síndrome de abstinencia física clásica cada vez que aumenta el tono autonómico ambiental."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La adicción induce remodelación sináptica persistente ('cicatriz sináptica' impulsada por el factor de transcripción estable $\\Delta FosB$): el hipocampo (contexto) y la amígdala basolateral (emoción) fortalecen aferencias glutamatérgicas hacia el núcleo accumbens. Al ver la esquina, la señal condicionada sobrepasa una corteza prefrontal hipofuncional.",
                        descarte: "La cocaína se metaboliza en días (no permanece meses bloqueando $DAT$), y en la adicción crónica los receptores $D_2$ estriatales están disminuidos (down-regulation), no sobreexpresados.",
                        perla: "A medida que el consumo se vuelve compulsivo y habitual, el control conductual se desplaza progresivamente desde el estriado ventral (núcleo accumbens) hacia el estriado dorsal."
                    }
                },
                {
                    fase: "Interacción con estrés y estado afectivo",
                    evolucion: "Durante los periodos de abstinencia, el paciente también cursa episodios de ánimo deprimido y estrés intenso, los cuales precipitan con mayor facilidad nuevas recaídas.",
                    pregunta: "¿Qué sustrato neurobiológico compartido explica por qué el estrés crónico y el estado depresivo potencian la vulnerabilidad a recaer?",
                    opciones: [
                        "El estrés activa $CRF$ en la amígdala extendida y el eje HPA, deprimiendo aún más la dopamina basal en el núcleo accumbens (anhedonia) y debilitando el freno prefrontal (refuerzo negativo).",
                        "El aumento agudo de cortisol potencia la síntesis de $BDNF$ y la neurogénesis en la corteza prefrontal, reduciendo el tono inhibitorio de la amígdala y facilitando la búsqueda impulsiva de recompensa positiva.",
                        "El estado depresivo eleva tónicamente la dopamina basal en el núcleo accumbens e inhibe la liberación de dinorfina, haciendo que las claves ambientales generen una euforia anticipatoria difícil de frenar.",
                        "El estrés crónico desconecta las proyecciones glutamatérgicas entre la amígdala y el núcleo accumbens, transfiriendo el control del consumo desde el estriado dorsal habitual hacia decisiones prefrontales."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "En la fase de abstinencia y afecto negativo (modelo de Koob), el sistema anti-recompensa ($CRF$, noradrenalina, dinorfina en amígdala extendida) se hiperactiva mientras el circuito dopaminérgico basal queda deprimido. El estrés y la depresión profundizan ese déficit hedónico y apagan el freno ejecutivo prefrontal, impulsando recaídas por refuerzo negativo.",
                        descarte: "El estrés crónico y el exceso sostenido de cortisol reducen (no potencian) el $BDNF$ y deterioran la función prefrontal; además, la dinorfina (vía receptores $\\kappa$-opioides) suprime la dopamina y produce disforia.",
                        perla: "En las etapas tardías de la adicción, el motor dominante deja de ser la búsqueda de euforia (refuerzo positivo) y pasa a ser el alivio temporal de la disforia y el estrés (refuerzo negativo)."
                    }
                }
            ]
        },
        {
            titulo: "Caso 3: Temblor asimétrico de reposo, lentitud motora y trastornos del movimiento",
            vinetaInicial: "Hombre de 68 años consulta por temblor en la mano derecha que aparece al mantenerla apoyada en el regazo y cede al tomar una taza, acompañado de rigidez en rueda dentada, lentitud progresiva para iniciar la marcha (bradicinesia) y disminución del braceo. La imagen funcional confirma pérdida severa de terminales dopaminérgicas en el estriado.",
            etapas: [
                {
                    fase: "Desbalance de los circuitos de ganglios basales",
                    pregunta: "¿Qué alteración en el equilibrio entre las vías directa e indirecta de los ganglios basales explica la bradicinesia y rigidez tras la pérdida de dopamina nigroestriatal?",
                    opciones: [
                        "Cae la vía directa ($D_1$) y se desinhibe la indirecta ($D_2$), sobreactivando el núcleo subtalámico y el complejo $GPi/SNr$, lo que aumenta el freno $GABA$érgico sobre el tálamo motor.",
                        "Se hiperactiva la vía directa ($D_1$) y se suprime la indirecta ($D_2$), reduciendo la salida inhibitoria de $GPi/SNr$ hacia el tálamo y sobrecargando la corteza motora con descargas rígidas.",
                        "La pérdida de dopamina destruye las motoneuronas del asta anterior y las fibras corticoespinales, produciendo rigidez piramidal en navaja, signo de Babinski e hiperreflexia sostenida.",
                        "La degeneración de la sustancia negra reticular bloquea los receptores nicotínicos del tálamo motor, impidiendo la transmisión directa de glutamato desde el cerebelo hacia la corteza."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Fisiológicamente, la dopamina de la sustancia negra pars compacta facilita el movimiento al activar la vía directa (receptores $D_1$, facilitadora) e inhibir la vía indirecta (receptores $D_2$, frenadora). Al degenerar estas neuronas (agregados de $\\alpha$-sinucleína / cuerpos de Lewy): ↓vía directa + ↑vía indirecta (↑núcleo subtalámico) → hiperactividad de salida de $GPi/SNr$ → exceso de inhibición $GABA$ sobre el tálamo → ↓activación tálamo-cortical (bradicinesia/rigidez).",
                        descarte: "En el Parkinson la vía corticoespinal está intacta (la rigidez es extrapiramidal 'en rueda dentada', sin Babinski ni espasticidad piramidal), y reducir la salida inhibitoria de $GPi/SNr$ causa hipercinesia (corea), no bradicinesia.",
                        perla: "La estimulación cerebral profunda del núcleo subtalámico ($NST$) o del $GPi$ mejora el Parkinson precisamente porque frena esa hiperactividad inhibitoria de salida sobre el tálamo."
                    }
                },
                {
                    fase: "Bases farmacofisiológicas del tratamiento",
                    evolucion: "El paciente inicia levodopa combinada con carbidopa, logrando una mejoría clara de la bradicinesia y la rigidez con escasas náuseas o hipotensión ortostática.",
                    pregunta: "¿Cuál es la razón fisiológica de administrar levodopa asociada a carbidopa en lugar de dopamina directa o levodopa sola?",
                    opciones: [
                        "La dopamina no cruza la barrera hematoencefálica; la levodopa ingresa vía transportador de aminoácidos neutros y la carbidopa bloquea la dopa-descarboxilasa periférica sin entrar al SNC.",
                        "La dopamina sí cruza la barrera hematoencefálica pero se degrada por $MAO\\text{-}B$ en segundos; la carbidopa penetra al estriado para bloquear su recaptación sináptica vía $DAT$.",
                        "La carbidopa atraviesa la barrera hematoencefálica para estimular receptores $D_2$ estriatales, mientras la levodopa actúa como precursor periférico para evitar hipotensión ortostática.",
                        "La levodopa destruye los agregados de $\\alpha$-sinucleína en la sustancia negra, y la carbidopa inhibe la acetilcolinesterasa periférica reduciendo el temblor de reposo por bloqueo vagal."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "La dopamina es polar y no atraviesa la barrera hematoencefálica (BHE). Su precursor levodopa sí cruza la BHE usando transportadores de aminoácidos aromáticos neutros ($LAT1$) y se convierte en dopamina dentro del SNC. Sin carbidopa, más del $95\\%$ de la levodopa se descarboxila en sangre generando náuseas (área postrema, fuera de BHE) e hipotensión; la carbidopa no cruza la BHE y frena esa conversión periférica, multiplicando la fracción que alcanza el estriado.",
                        descarte: "La carbidopa no cruza la BHE ni actúa sobre receptores $D_2$ o $DAT$ centrales; además, la levodopa es terapia sintomática de reemplazo, no elimina los cuerpos de Lewy ni frena la neurodegeneración.",
                        perla: "El área postrema (zona gatillo quimiorreceptora del vómito en el bulbo) carece de BHE estricta; por eso la dopamina circulante provoca náuseas intensas si no se añade carbidopa."
                    }
                },
                {
                    fase: "Diagnóstico diferencial frente a otros trastornos motores",
                    evolucion: "En la misma clínica se atienden otros dos pacientes: el Paciente X (42 años) tiene movimientos rápidos, involuntarios y danzantes (corea) con atrofia del núcleo caudado; el Paciente Y (60 años) tiene marcha con base amplia (ataxia), dismetría y temblor que empeora al intentar tocar la punta de su nariz.",
                    pregunta: "¿Qué circuito motor falla en cada caso y cómo contrasta su mecanismo frente al cuadro parkinsoniano?",
                    opciones: [
                        "Paciente X (Huntington) pierde neuronas estriatales de la vía indirecta (desinhibición talámica y corea); Paciente Y tiene daño cerebeloso (falla del comparador motor: ataxia y temblor de intención).",
                        "Paciente X presenta sobreproducción de dopamina en el cerebelo que acelera la vía directa provocando corea; Paciente Y sufre degeneración de la sustancia negra reticular con temblor de reposo que empeora al moverse.",
                        "Paciente X pierde selectivamente neuronas de la vía directa ($D_1$) aumentando el freno talámico hasta causar corea; Paciente Y presenta lesión del asta anterior medular con parálisis flácida y dismetría.",
                        "Ambos cuadros reflejan exceso de inhibición $GABA$ desde $GPi/SNr$ sobre el tálamo motor, diferenciándose en que la ataxia del Paciente Y se acompaña de espasticidad piramidal y signo de Babinski."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Tríada comparativa del control motor extrapiramidal/cerebeloso: (1) Parkinson = ↓dopamina → hiperactividad $GPi/SNr$ → exceso de freno talámico (hipocinesia, temblor de reposo); (2) Huntington (expansión $CAG$ en huntingtina) = pérdida precoz de neuronas estriatales de la vía indirecta ($GABA$/encefalina) → ↓actividad $NST$ y ↓salida $GPi/SNr$ → desinhibición del tálamo (hipercinesia/corea); (3) Cerebelo = falla el comparador entre plan cortical y propiocepción → ataxia, dismetría y temblor de intención (sin parálisis).",
                        descarte: "Perder la vía directa aumentaría el freno (hipocinesia, no corea), y el cerebelo no genera fuerza contráctil ni pertenece a la vía piramidal (su lesión produce hipotonía y ataxia, sin Babinski ni espasticidad).",
                        perla: "Regla clínica directa: ganglios basales (Parkinson) = temblor de reposo que cede al actuar; cerebelo = temblor de intención que aparece y se amplifica al acercarse al blanco."
                    }
                }
            ]
        },
        {
            titulo: "Caso 4: Pérdida progresiva de memoria reciente y desorientación espacial",
            vinetaInicial: "Mujer de 75 años es traída por su familia porque en los últimos 2 años olvida conversaciones ocurridas hace una hora, repite las mismas preguntas y se desorientó volviendo a su casa, aunque relata con claridad anécdotas de su juventud y sigue tejiendo sin dificultad. La resonancia muestra atrofia marcada de ambos hipocampos y corteza entorrinal.",
            etapas: [
                {
                    fase: "Disociación de sistemas de memoria y plasticidad sináptica",
                    pregunta: "¿Por qué la atrofia hipocampal borra eventos recientes respetando recuerdos antiguos y habilidades motoras, y qué mecanismo sináptico ($LTP$) se compromete en el circuito $CA3\\text{-}CA1$?",
                    opciones: [
                        "El hipocampo consolida memorias declarativas nuevas (las antiguas pasan a neocorteza y las motoras a ganglios basales/cerebelo); su daño frena la $LTP$ ($NMDA/Mg^{2+} \\to Ca^{2+} \\to AMPA$).",
                        "El hipocampo almacena permanentemente los recuerdos de la infancia pero no participa en memorias recientes; su atrofia bloquea la $LTP$ al impedir que el $GABA$ abra canales $NMDA$ y expulse calcio de la espina dendrítica.",
                        "Las destrezas motoras como tejer se preservan porque dependen de la amígdala basolateral, mientras la amnesia reciente ocurre por pérdida de receptores $AMPA$ presinápticos que inhiben la liberación de acetilcolina.",
                        "La consolidación declarativa depende de hiperpolarización postsináptica mediada por canales de $Cl^-$ que refuerzan el tapón de $Mg^{2+}$ en el receptor $NMDA$, bloqueando la activación de $CaMKII$ y $CREB$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "El hipocampo es indispensable para consolidar memorias episódicas/declarativas nuevas (su daño produce amnesia anterógrada), mientras los recuerdos remotos consolidados residen en redes neocorticales y la memoria procedimental (tejer, andar en bicicleta) depende de ganglios basales y cerebelo. A nivel celular, la $LTP$ en $CA3\\text{-}CA1$ requiere glutamato sobre $AMPA$ → despolarización que expulsa $Mg^{2+}$ del receptor $NMDA$ → entrada de $Ca^{2+}$ → $CaMKII$ (inserción de más $AMPA$) y $CREB$ (nuevas espinas).",
                        descarte: "El $NMDA$ es un receptor excitatorio de glutamato (no de $GABA$), necesita despolarización (no hiperpolarización) para expulsar el $Mg^{2+}$, y $CaMKII/CREB$ se activan —no se bloquean— durante la $LTP$.",
                        perla: "El receptor $NMDA$ funciona como un 'detector de coincidencias' molecular: exige simultáneamente glutamato presináptico y despolarización postsináptica."
                    }
                },
                {
                    fase: "Patología molecular y biomarcadores en LCR",
                    evolucion: "El estudio de líquido cefalorraquídeo (LCR) para confirmar enfermedad de Alzheimer muestra un patrón característico que incluye alteración en las concentraciones de péptido $\\beta$-amiloide ($A\\beta_{42}$) y de proteína $tau$ fosforilada ($p\\text{-}tau$).",
                    pregunta: "¿Qué proceso enzimático origina las lesiones cerebrales principales y qué dirección esperada tienen $A\\beta_{42}$ y $p\\text{-}tau$ en el LCR de esta paciente?",
                    opciones: [
                        "El clivaje de $APP$ por $\\beta/\\gamma$-secretasa forma placas de $A\\beta_{42}$ (bajando $A\\beta_{42}$ soluble en LCR) y la hiperfosforilación de $tau$ genera ovillos (elevando $p\\text{-}tau$ en LCR).",
                        "El clivaje de $APP$ por $\\alpha$-secretasa acumula $A\\beta_{42}$ soluble (elevando su concentración en LCR), mientras la pérdida de fosforilación de $tau$ estabiliza en exceso los microtúbulos bajando la $p\\text{-}tau$ en LCR.",
                        "La acumulación intracelular de cuerpos de Lewy de $\\alpha$-sinucleína eleva simultáneamente $A\\beta_{42}$ y $p\\text{-}tau$ en el LCR al romper la barrera hematoencefálica en la corteza occipital.",
                        "La activación de $\\beta$-secretasa degrada la proteína $tau$ extracelular formando placas seniles, por lo que tanto $A\\beta_{42}$ como $p\\text{-}tau$ disminuyen marcadamente en el LCR desde fases iniciales."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Dos sellos neuropatológicos del Alzheimer: (1) Vía amiloidogénica: clivaje de $APP$ por $\\beta$-secretasa ($BACE1$) y $\\gamma$-secretasa → oligómeros sinaptotóxicos y placas extracelulares de $A\\beta_{42}$ (al quedar secuestrado en placas parenquimatosas, el $A\\beta_{42}$ soluble en LCR disminuye); (2) Hiperfosforilación de $tau$: se desprende de los microtúbulos axonales formando ovillos neurofibrilares intracelulares y causando muerte neuronal (la $p\\text{-}tau$ liberada en LCR aumenta).",
                        descarte: "La vía de la $\\alpha$-secretasa es la vía no amiloidogénica (corta en medio de la secuencia $A\\beta$ impidiendo formar amiloide), y un error clásico en exámenes es asumir que $A\\beta_{42}$ en LCR sube cuando en realidad baja por depósito cerebral.",
                        perla: "La pérdida temprana de sinapsis en hipocampo y corteza entorrinal (mediada en gran parte por oligómeros solubles de $A\\beta$ y patología $tau$) correlaciona mejor con el deterioro cognitivo que el número aislado de placas maduras."
                    }
                },
                {
                    fase: "Sistemas de neurotransmisión y manejo sintomático",
                    evolucion: "Al confirmarse enfermedad de Alzheimer moderada, se inicia un inhibidor central de acetilcolinesterasa (donepezilo) y posteriormente se añade memantina (antagonista no competitivo de baja afinidad de receptores $NMDA$).",
                    pregunta: "¿Qué dos alteraciones neuroquímicas del Alzheimer busca compensar esta combinación farmacológica?",
                    opciones: [
                        "Donepezilo compensa la pérdida colinérgica del núcleo basal de Meynert elevando $ACh$ cortical, y memantina frena la fuga tónica excitotóxica de $Ca^{2+}$ vía $NMDA$ sin bloquear la $LTP$.",
                        "Donepezilo estimula la síntesis de dopamina en la sustancia negra para activar el hipocampo, y memantina actúa como agonista $NMDA$ pleno forzando la entrada continua de $Ca^{2+}$ para inducir nueva $LTP$.",
                        "Donepezilo bloquea receptores muscarínicos corticales reduciendo la neuroinflamación microglial, mientras memantina inhibe la $\\beta$-secretasa disolviendo las placas de $A\\beta_{42}$ en el parénquima cerebral.",
                        "Ambos fármacos actúan inhibiendo la recaptación astrocitaria de glutamato para potenciar las sinapsis $CA3\\text{-}CA1$, deteniendo de forma definitiva la hiperfosforilación de $tau$ y la atrofia hipocampal."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Bases neuroquímicas del manejo sintomático: (1) En Alzheimer degeneran precozmente las proyecciones colinérgicas desde el núcleo basal de Meynert hacia corteza e hipocampo → inhibir la acetilcolinesterasa central (donepezilo, rivastigmina) prolonga la $ACh$ sináptica; (2) El exceso tónico de glutamato y oligómeros de $A\\beta$ generan 'ruido' basal y entrada crónica excitotóxica de $Ca^{2+}$ por receptores $NMDA$ → la memantina (bloqueador de canal abierto de baja afinidad) frena esa fuga tónica patológica dejando pasar los picos altos de despolarización fisiológica de la $LTP$.",
                        descarte: "Activar de forma tónica los $NMDA$ o bloquear la recaptación astrocitaria de glutamato empeoraría la excitotoxicidad por $Ca^{2+}$, y ni donepezilo ni memantina disuelven placas ni detienen la progresión estructural.",
                        perla: "Los fármacos con fuerte efecto anticolinérgico central (como difenhidramina o antidepresivos tricíclicos) empeoran marcadamente la confusión y memoria en adultos mayores precisamente por antagonizar esta vía colinérgica vulnerable."
                    }
                }
            ]
        },
        {
            titulo: "Caso 5: Trastornos neuropsiquiátricos graves y emergencia por abstinencia",
            vinetaInicial: "Mujer de 36 años cursa 7 meses de ánimo deprimido persistente, anhedonia profunda, insomnio de despertar precoz, enlentecimiento psicomotor y dificultad marcada para concentrarse. Presenta niveles nocturnos elevados de cortisol que no se suprimen adecuadamente con dexametasona, y se inicia un inhibidor selectivo de la recaptación de serotonina (ISRS).",
            etapas: [
                {
                    fase: "Neurobiología de la depresión y latencia farmacológica",
                    pregunta: "¿Por qué coexiste hipercortisolemia con menor volumen funcional hipocampal en la depresión severa, y por qué el ISRS tarda 3 a 4 semanas en mejorar el ánimo pese a bloquear $SERT$ desde el día 1?",
                    opciones: [
                        "El estrés crónico eleva cortisol y baja $BDNF$/neurogénesis hipocampal (perdiendo freno sobre el HPA); el ISRS demora semanas en desensibilizar autorreceptores $5\\text{-}HT_{1A}$ e inducir $CREB/BDNF$.",
                        "El exceso de serotonina basal hiperactiva el eje HPA destruyendo el hipotálamo; el ISRS tarda semanas porque la molécula cruza muy lentamente la barrera hematoencefálica y recién bloquea $SERT$ a la tercera semana.",
                        "La depresión cursa con atrofia de la amígdala e hiperactividad de la corteza prefrontal; el ISRS requiere 4 semanas para reducir el $BDNF$ hipocampal y frenar la excitotoxicidad mediada por serotonina.",
                        "La falla de supresión con dexametasona demuestra un adenoma corticotropo hipofisario primario; el ISRS mejora el ánimo solo cuando logra inhibir directamente la enzima $11\\beta\\text{-}HSD2$ en el hipocampo."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Modelo neuroplástico-neuroendocrino de la depresión: estrés crónico → hiperactividad del eje HPA (↑$CRH$/cortisol) → reducción de $BDNF$, retracción dendrítica y menor neurogénesis en hipocampo y corteza prefrontal (perdiendo el freno hipocampal sobre el HPA y dejando hiperreactiva a la amígdala). Al dar un ISRS, el bloqueo inmediato de $SERT$ activa primero autorreceptores inhibitorios presinápticos $5\\text{-}HT_{1A}$ en el rafe; se necesitan 2–4 semanas para desensibilizarlos, amplificar el disparo y activar $CREB \\to BDNF$ y sinaptogénesis.",
                        descarte: "El ISRS bloquea $SERT$ en horas (no tarda semanas en cruzar la BHE), la amígdala está hiperreactiva (no atrófica) mientras la corteza prefrontal está hipoactiva, y el objetivo terapéutico es elevar —no reducir— el $BDNF$.",
                        perla: "La acción antidepresiva rápida (<24 h) de la ketamina se explica justamente porque salta la cascada lenta de $5\\text{-}HT_{1A}$: bloquea $NMDA$ en interneuronas $GABA$, genera un pulso de glutamato sobre $AMPA$ y activa $BDNF/mTOR$ en horas."
                    }
                },
                {
                    fase: "Contraste neuroquímico con un cuadro psicótico",
                    evolucion: "En otra consulta se evalúa a un joven de 23 años con esquizofrenia que presenta alucinaciones auditivas y delirios persecutorios (síntomas positivos) junto con aplanamiento afectivo, abulia y déficit ejecutivo (síntomas negativos y cognitivos). Tras recibir un antipsicótico antagonista $D_2$ típico (haloperidol), ceden las alucinaciones pero desarrolla rigidez parkinsoniana y galactorrea.",
                    pregunta: "¿Qué desregulación regional explica la coexistencia de síntomas positivos y negativos, y por qué el antagonista $D_2$ provocó rigidez y galactorrea?",
                    opciones: [
                        "Hay hiperactividad $D_2$ mesolímbica (positivos) e hipofunción mesocortical/$NMDA$ (negativos); el bloqueo $D_2$ frena también las vías nigroestriatal (parkinsonismo) y tuberoinfundibular ($\\uparrow$prolactina).",
                        "Existe exceso uniforme de dopamina en las cuatro vías cerebrales causando ambos tipos de síntomas; el haloperidol induce galactorrea porque estimula receptores $D_2$ hipofisarios y rigidez por bloqueo de acetilcolina estriatal.",
                        "Los síntomas positivos obedecen a hipofunción dopaminérgica mesocortical y los negativos a exceso de dopamina mesolímbica; el haloperidol empeora el ánimo al activar la vía tuberoinfundibular.",
                        "La esquizofrenia se explica por hiperactividad de receptores $NMDA$ corticales sin desregulación dopaminérgica, y la rigidez más galactorrea resultan del bloqueo periférico de receptores $\\beta_2$."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Mapa funcional de las cuatro vías dopaminérgicas en esquizofrenia: (1) Vía mesolímbica hiperactiva → síntomas positivos (objetivo del bloqueo $D_2$); (2) Vía mesocortical hipoactiva + hipofunción de receptores $NMDA$ en interneuronas $GABA$ corticales → síntomas negativos y cognitivos; (3) Vía nigroestriatal bloqueada por antagonista $D_2$ → parkinsonismo secundario/extrapiramidalismo; (4) Vía tuberoinfundibular bloqueada ($D_2$ es el freno de lactotrofos) → hiperprolactinemia y galactorrea.",
                        descarte: "En la esquizofrenia no hay exceso uniforme de dopamina en la corteza prefrontal (sino déficit mesocortical), y bloquear $D_2$ (no estimularlos) es lo que levanta el freno sobre la prolactina.",
                        perla: "Los antipsicóticos atípicos (de segunda generación) añaden antagonismo serotoninérgico $5\\text{-}HT_{2A}$, lo que facilita liberación parcial de dopamina en las vías nigroestriatal y tuberoinfundibular reduciendo los efectos extrapiramidales."
                    }
                },
                {
                    fase: "Urgencia neurológica por suspensión brusca de alcohol",
                    evolucion: "Un tercer paciente (48 años, consumo crónico intenso de alcohol) ingresa por una fractura y permanece 40 horas sin acceso a alcohol. Evoluciona con temblor grueso, diaforesis, taquicardia ($134\\text{ lpm}$), hipertensión, alucinaciones visuales y una convulsión tónico-clónica generalizada.",
                    pregunta: "¿Qué neuroadaptación sináptica desarrollada durante años de consumo crónico desencadena esta tormenta excitatoria potencialmente letal al suspender el alcohol?",
                    opciones: [
                        "El alcohol crónico potencia $GABA_A$ e inhibe $NMDA$, provocando caída de $GABA_A$ y sobreexpresión de $NMDA$; al retirarlo surge tormenta glutamatérgica excitable (tratable con benzodiacepinas).",
                        "El alcohol crónico sobreexpresa receptores $GABA_A$ y elimina receptores $NMDA$ corticales; al suspenderlo el exceso de inhibición $GABA$érgica bloquea el tronco encefálico provocando convulsiones por hipoxia.",
                        "La abstinencia alcohólica sigue el mismo mecanismo que la abstinencia de opioides: hiperactivación aislada de receptores $\\mu$ sin participación de $GABA$ ni glutamato, por lo que no conlleva riesgo convulsivo.",
                        "El retiro agudo de etanol bloquea la bomba $Na^+/K^+$-ATPasa y cierra los canales $NMDA$ por exceso de magnesio, desencadenando hiperpolarización neuronal difusa y taquicardia refleja compensatoria."
                    ],
                    respuesta: 0,
                    explicacion: {
                        cadena: "Neuroadaptación homeostática al alcohol: de forma aguda, el etanol es un depresor del SNC que potencia los receptores inhibitorios $GABA_A$ y antagoniza los excitatorios $NMDA$. Con consumo crónico, el cerebro compensa para mantener su excitabilidad reduciendo receptores $GABA_A$ (down-regulation) y aumentando receptores $NMDA$ (up-regulation). Al suspender el alcohol bruscamente desaparece el depresor, quedando un cerebro con pocos frenos ($GABA$) y exceso de aceleradores ($NMDA$) → tormenta autonómica, delirium tremens y convulsiones. Las benzodiacepinas restauran el tono $GABA_A$ como moduladores alostéricos positivos.",
                        descarte: "Al contrario de la abstinencia de opioides (muy sintomática pero rara vez letal por sí sola), la abstinencia de alcohol y benzodiacepinas compromete directamente el balance $GABA/NMDA$ y puede ser mortal por convulsiones o colapso autonómico.",
                        perla: "Las benzodiacepinas aumentan la frecuencia de apertura del canal de $Cl^-$ del receptor $GABA_A$ en presencia de $GABA$ endógeno (mientras los barbitúricos prolongan la duración de apertura, conllevando mayor riesgo de depresión respiratoria)."
                    }
                }
            ]
        }
    ]
};
