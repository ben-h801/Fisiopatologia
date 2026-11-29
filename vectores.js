// =========================================================================
// BANCO DE VECTORES (↑ / ↔ / ↓) — FISIOPATOLOGÍA BIOQ276
// Para agregar un ejercicio nuevo, busca la unidad (ej. "renal:") y su
// subtema (ej. "acido_base: [...]") y pega un nuevo objeto { vineta, consigna,
// parametros: [{ nombre, esperado: "up"|"same"|"down" }], explicacion }.
// =========================================================================
window.bancoVectores = {
    // ==========================================
    // UNIDAD 1: BASES E INFLAMACIÓN
    // ==========================================
    bases: {
        aguda: [
            {
                vineta: "Un estudiante sufre una punción profunda con astilla en la mano. A las 3 horas la zona presenta eritema intenso, calor local, aumento de volumen tenso y dolor pulsátil. La microscopía de la microvasculatura local muestra vasodilatación arteriolar y retracción de células endoteliales en vénulas poscapilares.",
                consigna: "Predice la dirección de los siguientes parámetros hemodinámicos y microvasculares en el foco lesionado:",
                parametros: [
                    { nombre: "Presión hidrostática capilar ($P_c$)", esperado: "up" },
                    { nombre: "Permeabilidad vascular a proteínas plasmáticas", esperado: "up" },
                    { nombre: "Presión oncótica del líquido intersticial ($\\pi_i$)", esperado: "up" },
                    { nombre: "Expresión endotelial de selectinas P y E", esperado: "up" },
                    { nombre: "Velocidad del flujo sanguíneo venular (estasis)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Histamina y óxido nítrico dilatan arteriolas (↑$P_c$, rubor y calor) mientras histamina/bradicinina retraen el endotelio venular, permitiendo fuga de proteínas al intersticio (↑$\\pi_i$). La pérdida de líquido concentra los eritrocitos, aumenta la viscosidad y enlentece el flujo (estasis), facilitando la marginación leucocitaria.",
                    descarte: "La presión oncótica intersticial no baja ni se mantiene estable: en un exudado inflamatorio sube porque la albúmina y el fibrinógeno escapan desde el plasma hacia el tejido.",
                    perla: "El paso de trasudado a exudado se define por la pérdida de integridad endotelial: proteínas altas ($>3\\text{ g/dL}$), densidad $>1.020$ y presencia de células inflamatorias."
                }
            },
            {
                vineta: "Mujer de 47 años ingresa por pielonefritis aguda bacteriana (bacilo Gram negativo con LPS). Presenta temperatura de $39.1^\\circ\\text{C}$, escalofríos, FC $112\\text{ lpm}$, leucocitos $17.800/\\mu\\text{L}$ con predominio de neutrófilos y formas inmaduras (baciliformes).",
                consigna: "Indica el comportamiento de los mediadores y marcadores de la respuesta de fase aguda sistémica:",
                parametros: [
                    { nombre: "Secreción de citocinas $IL\\text{-}1$, $IL\\text{-}6$ y $TNF\\text{-}\\alpha$ por macrófagos", esperado: "up" },
                    { nombre: "Síntesis hipotalámica de $PGE_2$ (punto de ajuste térmico)", esperado: "up" },
                    { nombre: "Síntesis hepática de Proteína C Reactiva (PCR) y fibrinógeno", esperado: "up" },
                    { nombre: "Síntesis hepática de albúmina plasmática", esperado: "down" },
                    { nombre: "Liberación medular de neutrófilos (desviación a la izquierda)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El LPS activa receptores $TLR4$ → liberación de $IL\\text{-}1$, $IL\\text{-}6$ y $TNF\\text{-}\\alpha$ → en hipotálamo inducen $COX\\text{-}2$/$PGE_2$ (fiebre), en médula ósea aceleran la salida de neutrófilos y en el hígado reprograman la síntesis proteica hacia reactantes de fase aguda positivos (PCR, fibrinógeno, hepcidina).",
                    descarte: "La albúmina y la transferrina son reactantes de fase aguda negativos: el hepatocito reduce su transcripción bajo estímulo de $IL\\text{-}6$ para priorizar proteínas de defensa.",
                    perla: "La elevación de fibrinógeno disminuye la carga negativa superficial de los eritrocitos y favorece su apilamiento (rouleaux), lo que eleva la velocidad de hemosedimentación (VHS)."
                }
            }
        ],

        cronica: [
            {
                vineta: "Tras una oclusión arterial transitoria de 40 minutos en un tejido metabólicamente activo, se restablece bruscamente el flujo sanguíneo (injuria por isquemia-reperfusión). El ingreso súbito de $O_2$ a mitocondrias dañadas desencadena una descarga masiva de radicales libres.",
                consigna: "Predice el estado bioenergético y redox celular inmediatamente después de la reperfusión:",
                parametros: [
                    { nombre: "Especies reactivas de oxígeno ($O_2^{\\bullet -}$, $H_2O_2$, $\\bullet OH$)", esperado: "up" },
                    { nombre: "Potencial de membrana mitocondrial ($\\Delta\\Psi_m$)", esperado: "down" },
                    { nombre: "Producción de ATP por fosforilación oxidativa", esperado: "down" },
                    { nombre: "Concentración de calcio libre citosólico ($Ca^{2+}$)", esperado: "up" },
                    { nombre: "Reservas celulares de glutatión reducido ($GSH$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La cadena de transporte electrónico dañada transfiere electrones de forma incompleta al $O_2$ generando ROS → apertura del poro de transición mitocondrial (mPTP) → colapso de $\\Delta\\Psi_m$ y caída de ATP → fallan las bombas $Ca^{2+}$-ATPasa, disparando el $Ca^{2+}$ citosólico (que activa fosfolipasas, proteasas y endonucleasas).",
                    descarte: "El glutatión reducido ($GSH$) disminuye porque se consume rápidamente oxidándose a $GSSG$ mediante la glutatión peroxidasa para neutralizar peróxidos.",
                    perla: "El radical hidroxilo ($\\bullet OH$), formado por la reacción de Fenton en presencia de $Fe^{2+}$, es la especie más destructiva sobre los ácidos grasos poliinsaturados de las membranas."
                }
            },
            {
                vineta: "Hombre de 52 años con obesidad visceral marcada (perímetro abdominal $114\\text{ cm}$), hipertensión e insulinorresistencia. Una biopsia de tejido adiposo visceral evidencia adipocitos hipertrofiados rodeados por 'estructuras en corona' de macrófagos infiltrantes.",
                consigna: "Señala cómo se alteran las variables en esta inflamación crónica de bajo grado (metainflamación):",
                parametros: [
                    { nombre: "Proporción de macrófagos polarizados hacia fenotipo M1", esperado: "up" },
                    { nombre: "Secreción de adiponectina por el tejido adiposo", esperado: "down" },
                    { nombre: "Expresión local y sérica de $TNF\\text{-}\\alpha$ e $IL\\text{-}6$", esperado: "up" },
                    { nombre: "Fosforilación inhibitoria en serina de $IRS\\text{-}1$", esperado: "up" },
                    { nombre: "Translocación de $GLUT4$ inducida por insulina en músculo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La hipertrofia adipocitaria provoca hipoxia local, estrés de retículo endoplásmico y muerte de adipocitos → reclutamiento y cambio de macrófagos residentes M2 a M1 proinflamatorios → ↑$TNF\\text{-}\\alpha$/$IL\\text{-}6$ y ↓adiponectina → activación de cinasas $JNK/IKK\\beta$ que fosforilan en serina a $IRS\\text{-}1$, bloqueando la señalización insulínica.",
                    descarte: "A diferencia de la leptina o las citocinas inflamatorias, la adiponectina tiene rol antiinflamatorio e insulinosensibilizador, por lo que cae a medida que aumenta la grasa visceral.",
                    perla: "En inflamación crónica metabólica no hay un patógeno externo: los ácidos grasos saturados libres actúan como DAMPs capaces de activar vías proinflamatorias como $NF\\text{-}\\kappa B$."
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
                vineta: "Mujer de 68 años con artrosis de rodilla toma ibuprofeno a dosis altas todos los días desde hace 4 meses. Consulta por epigastralgia urente que empeora con las comidas y deposiciones negras (melena). La endoscopía muestra múltiples erosiones y una úlcera antral sangrante.",
                consigna: "Predice cómo modifica la inhibición de $COX\\text{-}1$ por AINEs los mecanismos de defensa de la mucosa gástrica:",
                parametros: [
                    { nombre: "Síntesis local de prostaglandinas mucosas ($PGE_2$ y $PGI_2$)", esperado: "down" },
                    { nombre: "Secreción epitelial de moco y bicarbonato ($HCO_3^-$)", esperado: "down" },
                    { nombre: "Flujo sanguíneo de la microcirculación submucosa", esperado: "down" },
                    { nombre: "Secreción basal de $HCl$ por pérdida de freno inhibitorio", esperado: "up" },
                    { nombre: "Capacidad de restitución epitelial frente a retrodifusión de $H^+$", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Las prostaglandinas derivadas de $COX\\text{-}1$ sostienen la barrera citoprotectora gástrica (↑moco, ↑$HCO_3^-$, ↑flujo sanguíneo mucoso e inhibición de la célula parietal). Al inhibirlas con AINEs, se debilita la barrera y aumenta la retrodifusión de $H^+$ hacia el epitelio.",
                    descarte: "El daño por AINEs no ocurre solo por contacto tópico ácido: incluso administrados por vía parenteral causan úlceras por su efecto sistémico anti-$COX\\text{-}1$.",
                    perla: "El flujo sanguíneo mucoso es clave porque aporta $HCO_3^-$ y elimina los $H^+$ que logran atravesar la capa de moco."
                }
            },
            {
                vineta: "Mujer de 55 años con tiroiditis autoinmune consulta por fatiga, parestesias en pies y glositis. El hemograma muestra anemia megaloblástica ($VCM = 114\\text{ fL}$) y la endoscopía con biopsia confirma gastritis crónica atrófica confinada al cuerpo y fondo gástrico (autoanticuerpos anti-célula parietal positivos).",
                consigna: "Predice la dirección de las variables secretoras, hormonales y absortivas en este cuadro:",
                parametros: [
                    { nombre: "Secreción gástrica de ácido clorhídrico ($HCl$)", esperado: "down" },
                    { nombre: "pH intraluminal gástrico", esperado: "up" },
                    { nombre: "Concentración plasmática de gastrina", esperado: "up" },
                    { nombre: "Secreción de factor intrínseco", esperado: "down" },
                    { nombre: "Absorción de vitamina $B_{12}$ en el íleon terminal", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La destrucción inmune de células parietales del cuerpo/fondo produce aclorhidria (↓$HCl$ → ↑pH) y déficit de factor intrínseco (↓absorción ileal de $B_{12}$, anemia perniciosa). Como el antro está respetado y no llega ácido para estimular somatostatina, las células G antrales sufren hiperplasia y secretan gastrina en exceso.",
                    descarte: "Un error frecuente es confundir ↓$HCl$ con ↓pH: al disminuir los $H^+$, la solución se vuelve alcalina y el valor numérico del pH sube.",
                    perla: "La hipergastrinemia crónica estimula la hiperplasia de células enterocromafines (ECL), aumentando el riesgo de tumores neuroendocrinos gástricos."
                }
            }
        ],

        hepatico: [
            {
                vineta: "Hombre de 59 años con cirrosis hepática avanzada ingresa por aumento progresivo del perímetro abdominal (ascitis), edema en tobillos, PA $96/58\\text{ mmHg}$, $Na^+$ sérico de $128\\text{ mEq/L}$ y $Na^+$ urinario menor a $10\\text{ mEq/L}$.",
                consigna: "Indica la dirección de los cambios hemodinámicos y neurohumorales en la hipertensión portal descompensada:",
                parametros: [
                    { nombre: "Resistencia vascular intrahepática sinusoidal", esperado: "up" },
                    { nombre: "Producción de óxido nítrico en el lecho arterial esplácnico", esperado: "up" },
                    { nombre: "Resistencia vascular sistémica y volumen arterial efectivo", esperado: "down" },
                    { nombre: "Actividad del eje renina-angiotensina-aldosterona (SRAA) y ADH", esperado: "up" },
                    { nombre: "Síntesis hepática de albúmina y presión oncótica plasmática", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La fibrosis y los nódulos de regeneración elevan la resistencia intrahepática (hipertensión portal) → aumento de estrés de cizallamiento esplácnico → vasodilatación arterial esplácnica mediada por NO → secuestro de sangre y caída del volumen arterial efectivo → activación compensatoria de SRAA y ADH no osmótica (retención de $Na^+$ y agua libre → ascitis e hiponatremia dilucional).",
                    descarte: "Aunque el paciente tiene exceso de líquido corporal total (ascitis y edema), los barorreceptores perciben hipovolemia arterial efectiva, lo que dispara la retención renal de sodio ($Na^+$ urinario muy bajo).",
                    perla: "Mientras dentro del hígado falta NO (vasoconstricción sinusoidal), en la circulación esplácnica sobra NO (vasodilatación)."
                }
            },
            {
                vineta: "Mujer de 50 años consulta por dolor en hipocondrio derecho seguido de ictericia progresiva, prurito generalizado intenso, orina color té oscuro (coluria) y deposiciones blanquecinas (acolia). La ecografía evidencia un cálculo impactado en el conducto colédoco distal.",
                consigna: "Predice el perfil bioquímico y absortivo propio de esta colestasis extrahepática obstructiva:",
                parametros: [
                    { nombre: "Bilirrubina conjugada (directa) en suero", esperado: "up" },
                    { nombre: "Fosfatasa alcalina (FA) y gamma-glutamil transferasa (GGT)", esperado: "up" },
                    { nombre: "Excreción renal de bilirrubina conjugada (coluria)", esperado: "up" },
                    { nombre: "Estercobilina fecal y urobilinógeno urinario", esperado: "down" },
                    { nombre: "Absorción intestinal de grasas y vitaminas liposolubles (A, D, E, K)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La obstrucción biliar impide el vaciamiento de bilis al duodeno → reflujo de bilirrubina conjugada (hidrosoluble) y sales biliares hacia la sangre → coluria (la bilirrubina directa sí filtra por el glomérulo) y prurito; al no llegar bilirrubina al intestino no se forma estercobilina (acolia) ni urobilinógeno.",
                    descarte: "La ausencia de sales biliares en el duodeno impide la formación de micelas, causando esteatorrea y déficit de vitamina K (prolongación del tiempo de protrombina).",
                    perla: "A diferencia de la bilirrubina directa, la bilirrubina indirecta viaja fuertemente unida a la albúmina y nunca aparece en la orina (ictericia hemolítica es acolúrica)."
                }
            }
        ],

        intestinal: [
            {
                vineta: "Viajero de 29 años inicia bruscamente diarrea acuosa profusa en 'agua de arroz' (hasta 8 litros al día), indolora, sin fiebre ni sangre, que persiste sin cambios pese a 24 horas de ayuno absoluto. Se aísla *Vibrio cholerae* productor de enterotoxina.",
                consigna: "Predice el comportamiento del transporte epitelial intestinal y del medio interno en esta diarrea secretora:",
                parametros: [
                    { nombre: "Concentración intracelular de $AMPc$ en enterocitos de criptas", esperado: "up" },
                    { nombre: "Secreción luminal de $Cl^-$ a través de canales $CFTR$", esperado: "up" },
                    { nombre: "Reabsorción electroneutra de $NaCl$ en vellosidades", esperado: "down" },
                    { nombre: "Pérdida fecal de agua, bicarbonato ($HCO_3^-$) y potasio ($K^+$)", esperado: "up" },
                    { nombre: "Brecha osmolar fecal ($290 - 2 \\times [Na^+_{fecal} + K^+_{fecal}]$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La toxina colérica activa de forma permanente la proteína $G_{\\alpha s}$ → ↑$AMPc$ → abre masivamente canales $CFTR$ (secreción de $Cl^-$) e inhibe el intercambiador $Na^+/H^+$ ($NHE3$) → arrastre eléctrico y osmótico de $Na^+$, $K^+$, $HCO_3^-$ y agua hacia el lumen.",
                    descarte: "La brecha osmolar fecal es baja ($<50\\text{ mOsm/kg}$) porque casi toda la osmolaridad de las heces está explicada por electrolitos ($Na^+$ y $K^+$) secretados activamente, no por solutos no absorbidos.",
                    perla: "El cotransportador $SGLT1$ ($Na^+$/glucosa) permanece intacto en la toxina colérica: esa es la base fisiológica por la que las sales de rehidratación oral con glucosa salvan vidas."
                }
            },
            {
                vineta: "Mujer de 27 años con diarrea crónica maloliente, distensión abdominal, pérdida de peso y anemia ferropénica refractaria a hierro oral. La biopsia duodenal muestra atrofia vellositaria severa, hiperplasia de criptas y aumento de linfocitos intraepiteliales (enfermedad celíaca).",
                consigna: "Determina cómo se alteran las funciones digestivo-absortivas en el intestino delgado proximal:",
                parametros: [
                    { nombre: "Superficie absortiva efectiva del borde en cepillo", esperado: "down" },
                    { nombre: "Actividad de disacaridasas epiteliales (como lactasa)", esperado: "down" },
                    { nombre: "Absorción duodenal de hierro y calcio", esperado: "down" },
                    { nombre: "Contenido lipídico en deposiciones (esteatorrea)", esperado: "up" },
                    { nombre: "Liberación duodenal de colecistocinina ($CCK$) y secretina en respuesta a comida", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La destrucción inmune de enterocitos vellositarios (mediada por linfocitos T frente a gliadina desamidada por transglutaminasa tisular) aplana la mucosa → cae drásticamente el área de absorción, las enzimas de membrana (causando intolerancia secundaria a la lactosa) y la secreción enteroendocrina de $CCK$/secretina.",
                    descarte: "Al ser el duodeno el sitio principal de absorción de hierro y calcio, la anemia ferropénica y la osteopenia son hallazgos precoces incluso sin diarrea severa.",
                    perla: "La caída de $CCK$ y secretina empeora secundariamente la esteatorrea porque reduce el estímulo para el vaciamiento biliar y la secreción enzimática pancreática."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 3: BIOLOGÍA DEL CÁNCER
    // ==========================================
    cancer: {
        celula: [
            {
                vineta: "En un carcinoma de rápido crecimiento con activación constitutiva de la vía $PI3K/AKT/mTOR$ y sobreexpresión del oncogén $MYC$, el estudio por PET-CT con $^{18}\\text{F-FDG}$ muestra una captación masiva de glucosa en la masa tumoral incluso en regiones bien oxigenadas (Efecto Warburg).",
                consigna: "Predice el comportamiento metabólico y replicativo de estas células tumorales:",
                parametros: [
                    { nombre: "Expresión de transportadores de glucosa ($GLUT1$) y captación celular", esperado: "up" },
                    { nombre: "Tasa de glucólisis aeróbica y producción de lactato", esperado: "up" },
                    { nombre: "Derivación de intermediarios glucolíticos hacia síntesis de nucleótidos y lípidos", esperado: "up" },
                    { nombre: "Rendimiento neto de ATP generado por cada mol de glucosa consumida", esperado: "down" },
                    { nombre: "Actividad de la enzima telomerasa ($TERT$) para inmortalidad replicativa", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Las células neoplásicas priorizan la biomasa sobre la eficiencia energética: aunque la glucólisis rinde menos ATP por glucosa ($2$ vs. $\\sim 32$), su velocidad permite desviar intermediarios (como glucosa-6-fosfato y 3-fosfoglicerato) hacia ribosa, $NADPH$, aminoácidos y lípidos para duplicar la célula. Paralelamente, reactivan telomerasa para evitar la senescencia.",
                    descarte: "El efecto Warburg no ocurre únicamente por falta de oxígeno: es una reprogramación metabólica activa impulsada por oncogenes incluso en presencia de $O_2$ suficiente.",
                    perla: "La avidez tumoral por glucosa (vía $GLUT1$ y hexocinasa II) es el principio fisiológico que permite localizar tumores y metástasis mediante PET con fluorodesoxiglucosa ($^{18}\\text{F-FDG}$)."
                }
            },
            {
                vineta: "Una célula epitelial sufre roturas de doble hebra en su ADN por exposición a radiación ionizante, pero presenta mutaciones con pérdida de función bialélica en el gen supresor tumoral $TP53$ ('guardián del genoma').",
                consigna: "Predice la respuesta molecular frente al daño genómico en ausencia de proteína $p53$ funcional:",
                parametros: [
                    { nombre: "Transcripción del inhibidor de cinasas dependientes de ciclina $p21$", esperado: "down" },
                    { nombre: "Fosforilación de la proteína $RB$ y liberación del factor $E2F$", esperado: "up" },
                    { nombre: "Detención del ciclo celular en el punto de control $G_1/S$ para reparar ADN", esperado: "down" },
                    { nombre: "Inducción de genes proapoptóticos ($BAX$, $PUMA$) ante daño irreparable", esperado: "down" },
                    { nombre: "Inestabilidad genómica y tasa de mutaciones en células hijas", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Sin $p53$ activo no se induce $p21$ → los complejos ciclina-CDK permanecen activos e hiperfosforilan $RB$ → se libera $E2F$ y la célula cruza $G_1/S$ con el ADN dañado sin detenerse ni activar apoptosis ($BAX/PUMA$), acumulando mutaciones adicionales en cada mitosis.",
                    descarte: "La proteína $RB$ frena el ciclo cuando está hipofosforilada (secuestrando $E2F$); al fosforilarse pierde su función represora y permite avanzar a la fase S.",
                    perla: "Por esta pérdida del control apoptótico, los tumores con $TP53$ mutado suelen mostrar mayor resistencia intrínseca a quimioterapia y radioterapia que dependen de dañar el ADN."
                }
            }
        ],

        microambiente: [
            {
                vineta: "Un tumor sólido epitelial supera los $3\\text{ mm}$ de diámetro, generando un núcleo hipóxico que supera el límite de difusión de oxígeno desde los capilares vecinos ($\\sim 150\\text{ }\\mu\\text{m}$). El microambiente se remodela activamente para sostener el crecimiento.",
                consigna: "Indica la dirección de los cambios en el microambiente tumoral hipóxico:",
                parametros: [
                    { nombre: "Degradación proteasomal de la subunidad $HIF\\text{-}1\\alpha$", esperado: "down" },
                    { nombre: "Secreción de factor de crecimiento endotelial vascular ($VEGF\\text{-}A$)", esperado: "up" },
                    { nombre: "pH del espacio extracelular tumoral (acidosis por lactato)", esperado: "down" },
                    { nombre: "Permeabilidad desorganizada de vasos neoformados y presión intersticial", esperado: "up" },
                    { nombre: "Polarización de macrófagos asociados a tumor hacia fenotipo M2 (TAMs)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La hipoxia inhibe las prolil-hidroxilasas dependientes de $O_2$ → se frena la degradación de $HIF\\text{-}1\\alpha$ → $HIF\\text{-}1\\alpha$ se acumula e induce $VEGF$ (switch angiogénico) y enzimas glucolíticas (↑lactato → ↓pH extracelular). La neovasculatura tumoral es tortuosa y permeable, elevando la presión intersticial y dificultando la llegada de fármacos.",
                    descarte: "El pH extracelular baja (se acidifica) por exportación de lactato y $H^+$, lo que además inhibe la actividad citotóxica de linfocitos T infiltrantes y favorece la invasión.",
                    perla: "A diferencia de los macrófagos M1 antitumorales, los TAMs polarizados a M2 por el microambiente secretan $VEGF$, $TGF\\text{-}\\beta$, $IL\\text{-}10$ y $MMPs$, promoviendo angiogénesis e inmunosupresión."
                }
            },
            {
                vineta: "La biopsia de un melanoma avanzado muestra infiltración de linfocitos T $CD8^+$ en el margen tumoral, pero el tumor continúa creciendo rápidamente. El análisis molecular revela alta expresión de $PD\\text{-}L1$ en las células neoplásicas, abundantes linfocitos $T_{reg}$ y pérdida parcial de $MHC\\text{-}I$.",
                consigna: "Predice el estado de la vigilancia inmunológica en este microambiente tumoral:",
                parametros: [
                    { nombre: "Señalización inhibitoria sobre receptores $PD\\text{-}1$ de linfocitos T", esperado: "up" },
                    { nombre: "Actividad citotóxica efectiva ($perforina/granzima$) de linfocitos $CD8^+$", esperado: "down" },
                    { nombre: "Concentración local de citocinas inmunosupresoras ($TGF\\text{-}\\beta$, $IL\\text{-}10$)", esperado: "up" },
                    { nombre: "Presentación de neoantígenos tumorales mediante $MHC\\text{-}I$", esperado: "down" },
                    { nombre: "Estado de agotamiento funcional ('exhaustion') de linfocitos T infiltrantes", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El tumor secuestra puntos de control fisiológicos de tolerancia periférica: la unión $PD\\text{-}L1/PD\\text{-}1$ apaga la señal del receptor TCR, los $T_{reg}$ liberan $TGF\\text{-}\\beta$/$IL\\text{-}10$ y la reducción de $MHC\\text{-}I$ oculta los neoantígenos a los linfocitos $CD8^+$.",
                    descarte: "La simple presencia física de linfocitos en el tumor ('tumor inflamado') no equivale a destrucción tumoral si están funcionalmente agotados por la vía $PD\\text{-}1/PD\\text{-}L1$.",
                    perla: "Si el tumor pierde totalmente $MHC\\text{-}I$ para evadir linfocitos $CD8^+$, paradójicamente se vuelve más susceptible al reconocimiento por células Natural Killer (NK) por pérdida de señal inhibitoria."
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
                vineta: "Hombre de 58 años con hipertensión arterial primaria de 12 años de evolución mal controlada ($PA\\text{ }168/102\\text{ mmHg}$). Los estudios muestran rigidez aórtica aumentada y estrechamiento arteriolar en el fondo de ojo (enfermedad vascular hipertensiva).",
                consigna: "Predice la dirección de los siguientes parámetros vasculares y endoteliales en la HTA crónica:",
                parametros: [
                    { nombre: "Resistencia vascular periférica total ($RVP$)", esperado: "up" },
                    { nombre: "Biodisponibilidad endotelial de óxido nítrico ($NO$)", esperado: "down" },
                    { nombre: "Producción local de endotelina-1 y especies reactivas de oxígeno", esperado: "up" },
                    { nombre: "Relación grosor de pared / diámetro luminal arteriolar (remodelado)", esperado: "up" },
                    { nombre: "Distensibilidad (compliance) de las grandes arterias elásticas", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En la HTA sostenida predomina la disfunción endotelial (↓$NO$ por inactivación oxidativa, ↑endotelina-1 y Angiotensina II) junto con remodelado eutrófico/hipertrófico arteriolar (engrosamiento parietal con luz estrecha → ↑$RVP$). En grandes arterias se fragmenta la elastina y aumenta el colágeno (↓distensibilidad → ↑presión de pulso).",
                    descarte: "Aunque inicialmente el gasto cardíaco puede participar, la HTA primaria establecida se sostiene fundamentalmente por elevación persistente de la $RVP$.",
                    perla: "La pérdida de distensibilidad aórtica en adultos mayores explica la hipertensión sistólica aislada (PA sistólica alta con diastólica normal o baja)."
                }
            },
            {
                vineta: "Hombre de 71 años, fumador crónico e hipertenso, acude a control ecográfico por un aneurisma de aorta abdominal infrarrenal que creció de $4.2\\text{ cm}$ a $6.1\\text{ cm}$ en 18 meses. La histología de la pared aneurismática muestra aterosclerosis severa con adelgazamiento marcado de la capa media.",
                consigna: "Aplica la Ley de Laplace ($T = \\frac{P \\cdot r}{h}$) y la fisiopatología parietal para predecir las siguientes variables:",
                parametros: [
                    { nombre: "Radio interno del segmento aórtico dilatado ($r$)", esperado: "up" },
                    { nombre: "Actividad de metaloproteinasas ($MMP\\text{-}2$, $MMP\\text{-}9$) degradando elastina", esperado: "up" },
                    { nombre: "Espesor funcional de la túnica media elástica ($h$)", esperado: "down" },
                    { nombre: "Tensión parietal circunferencial ($T$) a igual presión arterial", esperado: "up" },
                    { nombre: "Riesgo de expansión acelerada y rotura espontánea", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La inflamación transmural aterosclerótica y la isquemia de la media activan $MMPs$ que degradan elastina y colágeno (↓$h$), permitiendo que el vaso se dilate (↑$r$). Por la Ley de Laplace ($T = P \\cdot r / h$), al subir $r$ y bajar $h$, la tensión parietal se dispara en un círculo vicioso que acelera la dilatación hasta la rotura.",
                    descarte: "Un aneurisma no se estabiliza al agrandarse: cuanto mayor es su diámetro, mayor tensión soporta la pared incluso si la presión arterial se mantiene constante.",
                    perla: "Un aneurisma verdadero compromete las tres capas del vaso (íntima, media y adventicia); un pseudoaneurisma es una rotura contenida solo por tejido conectivo perivascular o coágulo."
                }
            }
        ],

        isquemica: [
            {
                vineta: "Hombre de 62 años sufre una oclusión trombótica aguda del $100\\%$ de la arteria descendente anterior izquierda. A los 30 minutos persiste el dolor torácico opresivo intenso con supradesnivel del segmento ST en derivaciones precordiales.",
                consigna: "Predice los cambios bioquímicos y mecánicos en el miocardio irrigado por la arteria ocluida:",
                parametros: [
                    { nombre: "Fosforilación oxidativa mitocondrial y reservas de ATP miocárdico", esperado: "down" },
                    { nombre: "Glucólisis anaeróbica, lactato intracelular e hidrogeniones ($H^+$)", esperado: "up" },
                    { nombre: "Relajación diastólica activa (recaptación de $Ca^{2+}$ por $SERCA2a$)", esperado: "down" },
                    { nombre: "Contractilidad segmentaria y fracción de eyección regional", esperado: "down" },
                    { nombre: "Liberación al plasma de troponinas cardíacas (I y T) tras necrosis", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La isquemia severa detiene en segundos la respiración aeróbica → caída de ATP y acidosis láctica → lo primero en deteriorarse es la relajación diastólica (proceso activo dependiente de ATP para bombear $Ca^{2+}$ al retículo sarcoplásmico), seguido de caída contráctil en menos de 1 minuto. Tras 20–40 min inicia la necrosis irreversible y fuga de troponinas.",
                    descarte: "La diástole no es puramente pasiva: despegar los puentes cruzados de actina-miosina y recaptar $Ca^{2+}$ vía $SERCA2a$ requiere ATP, por lo que la disfunción diastólica aparece incluso antes que la caída sistólica.",
                    perla: "La necrosis miocárdica avanza como un 'frente de onda' desde el subendocardio (zona más vulnerable) hacia el subepicardio a lo largo de 3 a 6 horas."
                }
            },
            {
                vineta: "Mujer de 65 años con una placa aterosclerótica fija y estable que obstruye el $80\\%$ de la luz de la arteria coronaria derecha camina rápido cuesta arriba, desarrollando dolor opresivo retroesternal que cede a los 3 minutos de reposo (angina estable).",
                consigna: "Predice el comportamiento fisiológico del balance oferta/demanda de oxígeno durante el esfuerzo:",
                parametros: [
                    { nombre: "Demanda miocárdica de oxígeno ($MVO_2$) por mayor FC y contractilidad", esperado: "up" },
                    { nombre: "Reserva vasodilatadora arteriolar distal a la estenosis del $80\\%$", esperado: "down" },
                    { nombre: "Duración relativa de la diástole (fase de llenado coronario)", esperado: "down" },
                    { nombre: "Perfusión efectiva del miocardio subendocárdico", esperado: "down" },
                    { nombre: "Presión telediastólica del ventrículo izquierdo durante el episodio", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En reposo, las arteriolas distales a una estenosis del $80\\%$ ya están casi máximamente dilatadas para mantener el flujo basal (reserva agotada). Al hacer ejercicio sube la demanda ($MVO_2$) y la taquicardia acorta la diástole (cuando se irriga el VI), precipitando isquemia subendocárdica reversible.",
                    descarte: "La taquicardia es doblemente perjudicial en isquemia: aumenta el consumo de $O_2$ y simultáneamente reduce el tiempo diastólico disponible para la perfusión coronaria.",
                    perla: "A diferencia de la angina estable (placas fibrosas fijas), la angina inestable y el infarto se desencadenan por ruptura/erosión de una placa vulnerable con trombosis aguda."
                }
            }
        ],

        ic: [
            {
                vineta: "Hombre de 69 años con antecedente de infarto anterior extenso acude por ortopnea, disnea paroxística nocturna, crepitaciones pulmonares bibasales y tercer ruido cardíaco ($S_3$). Su ecocardiograma muestra fracción de eyección del ventrículo izquierdo ($FEVI$) de $30\\%$ (IC con FE reducida).",
                consigna: "Indica la dirección de las variables hemodinámicas y neurohumorales en esta insuficiencia cardíaca izquierda descompensada:",
                parametros: [
                    { nombre: "Volumen sistólico efectivo y gasto cardíaco anterógrado", esperado: "down" },
                    { nombre: "Actividad del sistema nervioso simpático, eje SRAA y ADH", esperado: "up" },
                    { nombre: "Presión telediastólica del VI y presión capilar pulmonar en cuña ($PCP$)", esperado: "up" },
                    { nombre: "Concentración plasmática de péptido natriurético tipo B ($BNP$)", esperado: "up" },
                    { nombre: "Excreción renal de sodio sin tratamiento diurético", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La pérdida de masa contráctil reduce el volumen sistólico → caída de gasto cardíaco activa barorreceptores y riñón (↑SNS, ↑SRAA, ↑ADH → vasoconstricción y retención de $Na^+$/agua). El vaciamiento incompleto eleva el volumen y presión telediastólica del VI, distendiendo la pared (↑$BNP$) y congestionando retrógradamente los capilares pulmonares (↑$PCP$ → edema pulmonar).",
                    descarte: "Aunque el $BNP$ sube intentando promover natriuresis y vasodilatación, en la IC descompensada sus efectos son ampliamente superados por la hiperactivación persistente del SRAA y del simpático.",
                    perla: "El tercer ruido ($S_3$) se ausculta en protodiástole debido a la desaceleración brusca de la sangre que ingresa a un ventrículo dilatado y con sobrecarga de volumen."
                }
            },
            {
                vineta: "Paciente de 64 años con EPOC severo e hipoxemia crónica desarrolla hipertensión pulmonar grave e insuficiencia cardíaca derecha aislada (*cor pulmonale*), mientras la contractilidad intrínseca del ventrículo izquierdo está preservada.",
                consigna: "Predice las alteraciones hemodinámicas propias de la falla ventricular derecha predominante:",
                parametros: [
                    { nombre: "Resistencia vascular pulmonar y poscarga del ventrículo derecho", esperado: "up" },
                    { nombre: "Presión telediastólica del ventrículo derecho y presión auricular derecha", esperado: "up" },
                    { nombre: "Presión venosa central ($PVC$, reflejada en ingurgitación yugular)", esperado: "up" },
                    { nombre: "Presión hidrostática capilar sistémica (hepatomegalia y edema maleolar)", esperado: "up" },
                    { nombre: "Precarga que alcanza efectivamente la aurícula y ventrículo izquierdo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La vasoconstricción pulmonar hipóxica y la destrucción del lecho capilar elevan la poscarga del VD → falla retrógrada hacia el territorio venoso sistémico (↑$PVC$, ingurgitación yugular, hígado congestivo 'en nuez moscada', ascitis y edema de extremidades) + falla anterógrada con menor envío de sangre hacia el corazón izquierdo.",
                    descarte: "A diferencia de la IC izquierda, en la falla derecha pura por enfermedad pulmonar los pulmones no presentan congestión venosa cardiogénica (la presión capilar pulmonar en cuña no está elevada).",
                    perla: "A nivel global, la causa más frecuente de insuficiencia cardíaca derecha sigue siendo la insuficiencia cardíaca izquierda previa (por transmisión retrógrada de presión a través del circuito pulmonar)."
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
                vineta: "Hombre de 70 años ingresa tras 3 días de diarrea intensa y escasa ingesta de líquidos. Presenta PA $88/54\\text{ mmHg}$, FC $114\\text{ lpm}$, mucosas secas y oliguria ($250\\text{ mL/24 h}$). Su creatinina subió de $0.9$ a $2.6\\text{ mg/dL}$, con sedimento urinario normal sin cilindros granulosos (IRA prerrenal).",
                consigna: "Predice el comportamiento glomerular, hormonal y urinario en esta fase prerrenal con túbulos intactos:",
                parametros: [
                    { nombre: "Velocidad de filtración glomerular ($VFG$)", esperado: "down" },
                    { nombre: "Actividad de Angiotensina II, aldosterona y ADH", esperado: "up" },
                    { nombre: "Relación $BUN/\\text{Creatinina}$ plasmática (reabsorción pasiva de urea)", esperado: "up" },
                    { nombre: "Fracción excretada de sodio ($FE_{Na}$) y sodio urinario", esperado: "down" },
                    { nombre: "Osmolaridad urinaria (concentración máxima de orina)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La hipovolemia reduce la perfusión renal (↓$VFG$) pero los túbulos están estructuralmente sanos y responden al SRAA y la ADH reabsorbiendo ávidamente $Na^+$ ($FE_{Na} < 1\\%$), agua (↑osmolaridad urinaria $>500\\text{ mOsm/kg}$) y urea en el túbulo proximal (↑$BUN/Cr > 20$).",
                    descarte: "Si la isquemia se prolonga y evoluciona a necrosis tubular aguda (IRA intrínseca), el epitelio pierde su capacidad de reabsorber sodio y concentrar orina, por lo que $FE_{Na}$ sube ($>2\\%$) y la osmolaridad urinaria cae ($<350\\text{ mOsm/kg}$).",
                    perla: "La reabsorción de urea sigue pasivamente al agua y al sodio en el túbulo proximal, mientras que la creatinina no se reabsorbe; por eso la razón $BUN/Cr$ se dispara en la hipoperfusión."
                }
            },
            {
                vineta: "Mujer de 63 años con nefropatía diabética de larga data presenta $VFG$ estable de $18\\text{ mL/min/1.73 m}^2$ (enfermedad renal crónica estadio 4). Consulta por fatiga crónica, palidez mucocutánea y dolores óseos difusos.",
                consigna: "Indica la dirección esperada de las alteraciones endocrino-metabólicas en la insuficiencia renal crónica avanzada:",
                parametros: [
                    { nombre: "Producción renal de eritropoyetina ($EPO$) y masa eritrocitaria", esperado: "down" },
                    { nombre: "Síntesis renal de calcitriol activo ($1,25\\text{-(OH)}_2D_3$)", esperado: "down" },
                    { nombre: "Fosfato sérico ($PO_4^{3-}$) por caída de excreción glomerular", esperado: "up" },
                    { nombre: "Secreción de hormona paratiroidea ($PTH$) y $FGF\\text{-}23$", esperado: "up" },
                    { nombre: "Concentración sérica de bicarbonato ($HCO_3^-$) por menor amoniogénesis", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La pérdida irreversible de parénquima renal compromete funciones filtradoras y endocrinas: ↓$EPO$ (anemia normocítica normocrómica), ↓$1\\alpha$-hidroxilasa y ↑$PO_4^{3-}$ (↓calcio libre → ↑$PTH$ secundaria y ↑$FGF\\text{-}23$), y ↓excreción de ácidos fijos en forma de $NH_4^+$ (acidosis metabólica crónica).",
                    descarte: "La anemia en la IRC es típicamente normocítica y normocrómica por déficit de $EPO$, no megaloblástica.",
                    perla: "A medida que se pierden nefronas, las nefronas remanentes sufren hiperfiltración compensatoria (hipertensión intraglomerular), lo que a largo plazo genera esclerosis y acelera la progresión de la IRC."
                }
            }
        ],

        agua_na_k: [
            {
                vineta: "Paciente de 64 años con hipertensión refractaria de inicio reciente ($PA\\text{ }182/106\\text{ mmHg}$). Una angiografía confirma estenosis aterosclerótica unilateral del $85\\%$ de la arteria renal izquierda.",
                consigna: "Predice el comportamiento fisiopatológico de las siguientes variables:",
                parametros: [
                    { nombre: "Presión de perfusión en arteriola aferente izquierda", esperado: "down" },
                    { nombre: "Actividad de renina plasmática", esperado: "up" },
                    { nombre: "Aldosterona sérica", esperado: "up" },
                    { nombre: "Potasio sérico ($K^+$)", esperado: "down" },
                    { nombre: "Resistencia vascular sistémica", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La estenosis reduce el flujo y la presión aferente en el riñón izquierdo → las células yuxtaglomerulares secretan renina → sube la Angiotensina II (vasoconstricción sistémica) y la aldosterona (reabsorción de $Na^+$ y excreción distal de $K^+$).",
                    descarte: "El $K^+$ no sube porque la hiperaldosteronemia aumenta la actividad de canales ENaC y ROMK en el túbulo colector, provocando caliuresis e hipokalemia.",
                    perla: "En estenosis unilateral, un IECA puede hacer caer bruscamente la $VFG$ del riñón afectado al dilatar la arteriola eferente que sostenía la filtración."
                }
            },
            {
                vineta: "Hombre de 67 años con carcinoma pulmonar de células pequeñas ingresa letárgico, sin edemas periféricos ni signos de deshidratación (clínicamente euvolémico). Laboratorio: $Na^+$ sérico $118\\text{ mEq/L}$ (SIADH: secreción inapropiada ectópica de ADH).",
                consigna: "Predice el perfil osmolar, urinario y hormonal en el síndrome de secreción inapropiada de ADH (SIADH):",
                parametros: [
                    { nombre: "Inserción de canales acuaporina-2 ($AQP2$) en el túbulo colector", esperado: "up" },
                    { nombre: "Osmolaridad plasmática efectiva (hiponatremia hipotónica)", esperado: "down" },
                    { nombre: "Osmolaridad urinaria (orina inapropiadamente concentrada)", esperado: "up" },
                    { nombre: "Excreción urinaria de sodio ($Na^+_{u} > 40\\text{ mEq/L}$)", esperado: "up" },
                    { nombre: "Actividad de renina y aldosterona por expansión leve del LEC", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El exceso autónomo de ADH retiene agua libre vía $AQP2$ (diluyendo el $Na^+$ y la osmolaridad plasmática mientras concentra la orina). La discreta expansión transitoria de volumen inhibe el SRAA y libera péptidos natriuréticos ($ANP$), provocando pérdida renal de $Na^+$ que impide la formación de edema (euvolemia clínica).",
                    descarte: "Muchos estudiantes marcan $Na^+$ urinario bajo al ver hiponatremia; sin embargo, en el SIADH el riñón excreta sodio activamente ($Na^+_{u} > 40\\text{ mEq/L}$) porque no hay hipovolemia real.",
                    perla: "Restringir agua libre es la base del manejo del SIADH; administrar solución salina isotónica al $0.9\\%$ puede paradójicamente empeorar la hiponatremia si la osmolaridad urinaria supera a la del suero."
                }
            }
        ],

        acido_base: [
            {
                vineta: "Paciente de 45 años con estenosis pilórica presenta vómitos gástricos persistentes durante 4 días, con signos de contracción de volumen extracelular. Se toman gases arteriales y electrolitos plasmáticos.",
                consigna: "Predice la dirección de los gases arteriales y electrolitos en esta alcalosis metabólica por pérdida gástrica:",
                parametros: [
                    { nombre: "pH arterial y concentración plasmática de $HCO_3^-$", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) por compensación ventilatoria", esperado: "up" },
                    { nombre: "Cloruro plasmático ($Cl^-$)", esperado: "down" },
                    { nombre: "Potasio sérico ($K^+$)", esperado: "down" },
                    { nombre: "Actividad de aldosterona y excreción renal distal de $H^+$ y $K^+$", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El vómito pierde $HCl$ gástrico (ganancia neta de $HCO_3^-$ plasmático e hipocloremia). Los quimiorreceptores responden con hipoventilación compensatoria (↑$PaCO_2$). La hipovolemia activa la aldosterona, que reabsorbe $Na^+$ a expensas de excretar $K^+$ y $H^+$ en el túbulo colector (hipokalemia y perpetuación de la alcalosis).",
                    descarte: "La hipokalemia no se debe solo al potasio del vómito (que es bajo), sino principalmente a la pérdida renal inducida por hiperaldosteronismo secundario y bicarbonaturia.",
                    perla: "La alcalosis metabólica por vómitos es 'cloro-sensible' ($Cl^-$ urinario $<20\\text{ mEq/L}$): al reponer volumen con $NaCl$ al $0.9\\%$ y $KCl$, el riñón vuelve a excretar el exceso de $HCO_3^-$."
                }
            },
            {
                vineta: "Mujer de 36 años con diarrea secretora severa de 5 días de evolución pierde grandes volúmenes de líquido alcalino intestinal rico en bicarbonato. Ingresa con $Na^+ = 136\\text{ mEq/L}$, $Cl^- = 114\\text{ mEq/L}$, $HCO_3^- = 12\\text{ mEq/L}$ y polipnea.",
                consigna: "Predice el perfil gasométrico y electrolítico de esta acidosis metabólica por pérdida de $HCO_3^-$:",
                parametros: [
                    { nombre: "pH arterial y bicarbonato plasmático ($HCO_3^-$)", esperado: "down" },
                    { nombre: "Cloruro plasmático ($Cl^-$) para mantener electroneutralidad", esperado: "up" },
                    { nombre: "Brecha aniónica o Anion Gap ($Na^+ - [Cl^- + HCO_3^-]$)", esperado: "same" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) por hiperventilación compensatoria", esperado: "down" },
                    { nombre: "Excreción renal compensatoria de amonio ($NH_4^+$)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La pérdida directa de $HCO_3^-$ por heces se reemplaza eléctricamente por retención renal de $Cl^-$ (acidosis metabólica hiperclorémica), de modo que el Anion Gap permanece normal ($136 - [114 + 12] = 10\\text{ mEq/L}$, sin cambios). El pulmón compensa bajando $PaCO_2$ y el riñón sano aumenta la amoniogénesis ($NH_4^+$).",
                    descarte: "El Anion Gap solo sube cuando se añaden ácidos fijos cuyos aniones no se miden rutinariamente (lactato, cetoácidos, sulfatos urémicos, salicilatos).",
                    perla: "Las dos grandes causas de acidosis metabólica hiperclorémica (Anion Gap normal) son las pérdidas gastrointestinales bajas de $HCO_3^-$ (diarrea) y las acidosis tubulares renales (ATR)."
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
                vineta: "Mujer de 57 años inmovilizada tras cirugía de cadera presenta disnea súbita, dolor pleurítico, taquicardia ($122\\text{ lpm}$) y $SatO_2$ de $86\\%$. La angio-TC confirma un tromboembolismo pulmonar (TEP) masivo que obstruye la arteria lobar inferior derecha y ramas segmentarias contralaterales.",
                consigna: "Predice la dirección de los parámetros de ventilación/perfusión y hemodinamia pulmonar en las zonas embolizadas:",
                parametros: [
                    { nombre: "Relación ventilación/perfusión ($V/Q$) en los alvéolos embolizados", esperado: "up" },
                    { nombre: "Espacio muerto fisiológico alveolar ($V_D/V_T$)", esperado: "up" },
                    { nombre: "Resistencia vascular pulmonar ($RVP$) y poscarga del ventrículo derecho", esperado: "up" },
                    { nombre: "Gradiente alvéolo-arterial de oxígeno ($P(A\\text{-}a)O_2$)", esperado: "up" },
                    { nombre: "Presión arterial de oxígeno ($PaO_2$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Un trombo bloquea el flujo sanguíneo ($Q \\to 0$) en alvéolos que siguen ventilándose ($V > 0$) → la razón $V/Q$ tiende a infinito (espacio muerto alveolar). Al mismo tiempo, la sangre redirigida sobrecarga los capilares sanos restantes (generando zonas de bajo $V/Q$), sube la $RVP$ (sobrecarga aguda del VD), se ensancha el gradiente $P(A\\text{-}a)O_2$ y cae la $PaO_2$.",
                    descarte: "En un TEP el espacio muerto aumenta (no disminuye), porque ahora existen regiones ventiladas que no participan en el intercambio gaseoso.",
                    perla: "En fases iniciales de un TEP, el paciente suele presentar $PaCO_2$ baja (alcalosis respiratoria) por la hiperventilación refleja gatillada por hipoxemia y receptores J pulmonares."
                }
            },
            {
                vineta: "Hombre de 66 años con tabaquismo de 45 paquetes-año consulta por disnea progresiva de esfuerzo y tórax en tonel. La TC muestra enfisema centroacinar severo con destrucción extensa de tabiques alveolares y capilares pulmonares.",
                consigna: "Predice los cambios mecánicos, espirométricos y de difusión en el enfisema pulmonar (patrón obstructivo):",
                parametros: [
                    { nombre: "Distensibilidad pulmonar estática (compliance por pérdida de elastina)", esperado: "up" },
                    { nombre: "Fuerza de retracción elástica pulmonar en espiración", esperado: "down" },
                    { nombre: "Relación espirométrica $FEV_1/FVC$", esperado: "down" },
                    { nombre: "Volumen residual ($VR$) y capacidad pulmonar total ($CPT$) por atrapamiento aéreo", esperado: "up" },
                    { nombre: "Capacidad de difusión de monóxido de carbono ($DLCO$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El desequilibrio proteasa/antiproteasa (elastasa neutrofílica vs. $\\alpha_1$-antitripsina) destruye fibras elásticas y tabiques alveolares → el pulmón se vuelve excesivamente distensible (↑compliance, ↓retracción elástica) pero colapsa sus vías aéreas pequeñas al espirar (↓$FEV_1/FVC$, atrapamiento aéreo → ↑$VR$ y ↑$CPT$). Además, al perder área capilar cae la $DLCO$.",
                    descarte: "Un error muy común es pensar que un pulmón enfermo siempre tiene distensibilidad baja: en la fibrosis la distensibilidad baja, pero en el enfisema **sube** porque pierde la fuerza elástica que lo hace retraerse.",
                    perla: "En el asma no complicado la $DLCO$ suele ser normal o alta (tabiques intactos), mientras que en el enfisema la $DLCO$ está reducida por destrucción real de la superficie alveolocapilar."
                }
            }
        ],

        intercambio: [
            {
                vineta: "Hombre de 68 años consulta por disnea de esfuerzo progresiva de 1 año y tos seca. A la auscultación se escuchan crepitaciones finas tipo 'velcro' bibasales. La TC de alta resolución muestra engrosamiento reticular intersticial en 'panal de abejas' (fibrosis pulmonar idiopática).",
                consigna: "Predice el perfil mecánico y de intercambio gaseoso propio de esta enfermedad pulmonar restrictiva parenquimatosa:",
                parametros: [
                    { nombre: "Distensibilidad pulmonar (compliance)", esperado: "down" },
                    { nombre: "Capacidad pulmonar total ($CPT$) y capacidad vital forzada ($FVC$)", esperado: "down" },
                    { nombre: "Espesor de la barrera de difusión alveolocapilar ($\\Delta x$ en Ley de Fick)", esperado: "up" },
                    { nombre: "Capacidad de difusión de gases ($DLCO$)", esperado: "down" },
                    { nombre: "Gradiente alvéolo-arterial de oxígeno ($P(A\\text{-}a)O_2$) durante el ejercicio", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El depósito de colágeno en el intersticio vuelve al pulmón rígido (↓compliance, ↓$CPT$, ↓$FVC$ con relación $FEV_1/FVC$ normal o aumentada) y engruesa la membrana de difusión ($\\uparrow \\Delta x$). Por la Ley de Fick, la tasa de difusión cae ($\\downarrow DLCO$), descompensándose especialmente al hacer ejercicio cuando disminuye el tiempo de tránsito capilar.",
                    descarte: "En la fibrosis pura no hay obstrucción de flujo aéreo: tanto el $FEV_1$ como la $FVC$ bajan proporcionalmente (o baja más la $FVC$ por mayor retracción elástica), manteniendo $FEV_1/FVC \\ge 70\\%$.",
                    perla: "En reposo un capilar pulmonar tarda $\\sim 0.75\\text{ s}$ en recorrer el alvéolo y equilibra $O_2$ en $0.25\\text{ s}$; en ejercicio el tránsito baja a $0.25\\text{ s}$, desnudando cualquier engrosamiento de la barrera (desaturación de esfuerzo)."
                }
            },
            {
                vineta: "Paciente de 61 años hospitalizado por neumonía grave por SARS-CoV-2 (COVID-19) evoluciona al día 9 con infiltrados alveolares bilaterales difusos, presión capilar pulmonar en cuña normal ($11\\text{ mmHg}$) y relación $PaO_2/FiO_2 = 85\\text{ mmHg}$ (Síndrome de Distrés Respiratorio Agudo, SDRA).",
                consigna: "Predice los parámetros fisiopatológicos del daño alveolar difuso en el SDRA grave:",
                parametros: [
                    { nombre: "Permeabilidad de la barrera alveolocapilar (edema exudativo rico en proteínas)", esperado: "up" },
                    { nombre: "Actividad del surfactante pulmonar y estabilidad alveolar", esperado: "down" },
                    { nombre: "Distensibilidad pulmonar estática ('pulmón rígido')", esperado: "down" },
                    { nombre: "Fracción de cortocircuito (shunt) intrapulmonar ($V/Q = 0$)", esperado: "up" },
                    { nombre: "Respuesta de la $PaO_2$ al administrar $O_2$ al $100\\%$ ($FiO_2 = 1.0$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La injuria viral y la inflamación neutrofílica/citocínica destruyen neumocitos tipo I/II y el endotelio capilar → exudado proteico y membranas hialinas + inactivación del surfactante → colapso alveolar masivo (↓compliance) → sangre venosa atraviesa alvéolos colapsados o inundados sin oxigenarse (shunt verdadero $V/Q = 0$), generando hipoxemia refractaria al $O_2$.",
                    descarte: "A diferencia del edema pulmonar cardiogénico, aquí la presión capilar pulmonar en cuña es normal ($\\le 18\\text{ mmHg}$): el líquido sale por daño inflamatorio de la barrera, no por falla del ventrículo izquierdo.",
                    perla: "En el SDRA la presión positiva al final de la espiración (PEEP) mejora la oxigenación no por 'dar más oxígeno', sino reclutando alvéolos colapsados y reduciendo la fracción de shunt."
                }
            }
        ]
    },

    // ==========================================
    // UNIDAD 7: SISTEMA ENDOCRINO
    // ==========================================
    endocrino: {
        hipofisis: [
            {
                vineta: "Hombre de 41 años nota que sus anillos y zapatos ya no le quedan, presenta prognatismo progresivo, macroglosia, sudoración excesiva e intolerancia a la glucosa. La resonancia cerebral evidencia un macroadenoma hipofisario secretor autónomo de hormona del crecimiento (acromegalia).",
                consigna: "Predice la dirección de los ejes hormonales y variables metabólicas en la hipersecreción hipofisaria de GH:",
                parametros: [
                    { nombre: "Síntesis hepática y niveles plasmáticos de $IGF\\text{-}1$", esperado: "up" },
                    { nombre: "Secreción hipotalámica compensatoria de somatostatina ($GHIH$)", esperado: "up" },
                    { nombre: "Supresión de $GH$ tras sobrecarga oral de glucosa (prueba diagnóstica)", esperado: "down" },
                    { nombre: "Lipólisis adiposa y resistencia periférica a la insulina (efecto diabetogénico)", esperado: "up" },
                    { nombre: "Crecimiento longitudinal de huesos largos tras cierre de cartílagos epifisarios", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El adenoma somatotrofo secreta $GH$ de manera autónoma → el hígado produce exceso de $IGF\\text{-}1$ (mediador principal del crecimiento tisular y óseo acral). Por retroalimentación negativa, el hipotálamo eleva la somatostatina y reduce $GHRH$, pero el tumor no responde. Al estar cerradas las placas epifisarias en el adulto, los huesos largos no crecen en longitud sino en grosor/aposición (acromegalia, a diferencia del gigantismo infantil).",
                    descarte: "En un individuo sano, una sobrecarga oral de glucosa suprime la $GH$ por debajo de $0.4\\text{–}1\\text{ ng/mL}$; la falla de supresión confirma secreción autónoma.",
                    perla: "La $GH$ es una hormona contrarreguladora de la insulina: estimula lipólisis y gluconeogénesis, generando hiperinsulinemia compensatoria e intolerancia a la glucosa o diabetes secundaria."
                }
            },
            {
                vineta: "Mujer de 29 años consulta por amenorrea secundaria de 7 meses, secreción láctea bilateral espontánea (galactorrea) y cefalea frontal leve. Se confirma un prolactinoma hipofisario con prolactina sérica de $240\\text{ ng/mL}$ (normal $<25$).",
                consigna: "Predice cómo altera la hiperprolactinemia sostenida el eje hipotálamo-hipófisis-gonadal:",
                parametros: [
                    { nombre: "Frecuencia pulsátil de liberación hipotalámica de $GnRH$", esperado: "down" },
                    { nombre: "Secreción hipofisaria de $LH$ y $FSH$", esperado: "down" },
                    { nombre: "Producción ovárica de estradiol ($E_2$) y ovulación", esperado: "down" },
                    { nombre: "Densidad mineral ósea a largo plazo sin tratamiento (hipoestrogenismo)", esperado: "down" },
                    { nombre: "Secreción de prolactina si se administra un agonista dopaminérgico $D_2$ (cabergolina)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La prolactina elevada inhibe directamente las neuronas hipotalámicas de kisspeptina/$GnRH$ → caen $LH$ y $FSH$ → hipogonadismo hipogonadotrópico (↓estradiol → amenorrea y pérdida ósea). Como el control fisiológico de la prolactina es tónicamente **inhibitorio** vía dopamina ($D_2$) tuberoinfundibular, los agonistas dopaminérgicos frenan la secreción y encogen el tumor.",
                    descarte: "A diferencia de casi todas las hormonas adenohipofisarias, la sección del tallo hipofisario hace **subir** la prolactina (al cortar el freno de dopamina) mientras hace caer $GH$, $TSH$, $ACTH$, $LH$ y $FSH$.",
                    perla: "Los fármacos antagonistas de dopamina $D_2$ (antipsicóticos típicos, metoclopramida) reproducen exactamente este cuadro al levantar el freno hipotalámico sobre los lactotrofos."
                }
            }
        ],

        pancreas: [
            {
                vineta: "Adolescente de 16 años con diabetes mellitus tipo 1 suspende su insulina basal durante 3 días por un cuadro viral. Ingresa deshidratado con poliuria intensa, respiración de Kussmaul, aliento cetónico, glicemia de $485\\text{ mg/dL}$ y $\\beta$-hidroxibutirato muy elevado.",
                consigna: "Predice la dirección de las vías metabólicas frente al déficit absoluto de insulina con exceso relativo de glucagón:",
                parametros: [
                    { nombre: "Relación molar insulina / glucagón en sangre portal", esperado: "down" },
                    { nombre: "Actividad de lipasa sensible a hormonas (LSH) y ácidos grasos libres circulantes", esperado: "up" },
                    { nombre: "Concentración hepática de malonil-CoA (inhibidor de $CPT\\text{-}1$ mitocondrial)", esperado: "down" },
                    { nombre: "Cetogénesis hepática ($\\beta$-hidroxibutirato y acetoacetato) y gluconeogénesis", esperado: "up" },
                    { nombre: "Captación de glucosa mediada por $GLUT4$ en músculo esquelético y tejido adiposo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Déficit de insulina + exceso de glucagón → (1) falla translocación de $GLUT4$ y se dispara la gluconeogénesis/glucogenólisis (hiperglicemia severa y diuresis osmótica); (2) se activa la LSH liberando ácidos grasos masivos al hígado; (3) el glucagón reduce malonil-CoA, desbloqueando la $CPT\\text{-}1$ mitocondrial para oxidar ácidos grasos hacia cuerpos cetónicos (cetoacidosis).",
                    descarte: "El malonil-CoA baja (no sube) en cetoacidosis: cuando el malonil-CoA está alto (estado posprandial con insulina), bloquea la entrada de ácidos grasos a la mitocondria y frena la cetogénesis.",
                    perla: "En el estado hiperosmolar hiperglucémico (típico de DM2), la escasa insulina residual todavía basta para frenar parcialmente la lipólisis y la cetogénesis, pero no para frenar la hiperglicemia extrema ($>600\\text{ mg/dL}$)."
                }
            },
            {
                vineta: "Hombre de 50 años con obesidad abdominal, acantosis nigricans cervical y glicemia de ayuno de $118\\text{ mg/dL}$ (prediabetes / fase temprana de resistencia a la insulina antes del agotamiento de células $\\beta$).",
                consigna: "Predice las alteraciones de transducción de señal y compensación pancreática en la resistencia insulínica temprana:",
                parametros: [
                    { nombre: "Autofosforilación en tirosina del receptor insulínico y activación de $PI3K/AKT$", esperado: "down" },
                    { nombre: "Secreción basal y posprandial de insulina por células $\\beta$ (hiperinsulinemia compensatoria)", esperado: "up" },
                    { nombre: "Producción hepática nocturna de glucosa (falla de supresión por insulina)", esperado: "up" },
                    { nombre: "Depósito ectópico de diacilglicerol (DAG) y ceramidas en hígado y músculo", esperado: "up" },
                    { nombre: "Sensibilidad de la vía lipogénica hepática ($SREBP\\text{-}1c$, síntesis de VLDL/triglicéridos)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El exceso de ácidos grasos libres y citocinas inflamatorias acumula DAG/ceramidas que activan $PKC/JNK$, fosforilando en serina a $IRS\\text{-}1$ y bloqueando la vía $PI3K/AKT$ (↓$GLUT4$ y falla en frenar gluconeogénesis hepática). Las células $\\beta$ compensan inicialmente con hiperinsulinemia; esta hiperinsulinemia sigue activando la vía lipogénica hepática ('resistencia selectiva'), causando dislipidemia (↑triglicéridos, ↓HDL) e hígado graso.",
                    descarte: "En la fase temprana de resistencia a la insulina la insulinemia está **elevada** (hiperinsulinemia compensatoria), no baja; la diabetes clínica aparece cuando la célula $\\beta$ claudica por glucotoxicidad y lipotoxicidad.",
                    perla: "La acantosis nigricans (placas oscuras aterciopeladas en cuello/axilas) ocurre porque los niveles muy altos de insulina activan de forma cruzada receptores de $IGF\\text{-}1$ en queratinocitos y fibroblastos dérmicos."
                }
            }
        ],

        tiro_supra: [
            {
                vineta: "Mujer de 33 años consulta por pérdida de peso pese a apetito aumentado, palpitaciones ($FC\\text{ }116\\text{ lpm}$), intolerancia al calor, temblor fino distal, bocio difuso y exoftalmos bilateral. Se detectan anticuerpos estimulantes del receptor de TSH ($TRAb$ / enfermedad de Graves).",
                consigna: "Predice el perfil del eje hipotálamo-hipófisis-tiroides y del metabolismo periférico:",
                parametros: [
                    { nombre: "Niveles séricos de $T_4$ libre y $T_3$ libre", esperado: "up" },
                    { nombre: "Concentración sérica de $TSH$ hipofisaria", esperado: "down" },
                    { nombre: "Tasa metabólica basal y expresión de $Na^+/K^+$-ATPasa tisular", esperado: "up" },
                    { nombre: "Expresión de receptores $\\beta_1$-adrenérgicos en cardiomiocitos", esperado: "up" },
                    { nombre: "Colesterol LDL plasmático (por mayor expresión de receptores LDL hepáticos)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Los autoanticuerpos $TRAb$ mimetizan a la $TSH$ activando de forma continua la vía $G_{\\alpha s}/AMPc$ tiroidea → exceso de $T_4/T_3$ que suprime por retroalimentación negativa la $TSH$ hipofisaria ($TSH$ indetectable). En tejidos periféricos, $T_3$ induce transcripción de $Na^+/K^+$-ATPasa (calorigénesis), receptores $\\beta_1$ (taquicardia) y receptores de LDL (hipocolesterolemia).",
                    descarte: "En el hipertiroidismo el colesterol LDL **disminuye** (a diferencia del hipotiroidismo, que causa hipercolesterolemia secundaria por menor depuración hepática de LDL).",
                    perla: "La oftalmopatía de Graves no se debe al exceso de $T_4/T_3$ en sí, sino a que los fibroblastos orbitarios expresan receptores de $TSH$ e $IGF\\text{-}1$ que son atacados por linfocitos y $TRAb$, acumulando glucosaminoglucanos y edema retroocular."
                }
            },
            {
                vineta: "Mujer de 44 años presenta fatiga severa, pérdida de peso, hipotensión ortostática ($PA\\text{ }86/54\\text{ mmHg}$), avidez por la sal e hiperpigmentación marcada en pliegues palmares, encías y cicatrices recientes. Se confirma destrucción autoinmune bilateral de la corteza suprarrenal (enfermedad de Addison).",
                consigna: "Predice las variables hormonales y electrolíticas en esta insuficiencia suprarrenal primaria:",
                parametros: [
                    { nombre: "Cortisol plasmático matinal y aldosterona sérica", esperado: "down" },
                    { nombre: "Secreción hipofisaria de $ACTH$ y derivado $POMC$ ($\\alpha\\text{-}MSH$)", esperado: "up" },
                    { nombre: "Sodio sérico ($Na^+$) por pérdida renal de sal y liberación de ADH", esperado: "down" },
                    { nombre: "Potasio sérico ($K^+$) por falta de excreción distal", esperado: "up" },
                    { nombre: "Glicemia de ayuno (por menor gluconeogénesis hepática)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La destrucción cortical elimina cortisol y aldosterona → la pérdida del freno de cortisol dispara $CRH$ y el precursor hipofisario $POMC$, generando exceso de $ACTH$ y hormona estimulante de melanocitos ($\\alpha\\text{-}MSH$ → hiperpigmentación). La falta de aldosterona produce pérdida renal de $Na^+$ (hiponatremia, hipovolemia) y retención de $K^+$ y $H^+$ (hiperkalemia, acidosis metabólica).",
                    descarte: "En la insuficiencia suprarrenal **secundaria** (falla hipofisaria por ↓$ACTH$) NO hay hiperpigmentación ni suele haber hiperkalemia marcada, porque el eje renina-angiotensina mantiene intacta la zona glomerulosa (aldosterona).",
                    perla: "El cortisol es necesario para la expresión de receptores $\\alpha_1$-adrenérgicos vasculares ('efecto permisivo'): sin cortisol, los vasos no responden bien a catecolaminas y el paciente entra en shock refractario (crisis suprarrenal)."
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
                vineta: "Hombre de 67 años consulta por temblor asimétrico de reposo en mano derecha ('cuenta monedas'), lentitud progresiva para iniciar la marcha (bradicinesia), rigidez en rueda dentada y pérdida de expresión facial. La neuropatología confirma degeneración de neuronas dopaminérgicas de la sustancia negra pars compacta (enfermedad de Parkinson).",
                consigna: "Predice la actividad de los circuitos motores de los ganglios basales tras la pérdida de dopamina nigroestriatal:",
                parametros: [
                    { nombre: "Actividad de la vía directa facilitadora del movimiento (receptores $D_1$)", esperado: "down" },
                    { nombre: "Actividad de la vía indirecta inhibidora del movimiento (pérdida de freno $D_2$)", esperado: "up" },
                    { nombre: "Descarga excitatoria del núcleo subtalámico ($NST$) sobre $GPi/SNr$", esperado: "up" },
                    { nombre: "Tono inhibitorio $GABA$érgico desde $GPi/SNr$ hacia el tálamo motor", esperado: "up" },
                    { nombre: "Excitación glutamatérgica final tálamo-cortical hacia corteza motora", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Normalmente la dopamina facilita el movimiento activando la vía directa ($D_1$) e inhibiendo la indirecta ($D_2$). Sin dopamina: cae la vía directa y se desinhibe la indirecta (↑$NST$) → hiperactividad de salida del complejo $GPi/SNr$ → exceso de inhibición $GABA$ sobre el tálamo → caída de la activación motora cortical (bradicinesia/rigidez).",
                    descarte: "El déficit de dopamina no provoca 'parálisis por muerte de motoneuronas espinales', sino un freno excesivo de los ganglios basales sobre el tálamo motor.",
                    perla: "En la enfermedad de Huntington ocurre el desequilibrio inverso inicial: degeneran neuronas estriatales de la vía indirecta ($GABA$/encefalina), quitando el freno sobre el tálamo y generando movimientos hipercinéticos (corea)."
                }
            },
            {
                vineta: "Mujer de 76 años presenta deterioro progresivo de la memoria episódica reciente (olvida conversaciones del mismo día mientras recuerda hechos de su infancia), desorientación espacial y afasia nominal. La resonancia muestra atrofia hipocampal y temporoparietal marcada (enfermedad de Alzheimer).",
                consigna: "Predice la dirección de los biomarcadores, neurotransmisores y plasticidad sináptica en la enfermedad de Alzheimer:",
                parametros: [
                    { nombre: "Depósito extracelular de placas de péptido $\\beta$-amiloide ($A\\beta_{42}$)", esperado: "up" },
                    { nombre: "Hiperfosforilación intracelular de proteína $tau$ (ovillos neurofibrilares)", esperado: "up" },
                    { nombre: "Concentración de $A\\beta_{42}$ soluble en líquido cefalorraquídeo (LCR)", esperado: "down" },
                    { nombre: "Transmisión colinérgica desde el núcleo basal de Meynert hacia corteza/hipocampo", esperado: "down" },
                    { nombre: "Potenciación a largo plazo ($LTP$) y densidad de espinas dendríticas hipocampales", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El clivaje amiloidogénico de $APP$ por $\\beta$ y $\\gamma$-secretasa acumula oligómeros tóxicos y placas de $A\\beta_{42}$ en el parénquima cerebral (por secuestro en placas, su nivel soluble en LCR **baja**). La proteína $tau$ se hiperfosforila, desestabiliza microtúbulos formando ovillos y mata neuronas hipocampales y colinérgicas del núcleo basal de Meynert, destruyendo la $LTP$ y la consolidación de memoria.",
                    descarte: "Un error clásico en pruebas es marcar $A\\beta_{42}$ en LCR elevado: en LCR el $A\\beta_{42}$ **disminuye** (porque queda atrapado en las placas del cerebro), mientras que la proteína $tau$ fosforilada ($p\\text{-}tau$) en LCR **aumenta** por muerte neuronal.",
                    perla: "La pérdida sináptica temprana en hipocampo y corteza entorrinal es el correlato histológico que mejor predice la gravedad clínica de la amnesia reciente."
                }
            }
        ],

        animo_adiccion: [
            {
                vineta: "Hombre de 34 años cursa un episodio depresivo mayor grave de 6 meses con anhedonia profunda, insomnio de despertar precoz, enlentecimiento psicomotor, rumiación negativa y elevación crónica del cortisol nocturno (falla de supresión con dexametasona).",
                consigna: "Predice los cambios neurobiológicos y neurotróficos asociados al estrés crónico y depresión mayor severa:",
                parametros: [
                    { nombre: "Actividad del eje hipotálamo-hipófisis-suprarrenal ($CRH$ y cortisol basal)", esperado: "up" },
                    { nombre: "Expresión de factor neurotrófico derivado del cerebro ($BDNF$) en hipocampo", esperado: "down" },
                    { nombre: "Neurogénesis y arborización dendrítica en hipocampo y corteza prefrontal", esperado: "down" },
                    { nombre: "Reactividad de la amígdala frente a estímulos emocionales negativos", esperado: "up" },
                    { nombre: "Disponibilidad funcional sináptica de monoaminas ($5\\text{-}HT$, $NA$, $DA$) en circuitos frontolímbicos", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La fisiopatología actual integra monoaminas, neuroendocrinología y neuroplasticidad: el estrés crónico hiperactiva el eje HPA (↑cortisol), reduce $BDNF$ y la neurogénesis hipocampal (lo que debilita el freno hipocampal sobre el eje HPA), disminuye el control top-down de la corteza prefrontal y deja hiperreactiva a la amígdala.",
                    descarte: "La hipótesis puramente monoaminérgica simple no explica por qué los antidepresivos suben serotonina en horas pero tardan 2–4 semanas en mejorar el ánimo: ese desfase refleja el tiempo necesario para inducir $CREB$, $BDNF$ y remodelación sináptica.",
                    perla: "El hipocampo expresa alta densidad de receptores de glucocorticoides y ejerce freno negativo sobre el hipotálamo; su atrofia funcional perpetúa la hipercortisolemia."
                }
            },
            {
                vineta: "Paciente de 28 años con trastorno por uso crónico de cocaína de 5 años acude tras 48 horas de abstinencia presentando disforia intensa, anhedonia severa, fatiga y deseo compulsivo ('craving') ante señales asociadas al consumo.",
                consigna: "Predice las neuroadaptaciones del circuito de recompensa mesocorticolímbico (ATV → Núcleo Accumbens → CPF) en la adicción crónica:",
                parametros: [
                    { nombre: "Liberación basal tónica de dopamina en el núcleo accumbens durante la abstinencia", esperado: "down" },
                    { nombre: "Densidad de receptores dopaminérgicos $D_2$ estriatales (down-regulation)", esperado: "down" },
                    { nombre: "Expresión estable del factor de transcripción $\\Delta FosB$ en núcleo accumbens", esperado: "up" },
                    { nombre: "Actividad del sistema anti-recompensa ($CRF$ en amígdala extendida y dinorfina)", esperado: "up" },
                    { nombre: "Control inhibitorio ejecutivo de la corteza prefrontal (CPF) sobre impulsos", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Los picos suprafisiológicos repetidos de dopamina (por bloqueo de $DAT$) provocan neuroadaptaciones oponentes: baja la densidad de receptores $D_2$ y la dopamina basal (tolerancia y anhedonia ante recompensas naturales), se acumula $\\Delta FosB$ (interruptor molecular de larga duración que sensibiliza al 'craving'), se activa el sistema de estrés ($CRF$/dinorfina en abstinencia) y se hipofunciona el control inhibitorio prefrontal.",
                    descarte: "Durante la abstinencia crónica, la dopamina basal en el núcleo accumbens está **disminuida** (estado hipodopaminérgico), por lo que el adicto consume ya no solo por euforia sino por refuerzo negativo (aliviar la disforia).",
                    perla: "$\\Delta FosB$ posee una vida media inusualmente larga (semanas) y modifica la expresión de subunidades de receptores $AMPA$ y espinas dendríticas, explicando las recaídas meses después de dejar la droga."
                }
            }
        ]
    }
};
