// =========================================================================
// BANCO DE CASCADAS CAUSALES (ORDENAMIENTO) — FISIOPATOLOGÍA BIOQ276
// Para agregar una cascada nueva, busca la unidad y su subtema [] y pega un
// objeto { vineta, consigna, pasos: [/* en orden correcto 1..N */], explicacion }.
// =========================================================================
window.bancoCascadas = {
    // ==========================================
    // UNIDAD 1: BASES E INFLAMACIÓN
    // ==========================================
    bases: {
        aguda: [
            {
                vineta: "Un neutrófilo circulante por el centro de la columna sanguínea debe abandonar una vénula poscapilar para alcanzar bacterias alojadas en la dermis.",
                consigna: "Ordena cronológicamente los 5 pasos del reclutamiento leucocitario (de 1 a 5):",
                pasos: [
                    "Estasis vascular y desplazamiento de los neutrófilos hacia la periferia del vaso (marginación).",
                    "Interacción débil y reversible mediada por selectinas endoteliales P/E y ligandos sialil-Lewis X (rodamiento).",
                    "Activación conformacional de integrinas leucocitarias por quimiocinas y unión firme a $ICAM\\text{-}1$ endotelial.",
                    "Paso entre células endoteliales mediado por $PECAM\\text{-}1$ ($CD31$) hacia el espacio perivascular (diapédesis).",
                    "Migración dirigida a favor de un gradiente químico de $C5a$, $LTB_4$ e $IL\\text{-}8$ hacia el foco infeccioso (quimiotaxis)."
                ],
                explicacion: {
                    cadena: "Marginación → Rodamiento (selectinas) → Adhesión firme (integrinas/$ICAM\\text{-}1$) → Diapédesis ($PECAM\\text{-}1$) → Quimiotaxis ($C5a$/$LTB_4$/$IL\\text{-}8$).",
                    descarte: "Las integrinas circulan en estado de baja afinidad; sin la señal previa de quimiocinas durante el rodamiento no pueden detener al leucocito contra la fuerza de cizallamiento.",
                    perla: "Los defectos congénitos de la cadena $\\beta_2$ de las integrinas (LAD-1) causan leucocitosis extrema en sangre con ausencia paradójica de pus en las heridas."
                }
            },
            {
                vineta: "Durante una respuesta inflamatoria aguda, la activación de las células fagocíticas desencadena el 'estallido respiratorio' para destruir bacterias intracelulares.",
                consigna: "Ordena la secuencia bioquímica de muerte microbiana dependiente de oxígeno en el fagolisosoma:",
                pasos: [
                    "Reconocimiento de microorganismos opsonizados ($IgG$ o $C3b$) y formación del fagosoma.",
                    "Ensamblaje del complejo $NADPH$ oxidasa (oxidasa del fagocito) en la membrana del fagolisosoma.",
                    "Reducción rápida del $O_2$ molecular a anión superóxido ($O_2^{\\bullet -}$).",
                    "Dismutación espontánea o enzimática del superóxido en peróxido de hidrógeno ($H_2O_2$).",
                    "Conversión de $H_2O_2$ y haluros ($Cl^-$) por la mieloperoxidasa ($MPO$) en ácido hipocloroso ($HOCl$), agente altamente bactericida."
                ],
                explicacion: {
                    cadena: "Fagocitosis → $NADPH$ oxidasa → $O_2^{\\bullet -}$ → $H_2O_2$ → $MPO + Cl^-$ → $HOCl$ (sistema $H_2O_2\\text{-}MPO\\text{-haluro}$).",
                    perla: "En la enfermedad granulomatosa crónica falta $NADPH$ oxidasa funcional: el paciente falla en eliminar bacterias catalasa-positivas (como *S. aureus*) porque estas destruyen su propio $H_2O_2$."
                }
            }
        ],

        cronica: [
            {
                vineta: "Un paciente con gota crónica o aterosclerosis acumula microcristales en el intersticio, manteniendo una inflamación crónica estéril mediada por el inflamasoma $NLRP3$.",
                consigna: "Ordena los pasos de integración de insultos y activación del inflamasoma en el macrófago:",
                pasos: [
                    "Señal de cebado (Señal 1): DAMPs activan $TLR$ y $NF\\text{-}\\kappa B$, induciendo transcripción de $NLRP3$ y $pro\\text{-}IL\\text{-}1\\beta$.",
                    "Fagocitosis de cristales con daño de la membrana lisosomal, eflujo de $K^+$ y estrés oxidativo mitocondrial (Señal 2).",
                    "Oligomerización del sensor $NLRP3$ y ensamblaje del complejo multiproteico del inflamasoma.",
                    "Autoescisión y activación proteolítica de la enzima caspasa-1.",
                    "Maduración y secreción de $IL\\text{-}1\\beta$ e $IL\\text{-}18$ activas, amplificando el reclutamiento inflamatorio."
                ],
                explicacion: {
                    cadena: "El inflamasoma funciona como un sistema de doble llave: requiere primero transcripción ($NF\\text{-}\\kappa B$) y luego un insulto celular físico/metabólico (caída de $K^+$ intracelular o ROS mitocondriales) para activar caspasa-1.",
                    descarte: "La $pro\\text{-}IL\\text{-}1\\beta$ sintetizada tras la Señal 1 es biológicamente inactiva y permanece en el citosol hasta ser cortada por caspasa-1.",
                    perla: "Además de liberar $IL\\text{-}1\\beta$, la caspasa-1 corta gasdermina D, formando poros en la membrana que causan piroptosis (muerte celular proinflamatoria)."
                }
            },
            {
                vineta: "Ante estrés oxidativo sostenido y sobrecarga intracelular de calcio, la mitocondria actúa como integrador central que decide el destino celular hacia apoptosis o necrosis.",
                consigna: "Ordena la cascada de daño mitocondrial hacia la muerte celular programada (vía intrínseca):",
                pasos: [
                    "Acumulación de ROS y daño de ADN/proteínas que activa proteínas proapoptóticas $BH3\\text{-only}$ e inhibe $Bcl\\text{-}2$.",
                    "Oligomerización de $Bax$ y $Bak$ en la membrana mitocondrial externa, generando canales de permeabilización.",
                    "Salida de citocromo c desde el espacio intermembrana mitocondrial hacia el citosol.",
                    "Unión de citocromo c con $Apaf\\text{-}1$ formando el apoptosoma y activando caspasa-9 iniciadora.",
                    "Activación de caspasas ejecutoras (caspasa-3 y 7) con fragmentación nuclear y formación de cuerpos apoptóticos sin inflamación."
                ],
                explicacion: {
                    cadena: "Estrés celular → ↓$Bcl\\text{-}2$ / ↑$Bax\\text{-}Bak$ → fuga de citocromo c → apoptosoma + caspasa-9 → caspasa-3/7 → apoptosis limpia.",
                    descarte: "Si el insulto es tan intenso que agota por completo el ATP antes de formar el apoptosoma, la célula no puede ejecutar apoptosis y deriva a necrosis con ruptura de membrana e inflamación.",
                    perla: "A diferencia de la necrosis, la apoptosis mantiene intacta la membrana plasmática y expone fosfatidilserina externa como señal 'cómeme' para los macrófagos."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 2: SISTEMA DIGESTIVO
    // ==========================================
    digestivo: {
        gastrico: [
            {
                vineta: "Un paciente con infección antral predominante por *Helicobacter pylori* desarrolla hipersecreción ácida y una úlcera en el bulbo duodenal.",
                consigna: "Ordena la secuencia fisiopatológica desde la colonización antral hasta la úlcera duodenal:",
                pasos: [
                    "Colonización del moco antral por *H. pylori* utilizando ureasa para generar $NH_3$ y neutralizar el ácido circundante.",
                    "Inducción de gastritis antral crónica con daño y reducción selectiva de células D productoras de somatostatina.",
                    "Pérdida del freno inhibitorio paracrino sobre las células G antrales, produciendo hipergastrinemia.",
                    "Hiperestimulación sostenida de células parietales del cuerpo gástrico con hipersecreción de $HCl$.",
                    "Sobrecarga ácida sobre el duodeno proximal, desarrollo de metaplasia gástrica duodenal, colonización local y ulceración."
                ],
                explicacion: {
                    cadena: "*H. pylori* en antro → ↓células D (somatostatina) → ↑células G (gastrina) → ↑$HCl$ desde el cuerpo sano → sobrecarga ácida y úlcera duodenal.",
                    descarte: "Cuando la infección por *H. pylori* compromete todo el estómago (pangastritis atrófica), en lugar de hipersecreción ocurre hipoclorhidria y mayor riesgo de cáncer gástrico.",
                    perla: "La somatostatina es el principal 'freno' paracrino del eje ácido gástrico: inhibe tanto a la célula G como a la célula ECL y a la célula parietal."
                }
            }
        ],

        hepatico: [
            {
                vineta: "Un paciente con enfermedad hepática crónica por hígado graso metabólico (MASLD) progresa a cirrosis e hipertensión portal con ascitis.",
                consigna: "Ordena los 5 eslabones celulares y hemodinámicos que culminan en ascitis:",
                pasos: [
                    "Injuria hepatocitaria repetida con activación de células de Kupffer y transdiferenciación de células estrelladas hepáticas (de Ito) a miofibroblastos.",
                    "Depósito de colágeno en el espacio de Disse, pérdida de fenestraciones endoteliales (capilarización) y aumento de la resistencia intrahepática.",
                    "Elevación sostenida de la presión en el sistema venoso portal con desarrollo de circulación colateral.",
                    "Vasodilatación arterial esplácnica mediada por óxido nítrico y caída del volumen arterial efectivo sistémico.",
                    "Activación del eje SRAA y ADH con retención renal de $Na^+$ y agua, elevando la presión sinusoidal y trasudando líquido al peritoneo."
                ],
                explicacion: {
                    cadena: "Activación de células estrelladas → fibrosis en espacio de Disse → hipertensión portal → vasodilatación esplácnica (hipovolemia arterial efectiva) → SRAA/ADH → ascitis.",
                    perla: "En el hígado sano, las células estrelladas almacenan vitamina A en estado quiescente; bajo estímulo de $TGF\\text{-}\\beta$ y $PDGF$ pierden sus gotas lipídicas y se vuelven contráctiles y fibrogénicas."
                }
            },
            {
                vineta: "Un paciente cirrótico desarrolla somnolencia, desorientación y temblor aleteante (asterixis) tras un episodio de estreñimiento prolongado y dieta hiperproteica.",
                consigna: "Ordena el mecanismo fisiopatológico de la encefalopatía hepática:",
                pasos: [
                    "Degradación bacteriana de proteínas y urea en el colon generando abundante amonio ($NH_3$) absorbido hacia la vena porta.",
                    "Falla del ciclo de la urea hepatocitario y derivación de sangre por cortocircuitos (shunts) portosistémicos hacia la circulación general.",
                    "Cruce del amonio no detoxificado a través de la barrera hematoencefálica y captación por los astrocitos.",
                    "Conversión enzimática de glutamato más $NH_3$ en glutamina intracelular mediante la glutamina sintetasa astrocitaria.",
                    "Acumulación osmótica de glutamina, edema astrocitario de bajo grado y desequilibrio de neurotransmisión (aumento del tono $GABA$)."
                ],
                explicacion: {
                    cadena: "Producción colónica de $NH_3$ → bypass/falla hepática → entrada al SNC → exceso de glutamina en astrocitos → edema astrocitario y disfunción sináptica.",
                    perla: "La lactulosa mejora la encefalopatía porque al ser fermentada acidifica la luz colónica, convirtiendo el $NH_3$ absorbible en ion amonio ($NH_4^+$) atrapado que se elimina por las heces."
                }
            }
        ],

        intestinal: [
            {
                vineta: "Un adulto joven presenta cólicos, meteorismo y diarrea líquida ácida 90 minutos después de ingerir un vaso grande de leche.",
                consigna: "Ordena la cascada de la diarrea osmótica por hipolactasia del adulto:",
                pasos: [
                    "Actividad insuficiente de la enzima lactasa en el borde en cepillo de los enterocitos del intestino delgado.",
                    "Permanencia de lactosa intacta no hidrolizada ni absorbible dentro de la luz intestinal.",
                    "Aumento de la presión osmótica intraluminal con arrastre pasivo de agua hacia el lumen.",
                    "Llegada de la lactosa al colon y fermentación por la microbiota en ácidos grasos de cadena corta, $H_2$, $CO_2$ y $CH_4$.",
                    "Distensión abdominal por gas y evacuación de deposiciones ácidas con brecha osmolar fecal elevada que ceden con el ayuno."
                ],
                explicacion: {
                    cadena: "↓Lactasa → lactosa osmóticamente activa en lumen → entrada de agua → fermentación colónica (gas + ácidos orgánicos) → diarrea osmótica que se detiene al ayunar.",
                    descarte: "A diferencia de la diarrea secretora, aquí la brecha osmolar fecal es alta ($>100\\text{ mOsm/kg}$) porque el soluto no absorbido ocupa el espacio osmolar que no corresponde a $Na^+$ ni $K^+$."
                }
            },
            {
                vineta: "Un paciente sometido a resección quirúrgica extensa del íleon terminal desarrolla diarrea crónica y tendencia a formar cálculos renales de oxalato de calcio.",
                consigna: "Ordena la consecuencia fisiopatológica de perder la absorción ileal de sales biliares:",
                pasos: [
                    "Pérdida de la superficie del íleon terminal encargada de la recirculación enterohepática de sales biliares.",
                    "Depleción del pool hepático de sales biliares e incapacidad para formar micelas mixtas en el duodeno.",
                    "Malabsorción de ácidos grasos de cadena larga en el intestino delgado (esteatorrea).",
                    "Unión en el colon de los ácidos grasos libres no absorbidos con el calcio intraluminal (saponificación).",
                    "Aumento de oxalato libre soluble en la luz colónica, hiperabsorción intestinal de oxalato y excreción renal excesiva (hiperoxaluria entérica)."
                ],
                explicacion: {
                    cadena: "Resección ileal → falla recirculación de sales biliares → esteatorrea → los lípidos secuestran el $Ca^{2+}$ intestinal → el oxalato queda libre, se absorbe y precipita en el riñón.",
                    perla: "En resecciones ileales menores ($<100\\text{ cm}$), el paso directo de sales biliares al colon estimula la secreción colónica de $Cl^-$ y agua (diarrea colerética)."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 3: BIOLOGÍA DEL CÁNCER
    // ==========================================
    cancer: {
        carcinogenesis: [
            {
                vineta: "La carcinogénesis es un proceso evolutivo multipaso de acumulación secuencial de mutaciones conductoras ('driver'), ejemplificado clásicamente por la secuencia adenoma-carcinoma del colon.",
                consigna: "Ordena los 5 hitos moleculares y morfológicos desde el epitelio normal hasta el carcinoma invasor:",
                pasos: [
                    "Pérdida bialélica del gen supresor $APC$ en una célula madre críptica, estabilizando $\\beta$-catenina e iniciando hiperproliferación (adenoma temprano).",
                    "Mutación activadora en el proto-oncogén $KRAS$, sosteniendo la vía $RAS\\text{-}MAPK$ de forma autónoma (crecimiento del adenoma).",
                    "Pérdida de vías supresoras como $SMAD4$ (resistencia a señales inhibitorias de $TGF\\text{-}\\beta$) y pérdida tardía de $TP53$.",
                    "Aparición de inestabilidad cromosómica marcada, evasión de apoptosis y ruptura de la membrana basal (adenocarcinoma invasor).",
                    "Evolución clonal divergente con emergencia de subclones metastásicos y resistentes al estrés terapéutico."
                ],
                explicacion: {
                    cadena: "Pérdida de $APC$ (iniciación) → mutación $KRAS$ (progresión proliferativa) → pérdida de $SMAD4$/$TP53$ (malignización e inestabilidad genómica) → invasión → heterogeneidad clonal.",
                    descarte: "Una sola mutación aislada casi nunca basta para generar un cáncer sólido invasor: se requiere acumular alteraciones en proto-oncogenes y genes supresores tumorales.",
                    perla: "En la poliposis adenomatosa familiar (PAF), los pacientes heredan un alelo $APC$ mutado en línea germinal y desarrollan cientos de pólipos al perder el segundo alelo en el epitelio colónico."
                }
            },
            {
                vineta: "Un carcinoma mamario presenta amplificación del gen $ERBB2$ ($HER2/neu$), un receptor de membrana con actividad tirosina cinasa intrínseca.",
                consigna: "Ordena la cascada de autosuficiencia en señales de crecimiento desde la membrana hasta la división celular:",
                pasos: [
                    "Amplificación génica con sobreexpresión densa de receptores $HER2$ en la membrana plasmática tumoral.",
                    "Dimerización espontánea y transfosforilación constitutiva de residuos de tirosina sin requerir ligando externo.",
                    "Activación sostenida de las vías intracelulares $RAS/RAF/MEK/ERK$ y $PI3K/AKT/mTOR$.",
                    "Inducción transcripcional de ciclina D1 (hiperfosforilación de $RB$) e inactivación de proteínas proapoptóticas como $BAD$.",
                    "Superación autónoma del punto de restricción $G_1/S$ con proliferación acelerada y alta supervivencia celular."
                ],
                explicacion: {
                    cadena: "Sobreexpresión $HER2$ → dimerización/autofosforilación independiente de ligando → activación $MAPK$ y $PI3K/AKT$ → ↑ciclina D1 + bloqueo apoptótico → proliferación continua.",
                    perla: "Esta 'adicción oncogénica' a la señal de $HER2$ es justamente el talón de Aquiles que explotan anticuerpos monoclonales dirigidos como el trastuzumab."
                }
            }
        ],

        microambiente: [
            {
                vineta: "Para originar una metástasis a distancia en el hígado o el pulmón, una célula de un carcinoma epitelial debe completar la cascada invasión-metástasis.",
                consigna: "Ordena cronológicamente los 5 eventos de la cascada metastásica:",
                pasos: [
                    "Transición epitelio-mesénquima (EMT): activación de $SNAIL/TWIST$ con pérdida de E-cadherina y desprendimiento intercelular.",
                    "Degradación proteolítica de la membrana basal y matriz extracelular mediante metaloproteinasas ($MMP\\text{-}2$, $MMP\\text{-}9$) tumorales y estromales.",
                    "Migración dirigida a través del estroma e intravasación hacia capilares sanguíneos o linfáticos neoformados.",
                    "Supervivencia en la circulación formando microémbolos recubiertos por plaquetas que protegen del cizallamiento y células NK.",
                    "Adhesión endotelial, extravasación en un órgano diana permisivo (nicho premetastásico) y colonización con angiogénesis secundaria."
                ],
                explicacion: {
                    cadena: "EMT (↓E-cadherina) → proteólisis de matriz ($MMPs$) → intravasación → tránsito protegido por plaquetas → extravasación y colonización.",
                    descarte: "La mera llegada de células tumorales a la sangre es muy ineficiente: menos del $0.1\\%$ logra sobrevivir al tránsito y colonizar exitosamente un tejido distante.",
                    perla: "Para crecer formando un macrometástasis epitelial en el órgano destino, las células suelen revertir parcialmente el programa mediante transición mesénquima-epitelio (MET)."
                }
            },
            {
                vineta: "Un paciente con leucemia linfoblástica aguda B refractaria a quimioterapia recibe terapia celular adoptiva con linfocitos T con receptor antigénico quimérico (CAR-T anti-$CD19$).",
                consigna: "Ordena la secuencia operativa y fisiopatológica de la terapia CAR-T:",
                pasos: [
                    "Extracción de linfocitos T autólogos del paciente mediante leucaféresis.",
                    "Transducción genética *ex vivo* para expresar un receptor quimérico que une un dominio de anticuerpo anti-$CD19$ con dominios coestimuladores ($CD28/4\\text{-}1BB$) y $CD3\\zeta$.",
                    "Expansión celular en laboratorio y reinfusión al paciente tras un esquema breve de linfodepleción.",
                    "Reconocimiento directo de $CD19$ en la membrana de las células tumorales de forma independiente del complejo $MHC\\text{-}I$.",
                    "Proliferación masiva de células CAR-T, lisis tumoral mediada por perforina/granzimas y liberación de citocinas ($IFN\\text{-}\\gamma$, $IL\\text{-}6$)."
                ],
                explicacion: {
                    cadena: "Leucaféresis → ingeniería genética (dominio anticuerpo + coestimulación) → reinfusión → reconocimiento directo sin $MHC$ → expansión y citólisis masiva.",
                    perla: "La activación simultánea de macrófagos por el $IFN\\text{-}\\gamma$ liberado produce picos de $IL\\text{-}6$ que pueden desencadenar el Síndrome de Liberación de Citocinas (tratado con anti-receptor de $IL\\text{-}6$, tocilizumab)."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 4: CARDIOVASCULAR
    // ==========================================
    cardio: {
        vascular_hta: [
            {
                vineta: "Un paciente con hipertensión, dislipidemia y tabaquismo desarrolla progresivamente una placa aterosclerótica coronaria que culmina en un síndrome coronario agudo.",
                consigna: "Ordena los 5 eventos fisiopatológicos desde la lesión endotelial inicial hasta el trombo oclusivo:",
                pasos: [
                    "Disfunción endotelial con mayor permeabilidad vascular, expresión de $VCAM\\text{-}1$ y entrada de partículas LDL al espacio subendotelial.",
                    "Oxidación de LDL en la íntima y reclutamiento de monocitos que se diferencian en macrófagos y fagocitan lípidos (células espumosas).",
                    "Migración y proliferación de células musculares lisas hacia la íntima sintetizando colágeno (formación de cápsula fibrosa sobre núcleo necrótico).",
                    "Inflamación activa en los hombros de la placa con liberación de metaloproteinasas ($MMPs$) que adelgazan la cápsula fibrosa (placa vulnerable).",
                    "Ruptura de la cápsula fibrosa con exposición de colágeno y factor tisular a la sangre, gatillando agregación plaquetaria y trombosis aguda."
                ],
                explicacion: {
                    cadena: "Disfunción endotelial → LDL oxidada + células espumosas → migración muscular lisa/cápsula fibrosa → degradación por $MMPs$ (placa vulnerable) → ruptura y trombosis.",
                    descarte: "La mayoría de los infartos agudos no provienen de placas fibrosas estables que crecen hasta cerrar el $100\\%$ de la luz, sino de placas vulnerables (a veces con $<50\\%$ de estenosis previa) ricas en lípidos y con cápsula delgada que se rompen bruscamente."
                }
            },
            {
                vineta: "Una paciente con hipertensión arterial no tratada durante 15 años desarrolla cardiopatía hipertensiva progresiva.",
                consigna: "Ordena la secuencia estructural y hemodinámica desde la sobrecarga de presión hasta la insuficiencia cardíaca:",
                pasos: [
                    "Elevación crónica de la resistencia vascular periférica que impone sobrecarga sostenida de presión (poscarga) al ventrículo izquierdo.",
                    "Adición de nuevos sarcómeros en paralelo en los cardiomiocitos, aumentando el espesor parietal (hipertrofia concéntrica) para reducir el estrés de pared.",
                    "Depósito de fibrosis intersticial miocárdica y aumento de rigidez ventricular que comprometen el llenado pasivo (disfunción diastólica).",
                    "Desbalance entre una masa miocárdica engrosada (alta demanda de $O_2$) y una densidad capilar insuficiente (isquemia subendocárdica crónica).",
                    "Muerte progresiva de cardiomiocitos, adelgazamiento con dilatación de la cámara y deterioro tardío de la función sistólica."
                ],
                explicacion: {
                    cadena: "↑Poscarga → sarcómeros en paralelo (hipertrofia concéntrica compensatoria) → rigidez/fibrosis (disfunción diastólica) → isquemia microvascular → dilatación y falla sistólica.",
                    perla: "La hipertrofia por sobrecarga de presión (HTA, estenosis aórtica) es concéntrica (sarcómeros en paralelo); la de sobrecarga de volumen (insuficiencia aórtica/mitral) es excéntrica (sarcómeros en serie)."
                }
            }
        ],

        ic: [
            {
                vineta: "Tras un infarto miocárdico extenso, los mecanismos neurohumorales diseñados para defender la presión en una hemorragia aguda se cronifican y terminan agravando la insuficiencia cardíaca.",
                consigna: "Ordena el círculo vicioso neurohumoral de la insuficiencia cardíaca con FE reducida:",
                pasos: [
                    "Pérdida de miocardio contráctil con caída del volumen sistólico y del gasto cardíaco efectivo.",
                    "Menor estiramiento de barorreceptores arteriales e hipoperfusión renal con activación persistente del SNS y del eje SRAA.",
                    "Vasoconstricción arteriolar (noradrenalina, Angiotensina II) y retención renal de $Na^+$ y agua (aldosterona, ADH).",
                    "Sobrecarga sostenida de poscarga y precarga que eleva la tensión parietal ventricular y el consumo miocárdico de $O_2$.",
                    "Remodelado ventricular adverso (hipertrofia patológica, fibrosis mediada por aldosterona y apoptosis) que reduce aún más la contractilidad."
                ],
                explicacion: {
                    cadena: "↓Gasto cardíaco → ↑SNS/SRAA/ADH → vasoconstricción + retención hidrosalina → ↑poscarga y ↑precarga → remodelado adverso y progresión de la falla.",
                    perla: "Por esta fisiopatología, los pilares que reducen mortalidad en IC con FE reducida bloquean precisamente este eje (IECA/ARA-II/ARNI, betabloqueadores y antagonistas de aldosterona)."
                }
            },
            {
                vineta: "Un paciente con falla ventricular izquierda aguda desarrolla súbitamente dificultad respiratoria extrema, tos con expectoración rosada espumosa y saturación de $O_2$ de $84\\%$ (edema pulmonar cardiogénico).",
                consigna: "Ordena los 5 pasos hemodinámicos que explican el paso de líquido hacia los alvéolos:",
                pasos: [
                    "Deterioro agudo del vaciamiento del ventrículo izquierdo con aumento rápido del volumen y presión telediastólica ($PTDVI$).",
                    "Transmisión retrógrada de presión hacia la aurícula izquierda y el lecho venoso pulmonar.",
                    "Aumento de la presión hidrostática capilar pulmonar ($P_c > 25\\text{ mmHg}$) superando la presión oncótica plasmática.",
                    "Saturación de la capacidad de drenaje linfático pulmonar y trasudación de líquido al intersticio y luego al espacio alveolar.",
                    "Ocupación alveolar con colapso de unidades ventilatorias (efecto shunt derecha-izquierda) e hipoxemia refractaria severa."
                ],
                explicacion: {
                    cadena: "Falla VI → ↑$PTDVI$ → ↑presión AI/venas pulmonares → ↑$P_c$ capilar pulmonar > capacidad linfática → edema intersticial y alveolar (trasudado) → shunt e hipoxemia.",
                    descarte: "A diferencia del síndrome de distrés respiratorio agudo (SDRA, donde se rompe la barrera alveolocapilar generando un exudado con presión capilar normal), aquí la membrana está inicialmente intacta y el motor es la presión hidrostática elevada."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 5: RENAL Y SALINO
    // ==========================================
    renal: {
        ira_irc: [
            {
                vineta: "Un paciente con enfermedad renal crónica estadio 4 ($VFG = 22\\text{ mL/min}$) desarrolla osteodistrofia renal e hiperparatiroidismo secundario.",
                consigna: "Ordena la cascada causal desde el evento primario (1) hasta el desenlace óseo:",
                pasos: [
                    "Pérdida progresiva de nefronas funcionales con caída de la excreción de fosfato y de la actividad $1\\alpha$-hidroxilasa renal.",
                    "Retención de fosfato (hiperfosfemia) y déficit de calcitriol activo ($1,25\\text{-(OH)}_2D_3$).",
                    "Disminución de la absorción intestinal de calcio y formación de complejos calcio-fosfato, generando hipocalcemia.",
                    "Estimulación sostenida de las glándulas paratiroides con hipersecreción de PTH (hiperparatiroidismo secundario).",
                    "Aumento de la resorción ósea osteoclástica para sostener la calcemia, derivando en osteítis fibrosa quística."
                ],
                explicacion: {
                    cadena: "Caída de nefronas → ↑$PO_4^{3-}$ + ↓calcitriol → ↓$Ca^{2+}$ libre → ↑$PTH$ compensatoria → resorción ósea.",
                    perla: "El $FGF\\text{-}23$ se eleva incluso antes que la $PTH$ como intento compensatorio por aumentar la fosfaturia, pero inhibe aún más la $1\\alpha$-hidroxilasa."
                }
            },
            {
                vineta: "Un paciente en shock séptico con hipotensión prolongada evoluciona desde una hipoperfusión renal reversible hacia una necrosis tubular aguda (NTA) isquémica establecida.",
                consigna: "Ordena los 5 pasos fisiopatológicos que explican la caída persistente de la $VFG$ en la NTA:",
                pasos: [
                    "Isquemia medular externa sostenida que agota el ATP en las células del túbulo proximal y rama ascendente gruesa de Henle.",
                    "Pérdida de polaridad epitelial (redistribución de $Na^+/K^+$-ATPasa hacia membrana apical), pérdida de borde en cepillo y desprendimiento celular.",
                    "Descamación de células necróticas y unión a proteína de Tamm-Horsfall formando cilindros granulosos que obstruyen la luz tubular.",
                    "Aumento de la presión intratubular proximal y retrodifusión ('backleak') del filtrado glomerular hacia el intersticio a través de membranas basales denudadas.",
                    "Activación del feedback tubuloglomerular (por exceso de $NaCl$ llegando a la mácula densa) con vasoconstricción aferente y oliguria con $FE_{Na} > 2\\%$."
                ],
                explicacion: {
                    cadena: "Isquemia → ↓ATP y pérdida de polaridad → descamación y cilindros obstructivos → ↑presión intratubular + backleak → feedback tubuloglomerular y caída sostenida de $VFG$.",
                    descarte: "En la NTA la oliguria persiste incluso tras normalizar la presión arterial porque existe daño estructural (obstrucción tubular y backleak), a diferencia de la IRA prerrenal que revierte rápido con volumen."
                }
            }
        ],

        acido_base: [
            {
                vineta: "Aunque un paciente con vómitos severos detiene los vómitos al segundo día, su alcalosis metabólica persiste durante varios días si no recibe reposición adecuada de volumen y cloro.",
                consigna: "Ordena los 5 eslabones de la fase de mantenimiento renal de la alcalosis metabólica:",
                pasos: [
                    "Pérdida de jugo gástrico ($HCl$ y agua) que eleva el $HCO_3^-$ plasmático y genera hipovolemia e hipocloremia.",
                    "Activación del eje SRAA (Angiotensina II y aldosterona) para defender la volemia y la presión arterial.",
                    "Estímulo del intercambiador $Na^+/H^+$ ($NHE3$) en el túbulo proximal, que reabsorbe todo el $HCO_3^-$ filtrado junto con $Na^+$.",
                    "Falta de $Cl^-$ luminal en el túbulo colector (que impide a la pendrina secretar $HCO_3^-$) sumada a secreción distal de $H^+$ y $K^+$ por aldosterona.",
                    "Generación de aciduria paradójica (orina ácida pese a alcalemia) que impide eliminar el exceso de $HCO_3^-$ hasta corregir el déficit de $Cl^-$ y volumen."
                ],
                explicacion: {
                    cadena: "Un riñón sano podría excretar rápidamente el exceso de $HCO_3^-$, pero ante hipovolemia e hipocloremia el riñón prioriza retener $Na^+$ y volumen por sobre corregir el pH, perpetuando la alcalosis.",
                    perla: "La aciduria paradójica ocurre porque el exceso de aldosterona y la hipokalemia fuerzan a las células intercaladas alfa del colector a bombear $H^+$ hacia la orina."
                }
            },
            {
                vineta: "Un paciente con EPOC avanzado desarrolla hipercapnia crónica ($PaCO_2 = 58\\text{ mmHg}$) y requiere compensación renal sostenida para evitar una acidemia mortal.",
                consigna: "Ordena la secuencia de compensación renal de la acidosis respiratoria crónica (3 a 5 días):",
                pasos: [
                    "Hipoventilación alveolar sostenida con elevación de la $PaCO_2$ arterial y descenso inicial del pH sanguíneo.",
                    "Difusión pasiva de $CO_2$ hacia el interior de las células tubulares renales y conversión por anhidrasa carbónica en $H^+$ y $HCO_3^-$.",
                    "Aumento de la síntesis proximal de amonio ($NH_4^+$ a partir de glutamina) y secreción activa de $H^+$ hacia el lumen tubular.",
                    "Amortiguación luminal de $H^+$ con fosfato y $NH_3$ (excreción neta de ácido) acoplada a generación y reabsorción de nuevo $HCO_3^-$ hacia la sangre.",
                    "Elevación sostenida del $HCO_3^-$ plasmático ($\\sim 3.5\\text{–}4\\text{ mEq/L}$ por cada $10\\text{ mmHg}$ de $PaCO_2$) que acerca el pH al rango normal sin sobrecorregirlo."
                ],
                explicacion: {
                    cadena: "↑$PaCO_2$ → entrada de $CO_2$ a célula tubular → ↑secreción de $H^+$ + ↑amoniogénesis ($NH_4^+$) → síntesis de nuevo $HCO_3^-$ → pH parcialmente compensado.",
                    descarte: "La compensación fisiológica casi nunca normaliza por completo el pH y jamás lo sobrecorrige: si ves $PaCO_2$ alta con $pH > 7.42$, existe un segundo trastorno (alcalosis metabólica agregada)."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 6: SISTEMA RESPIRATORIO
    // ==========================================
    respiratorio: {
        vq: [
            {
                vineta: "Un paciente con EPOC e hipoxemia crónica e hipercapnia ($PaCO_2$ basal de $56\\text{ mmHg}$) recibe oxígeno por mascarilla de alto flujo sin control ($FiO_2\\text{ }0.80$), evolucionando en 2 horas hacia somnolencia profunda y acidosis respiratoria severa ($PaCO_2 = 78\\text{ mmHg}$).",
                consigna: "Ordena la cascada fisiopatológica de la hipercapnia inducida por exceso de oxígeno en EPOC:",
                pasos: [
                    "Administración de $FiO_2$ excesiva que eleva la presión alveolar de $O_2$ incluso en unidades pulmonares muy mal ventiladas.",
                    "Reversión de la vasoconstricción pulmonar hipóxica (VPH) en alvéolos mal ventilados, redirigiendo flujo hacia zonas con pobre eliminación de $CO_2$ (empeoramiento $V/Q$ y espacio muerto).",
                    "Efecto Haldane: el aumento de saturación de la oxihemoglobina reduce la afinidad de la hemoglobina por el $CO_2$, liberando más $CO_2$ disuelto al plasma.",
                    "Disminución adicional del estímulo ventilatorio hipóxico periférico, incapaz de aumentar la ventilación minuto para compensar el aumento de espacio muerto.",
                    "Retención aguda de $CO_2$ ($\\uparrow\\uparrow PaCO_2$), caída abrupta del pH arterial y depresión del sistema nervioso central (narcosis hipercápnica)."
                ],
                explicacion: {
                    cadena: "Exceso de $O_2$ → pérdida de vasoconstricción hipóxica (peor $V/Q$) + efecto Haldane (principal causa) + leve caída del impulso ventilatorio → ↑$PaCO_2$ → acidosis y somnolencia.",
                    descarte: "Clásicamente se culpaba solo a la 'pérdida del drive hipóxico', pero fisiológicamente la reversión de la vasoconstricción hipóxica (desajuste $V/Q$) y el efecto Haldane explican la mayor parte del aumento de $PaCO_2$.",
                    perla: "Por esto en pacientes con EPOC exacerbado se titula el oxígeno cuidadosamente para mantener una meta de $SatO_2$ entre $88\\%$ y $92\\%$, evitando hiperoxia innecesaria."
                }
            },
            {
                vineta: "Durante una crisis asmática grave, la inflamación bronquial aguda compromete progresivamente la mecánica ventilatoria y el intercambio gaseoso.",
                consigna: "Ordena los 5 eslabones desde el desencadenante bronquial hasta la insuficiencia respiratoria hipercápnica por fatiga:",
                pasos: [
                    "Exposición a alérgeno o virus que activa mastocitos/eosinófilos, liberando histamina y leucotrienos ($LTC_4$, $LTD_4$, $LTE_4$).",
                    "Broncoconstricción intensa del músculo liso, edema submucoso y tapones mucosos que elevan bruscamente la resistencia de la vía aérea.",
                    "Generación de unidades alveolares mal ventiladas pero perfundidas (bajo $V/Q$), causando hipoxemia e hiperventilación compensatoria inicial ($PaCO_2$ baja).",
                    "Atrapamiento aéreo progresivo (hiperinsuflación dinámica) que aplana el diafragma y aumenta drásticamente el trabajo respiratorio.",
                    "Agotamiento muscular respiratorio con caída de la ventilación alveolar y transición ominosa hacia normocapnia/hipercapnia ($PaCO_2$ en ascenso)."
                ],
                explicacion: {
                    cadena: "Mediadores inflamatorios → ↑resistencia de vía aérea → bajo $V/Q$ (hipoxemia + $PaCO_2$ baja por polipnea) → hiperinsuflación y sobrecarga diafragmática → fatiga y subida de $PaCO_2$.",
                    perla: "En una crisis asmática severa con paciente taquipneico, encontrar una $PaCO_2$ 'normal' de $42\\text{ mmHg}$ es señal de alarma grave de agotamiento muscular inminente."
                }
            }
        ],

        intercambio: [
            {
                vineta: "Un paciente con infección por SARS-CoV-2 desarrolla progresivamente neumonía grave e insuficiencia respiratoria aguda (SDRA asociado a COVID-19).",
                consigna: "Ordena los 5 eventos celulares y fisiopatológicos desde el ingreso viral hasta la hipoxemia refractaria:",
                pasos: [
                    "Unión de la proteína Spike viral al receptor $ACE2$ en neumocitos tipo II y células endoteliales capilares pulmonares.",
                    "Muerte de neumocitos tipo II (caída de producción de surfactante) y internalización de $ACE2$, favoreciendo acumulación local proinflamatoria de Angiotensina II.",
                    "Respuesta inmune desregulada con tormenta de citocinas ($IL\\text{-}6$, $TNF\\text{-}\\alpha$, $IL\\text{-}1\\beta$), endotelitis y activación microvascular procoagulante (inmunotrombosis).",
                    "Ruptura de la barrera alveolocapilar con inundación alveolar por exudado rico en proteínas, fibrina y formación de membranas hialinas.",
                    "Colapso alveolar difuso y microtrombosis capilar que combinan shunt intrapulmonar ($V/Q = 0$) con espacio muerto ($V/Q = \\infty$), generando hipoxemia severa refractaria."
                ],
                explicacion: {
                    cadena: "Unión a $ACE2$ → daño de neumocito tipo II (↓surfactante) + endotelitis/↓$ACE2$ → tormenta de citocinas e inmunotrombosis → exudado/membranas hialinas → shunt + espacio muerto.",
                    perla: "A diferencia del SDRA clásico bacteriano, el COVID-19 grave destaca por un fuerte componente de daño endotelial y microtrombosis capilar pulmonar (elevación marcada de dímero D)."
                }
            },
            {
                vineta: "Cuando un alvéolo sufre colapso completo o llenado por líquido (neumonía o SDRA), la sangre venosa que lo atraviesa produce un efecto de cortocircuito (shunt) que resiste la oxigenoterapia.",
                consigna: "Ordena el mecanismo fisiológico que explica por qué el shunt verdadero no corrige con $O_2$ al $100\\%$:",
                pasos: [
                    "Ocupación o colapso total de un grupo de alvéolos ($V = 0$) que mantienen perfusión capilar activa ($Q > 0$), creando un shunt derecha-izquierda ($V/Q = 0$).",
                    "Paso de sangre venosa mixta ($SatO_2 \\approx 75\\%$) por los capilares de la zona colapsada sin contactar nunca el gas alveolar inspirado.",
                    "Administración de $O_2$ al $100\\%$ ($FiO_2 = 1.0$) que eleva la $PAO_2$ únicamente en los alvéolos sanos abiertos.",
                    "Saturación máxima ($\\sim 100\\%$) de la hemoglobina en los capilares sanos (por la porción plana de la curva de disociación), impidiendo añadir suficiente $O_2$ extra para compensar la sangre no oxigenada.",
                    "Mezcla venosa en las venas pulmonares con persistencia de $PaO_2$ baja y gradiente $P(A\\text{-}a)O_2$ marcadamente elevado."
                ],
                explicacion: {
                    cadena: "Shunt ($V/Q=0$) → el $O_2$ al $100\\%$ nunca llega a la sangre del área colapsada, y en las áreas sanas la hemoglobina ya estaba casi al $100\\%$ de saturación (el $O_2$ disuelto adicional es mínimo) → hipoxemia refractaria.",
                    descarte: "En el desajuste $V/Q$ bajo (alvéolos mal ventilados pero abiertos, como en asma o EPOC), subir la $FiO_2$ sí logra lavar el nitrógeno y elevar la $PAO_2$ local, corrigiendo bien la hipoxemia."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 7: SISTEMA ENDOCRINO
    // ==========================================
    endocrino: {
        pancreas: [
            {
                vineta: "En la diabetes mellitus tipo 2 mal controlada a lo largo de años, la hiperglicemia crónica daña selectivamente tejidos cuyo ingreso de glucosa no depende de insulina (endotelio, retina, glomérulo y células de Schwann).",
                consigna: "Ordena la cascada bioquímica del daño microvascular crónico inducido por hiperglicemia intracelular:",
                pasos: [
                    "Entrada excesiva de glucosa a células endoteliales y nerviosas vía transportadores independientes de insulina ($GLUT1/GLUT3$).",
                    "Sobrecarga de la cadena de transporte electrónico mitocondrial con generación masiva de superóxido ($O_2^{\\bullet -}$).",
                    "Activación de cuatro vías de daño tisular: productos finales de glicación avanzada (AGEs), vía de los polioles (sorbitol/consumo de $NADPH$), vía de hexosaminas y proteína cinasa C ($PKC$).",
                    "Engrosamiento de la membrana basal capilar, disfunción endotelial (↓NO, ↑$VEGF$) y estrés oxidativo sostenido.",
                    "Desarrollo clínico progresivo de retinopatía proliferativa, nefropatía diabética (glomeruloesclerosis) y neuropatía periférica."
                ],
                explicacion: {
                    cadena: "Ingreso libre de glucosa ($GLUT1$) → exceso de ROS mitocondriales → activación de AGEs, polioles (sorbitol agota $NADPH$ y $GSH$), $PKC$ y hexosaminas → engrosamiento de membrana basal y microangiopatía.",
                    descarte: "A diferencia del músculo esquelético (que se protege parcialmente al reducir $GLUT4$), el endotelio y los nervios periféricos no regulan a la baja su captación de glucosa ante la hiperglicemia.",
                    perla: "En la nefropatía diabética, el primer signo clínico detectable de daño microvascular suele ser la albuminuria persistente (microalbuminuria) tras una etapa inicial de hiperfiltración glomerular."
                }
            },
            {
                vineta: "Un adulto mayor con DM2 e infección urinaria desarrolla un Estado Hiperosmolar Hiperglucémico (glicemia $840\\text{ mg/dL}$, osmolaridad $358\\text{ mOsm/kg}$, sin cetosis significativa) y compromiso profundo de conciencia.",
                consigna: "Ordena los 5 eslabones que explican la deshidratación extrema y el coma hiperosmolar:",
                pasos: [
                    "Déficit relativo de insulina sumado a hormonas de estrés (cortisol, catecolaminas, glucagón) que disparan la producción hepática de glucosa.",
                    "Superación del umbral renal de reabsorción tubular de glucosa ($\\sim 180\\text{ mg/dL}$), generando glucosuria masiva.",
                    "Diuresis osmótica sostenida con pérdida profusa de agua libre, sodio y potasio (déficit de hasta 8–10 litros).",
                    "Hipoperfusión renal progresiva que reduce la $VFG$, impidiendo seguir eliminando glucosa por orina y agravando exponencialmente la hiperglicemia.",
                    "Elevación crítica de la osmolaridad plasmática ($>320\\text{ mOsm/kg}$) con salida de agua desde las neuronas (deshidratación cerebral) y coma."
                ],
                explicacion: {
                    cadena: "Insulina insuficiente + estrés → hiperglicemia extrema → diuresis osmótica → hipovolemia y caída de $VFG$ (se pierde la válvula de escape renal) → hiperosmolaridad severa → deshidratación neuronal.",
                    perla: "El compromiso de conciencia en emergencias diabéticas se correlaciona mucho más estrechamente con la **osmolaridad plasmática efectiva** que con el pH o la glicemia aislada."
                }
            }
        ],

        tiro_supra: [
            {
                vineta: "Un paciente con adenoma paratiroideo único (hiperparatiroidismo primario) presenta calcio sérico de $12.6\\text{ mg/dL}$, fosfato bajo ($2.1\\text{ mg/dL}$), nefrolitiasis recurrente y osteopenia.",
                consigna: "Ordena la cascada de acción hormonal autónoma de la $PTH$ que produce hipercalcemia e hipofosfemia:",
                pasos: [
                    "Mutación clonal en células principales paratiroideas con desplazamiento del punto de ajuste del receptor sensor de calcio ($CaSR$) y secreción autónoma de $PTH$.",
                    "Activación de receptores $PTH1R$ en osteoblastos (↑$RANKL$ / ↓osteoprotegerina), reclutando osteoclastos para liberar $Ca^{2+}$ y $PO_4^{3-}$ del hueso.",
                    "Estímulo en el túbulo distal renal para reabsorber $Ca^{2+}$ e inhibición en el túbulo proximal del cotransportador $Na^+/PO_4^{3-}$ (fosfaturia e hipofosfemia).",
                    "Inducción de la enzima renal $1\\alpha$-hidroxilasa que aumenta el calcitriol ($1,25\\text{-(OH)}_2D_3$), potenciando la absorción intestinal de calcio.",
                    "Elevación sostenida del calcio sérico que sobrepasa la reabsorción renal tubular generando hipercalciuria, poliuria (resistencia a ADH) y cálculos renales."
                ],
                explicacion: {
                    cadena: "Adenoma paratiroideo → ↑$PTH$ autónoma → ↑resorción ósea ($RANKL$) + ↑reabsorción distal de $Ca^{2+}$ + ↑fosfaturia (↓$PO_4^{3-}$) + ↑calcitriol → hipercalcemia con hipercalciuria.",
                    descarte: "Aunque la $PTH$ aumenta la reabsorción tubular de calcio, la carga filtrada por la hipercalcemia es tan alta que termina produciendo **hipercalciuria** y cálculos.",
                    perla: "La $PTH$ no tiene receptores directos en los osteoclastos maduros: actúa sobre los **osteoblastos**, quienes expresan $RANKL$ para activar a los osteoclastos."
                }
            },
            {
                vineta: "Un paciente con un adenoma hipofisario productor de $ACTH$ (enfermedad de Cushing) desarrolla progresivamente obesidad central, hipertensión arterial, estrías violáceas, debilidad muscular proximal e hiperglicemia.",
                consigna: "Ordena la cascada fisiopatológica del hipercortisolismo dependiente de $ACTH$:",
                pasos: [
                    "Secreción autónoma y pérdida del ritmo circadiano de $ACTH$ por un adenoma corticotropo hipofisario.",
                    "Hiperplasia bilateral de la zona fasciculada y reticular suprarrenal con sobreproducción crónica de cortisol.",
                    "Activación sostenida de receptores de glucocorticoides intracelulares que estimulan proteólisis muscular, lipólisis periférica y gluconeogénesis hepática.",
                    "Redistribución centrípeta de grasa visceral/dorsocervical, adelgazamiento dérmico (catabolismo de colágeno) y resistencia insulínica.",
                    "Saturación de la enzima renal $11\\beta\\text{-}HSD2$, permitiendo que el exceso de cortisol active receptores mineralocorticoides y genere hipertensión e hipokalemia."
                ],
                explicacion: {
                    cadena: "Adenoma $ACTH$ → hiperplasia cortical bilateral → hipercortisolismo → catabolismo proteico periférico + anabolismo lipídico central + hiperglucemia + efecto mineralocorticoide por saturación de $11\\beta\\text{-}HSD2$.",
                    perla: "Normalmente el cortisol tiene la misma afinidad que la aldosterona por el receptor mineralocorticoide renal, pero la enzima $11\\beta\\text{-}HSD2$ lo inactiva a cortisona; en el Cushing severo esa enzima se satura."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 8: SISTEMA NERVIOSO
    // ==========================================
    nervioso: {
        motor_memoria: [
            {
                vineta: "Un paciente sufre un accidente cerebrovascular isquémico agudo en territorio de la arteria cerebral media. En la zona de penumbra isquémica, el déficit energético desencadena la cascada de excitotoxicidad por glutamato.",
                consigna: "Ordena los 5 pasos moleculares de la muerte neuronal excitotóxica:",
                pasos: [
                    "Caída súbita del ATP neuronal que paraliza la bomba $Na^+/K^+$-ATPasa provocando despolarización anóxica de la membrana.",
                    "Liberación masiva de glutamato a la hendidura sináptica y falla simultánea de su recaptación dependiente de $Na^+$ por los astrocitos.",
                    "Sobreactivación sostenida de receptores ionotrópicos $NMDA$ (tras perder el bloqueo por $Mg^{2+}$) y receptores $AMPA$.",
                    "Entrada masiva y descontrolada de calcio ($Ca^{2+}$) hacia el citoplasma neuronal.",
                    "Activación patológica de calpaínas, fosfolipasas, óxido nítrico sintasa neuronal ($nNOS$) y permeabilización mitocondrial con muerte celular."
                ],
                explicacion: {
                    cadena: "↓ATP → despolarización → exceso de glutamato sináptico → apertura prolongada de canales $NMDA$ → sobrecarga intracelular de $Ca^{2+}$ → proteasas/ROS/apoptosis y necrosis.",
                    perla: "A diferencia del núcleo necrótico central (muerto en minutos), la 'penumbra isquémica' circundante mantiene flujo marginal y es el tejido rescatable mediante trombólisis o trombectomía precoz."
                }
            },
            {
                vineta: "En el hipocampo, la formación de una memoria declarativa nueva depende de la potenciación a largo plazo ($LTP$) en la sinapsis glutamatérgica $CA3\\text{-}CA1$, mecanismo que se bloquea precozmente en la enfermedad de Alzheimer.",
                consigna: "Ordena la secuencia celular fisiológica de la potenciación a largo plazo ($LTP$):",
                pasos: [
                    "Estimulación presináptica de alta frecuencia con liberación de glutamato y activación inicial de receptores $AMPA$ (entrada de $Na^+$).",
                    "Despolarización suficiente de la espina dendrítica postsináptica que expulsa el tapón de magnesio ($Mg^{2+}$) del canal del receptor $NMDA$.",
                    "Entrada de $Ca^{2+}$ a través del receptor $NMDA$ abierto, actuando como señal intracelular clave.",
                    "Activación de cinasas dependientes de calcio/calmodulina ($CaMKII$) con fosforilación e inserción de nuevos receptores $AMPA$ en la membrana ($LTP$ temprana).",
                    "Activación del factor de transcripción nuclear $CREB$, síntesis de nuevas proteínas estructurales y crecimiento de espinas dendríticas ($LTP$ tardía)."
                ],
                explicacion: {
                    cadena: "Glutamato + $AMPA$ → despolarización remueve $Mg^{2+}$ del $NMDA$ → entrada de $Ca^{2+}$ → $CaMKII$ + inserción de más $AMPA$ → $CREB$ + remodelado sináptico duradero.",
                    descarte: "El receptor $NMDA$ es un 'detector de coincidencias': exige simultáneamente glutamato unido Y despolarización previa para expulsar el ion $Mg^{2+}$."
                }
            }
        ],

        animo_adiccion: [
            {
                vineta: "Un adolescente inicia consumo recreativo de opioides potentes (ej. fentanilo o morfina) y desarrolla progresivamente tolerancia física y síndrome de abstinencia intenso al suspenderlos.",
                consigna: "Ordena los 5 eslabones de la neuroadaptación intracelular de la vía $AMPc/CREB$ en la dependencia a opioides:",
                pasos: [
                    "Unión aguda del opioide a receptores $\\mu$ acoplados a proteína $G_{i/o}$ en neuronas del locus coeruleus y núcleo accumbens, inhibiendo la adenilato ciclasa ($\\downarrow AMPc$).",
                    "Hiperpolarización neuronal aguda (↑salida de $K^+$, ↓entrada de $Ca^{2+}$) que produce analgesia, sedación y desinhibición indirecta de dopamina en el ATV.",
                    "Compensación celular frente a la exposición crónica: la neurona sobreexpresa adenilato ciclasa, $PKA$ y factor $CREB$ para restaurar el tono de $AMPc$ (tolerancia).",
                    "Retiro brusco del opioide que levanta súbitamente el freno $G_{i/o}$ sobre una maquinaria de adenilato ciclasa hipertrofiada.",
                    "Disparo rebote masivo de $AMPc$ e hiperexcitabilidad del locus coeruleus (descarga noradrenérgica extrema: taquicardia, sudoración, midriasis, diarrea y ansiedad)."
                ],
                explicacion: {
                    cadena: "Agudo: opioide ($G_i$) inhibe $AMPc$ → Crónico: célula hipertrofia la vía $AMPc/CREB$ (tolerancia) → Abstinencia: al retirar el freno $G_i$, la vía sobreexpresada dispara en rebote un 'tsunami' noradrenérgico desde el locus coeruleus.",
                    perla: "A nivel del circuito de recompensa, los opioides elevan la dopamina en el núcleo accumbens de forma **indirecta**: inhiben las interneuronas $GABA$érgicas del ATV que normalmente frenan a las neuronas dopaminérgicas."
                }
            },
            {
                vineta: "Un paciente con depresión mayor inicia un inhibidor selectivo de la recaptación de serotonina (ISRS). Aunque el transportador $SERT$ se bloquea desde el primer día, la mejoría clínica del ánimo tarda de 3 a 4 semanas.",
                consigna: "Ordena la cascada neuroadaptativa que explica la latencia terapéutica de los antidepresivos:",
                pasos: [
                    "Bloqueo agudo del transportador presináptico $SERT$, elevando inicialmente la serotonina ($5\\text{-}HT$) en la hendidura somatodendrítica del núcleo del rafe.",
                    "Activación inicial de autorreceptores inhibitorios presinápticos $5\\text{-}HT_{1A}$ que frenan temporalmente la frecuencia de disparo neuronal.",
                    "Exposición sostenida (2–3 semanas) que desensibiliza e internaliza los autorreceptores inhibitorios $5\\text{-}HT_{1A}$, restaurando y amplificando el disparo serotoninérgico.",
                    "Activación sostenida de receptores postsinápticos con estimulación intracelular de la vía $AMPc \\to PKA \\to CREB$.",
                    "Aumento transcripcional de $BDNF$, recuperación de la neurogénesis hipocampal y remodelación sináptica frontolímbica (remisión clínica)."
                ],
                explicacion: {
                    cadena: "Bloqueo $SERT$ → freno inicial por autorreceptores $5\\text{-}HT_{1A}$ → desensibilización de $5\\text{-}HT_{1A}$ en 2–3 semanas → activación de $CREB$ y síntesis de $BDNF$ → neuroplasticidad y mejoría afectiva.",
                    descarte: "El efecto terapéutico no se debe simplemente a 'rellenar un tanque vacío de serotonina en 24 horas', sino a cambios transcripcionales y plásticos lentos desencadenados por la señalización sostenida."
                }
            }
        ]
    }
};
