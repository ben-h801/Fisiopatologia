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
            },
            {
                vineta: "Un lactante de 3 semanas presenta retraso en la caída del cordón umbilical y una infección cutánea bacteriana profunda sin formación de pus. El hemograma muestra $48.000\\text{ leucocitos}/\\mu\\text{L}$ con predominio de neutrófilos, y la citometría confirma deficiencia de integrinas $\\beta_2$ ($CD18$, LAD-1).",
                consigna: "Predice el comportamiento de cada paso del reclutamiento leucocitario frente a esta deficiencia:",
                parametros: [
                    { nombre: "Expresión endotelial de selectinas P y E (rodamiento inicial)", esperado: "same" },
                    { nombre: "Adhesión firme de neutrófilos a $ICAM\\text{-}1$ endotelial", esperado: "down" },
                    { nombre: "Transmigración (diapédesis) y formación de exudado purulento tisular", esperado: "down" },
                    { nombre: "Recuento de neutrófilos circulantes en sangre periférica", esperado: "up" },
                    { nombre: "Susceptibilidad a infecciones bacterianas cutáneas y mucosas", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Las selectinas endoteliales y el rodamiento inicial no dependen de integrinas $\\beta_2$ (permanecen intactos), pero sin integrinas funcionales ($LFA\\text{-}1/Mac\\text{-}1$) el neutrófilo no logra anclarse firmemente a $ICAM\\text{-}1$ ni cruzar el endotelio → queda atrapado en la sangre (leucocitosis extrema) mientras el tejido carece de pus.",
                    descarte: "No hay defecto en la médula ósea ni en la activación endotelial por citocinas: el bloqueo ocurre específicamente en el paso de adhesión firme dependiente de integrinas.",
                    perla: "La tríada clínica de retraso en la caída del cordón umbilical, infecciones sin pus y neutrofilia extrema distingue LAD-1 de la enfermedad granulomatosa crónica (donde sí se forman abscesos con pus)."
                }
            },
            {
                vineta: "Un niño de 6 años consulta por abscesos hepáticos y cutáneos recurrentes con pus abundante por Staphylococcus aureus. La prueba de dihidrorrodamina (DHR) confirma ausencia de estallido respiratorio por mutación en la enzima $NADPH$ oxidasa (enfermedad granulomatosa crónica).",
                consigna: "Predice la dirección de los procesos inmunes innatos y microbicidas en sus neutrófilos:",
                parametros: [
                    { nombre: "Reclutamiento vascular, diapédesis y llegada de neutrófilos al foco", esperado: "same" },
                    { nombre: "Producción fagolisosomal de superóxido ($O_2^{\\bullet -}$) y $H_2O_2$ propio", esperado: "down" },
                    { nombre: "Generación de ácido hipocloroso ($HOCl$) frente a bacterias catalasa-positivas", esperado: "down" },
                    { nombre: "Capacidad bactericida frente a bacterias catalasa-negativas (ej. Streptococcus)", esperado: "same" },
                    { nombre: "Supervivencia intracelular de S. aureus y formación compensatoria de granulomas", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Sin $NADPH$ oxidasa, la migración y fagocitosis siguen intactas (por eso sí se forma pus), pero falla el estallido respiratorio ($O_2 \\to O_2^{\\bullet -} \\to H_2O_2$). Las bacterias catalasa-negativas generan su propio $H_2O_2$ que la mieloperoxidasa ($MPO$) aprovecha para producir $HOCl$ (control conservado), mientras las catalasa-positivas (S. aureus, Aspergillus) degradan ese $H_2O_2$ y sobreviven dentro del fagocito.",
                    descarte: "La mieloperoxidasa ($MPO$) y las integrinas están sanas; el fallo selectivo frente a gérmenes catalasa-positivos se explica porque estos eliminan la única fuente residual de $H_2O_2$.",
                    perla: "La persistencia de microbios mal degradados y la falta de freno regulador por ROS explican por qué estos pacientes forman granulomas obstructivos incluso en ausencia de infección activa."
                }
            },
            {
                vineta: "Una paciente con inflamación articular aguda recibe un inhibidor selectivo de la ciclooxigenasa-2 ($COX\\text{-}2$, celecoxib) en dosis terapéuticas. Se evalúan sus mediadores derivados del ácido araquidónico y la función plaquetaria a las 4 horas.",
                consigna: "Predice el efecto diferencial del bloqueo selectivo de $COX\\text{-}2$ sobre estas vías:",
                parametros: [
                    { nombre: "Síntesis local de $PGE_2$ y sensibilización de nociceptores articulares", esperado: "down" },
                    { nombre: "Síntesis hipotalámica de $PGE_2$ (punto de ajuste térmico)", esperado: "down" },
                    { nombre: "Actividad de 5-lipooxigenasa y quimiotaxis neutrofílica por $LTB_4$", esperado: "same" },
                    { nombre: "Síntesis plaquetaria de tromboxano $A_2$ ($TXA_2$, dependiente de $COX\\text{-}1$)", esperado: "same" },
                    { nombre: "Producción endotelial antitrombótica de prostaciclina ($PGI_2$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Al bloquear selectivamente $COX\\text{-}2$, caen la $PGE_2$ inflamatoria/hipotalámica (alivio de dolor y fiebre) y la $PGI_2$ endotelial, pero permanecen intactas tanto la vía 5-lipooxigenasa ($LTB_4$ sigue reclutando neutrófilos) como la $COX\\text{-}1$ constitutiva de plaquetas ($TXA_2$) y mucosa gástrica.",
                    descarte: "A diferencia de la aspirina o el ibuprofeno, un inhibidor selectivo de $COX\\text{-}2$ no frena la agregación plaquetaria dependiente de $TXA_2$ ($COX\\text{-}1$).",
                    perla: "Conservar $TXA_2$ plaquetario proagregante mientras disminuye la $PGI_2$ endotelial antitrombótica explica el mayor riesgo trombótico cardiovascular de los inhibidores selectivos de $COX\\text{-}2$."
                }
            },
            {
                vineta: "Un paciente con una reacción inflamatoria aguda severa recibe un glucocorticoide sistémico en dosis altas (hidrocortisona endovenosa). A las 12 horas se evalúan los cambios transcripcionales, los mediadores lipídicos y el hemograma.",
                consigna: "Predice el impacto de la señalización glucocorticoide sobre la respuesta inflamatoria aguda:",
                parametros: [
                    { nombre: "Expresión de anexina-1 (lipocortina-1) inhibidora de fosfolipasa $A_2$", esperado: "up" },
                    { nombre: "Síntesis conjunta de prostaglandinas y leucotrienos desde membrana", esperado: "down" },
                    { nombre: "Transcripción dependiente de $NF\\text{-}\\kappa B$ de $IL\\text{-}1$, $TNF\\text{-}\\alpha$ y $COX\\text{-}2$", esperado: "down" },
                    { nombre: "Adhesión leucocitaria al endotelio y migración hacia el tejido inflamado", esperado: "down" },
                    { nombre: "Recuento de neutrófilos en sangre periférica (por desmarginación)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Los glucocorticoides actúan vía receptores nucleares induciendo anexina-1 (bloquea fosfolipasa $A_2$, frenando tanto prostaglandinas como leucotrienos) y reprimiendo $NF\\text{-}\\kappa B$ (↓citocinas, ↓$COX\\text{-}2$, ↓moléculas de adhesión). Al impedir que los neutrófilos se adhieran al endotelio, se desmarginan hacia el flujo central y aumentan su recuento en el hemograma.",
                    descarte: "Un error clásico en clínica es interpretar la neutrofilia tras corticoides como infección bacteriana nueva: en realidad los neutrófilos suben en sangre precisamente porque no pueden salir hacia los tejidos.",
                    perla: "Mientras los neutrófilos circulantes aumentan por desmarginación y menor apoptosis, los linfocitos y eosinófilos circulantes disminuyen rápidamente tras administrar corticoides."
                }
            },
            {
                vineta: "Hombre de 64 años con peritonitis bacteriana evoluciona en 12 horas a shock séptico temprano con fiebre de $39.6^\\circ\\text{C}$, PA de $76/42\\text{ mmHg}$, extremidades inicialmente tibias, taquicardia de $128\\text{ lpm}$ y lactato de $4.8\\text{ mmol/L}$.",
                consigna: "Predice el comportamiento vascular, endotelial y metabólico en esta sepsis desregulada:",
                parametros: [
                    { nombre: "Expresión endotelial y muscular lisa de $iNOS$ (óxido nítrico inducible)", esperado: "up" },
                    { nombre: "Resistencia vascular periférica total ($RVP$)", esperado: "down" },
                    { nombre: "Integridad del glucocálix endotelial y volumen intravascular efectivo", esperado: "down" },
                    { nombre: "Producción tisular de lactato (hipoperfusión e hipoxia citopática)", esperado: "up" },
                    { nombre: "Expresión endotelial de factor tisular y activación procoagulante", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La activación sistémica de $TLR$ y $NF\\text{-}\\kappa B$ dispara $TNF\\text{-}\\alpha$ e $IL\\text{-}1$ → sobreexpresión masiva de $iNOS$ (vasoplejía con ↓$RVP$, piel inicialmente tibia), degradación del glucocálix (fuga capilar e hipovolemia relativa), disfunción mitocondrial/hipoperfusión (↑lactato) y cambio endotelial hacia un fenotipo procoagulante (↑factor tisular, riesgo de CID).",
                    descarte: "A diferencia del shock cardiogénico o hipovolémico (donde la $RVP$ sube y la piel está fría por vasoconstricción simpática), el shock séptico es distributivo con caída primaria de la $RVP$.",
                    perla: "En sepsis el endotelio pierde simultáneamente sus tres escudos fisiológicos: barrera de permeabilidad (glucocálix), tono vasomotor regulado y superficie anticoagulante (↓trombomodulina)."
                }
            },
            {
                vineta: "Durante una neumonía aguda por Streptococcus pneumoniae (bacteria Gram positiva encapsulada), se activan intensamente la vía alterna y la vía clásica del sistema del complemento sobre la superficie bacteriana.",
                consigna: "Predice la dirección de los efectores y marcadores del complemento durante esta respuesta:",
                parametros: [
                    { nombre: "Escisión de $C3$ con depósito covalente de $C3b$ sobre la cápsula", esperado: "up" },
                    { nombre: "Generación de anafilotoxinas ($C3a$, $C5a$) y degranulación mastocitaria", esperado: "up" },
                    { nombre: "Quimiotaxis de neutrófilos dirigida hacia el gradiente de $C5a$", esperado: "up" },
                    { nombre: "Eficiencia de fagocitosis mediada por receptores $CR1$ de fagocitos", esperado: "up" },
                    { nombre: "Concentración sérica de $C3$ libre no consumido ante activación masiva", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La activación de las convertasas escinde $C3$ (consumiendo el $C3$ sérico libre) para generar $C3b$ (opsonina principal reconocida por $CR1$ que vence la cápsula antifagocítica) y anafilotoxinas $C3a/C5a$ (liberan histamina de mastocitos y dirigen la quimiotaxis neutrofílica).",
                    descarte: "Cuando el complemento se activa de forma masiva (infecciones graves o enfermedades por inmunocomplejos), los niveles plasmáticos de $C3$ y $C4$ medidos en laboratorio bajan por consumo.",
                    perla: "Las bacterias Gram positivas resisten la lisis osmótica directa del complejo de ataque a membrana ($C5b\\text{-}9$) por su pared gruesa de peptidoglicano; contra ellas, la función decisiva del complemento es la opsonización vía $C3b$."
                }
            },
            {
                vineta: "Mujer de 27 años previamente sensibilizada sufre una picadura de avispa y en 6 minutos desarrolla urticaria generalizada, estridor laríngeo, sibilancias intensas y caída brusca de la presión arterial a $72/40\\text{ mmHg}$ (anafilaxia sistémica).",
                consigna: "Predice el comportamiento agudo de los mediadores y parámetros hemodinámicos/respiratorios:",
                parametros: [
                    { nombre: "Entrecruzamiento de $IgE$ en receptores $Fc\\varepsilon RI$ de mastocitos", esperado: "up" },
                    { nombre: "Liberación de histamina preformada y síntesis de $LTC_4/LTD_4$", esperado: "up" },
                    { nombre: "Contracción del músculo liso bronquial y resistencia de vía aérea", esperado: "up" },
                    { nombre: "Permeabilidad venular sistémica y edema de la mucosa laríngea", esperado: "up" },
                    { nombre: "Resistencia vascular sistémica y retorno venoso efectivo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Hipersensibilidad tipo I sistémica: el alérgeno entrecruza $IgE$ unida a $Fc\\varepsilon RI$ → degranulación inmediata de mastocitos y basófilos (histamina, triptasa) más síntesis rápida de leucotrienos cisteinílicos ($LTC_4/LTD_4$) → vasodilatación y fuga capilar masiva (↓$RVP$, ↓retorno venoso, edema laríngeo) junto con broncoespasmo severo.",
                    descarte: "La histamina contrae el músculo liso bronquial (receptores $H_1$), pero dilata las arteriolas y abre brechas en vénulas poscapilares, desplomando la presión arterial.",
                    perla: "La adrenalina intramuscular es el tratamiento de primera línea porque revierte todos los ejes a la vez: vasoconstricción ($\\alpha_1$), aumento del gasto cardíaco ($\\beta_1$), broncodilatación ($\\beta_2$) y freno de la degranulación mastocitaria (↑$AMPc$ vía $\\beta_2$)."
                }
            },
            {
                vineta: "Tras 5 días de tratamiento antibiótico eficaz y drenaje de una celulitis localizada sin daño de la matriz extracelular, el tejido inicia la fase de resolución activa de la inflamación aguda.",
                consigna: "Predice la dirección de los eventos celulares y lipídicos que apagan ordenadamente la inflamación:",
                parametros: [
                    { nombre: "Cambio de clase lipídica hacia lipoxinas, resolvinas y protectinas", esperado: "up" },
                    { nombre: "Reclutamiento continuo de nuevos neutrófilos desde vénulas poscapilares", esperado: "down" },
                    { nombre: "Apoptosis de neutrófilos tisulares y eferocitosis por macrófagos", esperado: "up" },
                    { nombre: "Secreción macrofágica de citocinas resolutivas ($IL\\text{-}10$, $TGF\\text{-}\\beta$)", esperado: "up" },
                    { nombre: "Liberación extracelular de proteasas por necrosis lítica neutrofílica", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La resolución inflamatoria es un programa activo y regulado: los leucocitos cambian de $LTB_4$/prostaglandinas a mediadores pro-resolutivos (lipoxinas/resolvinas) que detienen el ingreso de neutrófilos; los neutrófilos presentes mueren limpiamente por apoptosis y su fagocitosis (eferocitosis) reprograma al macrófago para secretar $IL\\text{-}10$ y $TGF\\text{-}\\beta$.",
                    descarte: "La inflamación no se apaga simplemente por agotamiento pasivo ni por necrosis de neutrófilos (la necrosis liberaría elastasas y DAMPs perpetuando el daño y formando abscesos).",
                    perla: "Si la arquitectura de la matriz extracelular permanece intacta, la resolución culmina en regeneración completa; si se destruye el andamiaje, evoluciona a cicatrización fibrosa."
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
            },
            {
                vineta: "Durante los primeros 10 minutos tras la oclusión aguda de una arteria coronaria, los cardiomiocitos sufren hipoxia severa en una etapa todavía potencialmente reversible si se restaura el flujo.",
                consigna: "Predice el estado bioquímico y estructural celular en esta fase de lesión reversible temprana:",
                parametros: [
                    { nombre: "Actividad de la bomba $Na^+/K^+$-ATPasa de la membrana plasmática", esperado: "down" },
                    { nombre: "Concentración intracelular de $Na^+$ y volumen celular (edema agudo)", esperado: "up" },
                    { nombre: "Tasa de glucólisis anaeróbica y producción de ácido láctico", esperado: "up" },
                    { nombre: "Reservas intracelulares de glucógeno y pH citosólico", esperado: "down" },
                    { nombre: "Integridad estructural de la membrana plasmática (sin lisis celular)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Sin $O_2$ cae la fosforilación oxidativa → ↓ATP → falla la $Na^+/K^+$-ATPasa (entra $Na^+$ y agua: hinchazón celular) y se activa glucólisis anaeróbica (agota glucógeno y acumula lactato → ↓pH). Sin embargo, en la fase reversible la membrana plasmática y los lisosomas todavía conservan su integridad (sin fuga masiva de troponinas).",
                    descarte: "La ruptura de la membrana plasmática y la calcificación mitocondrial marcan el punto de no retorno (necrosis), no la fase reversible de los primeros minutos.",
                    perla: "El descenso del pH intracelular en la lesión reversible provoca condensación de la cromatina nuclear y desprendimiento de ribosomas del retículo endoplásmico rugoso (↓síntesis proteica)."
                }
            },
            {
                vineta: "Una célula epitelial sufre daño irreparable de ADN tras exposición a radiación ultravioleta, manteniendo intactas sus reservas de ATP. Se activa el programa de apoptosis por la vía intrínseca mitocondrial.",
                consigna: "Predice los cambios moleculares, estructurales y tisulares característicos de la apoptosis pura:",
                parametros: [
                    { nombre: "Oligomerización de $Bax/Bak$ en la membrana mitocondrial externa", esperado: "up" },
                    { nombre: "Salida de citocromo c al citosol y actividad de caspasas 9 y 3", esperado: "up" },
                    { nombre: "Exposición de fosfatidilserina en la cara externa de la membrana", esperado: "up" },
                    { nombre: "Integridad de la membrana plasmática en los cuerpos apoptóticos", esperado: "same" },
                    { nombre: "Infiltración neutrofílica e inflamación aguda en el tejido vecino", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Daño irreparable de ADN → $p53$ induce proteínas $BH3\\text{-only}$ que bloquean $Bcl\\text{-}2$ y activan $Bax/Bak$ → salida de citocromo c → apoptosoma + caspasa-9 → caspasa-3 → fragmentación ordenada y cuerpos apoptóticos que exponen fosfatidilserina sin romper su membrana ni gatillar inflamación.",
                    descarte: "A diferencia de la necrosis y la piroptosis, la apoptosis exige ATP, conserva intacta la membrana plasmática y no libera DAMPs al intersticio (no eleva la inflamación local).",
                    perla: "Si el estrés mitocondrial es tan extremo que agota por completo el ATP antes de formar el apoptosoma, la célula no puede ejecutar apoptosis y deriva hacia necrosis."
                }
            },
            {
                vineta: "Hombre de 54 años con hiperuricemia crónica presenta depósitos articulares de cristales de urato monosódico. Los macrófagos sinoviales fagocitan los cristales desencadenando inflamación estéril mediada por el inflamasoma $NLRP3$.",
                consigna: "Predice el comportamiento de las señales intracelulares y efectoras en el macrófago sinovial:",
                parametros: [
                    { nombre: "Estabilidad e integridad de la membrana lisosomal tras fagocitar cristales", esperado: "down" },
                    { nombre: "Concentración intracelular de potasio ($K^+$) por eflujo iónico", esperado: "down" },
                    { nombre: "Ensamblaje del complejo $NLRP3$ y activación de caspasa-1", esperado: "up" },
                    { nombre: "Maduración proteolítica y secreción de $IL\\text{-}1\\beta$ e $IL\\text{-}18$ activas", esperado: "up" },
                    { nombre: "Escisión de gasdermina D con formación de poros líticos (piroptosis)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Tras la señal 1 de cebado ($TLR \\to NF\\text{-}\\kappa B$ que transcribe $NLRP3$ y $pro\\text{-}IL\\text{-}1\\beta$), la ruptura lisosomal inducida por cristales, los ROS mitocondriales y el eflujo de $K^+$ (↓$K^+$ intracelular) ensamblan $NLRP3$ → activación de caspasa-1 → maduración de $IL\\text{-}1\\beta$/$IL\\text{-}18$ y corte de gasdermina D (piroptosis proinflamatoria).",
                    descarte: "Un error frecuente es pensar que entra $K^+$ para activar el inflamasoma: el gatillante iónico universal de $NLRP3$ es la caída (eflujo) del $K^+$ citosólico.",
                    perla: "El mismo eje $NLRP3$/caspasa-1/$IL\\text{-}1\\beta$ explica la inflamación crónica estéril inducida por cristales de colesterol en placas ateroscleróticas y por sílice en silicosis."
                }
            },
            {
                vineta: "Un paciente desarrolla inflamación crónica granulomatosa pulmonar frente a Mycobacterium tuberculosis, un patógeno intracelular que resiste la destrucción fagolisosomal dentro de los macrófagos alveolares.",
                consigna: "Predice el perfil celular y de citocinas que organiza y sostiene este granuloma inmunitario:",
                parametros: [
                    { nombre: "Secreción de $IL\\text{-}12$ por macrófagos presentadores de antígeno", esperado: "up" },
                    { nombre: "Diferenciación de linfocitos $CD4^+$ a perfil Th1 y secreción de $IFN\\text{-}\\gamma$", esperado: "up" },
                    { nombre: "Activación clásica macrofágica (epitelioides y células gigantes)", esperado: "up" },
                    { nombre: "Producción de $TNF\\text{-}\\alpha$ para mantener la cohesión del granuloma", esperado: "up" },
                    { nombre: "Proporción de neutrófilos frente a linfocitos y macrófagos en la lesión", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Cuando un patógeno resiste la fagocitosis innata, el macrófago presenta antígenos y secreta $IL\\text{-}12$ → polariza linfocitos $CD4^+$ a Th1 → secreción de $IFN\\text{-}\\gamma$ (potencia $iNOS$/ROS y transformación epitelioide) y $TNF\\text{-}\\alpha$ (mantiene el reclutamiento y estructura del granuloma), con predominio mononuclear (macrófagos/linfocitos) sobre neutrófilos.",
                    descarte: "Los granulomas inmunitarios dependen de inmunidad celular Th1 ($IL\\text{-}12/IFN\\text{-}\\gamma$), no de citocinas Th2 ($IL\\text{-}4/IL\\text{-}5$) ni de infiltrado puramente neutrofílico.",
                    perla: "Por el rol estructural del $TNF\\text{-}\\alpha$, antes de iniciar terapias biológicas anti-$TNF\\text{-}\\alpha$ (ej. infliximab) siempre se debe descartar tuberculosis latente para evitar la diseminación."
                }
            },
            {
                vineta: "En un estudio de inmunometabolismo, macrófagos derivados de médula ósea son estimulados hacia un fenotipo proinflamatorio clásico M1 mediante lipopolisacárido (LPS) más interferón gamma ($IFN\\text{-}\\gamma$).",
                consigna: "Predice las adaptaciones bioenergéticas mitocondriales y metabólicas del macrófago M1:",
                parametros: [
                    { nombre: "Expresión de $GLUT1$ y tasa de glucólisis aeróbica con lactato", esperado: "up" },
                    { nombre: "Flujo íntegro del ciclo de Krebs y fosforilación oxidativa", esperado: "down" },
                    { nombre: "Acumulación intracelular de succinato y estabilización de $HIF\\text{-}1\\alpha$", esperado: "up" },
                    { nombre: "Flujo por la vía de las pentosas fosfato (generación de $NADPH$)", esperado: "up" },
                    { nombre: "Consumo de arginina por $iNOS$ para producir óxido nítrico ($NO$)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El macrófago M1 cambia su bioenergética para fabricar armas antimicrobianas rápidamente: ↑glucólisis aeróbica + interrupción del ciclo de Krebs → el succinato acumulado inhibe prolil-hidroxilasas y estabiliza $HIF\\text{-}1\\alpha$ (↑$IL\\text{-}1\\beta$), el citrato nutre la síntesis de prostaglandinas, la vía de pentosas aporta $NADPH$ (ROS/$NO$) y la $iNOS$ convierte arginina en $NO$.",
                    descarte: "La fosforilación oxidativa intacta, la $\\beta$-oxidación de ácidos grasos y el uso de arginina por arginasa-1 (síntesis de prolina/colágeno) son propias del macrófago reparativo M2.",
                    perla: "El inmunometabolismo demuestra que los intermediarios mitocondriales (como succinato, itaconato y citrato) actúan como verdaderas señales reguladoras de la inflamación, no solo como combustible."
                }
            },
            {
                vineta: "Tras meses de inflamación crónica destructiva con pérdida del andamiaje de la matriz extracelular en el parénquima pulmonar, el tejido entra en una fase sostenida de reparación por cicatrización fibrosa.",
                consigna: "Predice la dirección de los mediadores y procesos estructurales durante la fibrogénesis:",
                parametros: [
                    { nombre: "Polarización macrofágica hacia perfil alternativo M2 ($IL\\text{-}4$/$IL\\text{-}13$)", esperado: "up" },
                    { nombre: "Secreción tisular de $TGF\\text{-}\\beta$ y factor derivado de plaquetas ($PDGF$)", esperado: "up" },
                    { nombre: "Activación de miofibroblastos y depósito de colágeno tipo I", esperado: "up" },
                    { nombre: "Relación inhibidores de metaloproteinasas ($TIMPs$) / degradación de matriz", esperado: "up" },
                    { nombre: "Distensibilidad tisular y regeneración intacta del parénquima original", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Cuando se destruye la membrana basal y el armazón extracelular, los macrófagos M2 liberan $TGF\\text{-}\\beta$ y $PDGF$ → reclutamiento y transdiferenciación de fibroblastos a miofibroblastos → síntesis masiva de colágeno tipo I acompañada de ↑$TIMPs$ (que frenan las $MMPs$ degradadoras) → cicatriz fibrosa rígida que sacrifica función y elasticidad.",
                    descarte: "$TGF\\text{-}\\beta$ es doblemente profibrótico: no solo estimula la transcripción de colágeno, sino que además inhibe su degradación elevando los $TIMPs$ y suprimiendo $MMPs$.",
                    perla: "El mismo eje $M2 \\to TGF\\text{-}\\beta \\to \\text{miofibroblasto}$ gobierna la cirrosis hepática (células estrelladas de Ito), la fibrosis pulmonar idiopática y la fibrosis intersticial renal."
                }
            },
            {
                vineta: "Un joven con deficiencia congénita de glucosa-6-fosfato deshidrogenasa ($G6PD$) ingiere un fármaco fuertemente oxidante (primaquina), exponiendo sus eritrocitos a una sobrecarga aguda de peróxido de hidrógeno ($H_2O_2$).",
                consigna: "Predice el comportamiento de las defensas antioxidantes y del eritrocito frente al estrés oxidativo:",
                parametros: [
                    { nombre: "Generación de $NADPH$ en la vía de las pentosas fosfato", esperado: "down" },
                    { nombre: "Regeneración de glutatión reducido ($GSH$) por la glutatión reductasa", esperado: "down" },
                    { nombre: "Detoxificación de $H_2O_2$ dependiente de glutatión peroxidasa ($GPx$)", esperado: "down" },
                    { nombre: "Actividad intrínseca de superóxido dismutasa ($SOD$, independiente de $NADPH$)", esperado: "same" },
                    { nombre: "Peroxidación de membrana y precipitación de hemoglobina (cuerpos de Heinz)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El eritrocito maduro carece de mitocondrias y depende al $100\\%$ de la $G6PD$ (vía de pentosas) para generar $NADPH$. Sin $NADPH$ falla la glutatión reductasa → se agota el $GSH$ → se detiene la $GPx$ (aunque la $SOD$ no usa $NADPH$ y sigue funcionando) → el $H_2O_2$ acumulado oxida la hemoglobina (cuerpos de Heinz) y peroxida la membrana causando hemólisis aguda.",
                    descarte: "La $SOD$ dismuta $O_2^{\\bullet -}$ a $H_2O_2$ usando cofactores metálicos ($Cu/Zn$ o $Mn$) sin consumir $NADPH$; el cuello de botella en la deficiencia de $G6PD$ es reciclar $GSSG$ a $GSH$ para la $GPx$.",
                    perla: "Los macrófagos esplénicos muerden los cuerpos de Heinz de la membrana eritrocitaria dejando 'células mordidas' (bite cells) visibles en el frotis de sangre periférica."
                }
            },
            {
                vineta: "En células secretoras pancreáticas sometidas a lipotoxicidad e hiperglicemia crónica, se acumulan proteínas mal plegadas dentro del retículo endoplásmico activando de forma persistente e irresoluble la respuesta a proteínas mal plegadas (UPR).",
                consigna: "Predice las respuestas moleculares cuando el estrés del retículo endoplásmico se vuelve crónico:",
                parametros: [
                    { nombre: "Carga de proteínas mal plegadas en el lumen del retículo endoplásmico", esperado: "up" },
                    { nombre: "Síntesis proteica global (freno traduccional por vía $PERK/eIF2\\alpha$)", esperado: "down" },
                    { nombre: "Transcripción adaptativa de chaperonas ($BiP/GRP78$) y vía $ERAD$", esperado: "up" },
                    { nombre: "Expresión del factor proapoptótico $CHOP$ ante estrés no resuelto", esperado: "up" },
                    { nombre: "Expresión de la proteína antiapoptótica $Bcl\\text{-}2$ bajo $CHOP$ sostenido", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La UPR opera en dos etapas: primero intenta rescatar la célula frenando la traducción global ($PERK \\to eIF2\\alpha$) mientras induce chaperonas plegadoras ($BiP$) y degradación proteasomal ($ERAD$). Si el insulto crónico no se resuelve, la UPR gira hacia muerte celular activando $CHOP$, que reprime $Bcl\\text{-}2$, induce proteínas $BH3\\text{-only}$ y dispara la apoptosis mitocondrial.",
                    descarte: "La UPR no aumenta la síntesis general de proteínas (eso agravaría el atasco luminal): reduce la traducción global mientras transcribe selectivamente chaperonas y factores de estrés.",
                    perla: "El estrés crónico del retículo endoplásmico es un puente central entre la sobrecarga metabólica y la pérdida progresiva de células $\\beta$ pancreáticas en la DM2 o la degeneración neuronal en enfermedades por agregados proteicos."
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
            },
            {
                vineta: "Hombre de 42 años consulta por epigastralgia urente que aparece 2 horas después de comer y calma con alimentos. La endoscopía evidencia una úlcera en el bulbo duodenal y gastritis crónica confinada al antro por Helicobacter pylori, con el cuerpo gástrico histológicamente intacto.",
                consigna: "Predice el comportamiento del eje paracrino y secretor en la gastritis antral predominante:",
                parametros: [
                    { nombre: "Densidad de células D antrales y secreción local de somatostatina", esperado: "down" },
                    { nombre: "Secreción de gastrina por células G antrales", esperado: "up" },
                    { nombre: "Secreción de $HCl$ por células parietales sanas del cuerpo", esperado: "up" },
                    { nombre: "pH intraluminal en el bulbo duodenal proximal", esperado: "down" },
                    { nombre: "Producción de factor intrínseco por el cuerpo gástrico intacto", esperado: "same" }
                ],
                explicacion: {
                    cadena: "H. pylori en el antro lesiona las células D (↓somatostatina) → se levanta el freno paracrino sobre las células G (↑gastrina) → las células parietales sanas del cuerpo hipersecreten $HCl$ → sobrecarga ácida en el duodeno (↓pH) que induce metaplasia gástrica y úlcera duodenal.",
                    descarte: "Como el cuerpo gástrico no está atrófico, el factor intrínseco y la absorción de vitamina $B_{12}$ se mantienen conservados (a diferencia de la gastritis autoinmune o la pangastritis atrófica).",
                    perla: "La somatostatina antral es el freno central del eje gástrico: inhibe simultáneamente a la célula G, a la célula enterocromafín (ECL) y a la célula parietal."
                }
            },
            {
                vineta: "Hombre de 51 años presenta múltiples úlceras pépticas refractarias en duodeno distal y yeyuno proximal acompañadas de diarrea crónica con esteatorrea. Se confirma un tumor neuroendocrino pancreático secretor autónomo de gastrina (síndrome de Zollinger-Ellison).",
                consigna: "Predice las consecuencias secretoras, tróficas y digestivas de la hipergastrinemia autónoma:",
                parametros: [
                    { nombre: "Masa de células parietales (efecto trófico) y secreción basal de $HCl$", esperado: "up" },
                    { nombre: "Liberación de histamina desde células enterocromafines (ECL)", esperado: "up" },
                    { nombre: "Secreción duodenal de secretina en respuesta a la carga ácida", esperado: "up" },
                    { nombre: "Actividad efectiva de la lipasa pancreática en el lumen duodenal ácido", esperado: "down" },
                    { nombre: "Supresión de la gastrina tumoral por la acidez gástrica extrema", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El gastrinoma secreta gastrina sin responder al pH ácido (↓supresión fisiológica) → estimula ECL (↑histamina) e induce hipertrofia/hiperplasia parietal con descarga masiva de $HCl$ → el ácido abruma la secretina/bicarbonato duodenal, inactiva la lipasa pancreática y precipita sales biliares provocando esteatorrea y úlceras distales.",
                    descarte: "La diarrea en Zollinger-Ellison no se debe a falta de síntesis pancreática de lipasa, sino a la inactivación irreversible de la enzima por un pH duodenal excesivamente bajo.",
                    perla: "En la prueba de estimulación con secretina, la gastrina normal disminuye o no cambia, pero en un gastrinoma sube paradójicamente en forma marcada."
                }
            },
            {
                vineta: "Paciente de 60 años con reflujo severo recibe un inhibidor de la bomba de protones (omeprazol) en dosis diarias durante 12 semanas. Se evalúan los cambios secretorios y hormonales bajo tratamiento continuo.",
                consigna: "Predice las respuestas fisiológicas a la inhibición irreversible de la $H^+/K^+$-ATPasa parietal:",
                parametros: [
                    { nombre: "Secreción de $H^+$ al canalículo de la célula parietal", esperado: "down" },
                    { nombre: "pH intraluminal gástrico", esperado: "up" },
                    { nombre: "Estímulo ácido sobre las células D antrales (somatostatina)", esperado: "down" },
                    { nombre: "Niveles plasmáticos compensatorios de gastrina", esperado: "up" },
                    { nombre: "Integridad estructural de las células parietales y factor intrínseco basal", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El omeprazol se activa en el canalículo ácido y bloquea covalentemente la bomba $H^+/K^+$-ATPasa (vía final común del ácido) → ↑pH gástrico → menor estímulo sobre células D antrales (↓somatostatina) → hipergastrinemia compensatoria, sin destruir las células parietales.",
                    descarte: "Al suspender bruscamente un IBP prolongado, la hipergastrinemia y la hiperplasia de células ECL acumuladas pueden provocar hipersecreción ácida de rebote durante semanas.",
                    perla: "Los IBP son más potentes que los antagonistas $H_2$ porque bloquean el efector final común ($H^+/K^+$-ATPasa), independientemente de si el estímulo viene por acetilcolina, gastrina o histamina."
                }
            },
            {
                vineta: "Hombre de 52 años con obesidad abdominal y hernia hiatal presenta pirosis y regurgitación ácida crónica (ERGE) durante 12 años. La endoscopía muestra lengüetas asalmonadas distales con metaplasia intestinal (esófago de Barrett).",
                consigna: "Predice las alteraciones motoras, tisulares y de riesgo oncológico en este cuadro:",
                parametros: [
                    { nombre: "Frecuencia de relajaciones transitorias inapropiadas del EEI", esperado: "up" },
                    { nombre: "Tiempo de exposición de la mucosa esofágica a $pH < 4$", esperado: "up" },
                    { nombre: "Proporción de epitelio escamoso estratificado normal en el tercio distal", esperado: "down" },
                    { nombre: "Diferenciación hacia epitelio columnar con células caliciformes", esperado: "up" },
                    { nombre: "Riesgo de progresión hacia adenocarcinoma esofágico distal", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Las relajaciones transitorias inapropiadas del EEI (y la pérdida del refuerzo diafragmático por hernia hiatal) permiten reflujo ácido/biliar crónico → las células madre reprograman el epitelio escamoso hacia epitelio columnar intestinal productor de moco (metaplasia de Barrett), más resistente al ácido pero con riesgo elevado de displasia y adenocarcinoma.",
                    descarte: "El esófago de Barrett predispone a adenocarcinoma del tercio distal, no a carcinoma epidermoide (asociado principalmente a tabaco y alcohol en tercio medio).",
                    perla: "El mecanismo más frecuente de ERGE en pacientes con presión basal normal del EEI son las relajaciones transitorias del EEI no asociadas a la deglución."
                }
            },
            {
                vineta: "Mujer de 44 años consulta por disfagia progresiva tanto a sólidos como a líquidos desde el inicio, regurgitación de alimento no digerido y baja de peso. La manometría confirma ausencia de relajación del esfínter esofágico inferior y aperistalsis (acalasia).",
                consigna: "Predice las alteraciones neurogénicas y mecánicas del esófago en la acalasia primaria:",
                parametros: [
                    { nombre: "Neuronas inhibitorias del plexo mientérico productoras de $NO$ y $VIP$", esperado: "down" },
                    { nombre: "Presión de reposo del esfínter esofágico inferior (EEI)", esperado: "up" },
                    { nombre: "Relajación del EEI inducida por la deglución", esperado: "down" },
                    { nombre: "Actividad peristáltica propulsiva coordinada del cuerpo esofágico", esperado: "down" },
                    { nombre: "Diámetro luminal del cuerpo esofágico proximal (megaesófago)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La degeneración de las neuronas inhibitorias postganglionares ($NO/VIP$) del plexo de Auerbach deja sin oposición el tono colinérgico excitatorio → EEI hipertónico que no se relaja al tragar + pérdida de peristalsis → retención alimentaria y dilatación progresiva del esófago proximal ('pico de pájaro' en esofagograma).",
                    descarte: "A diferencia de una estenosis mecánica tumoral (que produce primero disfagia a sólidos y luego a líquidos), la acalasia es un trastorno motor que causa disfagia simultánea a sólidos y líquidos.",
                    perla: "En Latinoamérica la infección crónica por Trypanosoma cruzi (enfermedad de Chagas) destruye el plexo mientérico reproduciendo una acalasia secundaria idéntica."
                }
            },
            {
                vineta: "Mujer de 58 años con diabetes mellitus tipo 1 de 24 años de evolución y neuropatía autonómica severa refiere saciedad precoz tras pocos bocados, náuseas posprandiales y vómitos de alimentos ingeridos 6 horas antes (gastroparesia diabética).",
                consigna: "Predice cómo se modifican la motilidad gástrica y la cinética metabólica posprandial:",
                parametros: [
                    { nombre: "Tono motor vagal colinérgico y actividad de células de Cajal", esperado: "down" },
                    { nombre: "Fuerza de las contracciones antrales de trituración (bomba antral)", esperado: "down" },
                    { nombre: "Velocidad de vaciamiento gástrico de sólidos hacia el duodeno", esperado: "down" },
                    { nombre: "Riesgo de hipoglicemia posprandial temprana tras insulina prandial", esperado: "up" },
                    { nombre: "Capacidad absortiva intrínseca del borde en cepillo intestinal sano", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La neuropatía vagal y la pérdida de células intersticiales de Cajal (marcapasos gástricos) reducen la bomba antral y retardan gravemente el vaciamiento de sólidos. Si el paciente se inyecta insulina rápida antes de comer pero el alimento queda retenido en el estómago, sufre hipoglicemia temprana seguida de hiperglicemia tardía (pese a que el intestino absorbe normalmente cuando el quimo logra pasar).",
                    descarte: "No existe obstrucción mecánica pilórica ni malabsorción mucosa intestinal: el problema es puramente motor/autonómico en el estómago.",
                    perla: "La hiperglicemia aguda por sí misma inhibe la motilidad antral y agrava el retraso del vaciamiento gástrico, creando un círculo vicioso con el mal control metabólico."
                }
            },
            {
                vineta: "Hombre de 49 años con úlcera pilórica cicatricial desarrolla obstrucción del tracto de salida gástrico con vómitos profusos de jugo gástrico durante 4 días, evolucionando con hipovolemia y alcalosis metabólica.",
                consigna: "Predice el impacto sistémico y renal de la pérdida sostenida de secreción gástrica:",
                parametros: [
                    { nombre: "Concentración plasmática de $HCO_3^-$ y pH arterial", esperado: "up" },
                    { nombre: "Concentración sérica de cloruro ($Cl^-$) y potasio ($K^+$)", esperado: "down" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) por compensación respiratoria", esperado: "up" },
                    { nombre: "Actividad del eje SRAA (Angiotensina II y aldosterona)", esperado: "up" },
                    { nombre: "pH urinario durante la fase de mantenimiento (aciduria paradójica)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Cada $H^+$ secretado al estómago deja un $HCO_3^-$ en la sangre venosa gástrica; al vomitar $HCl$ no se neutraliza en el duodeno y se acumula $HCO_3^-$ con hipocloremia. La hipovolemia activa el eje SRAA: el túbulo proximal reabsorbe $Na^+/HCO_3^-$ y la aldosterona excreta $K^+$ y $H^+$ en el colector (orina ácida pese a alcalemia).",
                    descarte: "La hipokalemia severa de los vómitos se explica principalmente por pérdida renal inducida por aldosterona y bicarbonaturia, no por la baja concentración de $K^+$ del jugo gástrico.",
                    perla: "Sin reponer $Cl^-$ y volumen ($NaCl\\text{ }0.9\\%$ + $KCl$), la pendrina del túbulo colector no tiene cloruro luminal para intercambiar y excretar el exceso de $HCO_3^-$."
                }
            },
            {
                vineta: "Paciente de 46 años sometido a gastrectomía subtotal por cáncer gástrico consulta porque 20 minutos después de ingerir comidas ricas en carbohidratos presenta dolor cólico, diarrea explosiva, taquicardia, rubor facial e hipotensión (síndrome de dumping precoz).",
                consigna: "Predice la dirección de los cambios osmolares, hemodinámicos y hormonales tras perder la regulación pilórica:",
                parametros: [
                    { nombre: "Velocidad de vaciamiento de quimo hiperosmolar hacia el yeyuno", esperado: "up" },
                    { nombre: "Desplazamiento osmótico de agua desde el plasma al lumen intestinal", esperado: "up" },
                    { nombre: "Volumen plasmático efectivo y presión arterial sistémica", esperado: "down" },
                    { nombre: "Frecuencia cardíaca refleja y descarga simpática", esperado: "up" },
                    { nombre: "Liberación intestinal de péptidos vasoactivos ($VIP$, neurotensina, serotonina)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Sin el freno del píloro, el contenido hiperosmolar cae de golpe al intestino delgado → arrastre masivo de agua intravascular al lumen (distensión, diarrea y caída aguda de volemia/PA con taquicardia refleja) + descarga de hormonas intestinales vasodilatadoras ($VIP$, serotonina, bradicinina → rubor e hipotensión).",
                    descarte: "El dumping precoz (15–30 min) es un fenómeno osmótico y vasomotor; la hipoglicemia reactiva por pico tardío de insulina ($GLP\\text{-}1$) corresponde al dumping tardío (1–3 horas).",
                    perla: "Comer porciones pequeñas, bajas en azúcares simples y separar los líquidos de las comidas reduce drásticamente la carga osmótica brusca sobre el yeyuno."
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
            },
            {
                vineta: "Hombre de 26 años con esferocitosis hereditaria ingresa por crisis hemolítica aguda con ictericia escleral, esplenomegalia, reticulocitos de $11\\%$ y $LDH$ muy elevada. Su hígado y vía biliar son completamente sanos.",
                consigna: "Predice el perfil del metabolismo de la bilirrubina y marcadores hemolíticos en esta ictericia prehepática:",
                parametros: [
                    { nombre: "Bilirrubina no conjugada (indirecta) en plasma", esperado: "up" },
                    { nombre: "Concentración sérica de haptoglobina libre", esperado: "down" },
                    { nombre: "Excreción urinaria de bilirrubina conjugada (coluria)", esperado: "same" },
                    { nombre: "Estercobilina fecal (heces oscuras) y urobilinógeno urinario", esperado: "up" },
                    { nombre: "Actividad sérica de fosfatasa alcalina y GGT (vía biliar sana)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La destrucción acelerada de eritrocitos consume haptoglobina libre y sobrecarga la degradación de hemo → ↑bilirrubina indirecta (unida a albúmina, no filtra en el glomérulo → sin coluria). El hígado sano conjuga al máximo y vierte abundante bilis al intestino → ↑estercobilina y ↑urobilinógeno, sin alteración de enzimas biliares.",
                    descarte: "La presencia de coluria siempre indica hiperbilirrubinemia conjugada (directa); en una hemólisis pura la orina no contiene bilirrubina (ictericia acolúrica).",
                    perla: "La sobresaturación crónica de bilirrubina en la bilis predispone a los pacientes con anemias hemolíticas crónicas a desarrollar cálculos biliares pigmentarios negros."
                }
            },
            {
                vineta: "Hombre de 61 años con cirrosis avanzada y cortocircuitos portosistémicos sufre una hemorragia digestiva alta variceal. A las 24 horas evoluciona con desorientación, inversión sueño-vigilia y asterixis (encefalopatía hepática aguda).",
                consigna: "Predice los cambios bioquímicos intestinales, hepáticos y gliales durante este episodio:",
                parametros: [
                    { nombre: "Producción bacteriana colónica de amonio ($NH_3$) a partir de sangre", esperado: "up" },
                    { nombre: "Detoxificación hepática de amonio vía ciclo de la urea", esperado: "down" },
                    { nombre: "Síntesis intracelular de glutamina en astrocitos cerebrales", esperado: "up" },
                    { nombre: "Edema astrocitario de bajo grado y tono inhibitorio $GABA$érgico", esperado: "up" },
                    { nombre: "Absorción colónica de $NH_3$ al administrar lactulosa (acidifica el lumen)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Las proteínas de la sangre retenida en el tubo digestivo generan gran carga de $NH_3$ que sortea el hígado cirrótico por shunts portosistémicos → cruza la BHE → la glutamina sintetasa astrocitaria lo convierte en glutamina osmótica (edema astrocitario y ↑tono $GABA$). La lactulosa fermentada acidifica el colon, atrapando $NH_3$ como ion $NH_4^+$ no absorbible.",
                    descarte: "La alcalosis metabólica (ej. por exceso de furosemida) agrava la encefalopatía al desplazar $NH_4^+ \\rightleftharpoons NH_3 + H^+$ hacia el gas liposoluble $NH_3$ que penetra fácilmente al cerebro.",
                    perla: "Además de hemorragia digestiva, los principales gatillantes de encefalopatía en cirróticos son infecciones (como PBE), estreñimiento, hipokalemia y benzodiacepinas."
                }
            },
            {
                vineta: "Mujer de 66 años sufre un paro cardiorrespiratorio recuperado con 25 minutos de hipotensión severa ($PAM < 50\\text{ mmHg}$). A las 18 horas sus transaminasas saltan a $3.200\\text{ U/L}$ (hepatitis isquémica aguda o hígado de shock).",
                consigna: "Predice el comportamiento funcional y bioquímico de la injuria hepatocelular aguda hipóxica:",
                parametros: [
                    { nombre: "Presión parcial de oxígeno en la zona 3 (pericentral) del acino", esperado: "down" },
                    { nombre: "Fuga plasmática de transaminasas (AST/ALT) y $LDH$", esperado: "up" },
                    { nombre: "Tiempo de protrombina (INR) por caída de factor VII", esperado: "up" },
                    { nombre: "Aclaramiento hepático de lactato (ciclo de Cori)", esperado: "down" },
                    { nombre: "Corrección del INR a las 24 h al administrar vitamina K endovenosa", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La zona 3 del acino (alrededor de la vena central) recibe la sangre más desoxigenada y sufre necrosis precoz en shock → liberación masiva de AST/ALT y $LDH$, caída de gluconeogénesis/ciclo de Cori (↑lactato) y falla de síntesis de factores de coagulación (el factor VII tiene vida media de 4–6 h → ↑INR que no corrige bien con vitamina K EV por daño hepatocitario).",
                    descarte: "A diferencia de la colestasis obstructiva pura (donde los hepatocitos sanos normalizan el INR en 24 h tras vitamina K parenteral), en la necrosis hepatocitaria aguda falla la maquinaria sintética.",
                    perla: "Una elevación abrupta de AST/ALT sobre $1.000\\text{–}3.000\\text{ U/L}$ junto a pico precoz de $LDH$ tras hipotensión orienta fuertemente a hepatitis isquémica."
                }
            },
            {
                vineta: "Joven de 21 años ingiere $18\\text{ gramos}$ de paracetamol en un intento autolítico. A las 16 horas, sin antídoto previo, las vías normales de conjugación hepática se encuentran saturadas.",
                consigna: "Predice la dirección de las vías de biotransformación y estrés oxidativo hepatocitario:",
                parametros: [
                    { nombre: "Fracción de paracetamol desviada hacia oxidación por $CYP2E1$", esperado: "up" },
                    { nombre: "Generación del metabolito electrófilo tóxico $NAPQI$", esperado: "up" },
                    { nombre: "Reservas hepatocitarias de glutatión reducido ($GSH$)", esperado: "down" },
                    { nombre: "Necrosis centrolobulillar (zona 3, rica en $CYP2E1$) y transaminasas", esperado: "up" },
                    { nombre: "Daño hepatocitario si se administra N-acetilcisteína antes de 8 horas", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En dosis terapéuticas el paracetamol se conjuga con glucurónido y sulfato (y el poco $NAPQI$ formado vía $CYP2E1$ se neutraliza con $GSH$). En sobredosis se saturan glucuronidación/sulfatación → exceso de $NAPQI$ → se agota el $GSH$ → unión covalente a proteínas mitocondriales y necrosis de zona 3. La N-acetilcisteína aporta cisteína y regenera $GSH$.",
                    descarte: "El alcoholismo crónico induce $CYP2E1$ y depleta $GSH$, aumentando notablemente la susceptibilidad a toxicidad por paracetamol incluso a dosis menores.",
                    perla: "La zona 3 del acino es doblemente vulnerable: sufre primero tanto ante hipoxia (menor $O_2$) como ante tóxicos bioactivados por citocromo $P450$ (mayor concentración de $CYP2E1$)."
                }
            },
            {
                vineta: "Hombre de 53 años con obesidad abdominal y diabetes mellitus tipo 2 presenta esteatosis hepática metabólica (MASLD) que progresa a esteatohepatitis (MASH) con fibrosis sinusoidal incipiente.",
                consigna: "Predice los eventos metabólicos y celulares que impulsan la fibrogénesis hepática:",
                parametros: [
                    { nombre: "Aporte de ácidos grasos libres desde tejido adiposo visceral al hígado", esperado: "up" },
                    { nombre: "Lipogénesis hepática de novo impulsada por hiperinsulinemia ($SREBP\\text{-}1c$)", esperado: "up" },
                    { nombre: "Activación de células estrelladas hepáticas (de Ito) a miofibroblastos", esperado: "up" },
                    { nombre: "Almacenamiento de gotas de vitamina A dentro de las células estrelladas", esperado: "down" },
                    { nombre: "Fenestraciones endoteliales sinusoidales (capilarización del espacio de Disse)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La resistencia insulínica inunda al hepatocito de ácidos grasos libres y activa $SREBP\\text{-}1c$ → lipotoxicidad, estrés oxidativo e inflamación ($TNF\\text{-}\\alpha$, $TGF\\text{-}\\beta$, $PDGF$) → las células estrelladas en el espacio de Disse pierden sus gotas de vitamina A y se transdiferencian en miofibroblastos que depositan colágeno y cierran las fenestraciones sinusoidales.",
                    descarte: "Las células estrelladas activadas pierden —no aumentan— sus reservas de vitamina A, y la fibrosis cierra las fenestraciones endoteliales (capilarización), elevando la resistencia intrahepática.",
                    perla: "La capilarización de los sinusoides dificulta el intercambio directo de macromoléculas entre la sangre portal y el hepatocito, agravando la disfunción metabólica antes incluso de la cirrosis franca."
                }
            },
            {
                vineta: "Hombre de 58 años con cirrosis alcohólica y ascitis de larga data consulta por fiebre de $38.4^\\circ\\text{C}$ y dolor abdominal difuso sin perforación visceral. La paracentesis arroja $510\\text{ PMN}/\\mu\\text{L}$, albúmina ascítica de $0.7\\text{ g/dL}$ (sérica $2.4\\text{ g/dL}$) y cultivo positivo para Escherichia coli (PBE).",
                consigna: "Predice las variables fisiopatológicas intestinales y del líquido peritoneal en la PBE:",
                parametros: [
                    { nombre: "Permeabilidad mucosa intestinal y translocación de enterobacterias", esperado: "up" },
                    { nombre: "Concentración basal de proteínas totales y complemento $C3$ en ascitis", esperado: "down" },
                    { nombre: "Capacidad opsonizante y defensa bactericida innata del líquido ascítico", esperado: "down" },
                    { nombre: "Recuento de polimorfonucleares ($PMN$) en el líquido ascítico", esperado: "up" },
                    { nombre: "Gradiente de albúmina suero-ascitis ($GASA \\ge 1.1\\text{ g/dL}$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La congestión venosa portal edematiza la mucosa favoreciendo la translocación de enterobacterias (E. coli) hacia una ascitis con escasas proteínas ($<1\\text{ g/dL}$) y bajo $C3$ (baja capacidad opsonizante) → proliferación bacteriana y reclutamiento de neutrófilos ($\\ge 250\\text{ PMN}/\\mu\\text{L}$), manteniéndose el $GASA \\ge 1.1\\text{ g/dL}$ porque la hipertensión portal sigue siendo la causa de la ascitis.",
                    descarte: "El $GASA$ no cae por debajo de $1.1\\text{ g/dL}$ en una PBE sobre cirrosis ($2.4 - 0.7 = 1.7\\text{ g/dL}$): el $GASA$ discrimina presencia de hipertensión portal, mientras los $PMN$ ($\\ge 250/\\mu\\text{L}$) confirman la infección.",
                    perla: "La PBE suele ser monomicrobiana; aislar múltiples gérmenes (incluyendo anaerobios) con glucosa muy baja y proteínas altas obliga a descartar peritonitis secundaria por perforación."
                }
            },
            {
                vineta: "Paciente de 62 años con cirrosis descompensada y ascitis tensa evoluciona tras una infección con caída progresiva de la diuresis, creatinina en ascenso de $1.1$ a $3.2\\text{ mg/dL}$, $Na^+$ urinario de $6\\text{ mEq/L}$, sedimento urinario normal y nula respuesta a expansión con albúmina (síndrome hepatorrenal).",
                consigna: "Predice los parámetros hemodinámicos sistémicos y renales en el síndrome hepatorrenal:",
                parametros: [
                    { nombre: "Vasodilatación arterial esplácnica mediada por óxido nítrico", esperado: "up" },
                    { nombre: "Volumen arterial efectivo y presión de perfusión renal", esperado: "down" },
                    { nombre: "Vasoconstricción arteriolar renal (SRAA, simpático y endotelina-1)", esperado: "up" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) y sodio urinario", esperado: "down" },
                    { nombre: "Integridad histológica estructural del parénquima renal (sin necrosis)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El síndrome hepatorrenal es una falla renal funcional extrema secundaria a vasodilatación esplácnica masiva → caída crítica del volumen arterial efectivo → vasoconstricción renal severa mediada por SRAA/SNS/endotelina → desplome de la $VFG$ y retención extrema de $Na^+$ ($Na^+_u < 10\\text{ mEq/L}$), pero con glomérulos y túbulos histológicamente intactos.",
                    descarte: "Si se trasplantara un riñón con síndrome hepatorrenal a un receptor con hígado sano, funcionaría normalmente: el defecto no es daño parenquimatoso renal sino hipoperfusión vasoconstrictiva extrema.",
                    perla: "El tratamiento puente fisiológico combina un vasoconstrictor esplácnico (terlipresina, agonista $V_1$) con albúmina endovenosa para redirigir flujo hacia el riñón, siendo el trasplante hepático la solución definitiva."
                }
            },
            {
                vineta: "Hombre de 55 años con cirrosis hepática avanzada (Child-Pugh C) presenta esplenomegalia congestiva, plaquetas de $54.000/\\mu\\text{L}$, $INR = 2.4$, hipoglicemia en ayuno prolongado, arañas vasculares en tórax y ginecomastia bilateral.",
                consigna: "Predice el comportamiento de las funciones sintéticas, hematológicas y endocrinas en la insuficiencia hepatocelular crónica:",
                parametros: [
                    { nombre: "Síntesis hepática de factores II, VII, IX, X y trombopoyetina", esperado: "down" },
                    { nombre: "Secuestro plaquetario esplénico por hipertensión portal (hiperesplenismo)", esperado: "up" },
                    { nombre: "Reservas hepáticas de glucógeno y gluconeogénesis de ayuno", esperado: "down" },
                    { nombre: "Depuración hepática de estrógenos circulantes (hiperestrogenismo)", esperado: "down" },
                    { nombre: "Síntesis extrahepática endotelial de factor VIII y factor de von Willebrand", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La pérdida de masa hepatocitaria desploma factores II, VII, IX, X, albúmina, trombopoyetina (sumada al secuestro esplénico → trombocitopenia), glucógeno/gluconeogénesis y depuración de estrógenos (eritema palmar, arañas vasculares, ginecomastia). En contraste, el factor VIII y el vWF (síntesis endotelial) se mantienen normales o elevados.",
                    descarte: "Un INR elevado en cirrosis no significa automáticamente que el paciente esté 'anticoagulado': también caen los anticoagulantes naturales de síntesis hepática (proteína C, proteína S y antitrombina III) y sube el factor VIII, generando un equilibrio frágil con riesgo tanto de sangrado como de trombosis portal.",
                    perla: "La trombocitopenia en la cirrosis tiene doble mecanismo sinérgico: menor producción medular por déficit de trombopoyetina hepática y mayor secuestro en el bazo congestivo."
                }
            }
        ],

        intestinal: [
            {
                vineta: "Viajero de 29 años inicia bruscamente diarrea acuosa profusa en 'agua de arroz' (hasta 8 litros al día), indolora, sin fiebre ni sangre, que persiste sin cambios pese a 24 horas de ayuno absoluto. Se aísla Vibrio cholerae productor de enterotoxina.",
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
            },
            {
                vineta: "Adulto joven de 24 años presenta cólicos abdominales, meteorismo intenso y diarrea acuosa ácida 90 minutos después de beber medio litro de leche, cediendo por completo al evitar lácteos (hipolactasia del adulto).",
                consigna: "Predice el perfil osmolar, luminal y epitelial propio de esta diarrea osmótica:",
                parametros: [
                    { nombre: "Presión osmótica intraluminal y arrastre pasivo de agua", esperado: "up" },
                    { nombre: "Fermentación colónica ($H_2$, $CO_2$ y ácidos grasos de cadena corta)", esperado: "up" },
                    { nombre: "pH de las deposiciones (acidificación por ácidos orgánicos)", esperado: "down" },
                    { nombre: "Brecha osmolar fecal ($>100\\text{ mOsm/kg}$)", esperado: "up" },
                    { nombre: "Secreción activa de $Cl^-$ mediada por $AMPc$ en canales $CFTR$", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Al faltar lactasa en el borde en cepillo, la lactosa intacta retiene agua por ósmosis en el lumen (↑brecha osmolar fecal porque la osmolaridad proviene del azúcar no absorbido y no de $Na^+/K^+$) y llega al colon, donde la microbiota la fermenta produciendo gas (↑$H_2$ espirado) y ácidos orgánicos (↓pH fecal), sin alteración secretora de $CFTR$.",
                    descarte: "En la diarrea osmótica pura no hay activación de $AMPc$/$CFTR$ y las evacuaciones se detienen por completo durante el ayuno.",
                    perla: "La prueba de hidrógeno espirado tras carga oral de lactosa aprovecha el hecho de que las células humanas no producen $H_2$: todo el hidrógeno exhalado proviene de la fermentación bacteriana colónica."
                }
            },
            {
                vineta: "Hombre de 25 años con enfermedad de Crohn presenta inflamación crónica activa y estenosante localizada exclusivamente en el íleon terminal, con duodeno y yeyuno proximal completamente respetados.",
                consigna: "Predice las consecuencias estructurales y absortivas propias de esta localización anatómica:",
                parametros: [
                    { nombre: "Inflamación transmural (mucosa hasta serosa) y riesgo de fístulas", esperado: "up" },
                    { nombre: "Absorción ileal del complejo vitamina $B_{12}$-factor intrínseco", esperado: "down" },
                    { nombre: "Volumen corpuscular medio ($VCM$) eritrocitario a mediano plazo", esperado: "up" },
                    { nombre: "Recirculación enterohepática de sales biliares ($ASBT$)", esperado: "down" },
                    { nombre: "Capacidad absortiva duodenal de hierro (segmento respetado)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La inflamación transmural (Th1/Th17, granulomas no caseificantes) atraviesa toda la pared originando fístulas y estenosis. Al comprometer selectivamente el íleon terminal, fracasan sus dos funciones exclusivas: absorción de vitamina $B_{12}$ (anemia megaloblástica → ↑$VCM$) y recirculación de sales biliares, mientras la absorción duodenal intrínseca de hierro permanece conservada.",
                    descarte: "Aunque el paciente puede desarrollar anemia de enfermedad crónica o ferropenia por sangrado microscópico, el defecto absortivo anatómico directo del íleon terminal es $B_{12}$ y sales biliares, no el transporte duodenal de hierro.",
                    perla: "Si la inflamación o resección ileal es limitada ($<100\\text{ cm}$), las sales biliares que llegan al colon inducen secreción colónica de $Cl^-$ y agua (diarrea colerética)."
                }
            },
            {
                vineta: "Paciente de 43 años sometido a resección quirúrgica extensa de $140\\text{ cm}$ del íleon terminal (conservando su colon intacto) evoluciona meses después con deposiciones grasosas y cólicos renales a repetición.",
                consigna: "Predice los cambios lipídicos, colónicos y urinarios tras la pérdida extensa del íleon terminal:",
                parametros: [
                    { nombre: "Pool hepático de sales biliares y formación de micelas duodenales", esperado: "down" },
                    { nombre: "Ácidos grasos de cadena larga no absorbidos llegando al colon", esperado: "up" },
                    { nombre: "Calcio libre intraluminal colónico (secuestrado por saponificación)", esperado: "down" },
                    { nombre: "Oxalato libre soluble absorbido en el colon y excretado en orina", esperado: "up" },
                    { nombre: "Riesgo de litiasis renal por oxalato de calcio (hiperoxaluria entérica)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Al resecar $>100\\text{ cm}$ de íleon, la pérdida de sales biliares supera la capacidad máxima de síntesis hepática → fallan las micelas → esteatorrea. Los ácidos grasos libres en el colon se unen al $Ca^{2+}$ (saponificación), dejando el oxalato dietético libre y soluble para hiperabsorberse en el colon y precipitar en el riñón.",
                    descarte: "La litiasis en este síndrome no ocurre por hipercalcemia ni exceso de calcio intestinal libre, sino por exceso de oxalato libre absorbido al quedar secuestrado el calcio por las grasas.",
                    perla: "La hiperoxaluria entérica requiere tener el colon intacto: pacientes con ileostomía total no presentan hiperabsorción de oxalato libre."
                }
            },
            {
                vineta: "Hombre de 57 años con pancreatitis crónica alcohólica avanzada ha perdido más del $90\\%$ de su parénquima exocrino. Consulta por baja de peso, esteatorrea severa y déficit de vitaminas liposolubles, con biopsia duodenal normal.",
                consigna: "Predice el perfil digestivo y de pruebas funcionales en la insuficiencia pancreática exocrina:",
                parametros: [
                    { nombre: "Secreción duodenal de lipasa, colipasa y bicarbonato ($HCO_3^-$)", esperado: "down" },
                    { nombre: "pH intraluminal duodenal posprandial", esperado: "down" },
                    { nombre: "Hidrólisis luminal de triglicéridos y absorción de vitaminas A, D, E, K", esperado: "down" },
                    { nombre: "Excreción fecal de elastasa pancreática-1", esperado: "down" },
                    { nombre: "Absorción intestinal de D-xilosa (mucosa duodenal intacta)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La pérdida $>90\\%$ de la reserva pancreática desploma lipasa/colipasa, elastasa-1 y $HCO_3^-$ (↓pH duodenal que además inactiva la poca lipasa restante) → falla la digestión luminal de grasas y vitaminas liposolubles. Como la mucosa intestinal está sana, la prueba de D-xilosa (monosacárido que no requiere enzimas pancreáticas) resulta normal.",
                    descarte: "Una prueba de D-xilosa anormal indica daño del epitelio intestinal (como enfermedad celíaca), mientras que una D-xilosa normal con esteatorrea orienta a falla luminal pancreática o biliar.",
                    perla: "La esteatorrea clínica no aparece hasta que la capacidad secretora exocrina del páncreas cae por debajo del $10\\%$ de lo normal debido a su enorme reserva funcional."
                }
            },
            {
                vineta: "Mujer de 31 años con colitis ulcerosa activa presenta 8 deposiciones diarias con sangre roja y moco (disentería), tenesmo y fiebre leve. La colonoscopía muestra inflamación continua y úlceras superficiales desde el recto hasta el colon descendente, con íleon normal.",
                consigna: "Predice las características histopatológicas, absortivas y evolutivas de la colitis ulcerosa:",
                parametros: [
                    { nombre: "Inflamación en mucosa/submucosa con abscesos crípticos neutrofílicos", esperado: "up" },
                    { nombre: "Pérdida fecal de sangre, moco y proteínas plasmáticas (exudado)", esperado: "up" },
                    { nombre: "Compromiso inflamatorio de capa muscular propia y serosa (fístulas)", esperado: "same" },
                    { nombre: "Absorción de vitamina $B_{12}$ y sales biliares en íleon terminal", esperado: "same" },
                    { nombre: "Riesgo de adenocarcinoma colorrectal tras $>10\\text{ años}$ de pancolitis", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La colitis ulcerosa afecta de forma continua el recto hacia proximal, limitándose a mucosa y submucosa (abscesos en criptas y diarrea inflamatoria sanguinolenta), sin inflamación transmural (respetando muscular/serosa, por lo que casi no forma fístulas) ni compromiso del intestino delgado ($B_{12}$ normal). La inflamación crónica sostenida eleva el riesgo de displasia y cáncer.",
                    descarte: "Confundir las características de Crohn y colitis ulcerosa es clásico: las fístulas transmurales, los granulomas y el déficit de $B_{12}$ ileal pertenecen a Crohn, no a la colitis ulcerosa.",
                    perla: "En crisis graves de colitis ulcerosa, la inflamación puede extenderse funcionalmente al plexo mientérico y paralizar el colon produciendo megacolon tóxico con riesgo de perforación."
                }
            },
            {
                vineta: "Un paciente con diarrea secretora severa por enterotoxina colérica recibe sales de rehidratación oral formuladas con concentración equimolar de glucosa y sodio ($Na^+$) más bicarbonato/citrato y potasio.",
                consigna: "Predice el comportamiento del transporte epitelial y de la volemia al administrar rehidratación oral:",
                parametros: [
                    { nombre: "Flujo absortivo acoplado de $Na^+$ y glucosa vía cotransportador $SGLT1$", esperado: "up" },
                    { nombre: "Arrastre osmótico de agua desde el lumen hacia el plasma", esperado: "up" },
                    { nombre: "Secreción basal de $Cl^-$ en criptas inducida por toxina ($AMPc/CFTR$)", esperado: "same" },
                    { nombre: "Volumen extracelular efectivo y perfusión renal", esperado: "up" },
                    { nombre: "Riesgo de shock hipovolémico y acidosis metabólica hiperclorémica", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Aunque la toxina colérica sigue estimulando $AMPc/CFTR$ en las criptas e inhibe $NHE3$, el cotransportador $SGLT1$ ($Na^+$/glucosa) en las vellosidades permanece completamente intacto. Aportar glucosa + $Na^+$ dispara la absorción acoplada de sodio y agua, superando la secreción y rescatando el volumen extracelular y el medio interno.",
                    descarte: "Las sales de rehidratación oral no inactivan a la toxina colérica ni cierran los canales $CFTR$ (el volumen fecal no se detiene al instante), sino que compensan la pérdida explotando una vía absortiva paralela intacta.",
                    perla: "Si se administran bebidas excesivamente azucaradas (hiperosmolares) sin proporción adecuada de $Na^+$, el exceso de glucosa no absorbida empeora la diarrea por efecto osmótico."
                }
            },
            {
                vineta: "Hombre de 74 años con fibrilación auricular presenta dolor abdominal periumbilical súbito desproporcionado al examen físico, seguido de náuseas y acidosis láctica. La angio-TC confirma embolia aguda en la arteria mesentérica superior (isquemia mesentérica aguda).",
                consigna: "Predice las consecuencias celulares, de barrera y sistémicas de la isquemia intestinal aguda:",
                parametros: [
                    { nombre: "Oxigenación de las puntas vellositarias (zona más vulnerable)", esperado: "down" },
                    { nombre: "Producción intestinal de ácido láctico y anión gap plasmático", esperado: "up" },
                    { nombre: "Integridad de uniones estrechas y barrera mucosa epitelial", esperado: "down" },
                    { nombre: "Translocación bacteriana hacia circulación portal y riesgo de sepsis", esperado: "up" },
                    { nombre: "Peristalsis intestinal en fase avanzada (íleo paralítico isquémico)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Debido al mecanismo de intercambio a contracorriente en las vellosidades, sus puntas son las primeras en sufrir necrosis hipóxica → caída de ATP, glucólisis anaeróbica (acidosis láctica con anión gap alto), pérdida de la barrera epitelial con translocación de bacterias/endotoxinas a la circulación portal y progresión desde hiperperistalsis inicial a íleo paralítico y necrosis transmural.",
                    descarte: "En las primeras horas el abdomen puede estar blando sin signos peritoneales (porque la serosa aún no está necrótica), pero el daño mucoso y la acidosis láctica ya están en curso.",
                    perla: "El 'dolor abdominal severo desproporcionado a los hallazgos físicos' en un paciente con fibrilación auricular es la bandera roja clásica de embolia mesentérica aguda."
                }
            },
            {
                vineta: "Mujer de 62 años con esclerosis sistémica e hipomotilidad severa del intestino delgado presenta distensión posprandial marcada, diarrea crónica grasosa y déficit de vitamina $B_{12}$. La prueba de aliento confirma sobrecrecimiento bacteriano del intestino delgado (SIBO).",
                consigna: "Predice cómo altera la colonización bacteriana excesiva del intestino proximal la digestión y absorción:",
                parametros: [
                    { nombre: "Desconjugación bacteriana precoz de sales biliares en el yeyuno", esperado: "up" },
                    { nombre: "Formación de micelas mixtas y absorción intestinal de lípidos", esperado: "down" },
                    { nombre: "Consumo bacteriano intraluminal de vitamina $B_{12}$ (déficit en huésped)", esperado: "up" },
                    { nombre: "Producción de gas ($H_2/CH_4$) y ácidos grasos libres tóxicos para mucosa", esperado: "up" },
                    { nombre: "Síntesis y secreción intrínseca de lipasa por el páncreas sano", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La estasis por pérdida del complejo motor migratorio permite el ascenso de flora colónica al intestino delgado → las bacterias desconjugan precozmente las sales biliares (impidiendo formar micelas → esteatorrea), consumen vitamina $B_{12}$ antes de llegar al íleon y fermentan carbohidratos en el yeyuno (gas/distensión), con función pancreática exocrina intacta.",
                    descarte: "A diferencia del déficit de $B_{12}$, los niveles séricos de folato en el SIBO suelen estar normales o incluso elevados, porque las bacterias intestinales sintetizan folato que el huésped absorbe.",
                    perla: "El complejo motor migratorio (ondas de limpieza en ayuno mediadas por motilina) y el ácido gástrico son las dos grandes barreras fisiológicas contra el SIBO."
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
            },
            {
                vineta: "Un adenocarcinoma colorrectal metastásico presenta una mutación puntual activadora en un alelo del proto-oncogén $KRAS$ (codón 12, $G12D$), manteniendo intacto y sin mutaciones el receptor $EGFR$ en la membrana plasmática.",
                consigna: "Predice el comportamiento de la señalización intracelular y la respuesta a terapia anti-$EGFR$:",
                parametros: [
                    { nombre: "Actividad GTPasa intrínseca de $KRAS$ (hidrólisis de $GTP$ a $GDP$)", esperado: "down" },
                    { nombre: "Activación constitutiva de la cascada $RAF/MEK/ERK$ y transcripción de ciclina D1", esperado: "up" },
                    { nombre: "Dependencia de factores de crecimiento externos ($EGF$) para proliferar", esperado: "down" },
                    { nombre: "Eficacia antitumoral de bloquear el receptor $EGFR$ con cetuximab", esperado: "down" },
                    { nombre: "Integridad estructural del dominio extracelular del receptor $EGFR$", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La mutación en $KRAS$ impide la hidrólisis de $GTP$ a $GDP$ (asistida por GAPs) → $KRAS$ queda trabado en estado activo encendiendo $RAF/MEK/ERK$ y ciclina D1 de forma autónoma. Aunque $EGFR$ está intacto aguas arriba, bloquearlo con cetuximab fracasa porque la señal oncogénica nace aguas abajo en $KRAS$.",
                    descarte: "Un error clásico es asumir que todo tumor con $EGFR$ normal responde a anti-$EGFR$: si existe una mutación activadora aguas abajo ($KRAS$, $NRAS$ o $BRAF$), el bloqueo de membrana es ineficaz.",
                    perla: "Los proto-oncogenes como $KRAS$ actúan de forma dominante a nivel celular: basta un solo alelo mutado con ganancia de función para impulsar la proliferación."
                }
            },
            {
                vineta: "En una célula del epitelio cervical infectada crónicamente por virus del papiloma humano de alto riesgo (VPH-16), la oncoproteína viral $E7$ se une e inactiva funcionalmente a la proteína supresora tumoral $RB$ (equivalente funcional a la pérdida bialélica de $RB1$).",
                consigna: "Predice las consecuencias sobre el control del ciclo celular y el punto de restricción $G_1/S$:",
                parametros: [
                    { nombre: "Secuestro e inhibición del factor de transcripción $E2F$ por $RB$", esperado: "down" },
                    { nombre: "Transcripción de genes de fase S (ciclina E, ADN polimerasa) y entrada a fase S", esperado: "up" },
                    { nombre: "Capacidad del inhibidor $p21$ para frenar eficazmente la transición $G_1/S$", esperado: "down" },
                    { nombre: "Expresión compensatoria del marcador celular $p16^{INK4a}$ (sin freno por $RB$)", esperado: "up" },
                    { nombre: "Integridad basal de la vía extrínseca de apoptosis mediada por $Fas$", esperado: "same" }
                ],
                explicacion: {
                    cadena: "$RB$ hipofosforilada normalmente secuestra $E2F$ bloqueando el paso a fase S. Cuando $E7$ inactiva $RB$ (o se pierden ambos alelos de $RB1$), $E2F$ queda libre de forma permanente → transcripción de genes de replicación y pérdida del freno $p21/CDK4\\text{-}6$. Al perderse el feedback negativo de $RB$, se sobreexpresa intensamente $p16^{INK4a}$.",
                    descarte: "En los carcinomas asociados a VPH, $p16$ está fuertemente elevada (no baja) porque la célula intenta inútilmente frenar el ciclo ante la inactivación de $RB$ por $E7$.",
                    perla: "En paralelo, la otra oncoproteína clave del VPH ($E6$) marca a $p53$ para degradación proteasomal, anulando simultáneamente el freno del ciclo ($E7/RB$) y la apoptosis ($E6/p53$)."
                }
            },
            {
                vineta: "Un paciente de 59 años presenta un linfoma folicular de crecimiento lento con translocación cromosómica $t(14;18)$, la cual coloca al gen $BCL2$ bajo el control del potenciador de cadenas pesadas de inmunoglobulina ($IGH$).",
                consigna: "Predice el impacto de esta sobreexpresión de $BCL2$ sobre la apoptosis y la cinética tumoral:",
                parametros: [
                    { nombre: "Oligomerización de proteínas proapoptóticas $BAX$ y $BAK$ en la mitocondria", esperado: "down" },
                    { nombre: "Salida de citocromo c al citosol y formación del apoptosoma", esperado: "down" },
                    { nombre: "Supervivencia de linfocitos B y acumulación progresiva en ganglios", esperado: "up" },
                    { nombre: "Velocidad intrínseca de mitosis (índice proliferativo $Ki\\text{-}67$)", esperado: "same" },
                    { nombre: "Susceptibilidad a apoptosis al administrar un mimético de BH3 (venetoclax)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La sobreexpresión de $BCL2$ estabiliza la membrana mitocondrial externa secuestrando proteínas proapoptóticas e impidiendo que $BAX/BAK$ formen poros → no sale citocromo c ni se activa caspasa-9/3. El tumor crece por acumulación de células que no mueren, sin acelerar su tasa de mitosis ($Ki\\text{-}67$ bajo). El venetoclax desplaza a $BCL2$ y restaura la apoptosis.",
                    descarte: "$BCL2$ bloquea la vía intrínseca mitocondrial de la apoptosis pero no acelera el ciclo celular ni la fase M.",
                    perla: "El linfoma folicular demuestra que el crecimiento neto de un tumor depende del balance entre proliferación y muerte celular: frenar la apoptosis basta para expandir una masa neoplásica."
                }
            },
            {
                vineta: "Una paciente con mutación germinal heterocigota en $BRCA1$ desarrolla un carcinoma mamario con pérdida del segundo alelo ($BRCA1^{-/-}$ en el tumor, $BRCA1^{+/-}$ en tejidos sanos) e inicia tratamiento oral con un inhibidor de $PARP$ (olaparib).",
                consigna: "Predice el comportamiento de la reparación del ADN y la viabilidad celular bajo el principio de letalidad sintética:",
                parametros: [
                    { nombre: "Reparación de roturas de hebra simple del ADN mediada por $PARP$", esperado: "down" },
                    { nombre: "Conversión de roturas simples en roturas de doble hebra al replicarse el ADN", esperado: "up" },
                    { nombre: "Reparación fiel por recombinación homóloga dentro de la célula tumoral", esperado: "down" },
                    { nombre: "Catástrofe cromosómica y muerte celular en el tejido tumoral", esperado: "up" },
                    { nombre: "Capacidad de reparación homóloga en células sanas del paciente ($BRCA1^{+/-}$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Al inhibir $PARP$ persisten roturas de hebra simple que, al chocar con la horquilla de replicación en fase S, se transforman en roturas de doble hebra. Las células sanas conservan un alelo $BRCA1$ funcional y las reparan por recombinación homóloga; las tumorales ($BRCA1^{-/-}$) carecen de esa vía y colapsan por fractura genómica masiva.",
                    descarte: "El inhibidor de $PARP$ no inhibe directamente a $BRCA1$ ni reactiva genes mutados: su selectividad nace de bloquear la única vía de respaldo en un tumor ya deficiente en recombinación homóloga.",
                    perla: "Si un subclón tumoral adquiere una mutación secundaria de reversión que restaura el marco de lectura de $BRCA1/2$, recupera la recombinación homóloga y se vuelve resistente a los inhibidores de $PARP$."
                }
            },
            {
                vineta: "La biopsia de un carcinoma colorrectal derecho en un paciente con síndrome de Lynch muestra pérdida de expresión de $MLH1$ (deficiencia del sistema de reparación de apareamientos erróneos, $dMMR$ / inestabilidad de microsatélites alta), con $BRCA1/2$ normales.",
                consigna: "Predice las consecuencias moleculares e inmunogénicas de esta deficiencia en $MMR$:",
                parametros: [
                    { nombre: "Acumulación de mutaciones puntuales y cambios de marco en microsatélites", esperado: "up" },
                    { nombre: "Carga mutacional tumoral (TMB) y variedad de neoantígenos peptídicos", esperado: "up" },
                    { nombre: "Infiltración de linfocitos T $CD8^+$ y expresión compensatoria de $PD\\text{-}L1$", esperado: "up" },
                    { nombre: "Sensibilidad terapéutica frente a anticuerpos anti-$PD\\text{-}1$", esperado: "up" },
                    { nombre: "Integridad de la reparación de roturas dobles por recombinación homóloga", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Sin el sistema $MMR$ ($MLH1$, $MSH2$, $MSH6$, $PMS2$), los errores de la ADN polimerasa en secuencias repetitivas no se corrigen → cientos de proteínas truncadas y neoantígenos → fuerte reconocimiento por linfocitos T (frenados por $PD\\text{-}L1$) → excelente respuesta a inmunoterapia anti-$PD\\text{-}1$, manteniéndose intacta la vía independiente de recombinación homóloga ($BRCA$).",
                    descarte: "No confundir $MMR$ (errores de bases e inestabilidad de microsatélites → alta sensibilidad a anti-$PD\\text{-}1$) con $BRCA1/2$ (roturas de doble hebra → sensibilidad a inhibidores de $PARP$).",
                    perla: "El estado $dMMR/MSI\\text{-}H$ constituyó la primera indicación agnóstica de tejido aprobada para inmunoterapia: se trata por su firma molecular, sin importar el órgano de origen."
                }
            },
            {
                vineta: "Un paciente con leucemia mieloide crónica (LMC) portador de la translocación $t(9;22)$ (proteína de fusión $BCR\\text{-}ABL$ constitutivamente activa) inicia imatinib, un inhibidor de tirosina cinasa de molécula pequeña.",
                consigna: "Predice los efectos intracelulares y hematológicos del imatinib sobre el clon leucémico:",
                parametros: [
                    { nombre: "Unión competitiva de ATP al bolsillo catalítico de $BCR\\text{-}ABL$", esperado: "down" },
                    { nombre: "Fosforilación sostenida de efectores $STAT5$, $PI3K/AKT$ y $RAS$", esperado: "down" },
                    { nombre: "Proliferación descontrolada de progenitores mieloides leucémicos", esperado: "down" },
                    { nombre: "Apoptosis selectiva de células dependientes de $BCR\\text{-}ABL$ (adicción)", esperado: "up" },
                    { nombre: "Estructura y función de la proteína $p53$ en tejidos epiteliales sanos", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El imatinib (molécula pequeña que cruza la membrana) ocupa el sitio de unión al ATP de la tirosina cinasa citoplasmática $BCR\\text{-}ABL$ → apaga la señal constitutiva hacia $STAT5$, $PI3K$ y $RAS$ → frena la proliferación mieloide y dispara apoptosis por adicción oncogénica sin provocar la citotoxicidad indiscriminada de la quimioterapia clásica.",
                    descarte: "A diferencia de los anticuerpos monoclonales (terminados en -mab, que actúan en membrana/espacio extracelular), las moléculas pequeñas (-nib) atraviesan la membrana para bloquear cinasas intracelulares.",
                    perla: "El cromosoma Filadelfia ($t(9;22)$) y el imatinib representan el hito fundacional de la oncología molecular de precisión."
                }
            },
            {
                vineta: "Una paciente con adenocarcinoma pulmonar portador de deleción en el exón 19 de $EGFR$ logra remisión parcial durante 11 meses con erlotinib (TKI de primera generación), pero recae al mes 13 detectándose en biopsia líquida la mutación secundaria 'gatekeeper' $EGFR\\text{ }T790M$.",
                consigna: "Predice las consecuencias moleculares y evolutivas de esta mutación de resistencia adquirida:",
                parametros: [
                    { nombre: "Afinidad relativa del bolsillo cinasa de $EGFR$ por ATP frente a erlotinib", esperado: "up" },
                    { nombre: "Bloqueo efectivo de la autofosforilación de $EGFR$ por erlotinib", esperado: "down" },
                    { nombre: "Reactivación de las vías proliferativas $MAPK$ y $PI3K/AKT$ en el subclón", esperado: "up" },
                    { nombre: "Fracción clonal de células $T790M$ bajo presión selectiva del fármaco", esperado: "up" },
                    { nombre: "Presencia de la mutación conductora original (deleción del exón 19)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Bajo terapia continua ocurre selección darwiniana de subclones portadores de $T790M$ en el mismo gen $EGFR$ (conservando la deleción original del exón 19): la sustitución $T790M$ impide estéricamente el acople del TKI de primera generación y aumenta la afinidad por ATP → se reactivan $MAPK$ y $PI3K/AKT$ y el tumor progresa.",
                    descarte: "La mutación $T790M$ no borra la mutación conductora original ni inactiva el receptor: modifica el bolsillo de ATP para evadir el fármaco manteniendo la señal oncogénica activa.",
                    perla: "Los TKI de tercera generación (como osimertinib) se diseñaron covalentemente para inhibir tanto la mutación sensibilizante original como la mutación de resistencia $T790M$."
                }
            },
            {
                vineta: "En una célula madre de una cripta colónica ocurre pérdida bialélica del gen supresor tumoral $APC$ (iniciación de un adenoma benigno temprano en la secuencia adenoma-carcinoma, antes de mutaciones en $KRAS$ o $TP53$).",
                consigna: "Predice el estado de la vía $Wnt/\\beta$-catenina y la arquitectura tisular en esta etapa inicial:",
                parametros: [
                    { nombre: "Actividad del complejo de destrucción de $\\beta$-catenina ($APC$/axina/$GSK3\\beta$)", esperado: "down" },
                    { nombre: "Degradación proteasomal citosólica de $\\beta$-catenina", esperado: "down" },
                    { nombre: "Acumulación y translocación nuclear de $\\beta$-catenina", esperado: "up" },
                    { nombre: "Transcripción de genes proliferativos ($MYC$, ciclina D1) en la cripta", esperado: "up" },
                    { nombre: "Integridad de la membrana basal (aún sin invasión carcinomatosa)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "$APC$ integra el complejo que fosforila y marca a $\\beta$-catenina para su degradación proteasomal. Al perder ambos alelos de $APC$, $\\beta$-catenina se acumula, entra al núcleo y activa $MYC$ y ciclina D1 → hiperproliferación glandular (adenoma temprano), pero la membrana basal permanece intacta hasta acumular mutaciones tardías ($KRAS$, $SMAD4$, $TP53$).",
                    descarte: "Una mutación aislada en $APC$ inicia un pólipo adenomatoso benigno, no un carcinoma invasor: la ruptura de la membrana basal exige la acumulación multipaso de alteraciones adicionales.",
                    perla: "En la poliposis adenomatosa familiar (PAF), los pacientes heredan un alelo $APC$ mutado en línea germinal y desarrollan cientos o miles de pólipos colónicos desde la adolescencia."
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
            },
            {
                vineta: "En el frente invasivo de un carcinoma ductal epitelial expuesto a $TGF\\text{-}\\beta$ estromal e hipoxia, las células malignas activan el programa de transición epitelio-mesénquima (EMT) previo a la intravasación.",
                consigna: "Predice la dirección de los cambios moleculares y estructurales durante la EMT:",
                parametros: [
                    { nombre: "Expresión de factores transcripcionales $SNAIL$, $TWIST$ y $ZEB$", esperado: "up" },
                    { nombre: "Expresión de E-cadherina y cohesión por uniones adherentes", esperado: "down" },
                    { nombre: "Expresión de marcadores mesenquimáticos (vimentina, N-cadherina)", esperado: "up" },
                    { nombre: "Secreción de metaloproteinasas ($MMP\\text{-}2$, $MMP\\text{-}9$) sobre membrana basal", esperado: "up" },
                    { nombre: "Polaridad apicobasal epitelial típica", esperado: "down" }
                ],
                explicacion: {
                    cadena: "$TGF\\text{-}\\beta$ e hipoxia inducen $SNAIL/TWIST/ZEB$ → represión transcripcional de E-cadherina (las células se desprenden y pierden polaridad apicobasal), cambio a N-cadherina/vimentina (motilidad) y secreción de $MMP\\text{-}2/9$ que degradan colágeno IV de la membrana basal para invadir el estroma e intravasarse.",
                    descarte: "La E-cadherina mantiene cohesionadas a las células epiteliales y retiene $\\beta$-catenina en la membrana; por eso su pérdida —no su aumento— es el sello clásico de la EMT.",
                    perla: "Al llegar al órgano distante y colonizarlo, las células suelen revertir parcialmente el programa (transición mesénquima-epitelio, MET) para formar una macrometástasis sólida."
                }
            },
            {
                vineta: "La biopsia de un adenocarcinoma ductal de páncreas muestra nidos de células tumorales inmersos en una densa reacción fibrosa (estroma desmoplásico) que ocupa más del $75\\%$ del volumen total de la masa.",
                consigna: "Predice el impacto funcional del estroma desmoplásico y de los fibroblastos asociados a cáncer (CAFs):",
                parametros: [
                    { nombre: "Activación de fibroblastos en CAFs por $TGF\\text{-}\\beta$ y $PDGF$ tumorales", esperado: "up" },
                    { nombre: "Depósito de colágeno rígido y ácido hialurónico en la matriz", esperado: "up" },
                    { nombre: "Presión hidrostática intersticial dentro de la masa tumoral", esperado: "up" },
                    { nombre: "Perfusión capilar efectiva y penetración uniforme de quimioterapia", esperado: "down" },
                    { nombre: "Acceso físico de linfocitos T $CD8^+$ hacia las células tumorales", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El tumor reprograma fibroblastos estromales en CAFs ($TGF\\text{-}\\beta$, $PDGF$) → matriz fibrosa densa y rígida → aumento extremo de presión intersticial que colapsa capilares intratumorales, induce hipoxia crónica y construye una barrera física e inmunosupresora contra fármacos y linfocitos T.",
                    descarte: "El estroma desmoplásico no es una cápsula defensiva que frena al tumor: co-evoluciona con la neoplasia y explica gran parte de la quimiorresistencia del cáncer de páncreas.",
                    perla: "Además de fabricar colágeno, los CAFs secretan $IL\\text{-}6$, $CXCL12$ y factores de crecimiento que promueven invasión y exclusión inmune."
                }
            },
            {
                vineta: "Un paciente con carcinoma renal metastásico inicia terapia dirigida anti-$VEGF$ (bevacizumab) en dosis controladas. Se evalúan los efectos durante las primeras semanas tanto en la vasculatura tumoral (normalización vascular) como en los vasos sistémicos sanos.",
                consigna: "Predice la dirección de los cambios locales y sistémicos inducidos por el bloqueo de $VEGF$:",
                parametros: [
                    { nombre: "Permeabilidad anómala y fuga plasmática en capilares tumorales", esperado: "down" },
                    { nombre: "Presión intersticial intratumoral durante la ventana de normalización", esperado: "down" },
                    { nombre: "Entrega transitoria de quimioterapia y $O_2$ a los vasos normalizados", esperado: "up" },
                    { nombre: "Síntesis endotelial fisiológica de óxido nítrico ($NO$) en arterias sanas", esperado: "down" },
                    { nombre: "Presión arterial sistémica y riesgo de proteinuria glomerular", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Bloquear el exceso de $VEGF$ poda vasos tumorales inmaduros y reduce la fuga plasmática → baja la presión intersticial mejorando transitoriamente la perfusión y entrega de fármacos ('normalización vascular'). Como efecto adverso 'on-target', inhibir $VEGF$ fisiológico en vasos sanos y glomérulos reduce $NO$ y daña podocitos → hipertensión y proteinuria.",
                    descarte: "A largo plazo el tumor suele escapar al bloqueo anti-$VEGF$ activando vías proangiogénicas alternas ($FGF$, $PDGF$, $ANG2$) y mayor invasividad inducida por hipoxia.",
                    perla: "La hipertensión arterial en pacientes bajo terapia anti-$VEGF$ refleja directamente la eficacia farmacodinámica del bloqueo sobre la señalización endotelial de $NO$."
                }
            },
            {
                vineta: "Un paciente con melanoma avanzado con alta carga mutacional y expresión de $PD\\text{-}L1$ inicia inmunoterapia con un anticuerpo monoclonal bloqueador de $PD\\text{-}1$ (pembrolizumab).",
                consigna: "Predice los efectos inmunológicos antitumorales y sistémicos de levantar este punto de control:",
                parametros: [
                    { nombre: "Señalización inhibitoria $PD\\text{-}1/PD\\text{-}L1$ sobre linfocitos T infiltrantes", esperado: "down" },
                    { nombre: "Proliferación y actividad citotóxica ($perforina/granzima$) de linfocitos $CD8^+$", esperado: "up" },
                    { nombre: "Lisis directa del tumor mediada por el complemento ($C5b\\text{-}9$) del anticuerpo", esperado: "same" },
                    { nombre: "Tolerancia inmunológica periférica frente a tejidos propios sanos", esperado: "down" },
                    { nombre: "Riesgo de toxicidades autoinmunes (colitis, tiroiditis, neumonitis)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El anticuerpo anti-$PD\\text{-}1$ no destruye directamente al tumor ni activa el complemento sobre las células malignas: bloquea el freno $PD\\text{-}1/PD\\text{-}L1$ reactivando linfocitos T $CD8^+$ agotados contra neoantígenos tumorales. Al debilitar la tolerancia periférica fisiológica, puede desencadenar eventos adversos inmunomediados contra órganos sanos.",
                    descarte: "Los inhibidores de checkpoint no actúan como anticuerpos citotóxicos directos (como el rituximab anti-$CD20$); su efector final son los propios linfocitos T del paciente.",
                    perla: "La aparición de vitíligo en pacientes con melanoma tratados con anti-$PD\\text{-}1$ refleja activación inmune cruzada contra antígenos melanocíticos y suele correlacionarse con buena respuesta antitumoral."
                }
            },
            {
                vineta: "Un subclón de un carcinoma pulmonar adquiere una mutación con pérdida de función en $\\beta_2$-microglobulina, eliminando por completo la expresión superficial de moléculas $MHC\\text{-}I$ en su membrana plasmática.",
                consigna: "Predice cómo responde cada población de células efectoras inmunes frente a este tumor sin $MHC\\text{-}I$:",
                parametros: [
                    { nombre: "Presentación de péptidos neoantigénicos a receptores $TCR$ de $CD8^+$", esperado: "down" },
                    { nombre: "Destrucción tumoral directa por linfocitos T citotóxicos $CD8^+$", esperado: "down" },
                    { nombre: "Señalización inhibitoria sobre receptores $KIR$ de células Natural Killer (NK)", esperado: "down" },
                    { nombre: "Activación citotóxica de células NK por mecanismo 'missing-self'", esperado: "up" },
                    { nombre: "Capacidad de reconocimiento por un receptor quimérico $CAR\\text{-}T$ (sin $MHC$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Sin $\\beta_2$-microglobulina no se ensambla $MHC\\text{-}I$ en membrana → el tumor escapa de los linfocitos T $CD8^+$ (dependientes de $MHC\\text{-}I$). Sin embargo, como $MHC\\text{-}I$ es el ligando inhibitorio principal de los receptores $KIR$ en células NK, su ausencia dispara la activación NK ('missing-self'). Los receptores $CAR\\text{-}T$ reconocen antígenos de superficie con un dominio de anticuerpo independientemente de $MHC$.",
                    descarte: "Perder $MHC\\text{-}I$ no apaga a las células NK ni bloquea la tecnología $CAR\\text{-}T$: precisamente esa independencia del complejo $MHC$ es la gran ventaja operativa de las células $CAR\\text{-}T$.",
                    perla: "La pérdida bialélica de $\\beta_2$-microglobulina es uno de los mecanismos mejor caracterizados de resistencia adquirida frente a inmunoterapia con inhibidores de $PD\\text{-}1$."
                }
            },
            {
                vineta: "Cinco días tras recibir terapia celular adoptiva $CAR\\text{-}T$ anti-$CD19$ por un linfoma refractario, un paciente desarrolla fiebre de $40.2^\\circ\\text{C}$, hipotensión ($80/45\\text{ mmHg}$) y ferritina muy elevada (Síndrome de Liberación de Citocinas, CRS).",
                consigna: "Predice la dirección de los mediadores, la hemodinamia y el efecto de bloquear el receptor de $IL\\text{-}6$:",
                parametros: [
                    { nombre: "Expansión de células $CAR\\text{-}T$ y liberación de $IFN\\text{-}\\gamma$ y $GM\\text{-}CSF$", esperado: "up" },
                    { nombre: "Activación de macrófagos del huésped y niveles séricos de $IL\\text{-}6$", esperado: "up" },
                    { nombre: "Permeabilidad endotelial sistémica y fuga capilar", esperado: "up" },
                    { nombre: "Resistencia vascular periférica y presión arterial media", esperado: "down" },
                    { nombre: "Señalización inflamatoria de $IL\\text{-}6$ tras administrar tocilizumab (anti-$IL\\text{-}6R$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Al reconocer $CD19$, las células $CAR\\text{-}T$ proliferan y secretan $IFN\\text{-}\\gamma/GM\\text{-}CSF$, que sobreactivan macrófagos/monocitos del paciente → descarga masiva de $IL\\text{-}6$ e $IL\\text{-}1$ → activación endotelial, fuga capilar y shock vasodilatado (↓$RVP$). Tocilizumab bloquea el receptor de $IL\\text{-}6$ controlando la tormenta sin destruir las células $CAR\\text{-}T$.",
                    descarte: "La principal fuente celular de $IL\\text{-}6$ en el CRS no son las propias células $CAR\\text{-}T$, sino los macrófagos y monocitos activados del huésped.",
                    perla: "El CRS suele acompañarse de neurotoxicidad asociada a células efectoras inmunes (ICANS), caracterizada por afasia, confusión y edema cerebral mediado por disfunción de la barrera hematoencefálica."
                }
            },
            {
                vineta: "Hombre de 67 años con carcinoma pulmonar avanzado pierde $14\\text{ kg}$ en 5 meses con marcada atrofia muscular esquelética (sarcopenia) y pérdida adiposa que continúan progresando pese a recibir nutrición hipercalórica controlada (caquexia tumoral).",
                consigna: "Predice el perfil inflamatorio y metabólico sistémico de la caquexia neoplásica:",
                parametros: [
                    { nombre: "Niveles circulantes de citocinas catabólicas ($TNF\\text{-}\\alpha$, $IL\\text{-}6$, $IFN\\text{-}\\gamma$)", esperado: "up" },
                    { nombre: "Gasto energético basal en reposo (a diferencia del ayuno simple)", esperado: "up" },
                    { nombre: "Degradación proteica muscular vía sistema ubiquitina-proteasoma", esperado: "up" },
                    { nombre: "Lipólisis en tejido adiposo y pardeamiento del tejido adiposo blanco", esperado: "up" },
                    { nombre: "Reversión completa de la pérdida muscular solo con suplemento calórico", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La caquexia tumoral es un síndrome hipermetabólico inflamatorio sistémico: $TNF\\text{-}\\alpha$ e $IL\\text{-}6$ mantienen elevado el gasto basal (mientras en el ayuno simple baja para ahorrar músculo) y activan $NF\\text{-}\\kappa B$ y la vía ubiquitina-proteasoma muscular más lipólisis sostenida, por lo que no se revierte únicamente aumentando calorías.",
                    descarte: "El tamaño físico del tumor suele ser pequeño respecto al peso perdido: la caquexia obedece a reprogramación catabólica por mediadores solubles, no a simple consumo mecánico de calorías por el tumor.",
                    perla: "En el ayuno simple el organismo protege el músculo esquelético adaptándose a cuerpos cetónicos; en la caquexia neoplásica se degradan aceleradamente músculo y grasa en forma simultánea."
                }
            },
            {
                vineta: "Células de un adenocarcinoma pancreático logran intravasarse en vénulas mesentéricas y entran en la circulación portal rumbo al hígado durante la cascada hematógena de metástasis.",
                consigna: "Predice el comportamiento de las células tumorales circulantes y el proceso de colonización distante:",
                parametros: [
                    { nombre: "Recubrimiento por plaquetas formando microémbolos tumorales en sangre", esperado: "up" },
                    { nombre: "Vulnerabilidad a cizallamiento y células NK mientras están recubiertas por plaquetas", esperado: "down" },
                    { nombre: "Porcentaje de células intravasadas que logra formar metástasis exitosas", esperado: "down" },
                    { nombre: "Remodelación del nicho premetastásico por exosomas tumorales y células mieloides", esperado: "up" },
                    { nombre: "Reversión parcial mesénquima-epitelio (MET) para crecer como macrometástasis", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La diseminación hematógena es altamente ineficiente ($<0.1\\%$ sobrevive): las células circulantes expresan factor tisular y se cubren de plaquetas (escudo frente al cizallamiento y células NK). Previamente, factores y exosomas del tumor primario preparan un 'nicho premetastásico' permisivo en el órgano diana; tras extravasarse, las células suelen experimentar MET para proliferar formando macrometástasis epiteliales.",
                    descarte: "Que existan células tumorales circulantes no equivale automáticamente a metástasis clínicas: la inmensa mayoría muere en el tránsito o permanece latente sin lograr colonizar el tejido destino.",
                    perla: "La distribución de metástasis combina factores anatómicos (drenaje portal digestivo → hígado) y biológicos (hipótesis 'semilla y suelo' de Paget: afinidad molecular entre el tumor y el nicho del órgano diana)."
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
            },
            {
                vineta: "Hombre de 56 años con dislipidemia (LDL $198\\text{ mg/dL}$), tabaquismo y diabetes presenta placas ateroscleróticas coronarias ricas en lípidos con intenso infiltrado macrofágico en los hombros de la lesión (placa vulnerable).",
                consigna: "Predice los eventos celulares y estructurales que desestabilizan esta placa aterosclerótica:",
                parametros: [
                    { nombre: "Expresión endotelial de $VCAM\\text{-}1$ y entrada de LDL oxidada a la íntima", esperado: "up" },
                    { nombre: "Formación de células espumosas y tamaño del núcleo lipídico necrótico", esperado: "up" },
                    { nombre: "Secreción macrofágica de metaloproteinasas ($MMPs$) en hombros de placa", esperado: "up" },
                    { nombre: "Grosor y estabilidad mecánica de la cápsula fibrosa de colágeno", esperado: "down" },
                    { nombre: "Exposición de factor tisular al torrente sanguíneo tras ruptura de cápsula", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La disfunción endotelial expresa $VCAM\\text{-}1$ y permite el paso y oxidación de LDL → reclutamiento de monocitos que forman células espumosas y un núcleo lipídico necrótico. Los macrófagos activados liberan $MMPs$ que degradan el colágeno de la cápsula fibrosa (↓estabilidad) hasta su ruptura, exponiendo factor tisular y gatillando trombosis aguda.",
                    descarte: "La mayoría de los infartos agudos no provienen de placas fibrosas gruesas que cierran lentamente el $100\\%$ de la luz, sino de placas vulnerables (a veces con $<50\\%$ de estenosis) que se rompen bruscamente.",
                    perla: "Las estatinas reducen el riesgo de infarto no solo al bajar el LDL, sino por efectos pleiotrópicos antiinflamatorios que engruesan y estabilizan la cápsula fibrosa."
                }
            },
            {
                vineta: "Mujer de 40 años con hipertensión arterial resistente a tres fármacos ($PA\\text{ }176/106\\text{ mmHg}$) presenta debilidad muscular, $K^+ = 2.8\\text{ mEq/L}$, alcalosis metabólica leve y un adenoma unilateral productor de aldosterona en la corteza suprarrenal.",
                consigna: "Predice el perfil hormonal, electrolítico y hemodinámico del hiperaldosteronismo primario:",
                parametros: [
                    { nombre: "Actividad de renina plasmática (frenada por expansión de volumen)", esperado: "down" },
                    { nombre: "Razón aldosterona plasmática / actividad de renina plasmática", esperado: "up" },
                    { nombre: "Reabsorción distal de $Na^+$ vía canales ENaC en el túbulo colector", esperado: "up" },
                    { nombre: "Concentración sérica de potasio ($K^+$) e hidrogeniones ($H^+$)", esperado: "down" },
                    { nombre: "Edema periférico franco (limitado por fenómeno de escape de aldosterona)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La secreción autónoma de aldosterona activa canales ENaC (↑reabsorción de $Na^+$ y volumen → HTA + supresión de renina por retroalimentación) y promueve secreción distal de $K^+$ y $H^+$ (↓$K^+$, ↓$H^+$ → alcalosis metabólica). Gracias al escape de aldosterona (natriuresis de presión y $ANP$), no suele desarrollarse edema periférico.",
                    descarte: "En la hipertensión renovascular (estenosis de arteria renal) la aldosterona también sube con hipokalemia, pero la renina está elevada (hiperaldosteronismo secundario), no suprimida.",
                    perla: "La tríada de hipertensión resistente + hipokalemia espontánea + renina suprimida con aldosterona alta orienta directamente a síndrome de Conn (adenoma suprarrenal)."
                }
            },
            {
                vineta: "Hombre de 54 años sin tratamiento antihipertensivo ingresa con cefalea intensa, visión borrosa, edema de papila bilateral, PA de $232/136\\text{ mmHg}$, creatinina en ascenso rápido ($3.5\\text{ mg/dL}$) y hematuria (hipertensión maligna acelerada).",
                consigna: "Predice los cambios microvasculares, renales y hematológicos en esta emergencia hipertensiva:",
                parametros: [
                    { nombre: "Proliferación concéntrica de músculo liso arteriolar ('capas de cebolla')", esperado: "up" },
                    { nombre: "Necrosis fibrinoide parietal y estrechamiento crítico de arteriolas renales", esperado: "up" },
                    { nombre: "Perfusión glomerular efectiva y velocidad de filtración glomerular ($VFG$)", esperado: "down" },
                    { nombre: "Secreción renal de renina y niveles de Angiotensina II (círculo vicioso)", esperado: "up" },
                    { nombre: "Daño mecánico de eritrocitos circulantes (esquistocitos / hemólisis)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El estrés presórico extremo rompe el endotelio arteriolar provocando fuga de fibrina (necrosis fibrinoide) y arteriolosclerosis hiperplásica en 'capas de cebolla' → estenosis severa → isquemia glomerular (↓$VFG$) que dispara la renina y perpetúa la crisis. Los eritrocitos al cruzar arteriolas con redes de fibrina se fragmentan generando anemia hemolítica microangiopática.",
                    descarte: "La arteriolosclerosis hialina (depósito lento sin necrosis fibrinoide) es propia de la hipertensión crónica benigna y diabetes, no de la emergencia hipertensiva maligna.",
                    perla: "En la hipertensión maligna la PA se reduce de forma controlada ($\\le 20\\text{–}25\\%$ inicial) porque la curva de autorregulación cerebral y renal está desplazada a la derecha."
                }
            },
            {
                vineta: "Hombre de 63 años hipertenso crónico consulta por dolor torácico anterior súbito de carácter desgarrante irradiado al dorso. Presenta PA de $204/112\\text{ mmHg}$ en brazo derecho, $162/88\\text{ mmHg}$ en brazo izquierdo y un soplo diastólico nuevo en foco aórtico (disección aórtica proximal tipo A).",
                consigna: "Predice las consecuencias hemodinámicas y mecánicas de esta disección en la aorta ascendente:",
                parametros: [
                    { nombre: "Separación de la túnica media por sangre presurizada en una falsa luz", esperado: "up" },
                    { nombre: "Diferencia de presión arterial sistólica entre ambos brazos ($\\Delta PA$)", esperado: "up" },
                    { nombre: "Competencia valvular aórtica en diástole (dilatación de raíz aórtica)", esperado: "down" },
                    { nombre: "Riesgo de hemopericardio y taponamiento cardíaco agudo", esperado: "up" },
                    { nombre: "Estrés parietal sobre el desgarro al reducir $FC$ y $dP/dt$ con betabloqueo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El estrés pulsátil desgarra la íntima en una media debilitada por HTA (degeneración quística medial) formando una falsa luz que comprime ramas (subclavia izquierda → asimetría de PA), dilata el anillo aórtico (insuficiencia aórtica aguda) y puede romperse hacia el pericardio (taponamiento). Reducir primero la FC y la velocidad de ascenso presórico ($dP/dt$) con betabloqueadores frena la propagación del desgarro.",
                    descarte: "Nunca se administra un vasodilatador puro sin betabloqueo previo en disección aórtica: la taquicardia refleja elevaría el $dP/dt$ y propagaría aún más rápido la disección.",
                    perla: "A diferencia del aneurisma verdadero (dilatación lenta de las tres capas), la disección es la separación aguda de la capa media tras un desgarro intimal."
                }
            },
            {
                vineta: "Mujer de 75 años consulta por cefalea temporal unilateral, dolor mandibular al masticar (claudicación) y amaurosis fugaz derecha, con VHS de $104\\text{ mm/h}$. La biopsia de arteria temporal confirma arteritis de células gigantes (vasculitis de grandes vasos).",
                consigna: "Predice el perfil inmunopatológico y vascular de esta vasculitis granulomatosa:",
                parametros: [
                    { nombre: "Activación de linfocitos T $CD4^+$ (Th1/Th17) y macrófagos en la pared", esperado: "up" },
                    { nombre: "Integridad de la lámina elástica interna de la arteria temporal", esperado: "down" },
                    { nombre: "Hiperplasia miointimal y grado de estenosis de ramas oftálmicas", esperado: "up" },
                    { nombre: "Reactantes de fase aguda hepáticos (PCR, fibrinógeno y VHS)", esperado: "up" },
                    { nombre: "Títulos séricos de autoanticuerpos $c\\text{-}ANCA$ / $p\\text{-}ANCA$", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En la arteritis de células gigantes la respuesta celular T ($CD4^+$) y las células gigantes multinucleadas fragmentan la lámina elástica interna y gatillan proliferación miointimal estenosante (isquemia mandibular y oftálmica) junto a intensa fase aguda (↑VHS/PCR), sin participación de autoanticuerpos ANCA.",
                    descarte: "Los anticuerpos ANCA caracterizan a las vasculitis necrosantes pauciinmunes de pequeños vasos, no a las vasculitis granulomatosas de grandes vasos como la arteritis de células gigantes o Takayasu.",
                    perla: "Ante sospecha con compromiso visual se inician corticoides de inmediato sin esperar el resultado de la biopsia para evitar ceguera isquémica irreversible del ojo contralateral."
                }
            },
            {
                vineta: "Hombre de 53 años ingresa por púrpura palpable en piernas, sinusitis destructiva, nódulos pulmonares cavitados y deterioro rápido de la función renal. La serología es positiva para $c\\text{-}ANCA$ (anti-proteinasa 3) y la biopsia renal confirma vasculitis pauciinmune de pequeños vasos.",
                consigna: "Predice los eventos celulares, inmunopatológicos y glomerulares en esta vasculitis asociada a ANCA:",
                parametros: [
                    { nombre: "Exposición superficial de $PR3$ en membrana de neutrófilos cebados", esperado: "up" },
                    { nombre: "Desgranulación intravascular de neutrófilos y liberación de ROS/NETs", esperado: "up" },
                    { nombre: "Necrosis fibrinoide de capilares, vénulas y arteriolas (pequeños vasos)", esperado: "up" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) por semilunas glomerulares", esperado: "down" },
                    { nombre: "Depósitos masivos de inmunoglobulinas y complemento en inmunofluorescencia", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Las citocinas ceban al neutrófilo exponiendo $PR3$ en su superficie → los $c\\text{-}ANCA$ se unen y activan prematuramente al neutrófilo sobre el endotelio → estallido oxidativo, proteasas y NETs producen necrosis fibrinoide de pequeños vasos y glomerulonefritis con semilunas (↓$VFG$), sin grandes depósitos de inmunocomplejos (pauciinmune).",
                    descarte: "Pauciinmune significa ausencia o escasez de depósitos de $IgG$/$C3$ en la pared vascular/glomerular, diferenciándola de Goodpasture (depósito lineal) o lupus/IgA (depósito granular).",
                    perla: "La tríada de vía aérea superior destructiva + nódulos pulmonares cavitados + glomerulonefritis rápidamente progresiva con $c\\text{-}ANCA$ ($PR3$) define la granulomatosis con poliangeítis."
                }
            },
            {
                vineta: "Mujer de 79 años acude a control con $PA$ de $166/72\\text{ mmHg}$ (hipertensión sistólica aislada del adulto mayor), sin soplo aórtico ni insuficiencia valvular, presentando calcificación de la media y pérdida de elastina en la aorta torácica.",
                consigna: "Predice las consecuencias biomecánicas de la rigidez de grandes arterias sobre la onda de pulso:",
                parametros: [
                    { nombre: "Distensibilidad (compliance) y efecto amortiguador ('Windkessel') aórtico", esperado: "down" },
                    { nombre: "Velocidad de propagación de la onda de pulso arterial", esperado: "up" },
                    { nombre: "Presión de pulso ($PA_{sistólica} - PA_{diastólica}$)", esperado: "up" },
                    { nombre: "Presión arterial sistólica máxima y poscarga del ventrículo izquierdo", esperado: "up" },
                    { nombre: "Presión arterial diastólica y perfusión coronaria diastólica", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En arterias jóvenes elásticas, la aorta absorbe energía sistólica y la devuelve en diástole (efecto Windkessel). Al degradarse la elastina y acumularse colágeno/calcio, cae la distensibilidad → la onda de pulso viaja más rápido y retorna reflejada aún en sístole, disparando la PA sistólica (↑presión de pulso y ↑poscarga VI) mientras cae la PA diastólica (comprometiendo la perfusión coronaria).",
                    descarte: "Una presión arterial diastólica baja ($72\\text{ mmHg}$) con sistólica de $166\\text{ mmHg}$ no significa que la hipertensión sea leve: una presión de pulso amplia ($94\\text{ mmHg}$) es marcador independiente de riesgo cardiovascular.",
                    perla: "En adultos mayores con hipertensión sistólica aislada se evita bajar excesivamente la PA diastólica ($<60\\text{ mmHg}$) por el riesgo de precipitar isquemia coronaria subendocárdica."
                }
            },
            {
                vineta: "Adolescente de 16 años consulta por cefaleas frecuentes y fatiga en las piernas al correr. Al examen presenta $PA$ de $162/94\\text{ mmHg}$ en brazos, $PA$ de $108/68\\text{ mmHg}$ en piernas, pulsos femorales débiles y retrasados, y muescas costales en la radiografía de tórax (coartación aórtica posductal).",
                consigna: "Predice el perfil hemodinámico proximal y distal a este estrechamiento congénito de la aorta:",
                parametros: [
                    { nombre: "Presión arterial en extremidades superiores y carótidas (proximal)", esperado: "up" },
                    { nombre: "Presión de perfusión en arterias renales y extremidades inferiores (distal)", esperado: "down" },
                    { nombre: "Actividad del eje renina-angiotensina-aldosterona (SRAA) por hipoperfusión renal", esperado: "up" },
                    { nombre: "Flujo colateral por arterias mamarias internas e intercostales", esperado: "up" },
                    { nombre: "Poscarga y riesgo de hipertrofia concéntrica del ventrículo izquierdo", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La estenosis aórtica distal a la subclavia izquierda genera hipertensión proximal (brazos/cabeza y sobrecarga de poscarga del VI) e hipoperfusión distal (pulsos femorales débiles y baja perfusión renal que activa el SRAA, agravando aún más la HTA sistémica). Para sortear el obstáculo se dilatan las arterias intercostales erosionando el borde inferior de las costillas (signo de Roesler).",
                    descarte: "La hipertensión en la coartación no es solo mecánica proximal al obstáculo: la activación del eje SRAA secundaria a hipoperfusión renal contribuye decisivamente a sostener la HTA.",
                    perla: "Encontrar hipertensión arterial en un adolescente o adulto joven obliga siempre a palpar simultáneamente pulsos radiales y femorales y medir la PA en extremidades inferiores."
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
            },
            {
                vineta: "Hombre de 59 años ingresa por dolor torácico opresivo en reposo de 15 minutos con infradesnivel transitorio del segmento ST. La angiografía evidencia ruptura de placa con trombo suboclusivo (no ocluye el $100\\%$), y las troponinas seriadas de alta sensibilidad se mantienen normales (angina inestable).",
                consigna: "Predice el perfil vascular, eléctrico y de biomarcadores en la angina inestable:",
                parametros: [
                    { nombre: "Agregación plaquetaria y trombosis parcial sobre la placa rota", esperado: "up" },
                    { nombre: "Flujo sanguíneo coronario efectivo hacia el subendocardio", esperado: "down" },
                    { nombre: "Riesgo a corto plazo de progresión a oclusión total e infarto", esperado: "up" },
                    { nombre: "Niveles séricos de troponina I y T (ausencia de necrosis irreversible)", esperado: "same" },
                    { nombre: "Integridad de la membrana plasmática (sarcolema) de los cardiomiocitos", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La angina inestable comparte el mecanismo del síndrome coronario agudo (ruptura de placa y trombo suboclusivo rico en plaquetas → isquemia subendocárdica en reposo con infradesnivel ST), pero al no haber necrosis celular irreversible el sarcolema no se rompe y las troponinas permanecen dentro del rango basal.",
                    descarte: "Si el mismo trombo suboclusivo se prolonga lo suficiente para necrosar el subendocardio, el sarcolema se rompe y suben las troponinas (pasando de angina inestable a IAMSEST).",
                    perla: "Diferencia práctica en síndromes coronarios agudos: troponinas normales = angina inestable; troponinas altas + infradesnivel ST = IAMSEST (subendocárdico); troponinas altas + supradesnivel ST = IAMCEST (transmural)."
                }
            },
            {
                vineta: "Mujer de 47 años, fumadora, despierta a las 4:00 AM con dolor torácico opresivo intenso y elevación transitoria del segmento ST que desaparece en 5 minutos tras nitroglicerina sublingual. Su coronariografía no muestra estenosis ateroscleróticas fijas significativas (angina vasoespástica de Prinzmetal).",
                consigna: "Predice las alteraciones vasomotoras y del flujo coronario durante el episodio agudo:",
                parametros: [
                    { nombre: "Tono vasoconstrictor del músculo liso en la arteria coronaria epicárdica", esperado: "up" },
                    { nombre: "Calibre luminal coronario y flujo sanguíneo transmural durante la crisis", esperado: "down" },
                    { nombre: "Disponibilidad local de óxido nítrico ($NO$) endotelial vasodilatador", esperado: "down" },
                    { nombre: "Grado de obstrucción por placa aterosclerótica fibrosa fija basal", esperado: "same" },
                    { nombre: "Alivio del espasmo al administrar calcioantagonistas o nitratos", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La angina de Prinzmetal se debe a hiperreactividad y vasoespasmo focal de una arteria coronaria epicárdica (frecuentemente nocturno/en reposo, asociado a tabaquismo y disfunción endotelial con ↓$NO$) → cierre transitorio del vaso → isquemia transmural (supradesnivel ST reversible) sin requerir estenosis fija severa, respondiendo rápido a nitratos y bloqueadores de canales de $Ca^{2+}$.",
                    descarte: "Los betabloqueadores no selectivos pueden empeorar el vasoespasmo coronario al bloquear la vasodilatación $\\beta_2$ y dejar sin oposición los receptores vasoconstrictores $\\alpha_1$.",
                    perla: "Mientras la angina estable aparece al aumentar la demanda ($MVO_2$ en ejercicio), la angina de Prinzmetal ocurre por caída brusca de la oferta en reposo."
                }
            },
            {
                vineta: "Un paciente con cardiopatía isquémica crónica estable (estenosis fija del $75\\%$ en arteria coronaria izquierda) inicia tratamiento regular con un betabloqueador cardioselectivo $\\beta_1$ (bisoprolol), logrando mayor tolerancia al ejercicio sin dolor.",
                consigna: "Predice cómo modifica el bloqueo $\\beta_1$ el balance oferta/demanda de oxígeno miocárdico:",
                parametros: [
                    { nombre: "Frecuencia cardíaca en reposo y durante el esfuerzo físico", esperado: "down" },
                    { nombre: "Contractilidad miocárdica y consumo miocárdico de oxígeno ($MVO_2$)", esperado: "down" },
                    { nombre: "Duración del tiempo diastólico por minuto (ventana de perfusión coronaria)", esperado: "up" },
                    { nombre: "Perfusión efectiva del subendocardio durante el ejercicio", esperado: "up" },
                    { nombre: "Grado anatómico de estenosis fija ($75\\%$) de la placa aterosclerótica", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El betabloqueador $\\beta_1$ no disuelve la placa aterosclerótica fija ($75\\%$ sigue igual), pero optimiza ambos lados de la ecuación isquémica: baja la demanda ($\\downarrow FC$, $\\downarrow$contractilidad, $\\downarrow PA$) y aumenta la oferta al prolongar la diástole, fase en que se perfunde el ventrículo izquierdo.",
                    descarte: "Al reducir la frecuencia cardíaca se acorta muy poco la sístole y se alarga desproporcionadamente la diástole, mejorando el tiempo de llenado coronario subendocárdico.",
                    perla: "Los tres determinantes principales del consumo miocárdico de oxígeno ($MVO_2$) son frecuencia cardíaca, contractilidad y tensión parietal sistólica (Ley de Laplace)."
                }
            },
            {
                vineta: "Durante un episodio de angina de pecho en reposo, un paciente recibe nitroglicerina sublingual (donador exógeno de óxido nítrico) con alivio rápido del dolor en 3 minutos.",
                consigna: "Predice los efectos hemodinámicos y coronarios responsables del alivio isquémico:",
                parametros: [
                    { nombre: "Concentración de $GMPc$ en músculo liso venoso y coronario epicárdico", esperado: "up" },
                    { nombre: "Retorno venoso, volumen y presión telediastólica del VI ($PTDVI$ / precarga)", esperado: "down" },
                    { nombre: "Tensión parietal ventricular ($T = P \\cdot r / 2h$) y demanda de $O_2$", esperado: "down" },
                    { nombre: "Gradiente de perfusión subendocárdica ($PA_{diastólica} - PTDVI$)", esperado: "up" },
                    { nombre: "Inotropismo directo intrínseco del cardiomiocito (sin acción $\\beta_1$ directa)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Los nitratos liberan $NO$ → activan guanilato ciclasa (↑$GMPc$) produciendo predominantemente venodilatación sistémica → baja el retorno venoso, el radio ventricular y la $PTDVI$ → disminuye la tensión parietal (↓$MVO_2$) y aumenta el gradiente de perfusión subendocárdico ($PA_d - PTDVI$), además de dilatar arterias coronarias epicárdicas y colaterales.",
                    descarte: "El mecanismo antianginoso principal de la nitroglicerina es reducir la precarga y tensión parietal (venodilatación), no aumentar la contractilidad cardíaca.",
                    perla: "Está estrictamente contraindicado combinar nitratos con inhibidores de la fosfodiesterasa-5 (sildenafil) porque bloquean la degradación del $GMPc$, desencadenando hipotensión severa refractaria."
                }
            },
            {
                vineta: "Hombre de 57 años con infarto anterior agudo recibe angioplastia primaria exitosa a los 80 minutos del inicio del dolor, reabriendo el flujo epicárdico por completo. Sin embargo, durante las primeras 48 horas el segmento reperfundido permanece hipocinético antes de recuperar su fuerza contráctil (miocardio aturdido).",
                consigna: "Predice los eventos bioquímicos y funcionales tras la reperfusión coronaria temprana:",
                parametros: [
                    { nombre: "Masa final de miocardio subepicárdico salvado frente a no reperfundir", esperado: "up" },
                    { nombre: "Descarga aguda de especies reactivas de oxígeno (ROS) en la reperfusión", esperado: "up" },
                    { nombre: "Sobrecarga transitoria de $Ca^{2+}$ y menor sensibilidad de miofilamentos", esperado: "up" },
                    { nombre: "Contractilidad regional durante las primeras horas (miocardio aturdido)", esperado: "down" },
                    { nombre: "Viabilidad celular del miocardio aturdido para recuperarse en días", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La reperfusión precoz detiene el frente de onda necrótico y salva gran parte de la pared miocárdica, pero el reingreso súbito de $O_2$ genera ROS y sobrecarga transitoria de $Ca^{2+}$ que reducen la sensibilidad contráctil de las miofibrillas → disfunción contráctil reversible pese a flujo normal ('miocardio aturdido'), manteniéndose viables las células para recuperarse en días.",
                    descarte: "No confundir miocardio aturdido (isquemia aguda breve ya reperfundida, con flujo normal y recuperación en días) con miocardio hibernante (isquemia crónica persistente que baja su contractilidad para sobrevivir y solo mejora tras revascularizar).",
                    perla: "Durante la reperfusión aguda también pueden aparecer arritmias ventriculares ('arritmias de reperfusión') por heterogeneidad eléctrica y sobrecarga intracelular de $Ca^{2+}$."
                }
            },
            {
                vineta: "Hombre de 74 años con estenosis valvular aórtica calcificada severa (área valvular $0.7\\text{ cm}^2$) consulta por angina de pecho típica al caminar rápido. Su coronariografía resulta completamente normal sin ninguna placa aterosclerótica epicárdica.",
                consigna: "Predice las variables que producen isquemia subendocárdica en la estenosis aórtica con coronarias sanas:",
                parametros: [
                    { nombre: "Presión sistólica intraventricular izquierda y masa miocárdica (hipertrofia)", esperado: "up" },
                    { nombre: "Consumo miocárdico total de oxígeno ($MVO_2$)", esperado: "up" },
                    { nombre: "Presión telediastólica del ventrículo izquierdo ($PTDVI$ por rigidez)", esperado: "up" },
                    { nombre: "Gradiente de perfusión subendocárdica ($PA_{diastólica} - PTDVI$)", esperado: "down" },
                    { nombre: "Estenosis aterosclerótica anatómica de arterias coronarias epicárdicas", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En la estenosis aórtica severa, el VI desarrolla hipertrofia concéntrica masiva (↑$MVO_2$ y menor densidad capilar relativa) y rigidez diastólica (↑$PTDVI$). Además, la eyección prolongada y la alta compresión intramiocárdica reducen el gradiente de perfusión subendocárdico ($PA_d - PTDVI$) generando angina típica incluso con coronarias epicárdicas sanas.",
                    descarte: "Tener angina típica no implica obligatoriamente aterosclerosis coronaria: cualquier patología que dispare $MVO_2$ y $PTDVI$ o desplome la $PA$ diastólica causa isquemia subendocárdica.",
                    perla: "La tríada clásica de mal pronóstico en estenosis aórtica severa es angina, síncope de esfuerzo y disnea (insuficiencia cardíaca)."
                }
            },
            {
                vineta: "Hombre de 52 años con válvula aórtica bicúspide desarrolla insuficiencia valvular aórtica crónica severa (regurgitación masiva hacia el VI en diástole), presentando $PA$ de $154/48\\text{ mmHg}$, pulso saltón y episodios recientes de angina nocturna.",
                consigna: "Predice las alteraciones hemodinámicas y de perfusión coronaria en la insuficiencia aórtica severa:",
                parametros: [
                    { nombre: "Volumen telediastólico del ventrículo izquierdo (sobrecarga de volumen)", esperado: "up" },
                    { nombre: "Presión arterial diastólica aórtica (por escape retrógrado al VI)", esperado: "down" },
                    { nombre: "Presión de pulso arterial ($PA_{sistólica} - PA_{diastólica}$)", esperado: "up" },
                    { nombre: "Presión de perfusión coronaria diastólica ($PA_{diastólica} - PTDVI$)", esperado: "down" },
                    { nombre: "Riesgo de isquemia subendocárdica nocturna (al bajar más la $PA_d$)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Durante la diástole, la sangre refluye desde la aorta al VI → se desploma la PA diastólica aórtica ($48\\text{ mmHg}$) mientras sube la $PTDVI$ por sobrecarga de volumen → la presión de pulso se ensancha drásticamente (pulso en martillo de agua) y el gradiente de perfusión coronaria ($PA_d - PTDVI$) cae a niveles críticos, gatillando angina incluso con coronarias sin placas.",
                    descarte: "Al contrario de la estenosis aórtica (pulso pequeño y tardío con hipertrofia concéntrica), la insuficiencia aórtica cursa con presión de pulso muy amplia e hipertrofia excéntrica.",
                    perla: "Durante el sueño la frecuencia cardíaca baja y la diástole se alarga, permitiendo mayor volumen regurgitante y caída adicional de la PA diastólica (explicando la angina nocturna)."
                }
            },
            {
                vineta: "Cuatro días después de un infarto agudo de pared inferior (arteria coronaria derecha), un paciente desarrolla súbitamente edema pulmonar fulminante, shock ($PA\\text{ }76/48\\text{ mmHg}$) y un soplo holosistólico nuevo por rotura necrótica del músculo papilar posteromedial (insuficiencia mitral aguda masiva).",
                consigna: "Predice las repercusiones hemodinámicas inmediatas de esta complicación mecánica post-infarto:",
                parametros: [
                    { nombre: "Fracción regurgitante desde el VI hacia la aurícula izquierda en sístole", esperado: "up" },
                    { nombre: "Presión auricular izquierda (onda v gigante) y presión capilar pulmonar", esperado: "up" },
                    { nombre: "Volumen sistólico anterógrado efectivo hacia la aorta y PA sistémica", esperado: "down" },
                    { nombre: "Tamaño y distensibilidad previa de la aurícula izquierda en esta fase aguda", esperado: "same" },
                    { nombre: "Riesgo de edema pulmonar hidrostático agudo e hipoxemia severa", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El músculo papilar posteromedial tiene irrigación única (arteria descendente posterior) y se necrosa con mayor facilidad. Su rotura envía gran parte del volumen sistólico hacia atrás a una aurícula izquierda de tamaño normal y poco distensible → pico súbito de presión auricular izquierda y $PCP$ → edema pulmonar fulminante + desplome del gasto anterógrado (shock cardiogénico).",
                    descarte: "A diferencia de la insuficiencia mitral crónica (donde la aurícula izquierda tuvo años para dilatarse y amortiguar la presión), en la rotura aguda la aurícula no está dilatada y la presión pulmonar se dispara de inmediato.",
                    perla: "Las tres complicaciones mecánicas letales de la primera semana post-IAM (por ablandamiento macrofágico del tejido necrótico) son: rotura de pared libre (taponamiento), rotura septal (shunt I-D) y rotura de músculo papilar (IM aguda)."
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
                vineta: "Paciente de 64 años con EPOC severo e hipoxemia crónica desarrolla hipertensión pulmonar grave e insuficiencia cardíaca derecha aislada (cor pulmonale), mientras la contractilidad intrínseca del ventrículo izquierdo está preservada.",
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
            },
            {
                vineta: "Mujer de 72 años con hipertensión de 18 años y diabetes consulta por disnea de esfuerzo y ortopnea. El ecocardiograma muestra hipertrofia concéntrica marcada, cavidad ventricular izquierda pequeña, aurícula izquierda dilatada, cuarto ruido ($S_4$) y $FEVI$ de $62\\%$ (IC con fracción de eyección preservada).",
                consigna: "Predice los parámetros mecánicos y de llenado ventricular en esta insuficiencia cardíaca diastólica:",
                parametros: [
                    { nombre: "Grosor parietal del VI (adición de sarcómeros en paralelo) y fibrosis", esperado: "up" },
                    { nombre: "Distensibilidad diastólica (compliance) del ventrículo izquierdo", esperado: "down" },
                    { nombre: "Presión telediastólica del VI ($PTDVI$) y presión capilar pulmonar ($PCP$)", esperado: "up" },
                    { nombre: "Fracción de eyección del ventrículo izquierdo ($FEVI$)", esperado: "same" },
                    { nombre: "Dependencia de la contracción auricular ($S_4$) para completar el llenado", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La sobrecarga crónica de presión engruesa la pared (sarcómeros en paralelo) y deposita colágeno intersticial → ventrículo rígido (↓distensibilidad) que exige presiones muy elevadas para llenarse (↑$PTDVI$, ↑$PCP$ y dilatación auricular), aunque el porcentaje eyectado ($FEVI$) permanezca preservado.",
                    descarte: "Una $FEVI$ normal ($\\ge 50\\%$) no descarta insuficiencia cardíaca ni congestión pulmonar; además, perder la patada auricular (ej. al caer en fibrilación auricular) descompensa bruscamente a estos pacientes.",
                    perla: "El cuarto ruido ($S_4$) es telediastólico y traduce la contracción auricular vigorosa contra un ventrículo rígido e hipertrofiado (desaparece en fibrilación auricular)."
                }
            },
            {
                vineta: "Hombre de 56 años con prolapso valvular mitral desarrolla insuficiencia mitral crónica severa de 6 años de evolución (sobrecarga crónica de volumen sobre el ventrículo izquierdo), presentando dilatación progresiva de la cámara ventricular.",
                consigna: "Predice las adaptaciones estructurales y hemodinámicas del remodelado excéntrico crónico:",
                parametros: [
                    { nombre: "Volumen telediastólico del VI (precarga por volumen regurgitante)", esperado: "up" },
                    { nombre: "Adición de sarcómeros en serie y longitud de cardiomiocitos", esperado: "up" },
                    { nombre: "Diámetro y volumen interno de la cavidad ventricular izquierda", esperado: "up" },
                    { nombre: "Relación grosor parietal / radio interno ($h/r$) en fase dilatada tardía", esperado: "down" },
                    { nombre: "Fracción de eyección anterógrada real hacia la aorta al progresar la falla", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La sobrecarga crónica de volumen impone alto estrés diastólico → los cardiomiocitos añaden sarcómeros en serie elongándose y dilatando la cámara (hipertrofia excéntrica) para acomodar mayor volumen a baja presión. En etapas tardías la dilatación reduce la razón $h/r$, disparando la tensión parietal y haciendo claudicar el gasto anterógrado.",
                    descarte: "En la insuficiencia mitral severa, una $FEVI$ ecocardiográfica 'normal' ($55\\%$) puede enmascarar disfunción sistólica real porque parte de la sangre se eyecta fácilmente hacia la aurícula izquierda de baja presión.",
                    perla: "Regla clásica de remodelado: sobrecarga de presión → sarcómeros en paralelo → hipertrofia concéntrica; sobrecarga de volumen → sarcómeros en serie → hipertrofia excéntrica."
                }
            },
            {
                vineta: "Mujer de 68 años con insuficiencia cardíaca izquierda ingresa en edema pulmonar agudo cardiogénico ($SatO_2\\text{ }83\\%$, crepitaciones difusas). Se inicia ventilación no invasiva con presión positiva continua (CPAP) más furosemida endovenosa.",
                consigna: "Predice los efectos cardiopulmonares combinados de la presión positiva (CPAP) y la furosemida:",
                parametros: [
                    { nombre: "Retorno venoso sistémico y precarga excesiva del ventrículo izquierdo", esperado: "down" },
                    { nombre: "Presión transmural sistólica y poscarga del ventrículo izquierdo", esperado: "down" },
                    { nombre: "Presión hidrostática capilar pulmonar ($P_c$) y trasudación alveolar", esperado: "down" },
                    { nombre: "Reclutamiento de alvéolos inundados y presión arterial de $O_2$ ($PaO_2$)", esperado: "up" },
                    { nombre: "Fracción de cortocircuito (shunt) intrapulmonar ($V/Q = 0$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La furosemida ejerce venodilatación precoz y natriuresis (↓precarga), mientras la presión positiva intratorácica (CPAP) actúa doblemente: en el pulmón recluta alvéolos colapsados (↓shunt, ↑$PaO_2$) y en el corazón frena el exceso de retorno venoso (↓precarga) y reduce la presión transmural del VI (↓poscarga, facilitando el vaciamiento).",
                    descarte: "Al contrario de lo que a veces se intuye, aumentar la presión intratorácica positiva reduce —no aumenta— la poscarga del ventrículo izquierdo al ayudar a comprimir la pared desde afuera.",
                    perla: "La mejoría clínica en los primeros 15 minutos con furosemida EV ocurre incluso antes de orinar gracias a su efecto venodilatador directo mediado por prostaglandinas."
                }
            },
            {
                vineta: "Hombre de 65 años tras un infarto agudo anterior extenso evoluciona con PA de $78/52\\text{ mmHg}$, extremidades frías y moteadas, oliguria, confusión, crepitaciones pulmonares bilaterales y catéter pulmonar con $PCP = 28\\text{ mmHg}$ e índice cardíaco de $1.6\\text{ L/min/m}^2$ (shock cardiogénico).",
                consigna: "Predice el perfil hemodinámico invasivo y de oxigenación tisular en el shock cardiogénico:",
                parametros: [
                    { nombre: "Gasto cardíaco anterógrado y presión de perfusión tisular", esperado: "down" },
                    { nombre: "Resistencia vascular sistémica ($RVP$) por vasoconstricción simpática", esperado: "up" },
                    { nombre: "Presión capilar pulmonar en cuña ($PCP$) y congestión alveolar", esperado: "up" },
                    { nombre: "Extracción periférica de oxígeno y niveles plasmáticos de lactato", esperado: "up" },
                    { nombre: "Saturación venosa mixta de oxígeno ($SvO_2$ en arteria pulmonar)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La falla masiva de bomba desploma el gasto cardíaco → activación simpática extrema eleva la $RVP$ (piel fría, ↑poscarga que agrava la falla) y sube la $PCP$ (edema pulmonar). Al circular la sangre muy lento por los tejidos, estos extraen un porcentaje altísimo de $O_2$, desplomando la $SvO_2$ ($<60\\%$) mientras el metabolismo anaeróbico eleva el lactato.",
                    descarte: "En el shock séptico distributivo temprano la $RVP$ está baja y la $SvO_2$ suele estar normal o alta; en el shock cardiogénico la $RVP$ está muy alta, la $PCP$ alta y la $SvO_2$ muy baja.",
                    perla: "El perfil clínico de shock cardiogénico corresponde al cuadrante 'frío y húmedo' (hipoperfusión periférica + congestión pulmonar)."
                }
            },
            {
                vineta: "Mujer de 42 años con enfermedad de Graves severa no tratada (hipertiroidismo marcado) ingresa con disnea, edemas, PA de $148/64\\text{ mmHg}$, taquicardia sinusal de $132\\text{ lpm}$, piel caliente y gasto cardíaco medido de $9.5\\text{ L/min}$ (insuficiencia cardíaca de alto gasto).",
                consigna: "Predice el perfil hemodinámico y neurohumoral propio de la insuficiencia cardíaca de alto gasto:",
                parametros: [
                    { nombre: "Resistencia vascular sistémica ($RVP$) por vasodilatación metabólica", esperado: "down" },
                    { nombre: "Frecuencia cardíaca, contractilidad ($SERCA2a$/$\\beta_1$) y gasto cardíaco", esperado: "up" },
                    { nombre: "Actividad del eje SRAA (percibiendo bajo llenado arterial efectivo)", esperado: "up" },
                    { nombre: "Retención renal de $Na^+$ y agua (expansión del volumen plasmático)", esperado: "up" },
                    { nombre: "Presiones de llenado telediastólicas y congestión pulmonar/periférica", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En la IC de alto gasto (tirotoxicosis, anemia severa, fístula arteriovenosa grande, déficit de tiamina/beriberi), el evento primario es una caída marcada de la $RVP$ → el árbol arterial se vacía rápido activando el SRAA y reteniendo sal y agua → sobrecarga masiva de volumen sobre un corazón hiperdinámico que finalmente eleva sus presiones de llenado y claudica.",
                    descarte: "Tener un gasto cardíaco numéricamente alto ($9.5\\text{ L/min}$) no impide la insuficiencia cardíaca: el corazón falla en sostener las demandas periféricas sin elevar patológicamente las presiones venosas.",
                    perla: "A diferencia de la IC clásica de bajo gasto, la IC de alto gasto mejora dramáticamente al corregir la causa que desploma la $RVP$ (ej. antitiroideos/propranolol, corregir anemia o cerrar la fístula)."
                }
            },
            {
                vineta: "Un paciente estable con insuficiencia cardíaca y $FEVI$ de $32\\%$ inicia terapia modificadora de enfermedad con sacubitrilo/valsartán (ARNI: inhibidor de neprilisina + ARA-II), bisoprolol (betabloqueador) y espironolactona (antagonista mineralocorticoide).",
                consigna: "Predice los efectos fisiopatológicos crónicos de esta combinación sobre el remodelado miocárdico:",
                parametros: [
                    { nombre: "Concentración y vida media de péptidos natriuréticos endógenos ($BNP/ANP$)", esperado: "up" },
                    { nombre: "Señalización vasoconstrictora y trófica de Angiotensina II ($AT_1$)", esperado: "down" },
                    { nombre: "Fibrosis intersticial miocárdica inducida por aldosterona", esperado: "down" },
                    { nombre: "Estrés parietal ventricular, consumo de $O_2$ y remodelado adverso", esperado: "down" },
                    { nombre: "Riesgo de muerte súbita arrítmica y hospitalizaciones por descompensación", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El sacubitrilo inhibe la neprilisina impidiendo la degradación de $BNP/ANP$ endógenos (↑vasodilatación vía $GMPc$ y natriuresis), mientras valsartán bloquea $AT_1$, espironolactona frena la fibrosis miocárdica por aldosterona y bisoprolol protege frente a toxicidad catecolaminérgica y arritmias → revierte parcialmente el remodelado y prolonga la sobrevida.",
                    descarte: "Al evaluar la evolución de un paciente que toma sacubitrilo/valsartán se mide $NT\\text{-}proBNP$ y no $BNP$ activo, porque el fármaco eleva directamente el $BNP$ al impedir su degradación enzimática.",
                    perla: "Los fármacos que reducen mortalidad en ICFEr actúan apagando los ejes neurohumorales maladaptativos (SNS, SRAA) y potenciando los ejes contrarreguladores (péptidos natriuréticos) más iSGLT2."
                }
            },
            {
                vineta: "Hombre de 48 años con pericarditis neoplásica acumula rápidamente $350\\text{ mL}$ de líquido hemorrágico en el saco pericárdico rígido. Ingresa hipotenso ($PA\\text{ }80/54\\text{ mmHg}$), con yugulares muy ingurgitadas, ruidos cardíacos apagados y pulso paradójico de $22\\text{ mmHg}$ (taponamiento cardíaco).",
                consigna: "Predice el perfil hemodinámico del taponamiento cardíaco agudo (shock obstructivo):",
                parametros: [
                    { nombre: "Presión intrapericárdica igualando las presiones diastólicas de las 4 cámaras", esperado: "up" },
                    { nombre: "Llenado diastólico efectivo (precarga) de ambos ventrículos", esperado: "down" },
                    { nombre: "Presión venosa central ($PVC$) e ingurgitación yugular", esperado: "up" },
                    { nombre: "Volumen sistólico y presión arterial sistólica (especialmente en inspiración)", esperado: "down" },
                    { nombre: "Contractilidad intrínseca basal del miocardio ventricular sano", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La acumulación rápida de líquido en un pericardio inextensible eleva la presión intrapericárdica comprimiendo las cámaras en diástole → colapso del llenado ventricular (↓precarga, ↓gasto cardíaco, ↑$PVC$) pese a tener un miocardio intrínsecamente sano. En inspiración el mayor llenado derecho empuja el tabique hacia el VI cayendo la PA sistólica $>10\\text{ mmHg}$ (pulso paradójico).",
                    descarte: "En el taponamiento no hay falla primaria de la contractilidad miocárdica sino restricción mecánica extrínseca del llenado diastólico; el manejo definitivo es la pericardiocentesis descompresiva.",
                    perla: "La tríada de Beck del taponamiento cardíaco agudo es hipotensión arterial + ingurgitación yugular (↑$PVC$) + ruidos cardíacos apagados."
                }
            },
            {
                vineta: "Hombre de 70 años con insuficiencia cardíaca biventricular descompensada ($FEVI\\text{ }26\\%$) ingresa con PA de $88/56\\text{ mmHg}$, $PVC$ de $19\\text{ cmH}_2\\text{O}$, creatinina en ascenso de $1.1$ a $2.8\\text{ mg/dL}$ y $Na^+$ sérico de $126\\text{ mEq/L}$ (síndrome cardiorrenal tipo 1).",
                consigna: "Predice la interacción hemodinámica y neurohumoral entre corazón y riñón en esta descompensación:",
                parametros: [
                    { nombre: "Presión venosa renal transmitida desde la $PVC$ elevada", esperado: "up" },
                    { nombre: "Gradiente neto de perfusión transrenal ($PAM - PVC$)", esperado: "down" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$)", esperado: "down" },
                    { nombre: "Fracción excretada de sodio ($FE_{Na}$) por activación del eje SRAA", esperado: "down" },
                    { nombre: "Secreción barorreceptora no osmótica de ADH (hiponatremia dilucional)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El flujo renal depende del gradiente $PAM - PVC$: en la IC descompensada convergen bajo gasto anterógrado (↓$PAM$) y congestión venosa retrógrada (↑$PVC$), hundiendo la $VFG$. El bajo volumen arterial efectivo dispara SRAA (ávida reabsorción de sodio, $FE_{Na} < 1\\%$) y ADH no osmótica (retención de agua libre sobre sodio → hiponatremia dilucional).",
                    descarte: "La congestión venosa renal (↑$PVC$) es un determinante tan crítico del deterioro renal como el bajo gasto cardíaco; por eso descongestión cuidadosa con diuréticos suele mejorar —no empeorar— el gradiente renal.",
                    perla: "La hiponatremia en insuficiencia cardíaca descompensada refleja activación máxima de ADH y SRAA y constituye un fuerte predictor independiente de mortalidad."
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
            },
            {
                vineta: "Hombre de 68 años tras hipotensión intraoperatoria prolongada evoluciona al segundo día con oliguria, creatinina de $4.0\\text{ mg/dL}$, cilindros granulosos pardos en el sedimento y nula recuperación inmediata tras reposición de volumen (necrosis tubular aguda isquémica).",
                consigna: "Predice el perfil tubular y los índices urinarios en la necrosis tubular aguda (IRA intrínseca):",
                parametros: [
                    { nombre: "Capacidad tubular proximal/asa para reabsorber sodio ($Na^+$)", esperado: "down" },
                    { nombre: "Fracción excretada de sodio ($FE_{Na} > 2\\%$) y sodio urinario ($>40\\text{ mEq/L}$)", esperado: "up" },
                    { nombre: "Osmolaridad urinaria (pérdida de concentración: isostenuria $\\approx 300$)", esperado: "down" },
                    { nombre: "Presión intratubular proximal por cilindros obstructivos y retrodifusión", esperado: "up" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) tras normalizar la $PA$", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La isquemia medular externa destruye células del túbulo proximal y rama ascendente gruesa → se pierde la capacidad de reabsorber $Na^+$ (↑$FE_{Na} > 2\\%$) y de concentrar la orina (↓osmolaridad $\\approx 300\\text{ mOsm/kg}$). La descamación forma cilindros granulosos obstructivos con retrodifusión ('backleak') y activación del feedback tubuloglomerular, manteniendo caída la $VFG$ incluso tras corregir la PA.",
                    descarte: "A diferencia de la IRA prerrenal (túbulos sanos: $FE_{Na} < 1\\%$, $Osm_u > 500\\text{ mOsm/kg}$, $BUN/Cr > 20$), en la NTA el epitelio dañado deja escapar sodio y produce orina isostenúrica.",
                    perla: "Los cilindros granulosos pardos ('en barro') en el sedimento urinario son el hallazgo microscópico característico de la necrosis tubular aguda."
                }
            },
            {
                vineta: "Mujer de 61 años con insuficiencia cardíaca leve toma dosis altas de ibuprofeno (AINE) durante 10 días por artrosis. Consulta por oliguria y alza de creatinina de $1.0$ a $2.5\\text{ mg/dL}$, con sedimento urinario limpio y túbulos inicialmente sanos.",
                consigna: "Predice los cambios hemodinámicos glomerulares y urinarios inducidos por el bloqueo de prostaglandinas renales:",
                parametros: [
                    { nombre: "Síntesis renal de prostaglandinas vasodilatadoras ($PGE_2$ y $PGI_2$)", esperado: "down" },
                    { nombre: "Resistencia vascular de la arteriola aferente glomerular", esperado: "up" },
                    { nombre: "Flujo plasmático renal y velocidad de filtración glomerular ($VFG$)", esperado: "down" },
                    { nombre: "Fracción excretada de sodio ($FE_{Na}$) y sodio urinario", esperado: "down" },
                    { nombre: "Integridad estructural inicial del epitelio tubular proximal", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En estados de menor volumen efectivo (IC, cirrosis, hipovolemia), las prostaglandinas ($PGE_2/PGI_2$) mantienen dilatada la arteriola aferente para sostener la $VFG$. Los AINEs inhiben la COX → vasoconstricción aferente → caída aguda de flujo y $VFG$ (IRA prerrenal hemodinámica) con túbulos aún intactos que reabsorben ávidamente sodio ($FE_{Na} < 1\\%$).",
                    descarte: "Los AINEs actúan hemodinámicamente sobre la arteriola aferente (puerta de entrada); quienes relajan la arteriola eferente (puerta de salida) son los IECA y ARA-II.",
                    perla: "Combinar AINE + IECA/ARA-II + diurético ('triple whammy') cierra la arteriola aferente, abre la eferente y reduce la volemia simultáneamente, disparando el riesgo de IRA grave."
                }
            },
            {
                vineta: "Mujer de 54 años con diabetes mellitus tipo 2 y nefropatía incipiente (hiperfiltración e hipertensión intraglomerular con albuminuria de $780\\text{ mg/día}$) inicia terapia combinada nefroprotectora con un ARA-II (losartán) y un inhibidor de SGLT2 (empagliflozina).",
                consigna: "Predice el efecto hemodinámico glomerular inicial y la evolución a largo plazo bajo esta doble terapia:",
                parametros: [
                    { nombre: "Entrega de $NaCl$ a la mácula densa (al bloquear reabsorción proximal SGLT2)", esperado: "up" },
                    { nombre: "Tono vasoconstrictor de la arteriola aferente (feedback tubuloglomerular)", esperado: "up" },
                    { nombre: "Tono vasoconstrictor de la arteriola eferente (bloqueo $AT_1$ por ARA-II)", esperado: "down" },
                    { nombre: "Presión hidrostática intraglomerular y excreción urinaria de albúmina", esperado: "down" },
                    { nombre: "Velocidad de progresión hacia esclerosis glomerular y diálisis a largo plazo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En diabetes el exceso de glucosa filtrada sobreactiva SGLT2 ($\\text{glucosa} + Na^+$), dejando llegar poco $NaCl$ a la mácula densa y dilatando patológicamente la arteriola aferente (barotrauma). El iSGLT2 restaura el $NaCl$ en la mácula densa (contrae la aferente) y el ARA-II dilata la eferente → cae la presión intraglomerular destructiva, baja la albuminuria y se preservan nefronas a largo plazo.",
                    descarte: "Una leve caída inicial y reversible de la $VFG$ ($<30\\%$) en las primeras semanas refleja el alivio de la hipertensión intraglomerular, no daño tubular agudo ni nefrotoxicidad.",
                    perla: "Bajar la presión intraglomerular reduce la proteinuria, lo que además disminuye la inflamación y fibrosis intersticial inducida por proteínas filtradas en el túbulo proximal."
                }
            },
            {
                vineta: "Paciente de 41 años con nefropatía membranosa presenta edema periorbitario matutino, orina espumosa, proteinuria de $6.4\\text{ g/24 h}$, albúmina sérica de $2.0\\text{ g/dL}$ y cuerpos ovales grasos en el sedimento (síndrome nefrótico puro).",
                consigna: "Predice las alteraciones glomerulares, plasmáticas y de coagulación propias del síndrome nefrótico:",
                parametros: [
                    { nombre: "Integridad de la barrera podocitaria de carga negativa y tamaño", esperado: "down" },
                    { nombre: "Presión oncótica plasmática ($\\pi_c$) y albúmina sérica", esperado: "down" },
                    { nombre: "Síntesis hepática compensatoria de lipoproteínas (LDL/VLDL) y fibrinógeno", esperado: "up" },
                    { nombre: "Concentración plasmática de antitrombina III e $IgG$ (pérdida urinaria)", esperado: "down" },
                    { nombre: "Presencia de cilindros hemáticos por rotura inflamatoria capilar", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El daño podocitario permite fuga masiva de proteínas ($>3.5\\text{ g/24 h}$) → hipoalbuminemia y caída de $\\pi_c$ (edema blando) + el hígado compensa sobreproduciendo lipoproteínas (hiperlipidemia) y factores procoagulantes mientras se pierden por orina antitrombina III (riesgo de trombosis de vena renal) e $IgG$ (infecciones), sin inflamación proliferativa ni cilindros hemáticos.",
                    descarte: "Los cilindros hemáticos y eritrocitos dismórficos traducen rotura inflamatoria de capilares glomerulares (síndrome nefrítico), no lesión podocitaria nefrótica pura.",
                    perla: "En la nefropatía membranosa, la aparición súbita de dolor lumbar agudo y hematuria macroscópica obliga a descartar trombosis de la vena renal."
                }
            },
            {
                vineta: "Niño de 8 años consulta dos semanas después de una faringitis estreptocócica por orina oscura color café, edema facial leve, PA de $144/94\\text{ mmHg}$ y sedimento con eritrocitos dismórficos y cilindros hemáticos (síndrome nefrítico agudo).",
                consigna: "Predice el perfil inmunológico, glomerular y hemodinámico en la glomerulonefritis postestreptocócica:",
                parametros: [
                    { nombre: "Concentración sérica de complemento $C3$ libre (consumido por inmunocomplejos)", esperado: "down" },
                    { nombre: "Proliferación endocapilar y paso de eritrocitos deformados al túbulo", esperado: "up" },
                    { nombre: "Superficie efectiva de filtración y velocidad de filtración glomerular ($VFG$)", esperado: "down" },
                    { nombre: "Retención primaria de $Na^+$ y agua, volemia y presión arterial", esperado: "up" },
                    { nombre: "Integridad de la mucosa vesical y vía urinaria baja (sangrado glomerular)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Los inmunocomplejos depositados en el glomérulo activan y consumen $C3$ sérico, reclutando neutrófilos y proliferación celular → rotura capilar glomerular (eritrocitos dismórficos/acantocitos moldeados como cilindros hemáticos con vía urinaria baja sana) y caída aguda de $VFG$ → retención primaria de sal y agua con expansión de volumen e HTA.",
                    descarte: "El sangrado originado en vejiga, próstata o uréteres produce eritrocitos isomórficos sin cilindros hemáticos ni caída del complemento $C3$.",
                    perla: "Al expandirse la volemia por retención primaria de sodio en el síndrome nefrítico agudo, la actividad de renina plasmática suele encontrarse paradójicamente baja o suprimida."
                }
            },
            {
                vineta: "Hombre de 73 años con hiperplasia prostática benigna severa presenta retención urinaria aguda completa de 24 horas (globo vesical palpable y dilatación pielocalicial bilateral en la ecografía) con alza aguda de creatinina (IRA posrenal).",
                consigna: "Predice las fuerzas de Starling glomerulares y los cambios anatómicos en esta obstrucción bilateral aguda:",
                parametros: [
                    { nombre: "Presión hidrostática intratubular y en el espacio de Bowman ($P_{BS}$)", esperado: "up" },
                    { nombre: "Presión neta de filtración glomerular ($P_{CG} - P_{BS} - \\pi_{CG}$)", esperado: "down" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) y flujo urinario efectivo", esperado: "down" },
                    { nombre: "Dilatación de pelvis y cálices renales (hidronefrosis bilateral)", esperado: "up" },
                    { nombre: "Integridad estructural primaria de la membrana basal glomerular al inicio", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La obstrucción al vaciamiento vesical transmite presión retrógradamente por ambos uréteres (hidronefrosis bilateral) hasta elevar la presión hidrostática en el espacio de Bowman ($P_{BS}$), oponiéndose directamente a la filtración glomerular (↓$VFG$) aunque la barrera glomerular esté inicialmente sana.",
                    descarte: "Una obstrucción ureteral unilateral en un paciente con el riñón contralateral sano rara vez produce anuria o gran alza de creatinina: la IRA posrenal exige obstrucción debajo de la vejiga o compromiso bilateral (o riñón único).",
                    perla: "Tras descomprimir una obstrucción severa con sonda vesical puede aparecer 'diuresis posobstructiva' intensa por pérdida temporal del gradiente osmótico medular y carga retenida de urea."
                }
            },
            {
                vineta: "Hombre de 60 años con enfermedad renal crónica estadio 5 ($VFG = 10\\text{ mL/min}$) presenta fosfato sérico de $7.4\\text{ mg/dL}$, $PTH$ de $510\\text{ pg/mL}$, $FGF\\text{-}23$ muy elevado y calcificaciones extensas en arterias coronarias y aorta.",
                consigna: "Predice los mecanismos del eje mineral-óseo y del daño vascular acelerado en la IRC terminal:",
                parametros: [
                    { nombre: "Secreción osteocitaria de $FGF\\text{-}23$ (intentando forzar fosfaturia)", esperado: "up" },
                    { nombre: "Actividad de $1\\alpha$-hidroxilasa renal (inhibida además por $FGF\\text{-}23$)", esperado: "down" },
                    { nombre: "Transdiferenciación osteoblástica ($RUNX2$) en músculo liso arterial", esperado: "up" },
                    { nombre: "Rigidez arterial aórtica e hipertrofia ventricular izquierda", esperado: "up" },
                    { nombre: "Distensibilidad elástica de la aorta y arterias coronarias", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La retención de fosfato dispara precozmente $FGF\\text{-}23$ (que inhibe aún más la $1\\alpha$-hidroxilasa renal e induce hipertrofia directa de cardiomiocitos) y $PTH$ secundaria. El exceso de fosfato reprograma activamente las células musculares lisas arteriales hacia un fenotipo osteoblástico ($RUNX2$), calcificando la capa media y disparando la rigidez arterial y mortalidad cardiovascular.",
                    descarte: "La calcificación vascular en la IRC no es una simple precipitación pasiva de calcio-fosfato: es un proceso celular activo de osificación arterial regulado por el fosfato elevado.",
                    perla: "La causa número uno de muerte en pacientes con enfermedad renal crónica avanzada no es la uremia pura, sino la enfermedad cardiovascular acelerada."
                }
            },
            {
                vineta: "Hombre de 65 años con diabetes y función renal limítrofe recibe altas dosis de gentamicina (aminoglucósido nefrotóxico) durante 7 días. Desarrolla alza de creatinina de $1.3$ a $3.2\\text{ mg/dL}$ con diuresis conservada, glucosuria con glicemia normal y pérdida urinaria de fosfato y sodio (NTA tóxica proximal).",
                consigna: "Predice las consecuencias tubulares proximales de esta nefrotoxicidad directa:",
                parametros: [
                    { nombre: "Acumulación intracelular del fármaco y daño mitocondrial en túbulo proximal", esperado: "up" },
                    { nombre: "Reabsorción proximal de glucosa, fosfato, aminoácidos y bicarbonato", esperado: "down" },
                    { nombre: "Fracción excretada de sodio ($FE_{Na}$) y presencia de cilindros granulosos", esperado: "up" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) y aclaramiento de creatinina", esperado: "down" },
                    { nombre: "Presión oncótica plasmática basal (sin síndrome nefrótico asociado)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Los aminoglucósidos se filtran y son endocitados en exceso por las células del túbulo proximal (vía megalina) causando lesión lisosomal/mitocondrial y estrés oxidativo → falla la reabsorción proximal (glucosuria normoglicémica, fosfaturia, $FE_{Na} > 2\\%$, cilindros granulosos) y cae la $VFG$, sin pérdida nefrótica de albúmina plasmática.",
                    descarte: "A diferencia de la NTA isquémica (frecuentemente oligúrica), la nefrotoxicidad por aminoglucósidos suele presentarse como IRA no oligúrica tras 5–7 días de exposición.",
                    perla: "Encontrar glucosuria en un paciente con glicemia plasmática normal señala disfunción del transporte tubular proximal (síndrome de Fanconi adquirido o inhibidores de SGLT2)."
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
            },
            {
                vineta: "Un paciente sometido a resección neuroquirúrgica de un craneofaringioma desarrolla poliuria acuosa de $7.5\\text{ L/día}$, sed intensa, $Na^+$ sérico de $151\\text{ mEq/L}$ y osmolaridad urinaria de $105\\text{ mOsm/kg}$ (diabetes insípida central).",
                consigna: "Predice el perfil hormonal, osmolar y la funcionalidad renal basal en la diabetes insípida central:",
                parametros: [
                    { nombre: "Secreción neurohipofisaria de hormona antidiurética (ADH)", esperado: "down" },
                    { nombre: "Inserción basal de canales $AQP2$ en células principales del colector", esperado: "down" },
                    { nombre: "Sodio sérico ($Na^+$) y osmolaridad plasmática efectiva", esperado: "up" },
                    { nombre: "Osmolaridad urinaria basal (orina masivamente diluida)", esperado: "down" },
                    { nombre: "Sensibilidad intrínseca del receptor renal $V_2$ a desmopresina exógena", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El daño hipotalámico-neurohipofisario suprime la ADH → no se insertan canales $AQP2$ → incapacidad de reabsorber agua libre (poliuria diluida $<200\\text{ mOsm/kg}$ e hipernatremia). Como los receptores renales $V_2$ están intactos, al administrar desmopresina la osmolaridad urinaria salta bruscamente ($>50\\%$).",
                    descarte: "En la polidipsia primaria psicógena la orina también es diluida, pero el $Na^+$ sérico suele estar bajo-normal (no en $151\\text{ mEq/L}$) y la orina se concentra ya durante la prueba de privación de agua.",
                    perla: "Mientras el mecanismo hipotalámico de la sed esté intacto y el paciente tenga acceso libre a agua, la hipernatremia suele mantenerse leve; si hay deterioro de conciencia, el $Na^+$ se dispara rápidamente."
                }
            },
            {
                vineta: "Mujer de 48 años en tratamiento crónico con litio por trastorno bipolar consulta por poliuria de $6\\text{ L/día}$, polidipsia, $Na^+$ de $148\\text{ mEq/L}$ y osmolaridad urinaria de $130\\text{ mOsm/kg}$ que apenas sube a $145\\text{ mOsm/kg}$ tras administrar desmopresina (diabetes insípida nefrogénica).",
                consigna: "Predice el comportamiento hipotalámico y nefronal en esta resistencia tubular a la ADH:",
                parametros: [
                    { nombre: "Secreción hipotalámica endógena de ADH frente a la hipernatremia", esperado: "up" },
                    { nombre: "Señalización $V_2/AMPc$ y expresión de canales $AQP2$ en el colector", esperado: "down" },
                    { nombre: "Reabsorción de agua libre en el túbulo colector medular", esperado: "down" },
                    { nombre: "Concentración plasmática de $Na^+$ y osmolaridad sérica", esperado: "up" },
                    { nombre: "Integridad anatómica de la neurohipófisis (eje central sano)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El litio ingresa a las células principales vía canales ENaC e inhibe la señalización intracelular de $V_2$ (vía $GSK3\\beta/AMPc$), reduciendo la expresión de $AQP2$ → pérdida renal de agua libre e hipernatremia. El hipotálamo sano responde elevando la ADH endógena al máximo, por lo que añadir desmopresina exógena no logra concentrar la orina.",
                    descarte: "No asumir que toda diabetes insípida tiene ADH plasmática baja: en la forma nefrogénica (litio, hipercalcemia, hipokalemia severa, mutación $V_2$) la ADH circulante está elevada.",
                    perla: "El amiloride (bloqueador de ENaC) se utiliza en nefrotoxicidad por litio porque frena la entrada de litio hacia las células principales del túbulo colector."
                }
            },
            {
                vineta: "Un paciente con hiponatremia crónica de 5 días ($Na^+ = 111\\text{ mEq/L}$) recibe solución salina hipertónica demasiado rápido, elevando el $Na^+$ en $20\\text{ mEq/L}$ en solo 16 horas. Días después desarrolla disartria y cuadriparesia (síndrome de desmielinización osmótica).",
                consigna: "Predice la secuencia osmótica encefálica que provoca esta lesión pontina irreversible:",
                parametros: [
                    { nombre: "Reserva intracelular previa de osmolitos orgánicos neuronales (tras 5 días)", esperado: "down" },
                    { nombre: "Osmolaridad plasmática tras la infusión acelerada de suero hipertónico", esperado: "up" },
                    { nombre: "Salida abrupta de agua desde neuronas y oligodendrocitos hacia el plasma", esperado: "up" },
                    { nombre: "Volumen celular encefálico durante la corrección acelerada (encogimiento)", esperado: "down" },
                    { nombre: "Apoptosis de oligodendrocitos y riesgo de mielinólisis pontina", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En la hiponatremia crónica ($>48\\text{ h}$), el cerebro evita el edema expulsando electrolitos y osmolitos orgánicos (taurina, mioinositol, glutamato). Como recuperarlos tarda días, subir el $Na^+$ rápido ($>8\\text{–}10\\text{ mEq/L/24 h}$) extrae agua bruscamente de las células cerebrales provocando contracción osmótica, rotura de la BHE y muerte oligodendrocitaria.",
                    descarte: "El edema cerebral es el riesgo de la hiponatremia aguda sin tratar; el riesgo de corregir demasiado rápido una hiponatremia crónica es exactamente lo opuesto: deshidratación celular osmótica.",
                    perla: "Por seguridad clínica, la corrección de una hiponatremia crónica no debe superar los $6\\text{–}8\\text{ mEq/L}$ de ascenso en $24\\text{ horas}$."
                }
            },
            {
                vineta: "Hombre de 64 años con insuficiencia renal aguda anúrica presenta $K^+$ sérico de $7.3\\text{ mEq/L}$ y QRS ensanchado en el monitor. El equipo administra de inmediato gluconato de calcio endovenoso como primera medida de emergencia.",
                consigna: "Predice el efecto bioeléctrico de la hiperkalemia grave y el impacto inmediato del gluconato de calcio EV:",
                parametros: [
                    { nombre: "Gradiente químico de potasio ($[K^+]_i / [K^+]_e$) a través del sarcolema", esperado: "down" },
                    { nombre: "Disponibilidad de canales rápidos de $Na^+$ activables (inactivación por reposo despolarizado)", esperado: "down" },
                    { nombre: "Duración del complejo QRS y riesgo de fibrilación ventricular", esperado: "up" },
                    { nombre: "Brecha de seguridad entre potencial de reposo y potencial umbral tras $Ca^{2+}$ EV", esperado: "up" },
                    { nombre: "Concentración sérica de $K^+$ inmediatamente después del gluconato de calcio", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La hiperkalemia reduce la razón $[K^+]_i/[K^+]_e$, volviendo el potencial de reposo menos negativo → inactiva compuertas de canales rápidos de $Na^+$ → conducción lenta (QRS ancho). El $Ca^{2+}$ endovenoso desplaza el potencial umbral a valores menos negativos restaurando la excitabilidad segura en segundos, pero no baja en absoluto la kalemia sérica.",
                    descarte: "El gluconato de calcio protege la membrana cardíaca pero no mueve $K^+$ al interior celular ni lo elimina del cuerpo; siempre debe seguirse de insulina+glucosa/salbutamol (redistribución) y medidas de eliminación.",
                    perla: "El orden clásico en el ECG de hiperkalemia es: ondas T picudas → PR largo y desaparición de onda P → ensanchamiento del QRS → patrón sinusoidal."
                }
            },
            {
                vineta: "Mujer de 66 años con insuficiencia cardíaca recibe dosis elevadas de furosemida (diurético de asa) durante dos semanas sin suplementación de potasio, evolucionando con debilidad muscular y $K^+$ sérico de $2.5\\text{ mEq/L}$.",
                consigna: "Predice los efectos nefronales y electrolíticos de la inhibición de la rama ascendente gruesa de Henle:",
                parametros: [
                    { nombre: "Actividad del cotransportador $Na^+/K^+/2Cl^-$ ($NKCC2$) en asa gruesa", esperado: "down" },
                    { nombre: "Gradiente osmótico medular y potencial eléctrico positivo luminal del asa", esperado: "down" },
                    { nombre: "Excreción urinaria de calcio ($Ca^{2+}$) y magnesio ($Mg^{2+}$) paracelular", esperado: "up" },
                    { nombre: "Entrega de $Na^+$ y flujo tubular al túbulo colector (estimulando caliuresis)", esperado: "up" },
                    { nombre: "Concentración plasmática de $K^+$ y $Cl^-$ (alcalosis metabólica hipokalémica)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La furosemida bloquea $NKCC2$ en el asa gruesa → suprime la carga luminal positiva que normalmente impulsa la reabsorción paracelular de $Ca^{2+}$ y $Mg^{2+}$ (↑calciuria y magnesiuria) y destruye el gradiente medular. La gran llegada de $Na^+$ y agua al colector más la aldosterona disparan la pérdida renal de $K^+$ y $H^+$ (hipokalemia y alcalosis).",
                    descarte: "Los diuréticos de asa aumentan la excreción urinaria de calcio (útiles en hipercalcemia aguda, contrarios a las tiazidas que retienen calcio).",
                    perla: "La hipomagnesemia inducida por diuréticos de asa impide corregir la hipokalemia refractaria porque la falta de $Mg^{2+}$ intracelular mantiene abiertos los canales ROMK perdiendo más $K^+$."
                }
            },
            {
                vineta: "Hombre de 58 años con cardiopatía isquémica e insuficiencia renal leve recibe terapia combinada con enalapril (IECA) más espironolactona (antagonista de aldosterona). A las 3 semanas su $K^+$ sérico sube de $4.2$ a $6.3\\text{ mEq/L}$.",
                consigna: "Predice los cambios nefronales responsables de la sinergia hiperkalemiante de ambos fármacos:",
                parametros: [
                    { nombre: "Concentración plasmática de Angiotensina II y secreción de aldosterona", esperado: "down" },
                    { nombre: "Actividad de canales ENaC en células principales del túbulo colector", esperado: "down" },
                    { nombre: "Carga eléctrica negativa luminal que atrae $K^+$ hacia la orina", esperado: "down" },
                    { nombre: "Excreción renal distal de potasio ($K^+$) e hidrogeniones ($H^+$)", esperado: "down" },
                    { nombre: "Concentración sérica de potasio ($K^+$)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En el túbulo colector cortical, la aldosterona induce canales ENaC (al reabsorber $Na^+$ se genera un voltaje luminal negativo que impulsa la secreción de $K^+$ vía ROMK y $H^+$ vía $H^+$-ATPasa). Combinar IECA (↓Angiotensina II → ↓aldosterona) + espironolactona (bloquea receptor MR) apaga doblemente este eje → hiperkalemia y acidosis leve.",
                    descarte: "Al revés de los diuréticos de asa y tiazidas (que causan hipokalemia y alcalosis), los IECA, ARA-II y ahorradores de potasio producen hiperkalemia y tendencia a acidosis metabólica hiperclorémica.",
                    perla: "La trimetoprima (del antibiótico cotrimoxazol) bloquea directamente los canales ENaC igual que el amiloride, causando hiperkalemia inesperada si se combina con IECA o espironolactona."
                }
            },
            {
                vineta: "Un joven en cetoacidosis diabética ingresa con $K^+$ sérico de $5.3\\text{ mEq/L}$ (pese a gran déficit corporal total por diuresis osmótica). Se inicia infusión de insulina endovenosa y solución salina isotónica sin agregar potasio durante la primera hora.",
                consigna: "Predice la cinética del potasio durante la primera hora de terapia insulínica y rehidratación:",
                parametros: [
                    { nombre: "Actividad de la bomba $Na^+/K^+$-ATPasa en músculo esquelético e hígado", esperado: "up" },
                    { nombre: "Desplazamiento neto de $K^+$ desde el plasma al espacio intracelular", esperado: "up" },
                    { nombre: "Concentración plasmática de potasio ($K^+$ sérico)", esperado: "down" },
                    { nombre: "Riesgo de hipokalemia severa y arritmias ventriculares sin suplementación", esperado: "up" },
                    { nombre: "Aporte exógeno de potasio corporal total por la insulina por sí sola", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La insulina estimula directamente la $Na^+/K^+$-ATPasa (vía $PI3K$) y la corrección gradual de la acidosis devuelve $K^+$ a las células → caída rápida del $K^+$ sérico sin modificar el déficit corporal total real, desenmascarando una hipokalemia potencialmente letal si no se suplementa potasio.",
                    descarte: "Ver $K^+ = 5.3\\text{ mEq/L}$ al ingreso en cetoacidosis nunca significa exceso de potasio corporal total: refleja redistribución extracelular por falta de insulina, hiperosmolaridad y acidemia.",
                    perla: "En cetoacidosis diabética, si el $K^+$ de ingreso ya es $<3.3\\text{ mEq/L}$, se repone potasio antes de iniciar la infusión de insulina para evitar paro arrítmico."
                }
            },
            {
                vineta: "Hombre de 52 años con hipertensión arterial y antecedentes de cálculos renales recurrentes de oxalato de calcio inicia tratamiento diario con hidroclorotiazida (diurético tiazídico).",
                consigna: "Predice el perfil de transporte en el túbulo distal y los cambios electrolíticos urinarios y séricos:",
                parametros: [
                    { nombre: "Actividad del cotransportador $Na^+/Cl^-$ ($NCC$) en túbulo contorneado distal", esperado: "down" },
                    { nombre: "Excreción urinaria de sodio ($Na^+$) y potasio ($K^+$)", esperado: "up" },
                    { nombre: "Reabsorción distal de calcio ($Ca^{2+}$) y calcemia leve", esperado: "up" },
                    { nombre: "Excreción urinaria de calcio (hipercalciuria y riesgo de litiasis cálcica)", esperado: "down" },
                    { nombre: "Integridad del mecanismo contracorriente del asa de Henle", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Las tiazidas bloquean $NCC$ en el túbulo contorneado distal (respetando el asa de Henle y el gradiente medular) → aumentan excreción de $Na^+$ y $K^+$ (riesgo de hipokalemia e hiponatremia al impedir diluir la orina). La menor entrada apical de $Na^+$ favorece el intercambiador basolateral $Na^+/Ca^{2+}$, elevando la reabsorción de $Ca^{2+}$ y reduciendo la calciuria (previenen cálculos cálcicos).",
                    descarte: "A diferencia de la furosemida (que bota calcio por la orina), las tiazidas retienen calcio (hipocalciuria) y tienden a causar mayor hiponatremia porque impiden la dilución urinaria sin afectar la capacidad medular de concentrar.",
                    perla: "Resumen metabólico de las tiazidas: 'hiperGLUC' (hiperGlicemia, hiperLipidemia, hiperUricemia, hiperCalcemia) junto con hipoKalemia e hipoNatremia."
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
            },
            {
                vineta: "Joven de 22 años con cetoacidosis diabética ingresa con respiración profunda de Kussmaul, glicemia de $510\\text{ mg/dL}$ y acumulación masiva de $\\beta$-hidroxibutirato y acetoacetato, con función pulmonar y renal basales conservadas.",
                consigna: "Predice el perfil ácido-base y electrolítico clásico de esta acidosis metabólica con Anion Gap elevado:",
                parametros: [
                    { nombre: "pH arterial y bicarbonato plasmático ($HCO_3^-$)", esperado: "down" },
                    { nombre: "Brecha aniónica o Anion Gap ($Na^+ - [Cl^- + HCO_3^-]$)", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) por hiperventilación de Kussmaul", esperado: "down" },
                    { nombre: "Concentración plasmática basal de cloruro ($Cl^-$)", esperado: "same" },
                    { nombre: "Excreción urinaria de amonio ($NH_4^+$) y acidez titulable", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Los cetoácidos donan $H^+$ que consumen $HCO_3^-$ mientras sus bases conjugadas (aniones no medidos) reemplazan al bicarbonato manteniendo estable el $Cl^-$ → sube el Anion Gap (normoclorémica). Los quimiorreceptores periféricos disparan hiperventilación (↓$PaCO_2$ según Winter) y el riñón incrementa la amoniogénesis.",
                    descarte: "En la acidosis con AG alto el $HCO_3^-$ perdido es sustituido por el anión del ácido fijo (cetoácido/lactato), no por $Cl^-$ (a diferencia de la diarrea o las ATR).",
                    perla: "Siempre recuerda corregir el Anion Gap por albúmina en pacientes críticos: por cada $1\\text{ g/dL}$ que baja la albúmina bajo $4\\text{ g/dL}$, el Anion Gap medido cae $\\sim 2.5\\text{ mEq/L}$, pudiendo ocultar una acidosis láctica."
                }
            },
            {
                vineta: "Hombre de 75 años con neumonía grave y shock séptico presenta agotamiento muscular ventilatorio. Gases: $pH = 7.08$, $HCO_3^- = 12\\text{ mEq/L}$, $PaCO_2 = 43\\text{ mmHg}$ (Winter espera $26 \\pm 2\\text{ mmHg}$), $Na^+ = 140\\text{ mEq/L}$, $Cl^- = 100\\text{ mEq/L}$.",
                consigna: "Predice los parámetros de este trastorno mixto (acidosis metabólica AG alto + acidosis respiratoria):",
                parametros: [
                    { nombre: "Producción tisular de ácido láctico y Anion Gap ($AG = 28\\text{ mEq/L}$)", esperado: "up" },
                    { nombre: "$PaCO_2$ real ($43\\text{ mmHg}$) respecto al valor esperado por Winter ($26\\text{ mmHg}$)", esperado: "up" },
                    { nombre: "pH arterial por suma sinérgica de ambos trastornos ácidos", esperado: "down" },
                    { nombre: "Ventilación alveolar efectiva ante la fatiga diafragmática", esperado: "down" },
                    { nombre: "Riesgo de depresión miocárdica y paro respiratorio inminente", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Al ser $HCO_3^- = 12$, la fórmula de Winter predice $PaCO_2 = 1.5(12) + 8 = 26 \\pm 2\\text{ mmHg}$. Tener una $PaCO_2$ 'normal' de $43\\text{ mmHg}$ demuestra retención relativa de $CO_2$ (acidosis respiratoria concomitante por fatiga ventilatoria), que sumada a la acidosis láctica ($AG = 28$) hunde gravemente el pH a $7.08$.",
                    descarte: "Una $PaCO_2$ entre $35\\text{–}45\\text{ mmHg}$ no indica ventilación normal cuando existe acidosis metabólica severa: siempre debe contrastarse contra el valor esperado de Winter.",
                    perla: "En trastornos mixtos del mismo signo (acidosis metabólica + respiratoria) el pH cae mucho más bruscamente porque desaparece el amortiguamiento compensatorio."
                }
            },
            {
                vineta: "Paciente de 34 años ingresa tras una sobredosis aguda de morfina ocurrida hace 90 minutos, con frecuencia respiratoria de $5\\text{ rpm}$, $pH = 7.21$ y $PaCO_2 = 65\\text{ mmHg}$ (acidosis respiratoria aguda pura).",
                consigna: "Predice las respuestas químicas inmediatas y el estado de la compensación renal en las primeras 2 horas:",
                parametros: [
                    { nombre: "Ventilación alveolar minuto y eliminación pulmonar de $CO_2$", esperado: "down" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) e hidrogeniones ($H^+$)", esperado: "up" },
                    { nombre: "pH arterial (acidemia marcada sin compensación renal todavía)", esperado: "down" },
                    { nombre: "$HCO_3^-$ plasmático por tamponamiento celular agudo ($+1\\text{ mEq/L}$ por $10\\text{ mmHg}$)", esperado: "up" },
                    { nombre: "Compensación renal crónica plena (síntesis de nuevo $HCO_3^-$) a los 90 min", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La depresión bulbar opioide retiene $CO_2$ bruscamente ($CO_2 + H_2O \\rightleftharpoons H^+ + HCO_3^-$). En agudo solo actúan tampones intracelulares no bicarbonato (hemoglobina, proteínas), subiendo el $HCO_3^-$ apenas $\\sim 1\\text{ mEq/L}$ por cada $10\\text{ mmHg}$ de $PaCO_2$ (hasta $\\sim 26.5\\text{ mEq/L}$), porque la compensación renal por amoniogénesis tarda 3 a 5 días en completarse.",
                    descarte: "El bicarbonato no puede tamponar directamente al $CO_2$; la ligera subida aguda del $HCO_3^-$ proviene de la captación de $H^+$ por hemoglobina y proteínas intracelulares.",
                    perla: "En sobredosis aguda de opioides sin neumonía, la hipoxemia acompañante cursa con gradiente $P(A\\text{-}a)O_2$ normal (hipoventilación alveolar pura)."
                }
            },
            {
                vineta: "Hombre de 68 años con EPOC severo estable mantiene desde hace años una $PaCO_2$ basal de $60\\text{ mmHg}$, con $HCO_3^-$ plasmático de $32\\text{ mEq/L}$ y $pH$ de $7.35$ (acidosis respiratoria crónica compensada).",
                consigna: "Predice las adaptaciones renales y electrolíticas consolidadas tras días o meses de hipercapnia crónica:",
                parametros: [
                    { nombre: "Amoniogénesis tubular proximal ($NH_4^+$) y excreción neta de ácido", esperado: "up" },
                    { nombre: "Generación renal de nuevo $HCO_3^-$ ($+3.5\\text{–}4\\text{ mEq/L}$ por $10\\text{ mmHg}$)", esperado: "up" },
                    { nombre: "Concentración plasmática de cloruro ($Cl^-$) por electroneutralidad", esperado: "down" },
                    { nombre: "Grado de acidemia (caída del pH) frente a una hipercapnia aguda igual", esperado: "down" },
                    { nombre: "Sobrecorrección del pH hacia el lado alcalino ($pH > 7.45$) por compensación pura", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Frente a hipercapnia sostenida ($>3\\text{–}5$ días), el riñón eleva la síntesis de $NH_4^+$ y secreción de $H^+$, devolviendo $HCO_3^-$ nuevo a la sangre (↑$HCO_3^-$ a $32\\text{ mEq/L}$) mientras excreta $Cl^-$ (hipocloremia compensatoria). Esto acerca el pH a la normalidad ($7.35$) sin sobrecorregirlo jamás al lado alcalino.",
                    descarte: "Si un paciente con EPOC e hipercapnia crónica presenta $pH > 7.42$, no es 'sobrecompensación renal': indica una alcalosis metabólica agregada (frecuentemente por diuréticos o corticoides).",
                    perla: "Si se ventila mecánicamente demasiado rápido a un paciente con EPOC crónico bajando su $PaCO_2$ de $60$ a $40\\text{ mmHg}$ en minutos, el $HCO_3^-$ de $32$ queda 'colgado' generando alcalosis poshipercápnica."
                }
            },
            {
                vineta: "Estudiante de 21 años sufre una crisis de pánico con hiperventilación intensa ($FR = 36\\text{ rpm}$) durante 20 minutos, desarrollando parestesias peribucales y espasmo carpopedal con gases: $pH = 7.56$, $PaCO_2 = 22\\text{ mmHg}$, $HCO_3^- = 20\\text{ mEq/L}$ (alcalosis respiratoria aguda).",
                consigna: "Predice el perfil ácido-base y las fracciones del calcio plasmático durante esta alcalemia aguda:",
                parametros: [
                    { nombre: "Ventilación alveolar y lavado pulmonar de $CO_2$", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) y bicarbonato agudo ($-2\\text{ mEq/L}$ por $10\\text{ mmHg}$)", esperado: "down" },
                    { nombre: "Unión competitiva del $Ca^{2+}$ a cargas negativas liberadas en la albúmina", esperado: "up" },
                    { nombre: "Fracción de calcio iónico libre biológicamente activo (causa de tetania)", esperado: "down" },
                    { nombre: "Concentración plasmática de calcio total (fracción unida + libre)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La hiperventilación desploma $PaCO_2$ y sube el pH (alcalemia) → los $H^+$ se disocian de los grupos carboxilo de la albúmina dejando cargas negativas libres que atrapan $Ca^{2+}$ → cae el calcio iónico libre (menor umbral de apertura de canales de $Na^+$ en nervios periféricos → parestesias y espasmo carpopedal), aunque el calcio total sérico permanece idéntico.",
                    descarte: "No hay pérdida de calcio corporal total ni déficit agudo de $PTH$: el fenómeno es puramente fisicoquímico por desplazamiento del equilibrio de unión $Ca^{2+}$-albúmina dependiente del pH.",
                    perla: "En la alcalosis respiratoria crónica (ej. aclimatación en gran altitud o embarazo), el riñón excreta $HCO_3^-$ bajándolo $\\sim 4\\text{–}5\\text{ mEq/L}$ por cada $10\\text{ mmHg}$ de caída de $PaCO_2$."
                }
            },
            {
                vineta: "Mujer de 38 años con síndrome de Sjögren presenta debilidad muscular, nefrolitiasis recurrente de fosfato cálcico y laboratorio: $pH = 7.29$, $HCO_3^- = 15\\text{ mEq/L}$, $Na^+ = 139\\text{ mEq/L}$, $Cl^- = 113\\text{ mEq/L}$, $K^+ = 2.9\\text{ mEq/L}$ y pH urinario persistentemente de $6.5$ pese a acidemia (acidosis tubular renal distal tipo 1).",
                consigna: "Predice el perfil tubular, electrolítico y urinario en la ATR distal (tipo 1):",
                parametros: [
                    { nombre: "Secreción distal de $H^+$ por células intercaladas alfa ($H^+$-ATPasa)", esperado: "down" },
                    { nombre: "pH urinario pese a acidemia sistémica ($pH_u > 5.5$ inapropiado)", esperado: "up" },
                    { nombre: "Concentración plasmática de $HCO_3^-$ y potasio sérico ($K^+$)", esperado: "down" },
                    { nombre: "Brecha aniónica plasmática (Anion Gap = $11\\text{ mEq/L}$)", esperado: "same" },
                    { nombre: "Excreción urinaria de citrato (hipocitraturia que favorece cálculos)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En la ATR tipo 1 (ej. autoinmune por Sjögren) falla la bomba $H^+$-ATPasa del túbulo colector → incapacidad de acidificar la orina ($pH_u > 5.5$ pese a acidemia) → acidosis metabólica hiperclorémica con Anion Gap normal e hipokalemia. La acidemia aumenta la reabsorción proximal de citrato (↓citrato urinario, inhibidor de cristales) que junto a la orina alcalina y movilización cálcica ósea precipita cálculos de fosfato cálcico.",
                    descarte: "A diferencia de la diarrea (donde el riñón sano acidifica intensamente la orina a $pH < 5.3$ con abundante $NH_4^+$), en la ATR tipo 1 el pH urinario nunca logra bajar de $5.5$.",
                    perla: "Resumen rápido de ATR: Tipo 1 (distal) = ↓$K^+$, $pH_u > 5.5$, cálculos; Tipo 2 (proximal) = ↓$K^+$, falla reabsorción $HCO_3^-$ (Fanconi); Tipo 4 (hipoaldosteronismo) = ↑$K^+$."
                }
            },
            {
                vineta: "Hombre de 30 años ingresa a urgencias 4 horas después de ingerir una sobredosis masiva de ácido acetilsalicílico (aspirina), presentando tinnitus, hiperventilación marcada ($FR = 34\\text{ rpm}$), fiebre leve, $pH = 7.42$, $PaCO_2 = 19\\text{ mmHg}$, $HCO_3^- = 12\\text{ mEq/L}$ y $AG = 25\\text{ mEq/L}$.",
                consigna: "Predice el perfil fisiopatológico de este trastorno mixto clásico por intoxicación por salicilatos:",
                parametros: [
                    { nombre: "Estimulación directa del centro respiratorio bulbar por salicilatos", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$ por alcalosis respiratoria primaria)", esperado: "down" },
                    { nombre: "Desacoplamiento mitocondrial y acumulación de lactato/cetoácidos", esperado: "up" },
                    { nombre: "Anion Gap plasmático ($AG$) por ácidos orgánicos y anión salicilato", esperado: "up" },
                    { nombre: "Concentración plasmática de bicarbonato ($HCO_3^-$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Los salicilatos provocan un trastorno mixto primario simultáneo: (1) estimulan directamente el centro respiratorio causando alcalosis respiratoria primaria ($PaCO_2 = 19\\text{ mmHg}$, muy por debajo de Winter: $1.5[12]+8 = 26$); (2) desacoplan la fosforilación oxidativa mitocondrial generando acidosis metabólica con Anion Gap elevado (lactato, cetoácidos y salicilato) → el pH puede verse engañosamente 'normal' ($7.42$).",
                    descarte: "Un pH arterial normal de $7.42$ nunca descarta gravedad si $PaCO_2$ ($19$) y $HCO_3^-$ ($12$) están intensamente desviados en la misma dirección con $AG$ de $25$: es la firma de un trastorno ácido-base mixto.",
                    perla: "Alcalinizar la orina con bicarbonato EV atrapa el ácido salicílico en su forma ionizada dentro del lumen tubular (atrapamiento iónico), acelerando su excreción renal e impidiendo que cruce la BHE."
                }
            },
            {
                vineta: "Hombre de 43 años con adenoma suprarrenal productor de aldosterona (hiperaldosteronismo primario) presenta $PA = 174/106\\text{ mmHg}$, $pH = 7.49$, $HCO_3^- = 32\\text{ mEq/L}$, $K^+ = 2.7\\text{ mEq/L}$ y cloruro urinario de $65\\text{ mEq/L}$ (alcalosis metabólica cloro-resistente).",
                consigna: "Predice las diferencias fisiopatológicas de esta alcalosis metabólica respecto a la causada por vómitos:",
                parametros: [
                    { nombre: "Actividad de canales ENaC y secreción distal de $H^+$ y $K^+$ en colector", esperado: "up" },
                    { nombre: "Concentración plasmática de bicarbonato ($HCO_3^-$) y pH arterial", esperado: "up" },
                    { nombre: "Volumen extracelular y excreción urinaria de cloruro ($Cl^-_u > 20\\text{ mEq/L}$)", esperado: "up" },
                    { nombre: "Actividad de renina plasmática (frenada por expansión de volumen)", esperado: "down" },
                    { nombre: "Concentración sérica de potasio ($K^+$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En el hiperaldosteronismo primario el exceso autónomo de aldosterona expande el volumen extracelular (HTA y renina suprimida) y promueve secreción distal continua de $H^+$ (generando $HCO_3^-$ nuevo → alcalosis) y $K^+$ (hipokalemia). Como no hay depleción de volumen ni de cloro, el $Cl^-$ urinario está elevado ($>20\\text{ mEq/L}$) y dar suero fisiológico no corrige la alcalosis.",
                    descarte: "Las alcalosis metabólicas se dividen usando el $Cl^-$ urinario: $<20\\text{ mEq/L}$ = cloro-sensibles (vómitos, diuréticos previos, responden a $NaCl$); $>20\\text{ mEq/L}$ = cloro-resistentes (hiperaldosteronismo, Cushing, Bartter/Gitelman).",
                    perla: "Administrar solución salina en una alcalosis cloro-resistente por exceso de aldosterona puede incluso empeorar la hipokalemia y la alcalosis al entregar aún más $Na^+$ al túbulo colector."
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
                    descarte: "Un error muy común es pensar que un pulmón enfermo siempre tiene distensibilidad baja: en la fibrosis la distensibilidad baja, pero en el enfisema sube porque pierde la fuerza elástica que lo hace retraerse.",
                    perla: "En el asma no complicado la $DLCO$ suele ser normal o alta (tabiques intactos), mientras que en el enfisema la $DLCO$ está reducida por destrucción real de la superficie alveolocapilar."
                }
            },
            {
                vineta: "Joven de 24 años con asma alérgica ingresa en crisis asmática aguda moderada (primera hora), con sibilancias espiratorias difusas, $FR = 30\\text{ rpm}$, $PaO_2 = 66\\text{ mmHg}$ y $PaCO_2 = 29\\text{ mmHg}$, sin destrucción parenquimatosa.",
                consigna: "Predice el perfil mecánico, gasométrico y de difusión en la fase inicial de una crisis asmática:",
                parametros: [
                    { nombre: "Resistencia de la vía aérea ($R \\propto 1/r^4$) por broncoespasmo y moco", esperado: "up" },
                    { nombre: "Relación espirométrica $FEV_1/FVC$ y flujo espiratorio pico", esperado: "down" },
                    { nombre: "Zonas alveolares con relación $V/Q$ baja y gradiente $P(A\\text{-}a)O_2$", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) en esta fase inicial compensada", esperado: "down" },
                    { nombre: "Integridad de la superficie alveolocapilar ($DLCO$ sin enfisema)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Histamina y leucotrienos ($LTC_4/LTD_4$) estrechan la vía aérea disparando la resistencia ($R \\propto 1/r^4$) y bajando $FEV_1/FVC$. La obstrucción desigual crea unidades de bajo $V/Q$ (↑$P(A\\text{-}a)O_2$, ↓$PaO_2$), mientras las áreas ventiladas hiperventilan lavando $CO_2$ (↓$PaCO_2$, alcalosis respiratoria), manteniendo intactos los tabiques alveolares ($DLCO$ conservada o alta).",
                    descarte: "En una crisis asmática aguda la $PaCO_2$ inicialmente baja: encontrar una $PaCO_2$ 'normal' ($42\\text{–}45\\text{ mmHg}$) o alta en un asmático exhausto es bandera roja de fatiga muscular y paro inminente.",
                    perla: "La reversibilidad significativa del $FEV_1$ ($\\ge 12\\%$ y $\\ge 200\\text{ mL}$) tras broncodilatador $\\beta_2$ ayuda a diferenciar el asma del EPOC establecido."
                }
            },
            {
                vineta: "Hombre de 70 años con EPOC avanzado y retenedor crónico de $CO_2$ ($PaCO_2$ basal $55\\text{ mmHg}$) recibe inadvertidamente oxígeno al $80\\%$ ($FiO_2 = 0.80$) por mascarilla con reservorio durante 90 minutos, evolucionando a somnolencia y acidosis respiratoria aguda.",
                consigna: "Predice los mecanismos fisiopatológicos de la hipercapnia inducida por hiperoxia en EPOC:",
                parametros: [
                    { nombre: "Vasoconstricción pulmonar hipóxica (VPH) en unidades mal ventiladas", esperado: "down" },
                    { nombre: "Desajuste $V/Q$ y fracción de espacio muerto fisiológico ($V_D/V_T$)", esperado: "up" },
                    { nombre: "Liberación de $CO_2$ desde la hemoglobina al plasma (efecto Haldane)", esperado: "up" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$)", esperado: "up" },
                    { nombre: "pH arterial y estado de vigilia (narcosis hipercápnica)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La hiperoxia dilata capilares de alvéolos mal ventilados (revierte la VPH protectora → empeora el desajuste $V/Q$ y aumenta el espacio muerto) y activa el efecto Haldane (la hemoglobina saturada de $O_2$ pierde afinidad por $CO_2$, volcándolo al plasma), sumado a menor estímulo hipóxico → ↑↑$PaCO_2$, ↓pH y narcosis.",
                    descarte: "Clásicamente se culpaba solo a la 'caída del drive hipóxico', pero la reversión de la vasoconstricción hipóxica (peor $V/Q$) y el efecto Haldane explican la mayor parte del ascenso de $PaCO_2$.",
                    perla: "En exacerbaciones de EPOC el oxígeno se titula de forma controlada buscando una meta de $SatO_2$ entre $88\\%$ y $92\\%$, evitando hiperoxia innecesaria."
                }
            },
            {
                vineta: "Mujer de 35 años ingresa somnolienta tras sobredosis aguda de opioides con frecuencia respiratoria de $6\\text{ rpm}$, pulmones radiológicamente limpios, $PaO_2 = 56\\text{ mmHg}$ y $PaCO_2 = 66\\text{ mmHg}$ respirando aire ambiental.",
                consigna: "Predice el perfil gasométrico y de intercambio en esta hipoventilación alveolar pura:",
                parametros: [
                    { nombre: "Ventilación alveolar minuto ($\\dot{V}_A$)", esperado: "down" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$)", esperado: "up" },
                    { nombre: "Presión alveolar de oxígeno ($PAO_2 = 150 - PaCO_2/0.8$) y $PaO_2$", esperado: "down" },
                    { nombre: "Gradiente alvéolo-arterial de oxígeno ($P(A\\text{-}a)O_2$)", esperado: "same" },
                    { nombre: "Corrección rápida de la $PaO_2$ al administrar oxígeno suplementario", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La depresión del centro respiratorio desploma $\\dot{V}_A$ → sube $PaCO_2$ ($66\\text{ mmHg}$), lo que por la ecuación del gas alveolar reduce $PAO_2$ ($\\approx 67.5\\text{ mmHg}$) y $PaO_2$ ($56\\text{ mmHg}$). Como el parénquima y la relación $V/Q$ están sanos, el gradiente $P(A\\text{-}a)O_2$ ($11.5\\text{ mmHg}$) se mantiene normal y la $PaO_2$ responde rápido al $O_2$.",
                    descarte: "Aunque dar oxígeno corrige la $PaO_2$, no corrige la hipercapnia ni la acidosis respiratoria mientras persista la hipoventilación (el tratamiento causal es naloxona y soporte ventilatorio).",
                    perla: "Solo dos causas producen hipoxemia con gradiente $P(A\\text{-}a)O_2$ normal: hipoventilación alveolar pura y gran altitud (baja $PiO_2$)."
                }
            },
            {
                vineta: "Hombre de 32 años sufre un traumatismo torácico penetrante con mecanismo valvular unidireccional en la pleura derecha. Evoluciona con disnea extrema, ausencia de murmullo pulmonar derecho, tráquea desviada a la izquierda, yugulares ingurgitadas y $PA$ de $74/46\\text{ mmHg}$ (neumotórax a tensión).",
                consigna: "Predice los cambios mecánicos pleurales, ventilatorios y hemodinámicos en el neumotórax a tensión:",
                parametros: [
                    { nombre: "Presión intrapleural derecha (pasa de negativa a fuertemente positiva)", esperado: "up" },
                    { nombre: "Volumen del pulmón derecho colapsado y ventilación alveolar efectiva", esperado: "down" },
                    { nombre: "Desplazamiento mediastínico contralateral y compresión de venas cavas", esperado: "up" },
                    { nombre: "Retorno venoso al corazón derecho y gasto cardíaco (shock obstructivo)", esperado: "down" },
                    { nombre: "Presión venosa central ($PVC$) e ingurgitación yugular", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El aire entra al espacio pleural en cada inspiración sin poder salir → la presión intrapleural se vuelve positiva colapsando el pulmón ipsilateral y empujando el mediastino hacia el lado sano → acodamiento de venas cavas → ↑$PVC$ (yugulares), caída abrupta del retorno venoso y shock obstructivo letal si no se descomprime de inmediato.",
                    descarte: "La muerte rápida en un neumotórax a tensión ocurre tanto por colapso hemodinámico obstructivo (compresión de venas cavas) como por hipoxemia severa.",
                    perla: "El diagnóstico de neumotórax a tensión es estrictamente clínico: nunca se retrasa la descompresión torácica con aguja/tubo para tomar una radiografía."
                }
            },
            {
                vineta: "Mujer de 38 años con síndrome de Guillain-Barré desarrolla debilidad progresiva del diafragma y músculos intercostales (restricción extrapulmonar neuromuscular), conservando intactos los alvéolos y capilares pulmonares.",
                consigna: "Predice el perfil de mecánica respiratoria, espirometría e intercambio en la falla de bomba neuromuscular:",
                parametros: [
                    { nombre: "Presión inspiratoria máxima ($PIM$), $CPT$ y capacidad vital forzada ($FVC$)", esperado: "down" },
                    { nombre: "Relación espirométrica $FEV_1/FVC$ (sin obstrucción de vía aérea)", esperado: "same" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) al progresar la hipoventilación", esperado: "up" },
                    { nombre: "Capacidad de difusión ajustada al volumen alveolar ($DLCO/V_A$, membrana sana)", esperado: "same" },
                    { nombre: "Capacidad de toser eficazmente y depurar secreciones bronquiales", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En la debilidad neuromuscular falla la 'bomba' ventilatoria: bajan $PIM$, $CPT$ y $FVC$ (patrón restrictivo extrapulmonar con $FEV_1/FVC$ normal) y sube la $PaCO_2$. Como la membrana alveolocapilar está intacta, la difusión por unidad de volumen alveolar ($DLCO/V_A$) y el gradiente $P(A\\text{-}a)O_2$ inicial permanecen normales (mientras no aparezcan atelectasias por tos ineficaz).",
                    descarte: "A diferencia de la fibrosis pulmonar (restricción parenquimatosa donde cae marcadamente $DLCO/V_A$ y la compliance pulmonar), aquí el parénquima está sano y falla el fuelle muscular.",
                    perla: "En pacientes con Guillain-Barré o crisis miasténica se monitoriza en forma seriada la capacidad vital forzada ($FVC$) y la $PIM$ antes de esperar a que caiga la $SatO_2$ o suba la $PaCO_2$."
                }
            },
            {
                vineta: "Paciente de 63 años en su segundo día postoperatorio de cirugía abdominal alta presenta un tapón mucoso que obstruye completamente el bronquio del lóbulo inferior derecho, causando colapso alveolar total de ese lóbulo (atelectasia obstructiva) con perfusión capilar residual.",
                consigna: "Predice la dirección de los cambios en $V/Q$, circulación local e intercambio gaseoso:",
                parametros: [
                    { nombre: "Relación $V/Q$ en las unidades alveolares colapsadas ($V = 0$)", esperado: "down" },
                    { nombre: "Vasoconstricción pulmonar hipóxica (VPH) focal en el lóbulo colapsado", esperado: "up" },
                    { nombre: "Fracción de cortocircuito (shunt) intrapulmonar derecha-izquierda", esperado: "up" },
                    { nombre: "Gradiente alvéolo-arterial de oxígeno ($P(A\\text{-}a)O_2$)", esperado: "up" },
                    { nombre: "Capacidad del $O_2$ al $100\\%$ para normalizar por completo la sangre del shunt", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El tapón impide la entrada de aire y el gas atrapado se reabsorbe colapsando el lóbulo ($V = 0$ → shunt $V/Q = 0$). La VPH local intenta desviar sangre hacia zonas ventiladas, pero la sangre que aún atraviesa el lóbulo colapsado nunca contacta el $O_2$ inspirado → ↑shunt, ↑$P(A\\text{-}a)O_2$ y respuesta incompleta al $O_2$ al $100\\%$.",
                    descarte: "El uso prolongado de $FiO_2 = 1.0$ en pacientes posoperados puede incluso favorecer 'atelectasias por reabsorción', al reemplazar el nitrógeno (que mantiene abiertos los alvéolos) por oxígeno que se absorbe rápido.",
                    perla: "La atelectasia por hipoventilación/tapón mucoso es la causa más frecuente de hipoxemia temprana en las primeras 24–48 horas tras cirugía torácica o abdominal superior."
                }
            },
            {
                vineta: "Hombre de 62 años con bronquitis crónica obstructiva severa de predominio bronquial (tos productiva diaria, cianosis central, hipoxemia crónica e hipercapnia) conserva relativamente intactos los tabiques alveolares (sin enfisema panacinar extenso).",
                consigna: "Predice los hallazgos histológicos, hematológicos y hemodinámicos pulmonares en este fenotipo:",
                parametros: [
                    { nombre: "Hiperplasia de glándulas submucosas bronquiales (índice de Reid $>0.5$)", esperado: "up" },
                    { nombre: "Resistencia espiratoria y zonas pulmonares de $V/Q$ bajo", esperado: "up" },
                    { nombre: "Secreción renal de eritropoyetina ($EPO$) y hematocrito (policitemia secundaria)", esperado: "up" },
                    { nombre: "Presión arterial pulmonar media por VPH crónica (riesgo de cor pulmonale)", esperado: "up" },
                    { nombre: "Integridad de la barrera de difusión alveolocapilar ($DLCO$ sin enfisema)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En la bronquitis crónica predomina la inflamación de la vía aérea (↑índice de Reid, hipersecreción de moco, bronquiolitis obstructiva → ↑resistencia y bajo $V/Q$). La hipoxemia crónica estimula $EPO$ (policitemia secundaria que facilita la cianosis visible) y VPH sostenida (hipertensión pulmonar y cor pulmonale), mientras la $DLCO$ se preserva relativamente si no hay enfisema destructivo significativo.",
                    descarte: "La cianosis aparece cuando la hemoglobina desoxigenada capilar supera $\\sim 5\\text{ g/dL}$; la policitemia secundaria hace que estos pacientes se vuelvan cianóticos con mayor facilidad que un paciente anémico.",
                    perla: "Comparación clásica dentro del EPOC: enfisema puro = ↓$DLCO$, ↑compliance marcada, menos hipercapnia inicial; bronquitis crónica pura = $DLCO$ relativamente preservada, más hipoxemia/hipercapnia, policitemia y cor pulmonale precoz."
                }
            },
            {
                vineta: "Mujer de 51 años con obesidad mórbida ($IMC = 46\\text{ kg/m}^2$) presenta somnolencia diurna, hipoventilación crónica con $PaCO_2 = 52\\text{ mmHg}$, $HCO_3^- = 30\\text{ mEq/L}$ y tórax con carga adiposa pesada, pero con parénquima pulmonar intrínsecamente sano (síndrome de hipoventilación por obesidad).",
                consigna: "Predice las alteraciones de la mecánica torácica y de volúmenes pulmonares en esta restricción extrapulmonar:",
                parametros: [
                    { nombre: "Distensibilidad (compliance) de la pared torácica y diafragma", esperado: "down" },
                    { nombre: "Volumen de reserva espiratorio ($VRE$) y capacidad residual funcional ($CRF$)", esperado: "down" },
                    { nombre: "Trabajo respiratorio en decúbito supino y colapso de bases pulmonares", esperado: "up" },
                    { nombre: "Reabsorción renal compensatoria de bicarbonato ($HCO_3^-$)", esperado: "up" },
                    { nombre: "Distensibilidad elástica intrínseca del parénquima pulmonar sano", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La carga mecánica abdominal y torácica reduce la distensibilidad de la pared (no del tejido pulmonar en sí) y desploma el $VRE$ y la $CRF$, favoreciendo cierre prematuro de vías aéreas basales al acostarse y aumentando el trabajo respiratorio → hipoventilación alveolar crónica (↑$PaCO_2$, compensada con ↑$HCO_3^-$ renal).",
                    descarte: "En la obesidad mórbida el parámetro volumétrico más precoz y marcadamente reducido es el volumen de reserva espiratorio ($VRE$) y la $CRF$, manteniendo normal la relación $FEV_1/FVC$.",
                    perla: "Elevar la cabecera o ventilar con presión positiva (BiPAP/CPAP) contrarresta el colapso de vías aéreas superiores y basales, restaurando la $CRF$ y reduciendo la $PaCO_2$."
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
            },
            {
                vineta: "Un andinista sano asciende rápidamente a $4.300\\text{ m}$ de altitud, donde la presión barométrica cae a $445\\text{ mmHg}$. A las 24 horas presenta cefalea, taquipnea, $PaO_2 = 47\\text{ mmHg}$, $PaCO_2 = 27\\text{ mmHg}$ y $pH = 7.50$.",
                consigna: "Predice las variables atmosféricas, ventilatorias y vasculares pulmonares en la hipoxia aguda de altitud:",
                parametros: [
                    { nombre: "Fracción inspirada de oxígeno ambiental ($FiO_2 = 0.21$)", esperado: "same" },
                    { nombre: "Presión inspirada de $O_2$ ($PiO_2$) y presión alveolar ($PAO_2$)", esperado: "down" },
                    { nombre: "Ventilación minuto (estímulo de cuerpos carotídeos) y lavado de $CO_2$", esperado: "up" },
                    { nombre: "Gradiente alvéolo-arterial de oxígeno ($P(A\\text{-}a)O_2$) en pulmón sano", esperado: "same" },
                    { nombre: "Presión arterial pulmonar media por VPH difusa (riesgo de edema de altura)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En altura la $FiO_2$ sigue siendo exactamente $21\\%$, pero cae la presión barométrica → bajan $PiO_2$, $PAO_2$ y $PaO_2$ manteniendo un gradiente $P(A\\text{-}a)O_2$ normal. Los quimiorreceptores carotídeos disparan hiperventilación (↓$PaCO_2$, alcalosis respiratoria) y la hipoxia alveolar difusa gatilla vasoconstricción pulmonar hipóxica generalizada (↑presión arterial pulmonar, riesgo de HAPE).",
                    descarte: "La hipoxia en la montaña no ocurre porque haya 'menor porcentaje de oxígeno en el aire', sino por menor presión barométrica total; además, para aclimatarse en días, el riñón debe excretar $HCO_3^-$ (no retenerlo).",
                    perla: "La acetazolamida facilita la aclimatación a la altura al inhibir la anhidrasa carbónica renal, provocando bicarbonaturia y una acidosis metabólica leve que libera el freno alcalótico sobre el centro respiratorio."
                }
            },
            {
                vineta: "Hombre de 41 años es rescatado de un incendio en un recinto cerrado con cefalea, confusión y niveles de carboxihemoglobina ($COHb$) del $38\\%$ por intoxicación aguda por monóxido de carbono ($CO$), sin edema pulmonar asociado.",
                consigna: "Predice cómo altera el monóxido de carbono el transporte sanguíneo y la entrega tisular de oxígeno:",
                parametros: [
                    { nombre: "Presión parcial de $O_2$ disuelto en plasma ($PaO_2$ en pulmón sano)", esperado: "same" },
                    { nombre: "Contenido arterial total de oxígeno ($CaO_2$) transportado en sangre", esperado: "down" },
                    { nombre: "Valor de $P_{50}$ de la hemoglobina remanente (desviación a la izquierda)", esperado: "down" },
                    { nombre: "Descarga efectiva de $O_2$ desde la hemoglobina hacia tejidos periféricos", esperado: "down" },
                    { nombre: "Velocidad de eliminación de $COHb$ al administrar $O_2$ al $100\\%$ / hiperbárico", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El $CO$ posee afinidad $\\sim 240$ veces superior a la del $O_2$ por la hemoglobina → desplaza al $O_2$ desplomando el $CaO_2$ y además desvía la curva de la hemoglobina restante hacia la izquierda (↓$P_{50}$, impidiendo soltar $O_2$ en los tejidos). Sin embargo, el $O_2$ disuelto físicamente en el plasma ($PaO_2$) permanece normal si el pulmón está sano.",
                    descarte: "Un oxímetro de pulso convencional confunde la $COHb$ con oxihemoglobina y marca una $SpO_2$ falsamente normal ($98\\%$); el diagnóstico exige co-oximetría arterial, no oximetría estándar ni $PaO_2$.",
                    perla: "El $O_2$ al $100\\%$ reduce la vida media de la $COHb$ de $\\sim 4\\text{–}5\\text{ horas}$ (aire ambiental) a menos de $1\\text{ hora}$ (y $\\sim 20\\text{ min}$ en cámara hiperbárica)."
                }
            },
            {
                vineta: "Durante una carrera intensa, la sangre atraviesa los capilares del músculo esquelético activo, donde la temperatura local aumenta, el pH cae por ácido láctico, sube la $PCO_2$ y se eleva el $2,3\\text{-BPG}$ (efecto Bohr).",
                consigna: "Predice los cambios en la curva de disociación de la oxihemoglobina y en la entrega tisular de $O_2$:",
                parametros: [
                    { nombre: "Valor de $P_{50}$ (desplazamiento de la curva hacia la derecha)", esperado: "up" },
                    { nombre: "Afinidad de la hemoglobina por el $O_2$ en los capilares musculares", esperado: "down" },
                    { nombre: "Descarga neta de oxígeno desde el eritrocito hacia las mitocondrias", esperado: "up" },
                    { nombre: "Estabilización de la conformación tensa (T / desoxi) de la hemoglobina", esperado: "up" },
                    { nombre: "Capacidad máxima total de transporte de $O_2$ (a igual concentración de $Hb$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El aumento de $H^+$ (↓pH), $CO_2$, temperatura y $2,3\\text{-BPG}$ estabilizan la forma T (tensa) de la hemoglobina → desvían la curva a la derecha (↑$P_{50}$, ↓afinidad) → facilitan enormemente la descarga de $O_2$ justo en los tejidos metabólicamente más activos, sin alterar la capacidad máxima de carga que depende solo de la concentración de hemoglobina ($1.34 \\times [Hb]$).",
                    descarte: "Recuerda la regla nemotécnica 'CADET, face Right': ↑$CO_2$, ↑Ácido ($H^+$), ↑$2,3\\text{-DPG}$, ↑Ejercicio, ↑Temperatura desplazan la curva hacia la derecha (mayor $P_{50}$, menor afinidad, mayor entrega tisular).",
                    perla: "En los capilares pulmonares ocurre el proceso inverso: al eliminarse $CO_2$ y subir el pH, la curva se corre a la izquierda aumentando la afinidad para cargar $O_2$."
                }
            },
            {
                vineta: "Mujer de 32 años con anemia ferropénica severa ($Hb = 6.2\\text{ g/dL}$) consulta por disnea de esfuerzo y palpitaciones. Su radiografía de tórax, espirometría y membrana alveolocapilar son completamente normales.",
                consigna: "Predice cómo se comportan las variables de oxigenación arterial y compensación hemodinámica en la anemia severa:",
                parametros: [
                    { nombre: "Presión parcial arterial de $O_2$ disuelto ($PaO_2$) en pulmón sano", esperado: "same" },
                    { nombre: "Porcentaje de saturación arterial de la hemoglobina disponible ($SatO_2$)", esperado: "same" },
                    { nombre: "Contenido arterial total de oxígeno ($CaO_2 = 1.34 \\cdot Hb \\cdot SatO_2 + 0.003 \\cdot PaO_2$)", esperado: "down" },
                    { nombre: "Gasto cardíaco compensatorio y concentración eritrocitaria de $2,3\\text{-BPG}$", esperado: "up" },
                    { nombre: "Saturación venosa mixta de oxígeno ($SvO_2$) por mayor extracción tisular", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Trampa clásica de fisiología respiratoria: como los pulmones están sanos, el $O_2$ difunde bien al plasma ($PaO_2$ normal $\\approx 95\\text{ mmHg}$) y satura al $98\\%$ la poca hemoglobina existente ($SatO_2$ normal). Sin embargo, al caer $[Hb]$ a menos de la mitad se desploma el $CaO_2$ (hipoxia anémica) → el organismo compensa subiendo el gasto cardíaco, el $2,3\\text{-BPG}$ (↑descarga) y la extracción periférica (↓$SvO_2$).",
                    descarte: "La oximetría de pulso ($SatO_2\\text{ }99\\%$) y la $PaO_2$ normales no garantizan una entrega adecuada de oxígeno a los tejidos cuando la hemoglobina es de $6.2\\text{ g/dL}$.",
                    perla: "Más del $98\\%$ del oxígeno en sangre viaja unido a hemoglobina; el oxígeno disuelto ($0.003 \\times PaO_2$) aporta menos de $0.3\\text{ mL } O_2/\\text{dL}$ en aire ambiental."
                }
            },
            {
                vineta: "Paciente de 64 años con neumonía crítica por SARS-CoV-2 desarrolla disfunción endotelial severa (endotelitis), dímero D de $9.200\\text{ ng/mL}$, microtrombosis capilar alveolar extensa y sobrecarga aguda del ventrículo derecho, con función ventricular izquierda conservada.",
                consigna: "Predice las alteraciones del eje $ACE2$, microvasculatura pulmonar y presiones cardíacas:",
                parametros: [
                    { nombre: "Disponibilidad funcional de $ACE2$ de superficie (internalizado con el virus)", esperado: "down" },
                    { nombre: "Relación local Angiotensina II (proinflamatoria) / Ang-(1-7) (protectora)", esperado: "up" },
                    { nombre: "Microtrombosis capilar (inmunotrombosis por NETs) y espacio muerto ($V_D/V_T$)", esperado: "up" },
                    { nombre: "Resistencia vascular pulmonar ($RVP$) y poscarga del ventrículo derecho", esperado: "up" },
                    { nombre: "Presión capilar pulmonar en cuña ($PCP$, sin falla ventricular izquierda)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La unión viral internaliza $ACE2$, rompiendo el equilibrio hacia exceso local de Angiotensina II (inflamación, vasoconstricción, lesión endotelial) y activación procoagulante (NETs/microtrombos) → oclusión capilar ($Q \\to 0$) que dispara el espacio muerto fisiológico y la $RVP$ (sobrecarga del VD), manteniendo normal la $PCP$ porque el VI está sano.",
                    descarte: "La sobrecarga ventricular derecha en COVID-19 grave obedece a aumento precapilar de la $RVP$ por microtrombosis e hipoxia, no a insuficiencia ventricular izquierda ($PCP$ elevada).",
                    perla: "En las neumonías virales graves con endotelitis coexisten simultáneamente unidades con shunt ($V/Q = 0$, alvéolos inundados) y unidades con espacio muerto ($V/Q = \\infty$, capilares trombosados)."
                }
            },
            {
                vineta: "Un recién nacido prematuro de 28 semanas de gestación (antes de la maduración plena de los neumocitos tipo II) desarrolla taquipnea severa, quejido espiratorio, retracción intercostal e hipoxemia progresiva a las 2 horas de nacer (síndrome de distrés respiratorio neonatal).",
                consigna: "Aplica la Ley de Laplace ($P = \\frac{2T}{r}$) para predecir los cambios mecánicos y de intercambio por déficit de surfactante:",
                parametros: [
                    { nombre: "Síntesis alveolar de surfactante (dipalmitoilfosfatidilcolina)", esperado: "down" },
                    { nombre: "Tensión superficial ($T$) en la interfaz aire-líquido alveolar", esperado: "up" },
                    { nombre: "Presión de colapso ($P = 2T/r$) en alvéolos pequeños al final de la espiración", esperado: "up" },
                    { nombre: "Distensibilidad pulmonar estática y capacidad residual funcional ($CRF$)", esperado: "down" },
                    { nombre: "Atelectasias difusas, cortocircuito intrapulmonar ($V/Q = 0$) e hipoxemia", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Fisiológicamente, el surfactante reduce más la tensión superficial ($T$) cuanto menor es el radio ($r$), estabilizando los alvéolos pequeños. Sin surfactante sube $T$ → por la Ley de Laplace ($P = 2T/r$) los alvéolos pequeños colapsan en cada espiración → desplome de distensibilidad y $CRF$, atelectasias difusas, membranas hialinas y shunt masivo.",
                    descarte: "El quejido espiratorio del prematuro no es un simple signo de dolor: el recién nacido cierra parcialmente la glotis al espirar para generar auto-PEEP fisiológica e intentar impedir el colapso alveolar.",
                    perla: "Los corticoides antenatales administrados a la madre aceleran la maduración de neumocitos tipo II y la síntesis de surfactante (aumentando la relación lecitina/esfingomielina en líquido amniótico)."
                }
            },
            {
                vineta: "Mujer de 70 años con falla ventricular izquierda aguda desarrolla edema pulmonar agudo cardiogénico con presión capilar pulmonar en cuña ($PCP$) de $30\\text{ mmHg}$, crepitaciones difusas y $SatO_2$ de $84\\%$, sin infección ni inflamación pulmonar previa.",
                consigna: "Predice las fuerzas de Starling pulmonares y el intercambio en este edema hidrostático (contrastándolo con el SDRA):",
                parametros: [
                    { nombre: "Presión hidrostática capilar pulmonar ($P_c$) y $PCP$", esperado: "up" },
                    { nombre: "Filtración de trasudado pobre en proteínas hacia intersticio y alvéolos", esperado: "up" },
                    { nombre: "Gradiente $P(A\\text{-}a)O_2$ y cortocircuito intrapulmonar por alvéolos inundados", esperado: "up" },
                    { nombre: "Presión arterial de oxígeno ($PaO_2$)", esperado: "down" },
                    { nombre: "Integridad estructural inicial de la membrana alveolocapilar (sin inflamación)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La hipertensión venosa pulmonar eleva $P_c$ sobre la presión oncótica plasmática ($>25\\text{ mmHg}$) y satura el drenaje linfático → trasudación de líquido pobre en proteínas hacia el intersticio y luego al espacio alveolar (shunt $V/Q = 0$, ↑$P(A\\text{-}a)O_2$, ↓$PaO_2$), con la barrera alveolocapilar inicialmente intacta.",
                    descarte: "Comparación crítica: Edema cardiogénico = $PCP > 18\\text{ mmHg}$, trasudado pobre en proteínas, membrana inicialmente sana; SDRA = $PCP \\le 18\\text{ mmHg}$, exudado rico en proteínas, ruptura inflamatoria de la barrera.",
                    perla: "En el edema pulmonar hidrostático el líquido se acumula primero en el intersticio peribroncovascular (líneas B de Kerley en radiografía) y solo al saturarse los linfáticos inunda los alvéolos."
                }
            },
            {
                vineta: "En un paciente con SDRA moderado-grave ventilado mecánicamente (hipoxemia refractaria por colapso alveolar bibasal y shunt del $35\\%$), el equipo intensivo aumenta de forma titulada la presión positiva al final de la espiración (PEEP) de $5$ a $14\\text{ cmH}_2\\text{O}$.",
                consigna: "Predice los efectos respiratorios y hemodinámicos esperados al incrementar la PEEP:",
                parametros: [
                    { nombre: "Reclutamiento de alvéolos colapsados y capacidad residual funcional ($CRF$)", esperado: "up" },
                    { nombre: "Fracción de cortocircuito (shunt) intrapulmonar ($V/Q = 0$)", esperado: "down" },
                    { nombre: "Oxigenación arterial ($PaO_2$ y relación $PaO_2/FiO_2$)", esperado: "up" },
                    { nombre: "Presión intratorácica media durante el ciclo ventilatorio", esperado: "up" },
                    { nombre: "Retorno venoso al corazón derecho (riesgo de hipotensión si hay hipovolemia)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La PEEP mantiene una presión positiva supraatmosférica al terminar la espiración, evitando el colapso cíclico alveolar y reclutando unidades cerradas (↑$CRF$) → cae la fracción de shunt y sube la $PaO_2$. Sin embargo, elevar la presión intratorácica comprime las venas cavas reduciendo el retorno venoso (precarga del VD), lo que puede bajar la PA si el paciente está hipovolémico.",
                    descarte: "Una PEEP excesiva también puede sobredistender los alvéolos sanos comprimiendo sus capilares (↑espacio muerto y ↑$RVP$ sobre el VD) y aumentar el riesgo de barotrauma (neumotórax).",
                    perla: "La ventilación protectora en SDRA combina volumen corriente bajo ($6\\text{ mL/kg}$ de peso predicho) para evitar volutrauma con PEEP titulada para prevenir atelectrauma y mejorar el reclutamiento."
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
                    cadena: "La prolactina elevada inhibe directamente las neuronas hipotalámicas de kisspeptina/$GnRH$ → caen $LH$ y $FSH$ → hipogonadismo hipogonadotrópico (↓estradiol → amenorrea y pérdida ósea). Como el control fisiológico de la prolactina es tónicamente inhibitorio vía dopamina ($D_2$) tuberoinfundibular, los agonistas dopaminérgicos frenan la secreción y encogen el tumor.",
                    descarte: "A diferencia de casi todas las hormonas adenohipofisarias, la sección del tallo hipofisario hace subir la prolactina (al cortar el freno de dopamina) mientras hace caer $GH$, $TSH$, $ACTH$, $LH$ y $FSH$.",
                    perla: "Los fármacos antagonistas de dopamina $D_2$ (antipsicóticos típicos, metoclopramida) reproducen exactamente este cuadro al levantar el freno hipotalámico sobre los lactotrofos."
                }
            },
            {
                vineta: "Hombre de 47 años consulta por cefalea frontal, hemianopsia bitemporal y pérdida de libido. La resonancia muestra un macroadenoma hipofisario no funcionante que comprime el quiasma óptico y el tallo hipofisario (efecto tallo).",
                consigna: "Predice cómo responde cada eje adenohipofisario y la aldosterona ante la compresión del tallo:",
                parametros: [
                    { nombre: "Llegada de dopamina tuberoinfundibular (freno $D_2$) a los lactotrofos", esperado: "down" },
                    { nombre: "Concentración sérica de prolactina (elevación moderada por efecto tallo)", esperado: "up" },
                    { nombre: "Secreción adenohipofisaria de $GH$, $LH/FSH$, $TSH$ y $ACTH$", esperado: "down" },
                    { nombre: "Concentración plasmática de testosterona total y $T_4$ libre", esperado: "down" },
                    { nombre: "Regulación basal de aldosterona por Angiotensina II y $K^+$ (zona glomerulosa)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La compresión del tallo interrumpe la circulación porta hipofisaria: al privarse de factores liberadores hipotalámicos ($GHRH$, $GnRH$, $TRH$, $CRH$) caen $GH$, $LH/FSH$, $TSH$ y $ACTH$, pero al cortarse la dopamina inhibitoria sube moderadamente la prolactina (usualmente $<150\\text{ ng/mL}$). La zona glomerulosa suprarrenal depende del eje SRAA y mantiene la aldosterona basal.",
                    descarte: "No todas las hormonas adenohipofisarias bajan al lesionar el tallo: la prolactina es la única bajo control tónico inhibitorio hipotalámico y por eso sube ante compresión o sección del tallo.",
                    perla: "Una prolactina $>200\\text{–}250\\text{ ng/mL}$ orienta a un macroprolactinoma secretor verdadero; valores entre $30\\text{ y }150\\text{ ng/mL}$ con masa grande sugieren efecto tallo por un adenoma no funcionante."
                }
            },
            {
                vineta: "Niño de 6 años con talla muy baja armónica presenta niveles plasmáticos elevados de hormona del crecimiento ($GH$), pero $IGF\\text{-}1$ muy bajo que no asciende tras inyectar $GH$ recombinante exógena (síndrome de Laron).",
                consigna: "Predice el estado de cada eslabón de la vía de señalización del eje somatotropo:",
                parametros: [
                    { nombre: "Señalización intracelular $JAK2/STAT5$ del receptor hepático de $GH$", esperado: "down" },
                    { nombre: "Síntesis hepática y niveles circulantes de $IGF\\text{-}1$", esperado: "down" },
                    { nombre: "Retroalimentación negativa de $IGF\\text{-}1$ sobre somatotrofos hipofisarios", esperado: "down" },
                    { nombre: "Secreción hipofisaria basal y plasmática de $GH$", esperado: "up" },
                    { nombre: "Respuesta de crecimiento lineal al administrar $IGF\\text{-}1$ recombinante directo", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El síndrome de Laron es una resistencia hormonal por mutación con pérdida de función del receptor de $GH$ (vía $JAK2/STAT5$). Sin señalización hepática no se produce $IGF\\text{-}1$ (talla baja armónica sin respuesta a $GH$ exógena) y se pierde el freno negativo sobre la hipófisis (↑$GH$). Administrar $IGF\\text{-}1$ recombinante sortea el receptor defectuoso y recupera el crecimiento.",
                    descarte: "En el déficit hipofisario clásico de $GH$ tanto $GH$ como $IGF\\text{-}1$ están bajos y el niño responde rápido a $GH$ recombinante; aquí la $GH$ está alta con $IGF\\text{-}1$ bajo.",
                    perla: "Firma universal de resistencia de receptor hormonal: clínica de déficit biológico + niveles plasmáticos elevados de la hormona + falla de respuesta al administrarla exógenamente."
                }
            },
            {
                vineta: "Mujer de 31 años sufre una hemorragia obstétrica masiva durante el parto con shock hipovolémico prolongado. En el puerperio presenta incapacidad total para lactar (agalactia), amenorrea persistente, fatiga severa e intolerancia al frío (síndrome de Sheehan).",
                consigna: "Predice el perfil endocrino de esta necrosis isquémica de la adenohipófisis posparto:",
                parametros: [
                    { nombre: "Secreción adenohipofisaria de prolactina posparto (agalactia precoz)", esperado: "down" },
                    { nombre: "Secreción de $LH$, $FSH$, $TSH$ y $ACTH$ por necrosis anterior", esperado: "down" },
                    { nombre: "Niveles séricos de cortisol matinal, $T_4$ libre y estradiol", esperado: "down" },
                    { nombre: "Pigmentación mucocutánea (ausencia de exceso de $ACTH/POMC$)", esperado: "same" },
                    { nombre: "Secreción basal de aldosterona regulada por el eje SRAA", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Durante el embarazo la adenohipófisis se hipertrofia (especialmente lactotrofos) sin expandir proporcionalmente su irrigación portal → un shock hemorrágico provoca infarto isquémico (Sheehan). El primer signo es la agalactia (↓prolactina), seguido de hipogonadismo, hipotiroidismo e insuficiencia suprarrenal central (↓$ACTH$, por lo que no hay hiperpigmentación ni hiperkalemia grave al conservarse aldosterona).",
                    descarte: "Al iniciar reemplazo hormonal en panhipopituitarismo siempre se repone primero hidrocortisona (cortisol) antes que levotiroxina ($T_4$), pues dar $T_4$ sola acelera el metabolismo del cortisol y puede precipitar crisis suprarrenal.",
                    perla: "La neurohipófisis tiene irrigación arterial directa (arteria hipofisaria inferior), por lo que en el síndrome de Sheehan rara vez ocurre diabetes insípida central severa."
                }
            },
            {
                vineta: "Mujer de 25 años consulta por oligomenorrea, acné, hirsutismo facial, sobrepeso e infertilidad. Su laboratorio evidencia hiperinsulinemia basal, testosterona libre alta y ecografía ovárica con múltiples folículos periféricos (síndrome de ovario poliquístico, SOP).",
                consigna: "Predice la dirección de los ejes neuroendocrino, ovárico y hepático en el SOP:",
                parametros: [
                    { nombre: "Frecuencia pulsátil de $GnRH$ y relación hipofisaria $LH/FSH$", esperado: "up" },
                    { nombre: "Síntesis de andrógenos en células de la teca (sinergia $LH$ + insulina)", esperado: "up" },
                    { nombre: "Síntesis hepática de globulina fijadora de hormonas sexuales ($SHBG$)", esperado: "down" },
                    { nombre: "Fracción biológicamente libre de testosterona circulante", esperado: "up" },
                    { nombre: "Ovulación cíclica y producción lútea de progesterona", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Pulsos rápidos de $GnRH$ elevan $LH$ sobre $FSH$ ($LH/FSH > 2$) → exceso de andrógenos tecales y detención folicular (anovulación y ↓progesterona). En paralelo, la hiperinsulinemia por resistencia insulínica potencia la producción androgénica tecal e inhibe la síntesis hepática de $SHBG$, disparando la testosterona libre.",
                    descarte: "La $FSH$ no supera $40\\text{ mUI/L}$ en el SOP (eso define falla ovárica primaria); además, la exposición crónica del endometrio a estrógenos derivados de aromatización periférica sin oposición de progesterona eleva el riesgo de hiperplasia endometrial.",
                    perla: "Bajar la hiperinsulinemia (dieta, ejercicio o metformina) eleva la $SHBG$, reduce la testosterona libre y suele restablecer ciclos ovulatorios."
                }
            },
            {
                vineta: "Adolescente de 17 años con fenotipo femenino, desarrollo mamario normal, ausencia de vello axilar/púbico y amenorrea primaria presenta cariotipo $46,XY$, testículos intraabdominales y ausencia de útero (síndrome de insensibilidad completa a andrógenos).",
                consigna: "Predice el perfil hormonal y de diferenciación genital por pérdida de función del receptor androgénico:",
                parametros: [
                    { nombre: "Señalización nuclear de testosterona y dihidrotestosterona (receptor mutado)", esperado: "down" },
                    { nombre: "Secreción de hormona antimülleriana ($AMH$) por células de Sertoli (sin útero)", esperado: "same" },
                    { nombre: "Secreción hipofisaria de $LH$ (ausencia de retroalimentación androgénica)", esperado: "up" },
                    { nombre: "Concentración sérica de testosterona total producida por células de Leydig", esperado: "up" },
                    { nombre: "Aromatización periférica de testosterona a estradiol (desarrollo mamario)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Los testículos fetales $46,XY$ funcionan normalmente: las células de Sertoli producen $AMH$ (regresión de conductos de Müller → sin útero ni trompas) y las de Leydig producen testosterona. Al estar mutado el receptor nuclear de andrógenos (ligado al X), fallan la virilización y el feedback negativo hipofisario (↑$LH$ → ↑testosterona), y el exceso de testosterona se aromatiza a estrógenos desarrollando mamas en la pubertad.",
                    descarte: "No se trata de ausencia testicular ni de falla hipofisaria: si faltaran testículos o $LH$, la testosterona estaría muy baja y no elevada.",
                    perla: "Tras la pubertad se recomienda gonadectomía de los testículos intraabdominales debido al mayor riesgo de tumores de células germinales (gonadoblastoma/seminoma)."
                }
            },
            {
                vineta: "Mujer de 33 años consulta por amenorrea secundaria de 1 año, bochornos nocturnos y sequedad vaginal. El laboratorio muestra $FSH = 68\\text{ mUI/L}$, $LH = 44\\text{ mUI/L}$ y estradiol indetectable (insuficiencia ovárica primaria / menopausia precoz).",
                consigna: "Predice el comportamiento del eje hipotálamo-hipófisis-ovario en el hipogonadismo primario:",
                parametros: [
                    { nombre: "Reserva de folículos ováricos y secreción de estradiol e inhibina B", esperado: "down" },
                    { nombre: "Retroalimentación negativa ovárica sobre hipotálamo y gonadotrofos", esperado: "down" },
                    { nombre: "Concentración plasmática de gonadotropinas ($FSH$ y $LH$)", esperado: "up" },
                    { nombre: "Resorción ósea osteoclástica (pérdida del freno estrogénico sobre $RANKL$)", esperado: "up" },
                    { nombre: "Secreción basal de $TSH$ y prolactina (en falla ovárica aislada)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Falla gonadal primaria (hipogonadismo hipergonadotrópico): al agotarse los folículos caen estradiol e inhibina B → se libera el freno sobre la hipófisis disparando $FSH$ ($>40\\text{ mUI/L}$) y $LH$. El hipoestrogenismo sostenido eleva $RANKL$ y la resorción ósea (riesgo temprano de osteoporosis) y genera síntomas vasomotores por inestabilidad termorreguladora hipotalámica.",
                    descarte: "El dato clave que diferencia falla ovárica primaria de amenorrea hipotalámica o prolactinoma es el nivel de $FSH/LH$: muy elevadas en falla ovárica primaria, bajas en causas centrales.",
                    perla: "La inhibina B producida por las células de la granulosa ejerce retroalimentación negativa selectiva sobre la $FSH$, por lo que la $FSH$ sube precozmente cuando cae la reserva folicular."
                }
            },
            {
                vineta: "Varón de 19 años consulta por ausencia de desarrollo puberal, testículos pequeños y pérdida congénita del olfato (anosmia). El laboratorio muestra testosterona muy baja junto con niveles bajos de $LH$ y $FSH$ (síndrome de Kallmann).",
                consigna: "Predice el perfil del eje gonadal en este hipogonadismo hipogonadotrópico congénito:",
                parametros: [
                    { nombre: "Migración embrionaria de neuronas de $GnRH$ desde la placoda olfatoria", esperado: "down" },
                    { nombre: "Secreción pulsátil hipotalámica de $GnRH$", esperado: "down" },
                    { nombre: "Secreción hipofisaria de $LH$ y $FSH$", esperado: "down" },
                    { nombre: "Síntesis testicular basal de testosterona y espermatogénesis", esperado: "down" },
                    { nombre: "Capacidad intrínseca de células de Leydig para responder a $LH$/$hCG$ exógena", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Las neuronas productoras de $GnRH$ migran durante el desarrollo embrionario junto a las fibras del nervio olfatorio hacia el hipotálamo; la falla migratoria (mutaciones como $ANOS1/KAL1$) produce anosmia + déficit aislado de $GnRH$ → ↓$LH$/$FSH$ → ↓testosterona y falta de pubertad. Como el testículo es intrínsecamente sano, responde a terapia pulsátil con $GnRH$ o gonadotropinas.",
                    descarte: "En el síndrome de Klinefelter ($47,XXY$, falla testicular primaria) la testosterona también es baja pero $LH$ y $FSH$ están muy elevadas, y el olfato es normal.",
                    perla: "La asociación de pubertad retrasada + $LH/FSH$ bajas + anosmia apunta directamente a síndrome de Kallmann."
                }
            },
            {
                vineta: "Hombre de 68 años con cáncer de próstata metastásico hormonosensible recibe inyecciones mensuales de depósito de un agonista de $GnRH$ de liberación continua (leuprolida) para lograr castración médica sostenida.",
                consigna: "Predice el efecto paradójico de la estimulación continua (no pulsátil) de receptores de $GnRH$ tras la tercera semana:",
                parametros: [
                    { nombre: "Sensibilidad y densidad de receptores de $GnRH$ en gonadotrofos (desensibilización)", esperado: "down" },
                    { nombre: "Secreción sostenida hipofisaria de $LH$ y $FSH$ tras el pico inicial", esperado: "down" },
                    { nombre: "Síntesis testicular de testosterona circulante", esperado: "down" },
                    { nombre: "Estímulo proliferativo dependiente de andrógenos en el tumor prostático", esperado: "down" },
                    { nombre: "Secreción adenohipofisaria de $TSH$ y $ACTH$ (ejes no gonadotropos)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La fisiología del eje gonadal exige liberación pulsátil de $GnRH$ para mantener activos a los gonadotrofos. Al exponerlos a un agonista continuo (leuprolida), tras un breve repunte inicial ('flare' de la primera semana), los receptores de $GnRH$ se desensibilizan e internalizan → supresión profunda de $LH$, $FSH$ y testosterona sin afectar a tirotrofos ni corticotrofos.",
                    descarte: "No confundir el modo de administración: $GnRH$ en pulsos estimula la fertilidad (ej. síndrome de Kallmann); un análogo de $GnRH$ en infusión continua suprime por completo el eje gonadal.",
                    perla: "Durante los primeros días con leuprolida se suele asociar un antiandrógeno (como bicalutamida) para bloquear el pico transitorio inicial de testosterona ('flare') que podría agravar metástasis óseas."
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
                    descarte: "En la fase temprana de resistencia a la insulina la insulinemia está elevada (hiperinsulinemia compensatoria), no baja; la diabetes clínica aparece cuando la célula $\\beta$ claudica por glucotoxicidad y lipotoxicidad.",
                    perla: "La acantosis nigricans (placas oscuras aterciopeladas en cuello/axilas) ocurre porque los niveles muy altos de insulina activan de forma cruzada receptores de $IGF\\text{-}1$ en queratinocitos y fibroblastos dérmicos."
                }
            },
            {
                vineta: "Adulto mayor de 74 años con DM2 e infección urinaria ingresa obnubilado y muy deshidratado, con glicemia de $890\\text{ mg/dL}$, osmolaridad efectiva de $365\\text{ mOsm/kg}$, $pH = 7.36$, $HCO_3^- = 22\\text{ mEq/L}$ y cetonas casi negativas (estado hiperosmolar hiperglucémico).",
                consigna: "Predice los parámetros metabólicos, renales y neurológicos en el estado hiperosmolar hiperglucémico:",
                parametros: [
                    { nombre: "Glucosuria osmótica inicial y pérdida acumulada de agua libre ($8\\text{–}10\\text{ L}$)", esperado: "up" },
                    { nombre: "Velocidad de filtración glomerular ($VFG$) al agravarse la hipovolemia", esperado: "down" },
                    { nombre: "Osmolaridad plasmática efectiva y deshidratación celular neuronal", esperado: "up" },
                    { nombre: "Volumen intracelular neuronal (causando letargo y coma)", esperado: "down" },
                    { nombre: "Acidosis metabólica cetónica severa (frenada por insulina portal residual)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La escasa insulina portal remanente en la DM2 todavía alcanza para inhibir la lipólisis adiposa y evitar cetoacidosis severa ($pH$ y $HCO_3^-$ casi sin cambios), pero no frena la hiperglicemia ni la diuresis osmótica. Al desplomarse la $VFG$ por deshidratación se cierra la válvula de escape renal de glucosa, disparando la osmolaridad ($>320\\text{ mOsm/kg}$) y deshidratando las neuronas.",
                    descarte: "En el coma hiperosmolar las neuronas sufren encogimiento osmótico por pérdida de agua (no edema cerebral), y el compromiso de conciencia correlaciona con la osmolaridad efectiva.",
                    perla: "Por el efecto osmótico de la hiperglicemia que saca agua de las células al plasma, el $Na^+$ sérico medido está falsamente diluido y debe corregirse sumando $\\sim 1.6\\text{–}2.4\\text{ mEq/L}$ por cada $100\\text{ mg/dL}$ de glucosa sobre $100$."
                }
            },
            {
                vineta: "Tras ingerir una comida rica en carbohidratos, la glicemia sube de $85$ a $145\\text{ mg/dL}$ y las células $\\beta$ pancreáticas ejecutan la cascada fisiológica de acoplamiento estímulo-secreción de insulina (misma vía que explotan las sulfonilureas).",
                consigna: "Predice la secuencia bioeléctrica e intracelular dentro de la célula $\\beta$ pancreática:",
                parametros: [
                    { nombre: "Entrada de glucosa vía $GLUT2$, fosforilación por glucocinasa y razón $ATP/ADP$", esperado: "up" },
                    { nombre: "Conductancia (apertura) de canales de potasio sensibles a ATP ($K_{ATP}$)", esperado: "down" },
                    { nombre: "Despolarización de membrana y entrada de $Ca^{2+}$ por canales voltaje-dependientes", esperado: "up" },
                    { nombre: "Exocitosis equimolar de insulina madura y péptido C hacia la vena porta", esperado: "up" },
                    { nombre: "Secreción paracrina de glucagón por células $\\alpha$ vecinas", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La glucosa entra vía $GLUT2$ (independiente de insulina) y la glucocinasa (sensor de glucosa) eleva la razón $ATP/ADP$ → cierre de canales $K_{ATP}$ → retención de cargas positivas y despolarización → apertura de canales de $Ca^{2+}$ tipo L → exocitosis de vesículas con insulina y péptido C en proporción $1:1$, frenando paracrinamente a las células $\\alpha$ (↓glucagón).",
                    descarte: "El cierre (no la apertura) de los canales $K_{ATP}$ es lo que despolariza a la célula $\\beta$; fármacos como diazóxido abren $K_{ATP}$ hiperpolarizando la célula y bloqueando la secreción de insulina.",
                    perla: "Las sulfonilureas (ej. glibenclamida) se unen a la subunidad $SUR1$ y cierran directamente los canales $K_{ATP}$ sin depender de la glicemia, razón por la cual conllevan riesgo real de hipoglicemia."
                }
            },
            {
                vineta: "Enfermera de 30 años ingresa a urgencias sudorosa, taquicárdica y confusa con glicemia de $36\\text{ mg/dL}$. Al tomar muestra crítica antes de dar glucosa se detecta insulinemia sérica muy elevada ($62\\text{ }\\mu\\text{UI/mL}$) acompañada de péptido C indetectable (hipoglicemia por insulina exógena).",
                consigna: "Predice el perfil hormonal y metabólico que diferencia la inyección de insulina exógena de un insulinoma:",
                parametros: [
                    { nombre: "Concentración sérica de insulina medida en plasma", esperado: "up" },
                    { nombre: "Concentración sérica de péptido C (marcador de síntesis pancreática endógena)", esperado: "down" },
                    { nombre: "Captación muscular/adiposa de glucosa ($GLUT4$) y supresión de lipólisis", esperado: "up" },
                    { nombre: "Secreción contrarreguladora de adrenalina (diaforesis/taquicardia) y glucagón", esperado: "up" },
                    { nombre: "Síntesis hepática de cuerpos cetónicos (hipoglicemia hipocetótica)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La proinsulina endógena se escinde en insulina + péptido C en proporción $1:1$; los preparados comerciales de insulina carecen de péptido C. Al inyectarse insulina exógena sube la insulinemia, cae la glicemia (gatillando descarga adrenérgica y glucagón) y se apaga el páncreas propio (↓péptido C), frenando además la lipólisis y cetogénesis.",
                    descarte: "En un insulinoma (tumor de células $\\beta$) o en intoxicación por sulfonilureas, tanto la insulina como el péptido C están elevados simultáneamente durante la hipoglicemia.",
                    perla: "Los síntomas de hipoglicemia tienen dos capas: autonómicos/adrenérgicos (temblor, sudoración, palpitaciones) y neuroglucopénicos (confusión, convulsiones, coma); los betabloqueadores pueden enmascarar los síntomas adrenérgicos."
                }
            },
            {
                vineta: "Hombre de 62 años con diabetes mellitus tipo 2 mal controlada durante 14 años ($HbA_{1c} = 10.6\\%$) progresa desde hiperinsulinemia inicial hacia requerimiento de insulina basal por agotamiento de las células $\\beta$ (gluco-lipotoxicidad crónica).",
                consigna: "Predice las alteraciones celulares pancreáticas y metabólicas en la fase de claudicación de células $\\beta$:",
                parametros: [
                    { nombre: "Estrés crónico del retículo endoplásmico (vía $UPR/CHOP$) y ROS en célula $\\beta$", esperado: "up" },
                    { nombre: "Depósito de polipéptido amiloide de los islotes (amilina) y apoptosis $\\beta$", esperado: "up" },
                    { nombre: "Masa funcional de células $\\beta$ y respuesta insulínica posprandial temprana", esperado: "down" },
                    { nombre: "Secreción inapropiada de glucagón y gluconeogénesis hepática", esperado: "up" },
                    { nombre: "Glicemia de ayuno, posprandial y porcentaje de hemoglobina glicosilada ($HbA_{1c}$)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La exigencia secretora sostenida, la hiperglicemia crónica (glucotoxicidad) y los ácidos grasos libres (lipotoxicidad) saturan el retículo endoplásmico (↑$CHOP$), generan ROS y depositan amilina en los islotes → pérdida progresiva de masa y función $\\beta$ (primero desaparece el pico precoz de insulina), desinhibiendo el glucagón y disparando glicemias y $HbA_{1c}$.",
                    descarte: "La DM2 no es solo resistencia periférica: la hiperglicemia clínica persistente únicamente aparece cuando las células $\\beta$ dejan de poder compensar esa resistencia.",
                    perla: "La $HbA_{1c}$ mide la glicación no enzimática irreversible de la hemoglobina y refleja la glicemia promedio de los últimos $2\\text{–}3\\text{ meses}$ (vida media del eritrocito $\\approx 120\\text{ días}$)."
                }
            },
            {
                vineta: "Mujer de 58 años con diabetes de 17 años mal controlada presenta retinopatía proliferativa, microalbuminuria y neuropatía sensitiva en calcetín por daño bioquímico sostenido en células cuya captación de glucosa no depende de insulina.",
                consigna: "Predice las vías bioquímicas intracelulares activadas en endotelio, retina y células de Schwann:",
                parametros: [
                    { nombre: "Flujo intracelular de glucosa a través de $GLUT1/GLUT3$ (no regulado por insulina)", esperado: "up" },
                    { nombre: "Generación mitocondrial de anión superóxido ($O_2^{\\bullet -}$)", esperado: "up" },
                    { nombre: "Acumulación de productos de glicación avanzada (AGEs) y activación de $PKC$", esperado: "up" },
                    { nombre: "Conversión de glucosa en sorbitol (vía de polioles / aldosa reductasa)", esperado: "up" },
                    { nombre: "Reservas celulares de $NADPH$ y glutatión reducido ($GSH$)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El endotelio, la retina, el glomérulo y los nervios periféricos captan glucosa libremente vía $GLUT1/GLUT3$ proporcionalmente a la glicemia → sobrecarga mitocondrial (↑ROS) que activa cuatro vías destructivas: AGEs (rigidez vascular y matriz), $PKC$ (↑$VEGF$ y permeabilidad), hexosaminas y vía de los polioles (la aldosa reductasa consume $NADPH$ produciendo sorbitol osmótico y agotando el $GSH$ antioxidante).",
                    descarte: "A diferencia del músculo esquelético (que depende de $GLUT4$ y frena parcialmente la entrada de glucosa en resistencia insulínica), los tejidos blanco de microangiopatía sufren inundación intracelular directa de glucosa.",
                    perla: "En el cristalino, la acumulación osmótica de sorbitol por la vía de los polioles atrae agua y desnaturaliza proteínas, explicando las cataratas precoces del paciente diabético."
                }
            },
            {
                vineta: "Paciente de 49 años con DM2 y obesidad inicia terapia semanal con un agonista del receptor de péptido similar al glucagón tipo 1 ($GLP\\text{-}1$, semaglutida), explotando el efecto incretina fisiológico.",
                consigna: "Predice las respuestas pancreáticas, gastrointestinales e hipotalámicas de los agonistas $GLP\\text{-}1$:",
                parametros: [
                    { nombre: "Secreción de insulina dependiente de glucosa tras la ingesta oral", esperado: "up" },
                    { nombre: "Secreción posprandial inapropiada de glucagón pancreático", esperado: "down" },
                    { nombre: "Velocidad de vaciamiento gástrico posprandial", esperado: "down" },
                    { nombre: "Señalización de saciedad en el hipotálamo y pérdida de peso corporal", esperado: "up" },
                    { nombre: "Estímulo directo de secreción de insulina cuando el paciente está en hipoglicemia", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El efecto incretina explica por qué la glucosa oral induce mucha mayor secreción de insulina que la glucosa endovenosa a igual glicemia: las células L intestinales secretan $GLP\\text{-}1$, que potencia la insulina solo en presencia de glicemia elevada (por eso en monoterapia el riesgo de hipoglicemia es mínimo), suprime el glucagón posprandial, enlentece el vaciamiento gástrico y activa neuronas hipotalámicas de saciedad.",
                    descarte: "A diferencia de las sulfonilureas (que fuerzan la salida de insulina aunque la glicemia sea baja), los agonistas $GLP\\text{-}1$ amplifican la secreción de forma estrictamente glucosa-dependiente.",
                    perla: "Los inhibidores de $DPP\\text{-}4$ (sitagliptina, linagliptina) actúan impidiendo la degradación enzimática rápida del $GLP\\text{-}1$ y $GIP$ endógenos."
                }
            },
            {
                vineta: "Mujer de 52 años recién diagnosticada con DM2 y función renal normal ($VFG = 88\\text{ mL/min}$) inicia monoterapia de primera línea con metformina oral.",
                consigna: "Predice el perfil mecanístico hepático, periférico y pancreático de la metformina:",
                parametros: [
                    { nombre: "Activación hepática de la proteína cinasa activada por AMP ($AMPK$)", esperado: "up" },
                    { nombre: "Gluconeogénesis hepática y producción nocturna de glucosa", esperado: "down" },
                    { nombre: "Sensibilidad periférica a la insulina y captación muscular de glucosa", esperado: "up" },
                    { nombre: "Secreción pancreática directa de insulina por cierre de canales $K_{ATP}$", esperado: "same" },
                    { nombre: "Aclaramiento renal del fármaco si la $VFG$ cae severamente bajo $30\\text{ mL/min}$", esperado: "down" }
                ],
                explicacion: {
                    cadena: "La metformina (biguanida) modula el complejo I mitocondrial hepático y activa $AMPK$ → suprime fuertemente la gluconeogénesis hepática y mejora la sensibilidad periférica a la insulina. Al no ser secretagogo (no cierra canales $K_{ATP}$), no provoca hipoglicemia ni aumento de peso en monoterapia. Como se excreta sin cambios por el riñón, se suspende si $VFG < 30\\text{ mL/min}$ por riesgo de acidosis láctica.",
                    descarte: "La metformina reduce la glicemia frenando la salida hepática de glucosa y mejorando la acción insulínica, no estimulando el páncreas para fabricar más insulina.",
                    perla: "El uso prolongado de metformina puede reducir la absorción ileal de vitamina $B_{12}$, por lo que conviene controlar niveles de $B_{12}$ en tratamientos de varios años."
                }
            },
            {
                vineta: "Un adulto sano completa 72 horas de ayuno absoluto (ingiriendo únicamente agua), transitando de la fase posabsortiva temprana hacia la adaptación metabólica del ayuno prolongado.",
                consigna: "Predice la dirección de las hormonas pancreáticas y los combustibles energéticos tras 72 horas de ayuno:",
                parametros: [
                    { nombre: "Relación portal insulina / glucagón", esperado: "down" },
                    { nombre: "Reservas hepáticas de glucógeno (agotadas tras las primeras 24 horas)", esperado: "down" },
                    { nombre: "Lipólisis adiposa (LSH) y cetogénesis hepática para nutrir al cerebro", esperado: "up" },
                    { nombre: "Tasa de proteólisis muscular al elevarse los cuerpos cetónicos (ahorro proteico)", esperado: "down" },
                    { nombre: "Dependencia de insulina para el ingreso cerebral de glucosa ($GLUT1/GLUT3$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Al agotarse el glucógeno hepático ($\\sim 24\\text{ h}$), la caída de insulina/glucagón dispara gluconeogénesis, lipólisis y cetogénesis hepática (cetosis fisiológica con insulina basal mínima que evita cetoacidosis). Al pasar 3 días, el cerebro comienza a usar cuerpos cetónicos como combustible principal, reduciendo la necesidad de degradar músculo esquelético para gluconeogénesis (ahorro proteico). El transporte cerebral de glucosa ($GLUT1/GLUT3$) sigue sin depender de insulina.",
                    descarte: "En el ayuno prolongado el organismo reduce progresivamente la proteólisis muscular y el gasto basal para sobrevivir semanas (a diferencia de la caquexia tumoral o la sepsis).",
                    perla: "Los eritrocitos maduros carecen de mitocondrias y no pueden oxidar cuerpos cetónicos ni ácidos grasos: dependen obligatoriamente de glucosa (y devuelven lactato al hígado vía ciclo de Cori)."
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
                    descarte: "En el hipertiroidismo el colesterol LDL disminuye (a diferencia del hipotiroidismo, que causa hipercolesterolemia secundaria por menor depuración hepática de LDL).",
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
                    descarte: "En la insuficiencia suprarrenal secundaria (falla hipofisaria por ↓$ACTH$) NO hay hiperpigmentación ni suele haber hiperkalemia marcada, porque el eje renina-angiotensina mantiene intacta la zona glomerulosa (aldosterona).",
                    perla: "El cortisol es necesario para la expresión de receptores $\\alpha_1$-adrenérgicos vasculares ('efecto permisivo'): sin cortisol, los vasos no responden bien a catecolaminas y el paciente entra en shock refractario (crisis suprarrenal)."
                }
            },
            {
                vineta: "Mujer de 49 años con tiroiditis autoinmune de Hashimoto (anticuerpos anti-TPO positivos) consulta por fatiga progresiva, aumento de peso, intolerancia al frío, bradicardia ($52\\text{ lpm}$), edema pretibial duro que no deja fóvea y reflejos de relajación lenta.",
                consigna: "Predice el perfil hormonal, lipídico y celular dependiente de receptores nucleares de $T_3$ en el hipotiroidismo primario:",
                parametros: [
                    { nombre: "Concentración plasmática de $T_4$ libre y $T_3$ libre", esperado: "down" },
                    { nombre: "Secreción hipofisaria compensatoria de $TSH$ (pérdida de feedback)", esperado: "up" },
                    { nombre: "Expresión hepática de receptores de LDL (elevando el colesterol LDL)", esperado: "down" },
                    { nombre: "Acumulación dérmica de glucosaminoglucanos (ácido hialurónico / mixedema)", esperado: "up" },
                    { nombre: "Velocidad de recaptación muscular de $Ca^{2+}$ por bomba $SERCA$ (reflejos)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "Falla tiroidea primaria → ↓$T_4/T_3$ libera el freno sobre la hipófisis → ↑↑$TSH$. La falta de señal nuclear de $T_3$ reduce los receptores hepáticos de LDL (hipercolesterolemia), frena la degradación de mucopolisacáridos dérmicos (mixedema firme sin fóvea) y disminuye la bomba $SERCA$ muscular (relajación lenta de reflejos osteotendinosos: signo de Woltman).",
                    descarte: "En el hipotiroidismo central (hipofisario o hipotalámico) tanto $T_4$ libre como $TSH$ están bajas (o $TSH$ inapropiadamente normal); una $TSH$ muy elevada localiza siempre el defecto en la tiroides.",
                    perla: "El aumento de $TRH$ hipotalámica en el hipotiroidismo primario severo puede estimular además a los lactotrofos, causando hiperprolactinemia secundaria y galactorrea."
                }
            },
            {
                vineta: "Anciana de 79 años con hipotiroidismo severo abandonado sufre una neumonía en invierno y evoluciona a coma mixedematoso con temperatura de $33.9^\\circ\\text{C}$, bradicardia de $44\\text{ lpm}$, $PaCO_2 = 60\\text{ mmHg}$ y $Na^+ = 120\\text{ mEq/L}$.",
                consigna: "Predice las fallas homeostáticas multiorgánicas desencadenadas por el déficit extremo de $T_3$:",
                parametros: [
                    { nombre: "Termogénesis basal dependiente de $Na^+/K^+$-ATPasa y temperatura corporal", esperado: "down" },
                    { nombre: "Sensibilidad quimiorreceptora central a hipoxia e hipercapnia", esperado: "down" },
                    { nombre: "Presión arterial de $CO_2$ ($PaCO_2$) por hipoventilación alveolar", esperado: "up" },
                    { nombre: "Secreción no osmótica de ADH y retención renal de agua libre (↓$Na^+$)", esperado: "up" },
                    { nombre: "Aclaramiento metabólico hepático de cortisol antes de reponer $T_4$", esperado: "down" }
                ],
                explicacion: {
                    cadena: "En el coma mixedematoso colapsa la homeostasis mediada por $T_3$: sin calorigénesis → hipotermia; menor respuesta quimiorreceptora central → hipoventilación e hipercapnia; bajo gasto y exceso relativo de ADH → hiponatremia dilucional. Además, el hipotiroidismo enlentece el aclaramiento de cortisol (por eso se administra hidrocortisona junto con $T_4$ EV para no precipitar shock si coexiste insuficiencia suprarrenal).",
                    descarte: "La hiponatremia del coma mixedematoso es dilucional por retención de agua libre (exceso relativo de ADH y baja excreción renal de agua), no por pérdida de agua libre.",
                    perla: "En urgencias, todo paciente con sospecha de coma mixedematoso debe recibir hidrocortisona endovenosa empírica junto con levotiroxina y soporte ventilatorio."
                }
            },
            {
                vineta: "Mujer de 38 años presenta obesidad centrípeta, cara de luna llena, estrías abdominales violáceas, debilidad muscular proximal, hiperglicemia, hipertensión y $K^+ = 2.9\\text{ mEq/L}$ debido a un adenoma corticotropo hipofisario (enfermedad de Cushing).",
                consigna: "Predice las alteraciones del eje HPA, metabólicas y mineralocorticoides en el hipercortisolismo severo:",
                parametros: [
                    { nombre: "Secreción autónoma de $ACTH$ y cortisol plasmático nocturno", esperado: "up" },
                    { nombre: "Proteólisis muscular proximal y gluconeogénesis hepática", esperado: "up" },
                    { nombre: "Capacidad residual de la enzima renal $11\\beta\\text{-}HSD2$ (se satura en Cushing grave)", esperado: "down" },
                    { nombre: "Activación directa de receptores mineralocorticoides renales por cortisol", esperado: "up" },
                    { nombre: "Concentración sérica de potasio ($K^+$) y masa ósea a largo plazo", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El adenoma corticotropo produce exceso de $ACTH$ sin ritmo circadiano → hiperplasia cortical bilateral e hipercortisolismo → catabolismo proteico (estrías, debilidad proximal, osteoporosis) e hiperglicemia. Cuando el cortisol es muy alto satura la enzima renal $11\\beta\\text{-}HSD2$ (que normalmente lo inactiva a cortisona), activando el receptor mineralocorticoide → HTA, hipokalemia y alcalosis incluso con aldosterona normal-baja.",
                    descarte: "Si el síndrome de Cushing proviene de un adenoma suprarrenal primario o de corticoides exógenos, la $ACTH$ plasmática está suprimida (a diferencia de la enfermedad de Cushing hipofisaria o $ACTH$ ectópica).",
                    perla: "El mismo mecanismo de bloqueo de $11\\beta\\text{-}HSD2$ explica la hipertensión con hipokalemia y aldosterona suprimida causada por consumo excesivo de regaliz negro (ácido glicirrícico)."
                }
            },
            {
                vineta: "Paciente de 39 años con artritis reumatoide recibe prednisona oral ($40\\text{ mg/día}$) de forma continua durante 9 meses. Se evalúa el estado basal de su eje hipotálamo-hipófisis-suprarrenal antes de iniciar un descenso gradual.",
                consigna: "Predice el estado funcional y anatómico de cada capa suprarrenal bajo corticoterapia prolongada:",
                parametros: [
                    { nombre: "Secreción hipotalámica de $CRH$ e hipofisaria de $ACTH$", esperado: "down" },
                    { nombre: "Trofismo de la zona fasciculada y secreción de cortisol endógeno", esperado: "down" },
                    { nombre: "Trofismo de la zona glomerulosa y secreción de aldosterona (vía SRAA)", esperado: "same" },
                    { nombre: "Riesgo de shock vasopléjico refractario si suspende bruscamente ante infección", esperado: "up" },
                    { nombre: "Pigmentación cutánea mediada por exceso de $POMC/\\alpha\\text{-}MSH$", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Los glucocorticoides exógenos frenan $CRH$ y $ACTH$ por retroalimentación negativa → atrofia de la zona fasciculada y reticular (sin $ACTH$ no hay hiperpigmentación ni producción de cortisol endógeno), pero la zona glomerulosa se preserva gracias a Angiotensina II y $K^+$. Un retiro brusco ante estrés quirúrgico o infeccioso elimina el efecto permisivo $\\alpha_1$ y precipita shock refractario e hipoglicemia.",
                    descarte: "Un error clásico es asumir que la supresión por corticoides produce hiperkalemia severa e hiperpigmentación: ambos hallazgos pertenecen a la insuficiencia suprarrenal primaria (Addison), no a la supresión del eje HPA.",
                    perla: "La recuperación del eje HPA tras meses de prednisona requiere reducción escalonada lenta porque la capacidad secretora de la corteza suprarrenal puede tardar meses en normalizarse."
                }
            },
            {
                vineta: "Hombre de 41 años presenta episodios paroxísticos de palpitaciones, cefalea pulsátil, diaforesis profusa, alzas de PA hasta $220/130\\text{ mmHg}$ e hiperglicemia transitoria. Se confirma un tumor cromafín en la médula suprarrenal derecha (feocromocitoma).",
                consigna: "Predice las variables bioquímicas, metabólicas y el efecto de bloquear receptores $\\beta$ antes que $\\alpha$:",
                parametros: [
                    { nombre: "Metanefrinas fraccionadas plasmáticas (metabolismo intratumoral vía COMT)", esperado: "up" },
                    { nombre: "Resistencia vascular ($\\alpha_1$) y frecuencia cardíaca ($\\beta_1$) durante la crisis", esperado: "up" },
                    { nombre: "Secreción pancreática de insulina (inhibida vía receptores $\\alpha_2$)", esperado: "down" },
                    { nombre: "Glucogenólisis hepática ($\\beta_2$) y glicemia plasmática durante el paroxismo", esperado: "up" },
                    { nombre: "Presión arterial si se administra un betabloqueador aislado antes del bloqueo $\\alpha$", esperado: "up" }
                ],
                explicacion: {
                    cadena: "Las descargas de adrenalina/noradrenalina elevan $PA$ ($\\alpha_1$), $FC$ ($\\beta_1$) y glicemia (inhiben insulina por $\\alpha_2$ + activan glucogenólisis por $\\beta_2$), mientras el tumor genera continuamente metanefrinas (prueba de tamizaje más sensible). Regla obligatoria: siempre bloquear primero $\\alpha$ y luego $\\beta$; un betabloqueador aislado anula la vasodilatación $\\beta_2$ dejando vasoconstricción $\\alpha_1$ sin oposición → crisis hipertensiva fulminante.",
                    descarte: "En la preparación preoperatoria del feocromocitoma también se expande el volumen con sal y líquidos, pues la vasoconstricción crónica mantiene contraído el volumen plasmático.",
                    perla: "La presencia de feocromocitoma junto a hiperparatiroidismo primario o carcinoma medular de tiroides obliga a estudiar mutaciones del proto-oncogén $RET$ (neoplasia endocrina múltiple tipo 2A)."
                }
            },
            {
                vineta: "Mujer de 57 años consulta por nefrolitiasis recurrente, osteopenia y fatiga. El laboratorio muestra calcio sérico de $12.3\\text{ mg/dL}$, fosfato de $2.1\\text{ mg/dL}$ y $PTH$ elevada ($185\\text{ pg/mL}$) por un adenoma paratiroideo único (hiperparatiroidismo primario).",
                consigna: "Predice los efectos óseos, renales e intestinales de la hipersecreción autónoma de $PTH$:",
                parametros: [
                    { nombre: "Expresión osteoblástica de $RANKL$ y resorción ósea osteoclástica", esperado: "up" },
                    { nombre: "Reabsorción tubular proximal de fosfato ($Na^+/PO_4^{3-}$) y fosfemia", esperado: "down" },
                    { nombre: "Actividad de $1\\alpha$-hidroxilasa renal, calcitriol y absorción intestinal de $Ca^{2+}$", esperado: "up" },
                    { nombre: "Excreción urinaria de calcio en 24 h (hipercalciuria por carga filtrada masiva)", esperado: "up" },
                    { nombre: "Expresión directa de receptores $PTH1R$ en osteoclastos maduros (actúa vía osteoblasto)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La $PTH$ autónoma activa receptores $PTH1R$ en osteoblastos (↑$RANKL$/↓OPG → reclutan osteoclastos liberando $Ca^{2+}$ y $PO_4^{3-}$), inhibe $Na^+/PO_4^{3-}$ proximal (fosfaturia → hipofosfemia), induce $1\\alpha$-hidroxilasa (↑calcitriol → ↑absorción intestinal de $Ca^{2+}$) y estimula reabsorción distal de $Ca^{2+}$. Sin embargo, la hipercalcemia eleva tanto la carga filtrada que sobrepasa la reabsorción tubular → hipercalciuria y cálculos.",
                    descarte: "Los osteoclastos maduros carecen de receptores directos para $PTH$: la señal resortiva es indirecta a través de los osteoblastos vía $RANKL$.",
                    perla: "Perfil bioquímico diagnóstico del hiperparatiroidismo primario: ↑$Ca^{2+}$, ↓$PO_4^{3-}$, ↑$PTH$, ↑calcitriol y ↑calciuria."
                }
            },
            {
                vineta: "Hombre de 65 años con carcinoma pulmonar de células escamosas avanzado ingresa confuso y poliúrico con calcio sérico de $14.1\\text{ mg/dL}$, fosfato de $2.2\\text{ mg/dL}$ y $PTHrP$ (péptido relacionado con PTH) muy elevado (hipercalcemia humoral maligna).",
                consigna: "Predice cómo se comportan el eje paratiroideo, el fosfato y la concentración urinaria en este cuadro paraneoplásico:",
                parametros: [
                    { nombre: "Activación de receptores $PTH1R$ óseos y renales por $PTHrP$ tumoral", esperado: "up" },
                    { nombre: "Secreción endógena de $PTH$ por glándulas paratiroides sanas (feedback $CaSR$)", esperado: "down" },
                    { nombre: "Reabsorción proximal de fosfato y fosfato sérico ($PO_4^{3-}$)", esperado: "down" },
                    { nombre: "Sensibilidad del túbulo colector a ADH (expresión de $AQP2$ bajo hipercalcemia)", esperado: "down" },
                    { nombre: "Excitabilidad neuronal basal (umbral menos negativo → letargo/confusión)", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El $PTHrP$ comparte homología N-terminal con la $PTH$ y activa el mismo receptor $PTH1R$ (↑resorción ósea, ↑reabsorción distal de $Ca^{2+}$, fosfaturia → ↑$Ca^{2+}$ y ↓$PO_4^{3-}$). Las paratiroides sanas detectan la hipercalcemia vía $CaSR$ y suprimen la $PTH$ endógena ($<5\\text{ pg/mL}$). La hipercalcemia severa induce diabetes insípida nefrogénica (↓$AQP2$) y deprime la excitabilidad del SNC.",
                    descarte: "Distinción rápida: tanto el hiperparatiroidismo primario como el $PTHrP$ cursan con ↑$Ca^{2+}$ y ↓$PO_4^{3-}$, pero en el primario la $PTH$ está alta (y calcitriol alto), mientras en el paraneoplásico la $PTH$ está suprimida (y el calcitriol suele estar bajo o normal).",
                    perla: "A diferencia de la hipocalcemia (que vuelve el umbral más cercano al reposo causando tetania), la hipercalcemia aleja el umbral del reposo causando hipotonía, constipación y letargo."
                }
            },
            {
                vineta: "Adolescente de 15 años con función renal normal presenta tetania, hipocalcemia ($6.7\\text{ mg/dL}$), hiperfosfemia ($6.2\\text{ mg/dL}$) y $PTH$ plasmática muy elevada ($320\\text{ pg/mL}$) por mutación con pérdida de función en la proteína $G_{\\alpha s}$ renal (seudohipoparatiroidismo tipo 1a).",
                consigna: "Predice las variables bioquímicas y la respuesta a la prueba con $PTH$ recombinante exógena:",
                parametros: [
                    { nombre: "Activación de adenilato ciclasa y generación de $AMPc$ nefrogénico por $PTH$", esperado: "down" },
                    { nombre: "Excreción urinaria de fosfato (fosfaturia) y síntesis renal de calcitriol", esperado: "down" },
                    { nombre: "Concentración plasmática de calcio ($Ca^{2+}$)", esperado: "down" },
                    { nombre: "Secreción compensatoria de $PTH$ por las paratiroides sanas", esperado: "up" },
                    { nombre: "Estructura del receptor de membrana $PTH1R$ (defecto ubicado aguas abajo en $G_{\\alpha s}$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En el seudohipoparatiroidismo tipo 1a el receptor $PTH1R$ es estructuralmente normal, pero falla la proteína transductora $G_{\\alpha s}$ en el riñón → ni la $PTH$ endógena ni la exógena activan la adenilato ciclasa ($AMPc$ urinario plano) → fracasan la fosfaturia (hiperfosfemia) y la $1\\alpha$-hidroxilasa (hipocalcemia), disparando compensatoriamente la $PTH$ plasmática.",
                    descarte: "Si el paciente tuviera hipoparatiroidismo verdadero (déficit de síntesis tras tiroidectomía), la $PTH$ plasmática estaría baja y al inyectar $PTH$ exógena el $AMPc$ urinario y la fosfaturia subirían drásticamente.",
                    perla: "El seudohipoparatiroidismo tipo 1a se asocia clásicamente con osteodistrofia hereditaria de Albright (talla baja, cara redondeada y acortamiento del cuarto y quinto metacarpiano) por impronta genómica materna del gen $GNAS$."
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
                    cadena: "El clivaje amiloidogénico de $APP$ por $\\beta$ y $\\gamma$-secretasa acumula oligómeros tóxicos y placas de $A\\beta_{42}$ en el parénquima cerebral (por secuestro en placas, su nivel soluble en LCR baja). La proteína $tau$ se hiperfosforila, desestabiliza microtúbulos formando ovillos y mata neuronas hipocampales y colinérgicas del núcleo basal de Meynert, destruyendo la $LTP$ y la consolidación de memoria.",
                    descarte: "Un error clásico en pruebas es marcar $A\\beta_{42}$ en LCR elevado: en LCR el $A\\beta_{42}$ disminuye (porque queda atrapado en las placas del cerebro), mientras que la proteína $tau$ fosforilada ($p\\text{-}tau$) en LCR aumenta por muerte neuronal.",
                    perla: "La pérdida sináptica temprana en hipocampo y corteza entorrinal es el correlato histológico que mejor predice la gravedad clínica de la amnesia reciente."
                }
            },
            {
                vineta: "Hombre de 42 años con antecedente familiar autosómico dominante desarrolla movimientos rápidos, involuntarios y danzantes en extremidades (corea) y deterioro cognitivo progresivo. La resonancia muestra atrofia marcada del núcleo caudado (enfermedad de Huntington, expansión $CAG$ en huntingtina).",
                consigna: "Predice la dirección de la actividad en los circuitos de ganglios basales en la fase temprana de Huntington:",
                parametros: [
                    { nombre: "Población de neuronas estriatales $GABA$/encefalina de la vía indirecta", esperado: "down" },
                    { nombre: "Inhibición ejercida por el globo pálido externo ($GPe$) sobre el $NST$", esperado: "up" },
                    { nombre: "Descarga excitatoria del núcleo subtalámico ($NST$) sobre $GPi/SNr$", esperado: "down" },
                    { nombre: "Tono inhibitorio $GABA$érgico final desde $GPi/SNr$ hacia el tálamo motor", esperado: "down" },
                    { nombre: "Excitación tálamo-cortical hacia la corteza motora (hipercinesia/corea)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La degeneración precoz de las neuronas estriatales de la vía indirecta desinhibe al $GPe$ → mayor inhibición sobre el núcleo subtalámico (↓$NST$) → cae la salida inhibitoria de $GPi/SNr$ → el tálamo queda desinhibido y excita en exceso la corteza motora, generando movimientos involuntarios coreicos.",
                    descarte: "El desequilibrio de Huntington es exactamente el espejo invertido del Parkinson: en Parkinson sobra freno $GPi/SNr$ sobre el tálamo (bradicinesia); en Huntington falta freno sobre el tálamo (hipercinesia).",
                    perla: "La expansión del triplete $CAG$ (poliglutamina) exhibe el fenómeno de anticipación genética: al transmitirse a generaciones siguientes (especialmente por vía paterna), las repeticiones aumentan y los síntomas debutan más temprano."
                }
            },
            {
                vineta: "Paciente de 69 años con enfermedad de Parkinson inicia terapia combinada de levodopa más carbidopa (inhibidor periférico de la dopa-descarboxilasa), mejorando notablemente su bradicinesia y rigidez sin náuseas significativas.",
                consigna: "Predice los efectos farmacocinéticos y centrales de asociar carbidopa a la levodopa frente a dar levodopa sola:",
                parametros: [
                    { nombre: "Conversión prematura de levodopa a dopamina en la circulación periférica", esperado: "down" },
                    { nombre: "Fracción de levodopa que cruza la barrera hematoencefálica vía $LAT1$", esperado: "up" },
                    { nombre: "Disponibilidad de dopamina sintetizada dentro del estriado (SNC)", esperado: "up" },
                    { nombre: "Estimulación emética de receptores $D_2$ en el área postrema (fuera de BHE)", esperado: "down" },
                    { nombre: "Progresión subyacente del depósito de $\\alpha$-sinucleína (terapia sintomática)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La dopamina no cruza la BHE, pero la levodopa sí lo hace (transportador $LAT1$). Como la carbidopa no entra al SNC, bloquea la descarboxilasa solo en la periferia → evita náuseas en el área postrema e hipotensión y multiplica la levodopa que llega al estriado. Sin embargo, es terapia de reemplazo sintomático y no frena la acumulación de cuerpos de Lewy.",
                    descarte: "La carbidopa no cruza la barrera hematoencefálica (si cruzara, impediría convertir la levodopa en dopamina dentro del cerebro y anularía por completo el efecto terapéutico).",
                    perla: "Con los años, al perderse más terminales dopaminérgicas presinápticas que almacenan y amortiguan la dopamina, aparecen fluctuaciones motoras ('wearing-off') y discinesias en el pico de dosis."
                }
            },
            {
                vineta: "Hombre de 61 años sufre un infarto isquémico en la cápsula interna izquierda hace 4 meses, lesionando el haz corticoespinal (motoneurona superior). Acude a control de rehabilitación con debilidad en el hemicuerpo derecho.",
                consigna: "Predice los hallazgos semiológicos y reflejos crónicos en la extremidad derecha tras lesión de motoneurona superior:",
                parametros: [
                    { nombre: "Control voluntario fino y fuerza contráctil en mano derecha", esperado: "down" },
                    { nombre: "Reflejos osteotendinosos (hiperreflexia por pérdida de freno descendente)", esperado: "up" },
                    { nombre: "Tono muscular dependiente de velocidad (espasticidad en navaja)", esperado: "up" },
                    { nombre: "Respuesta plantar extensora (aparición del signo de Babinski)", esperado: "up" },
                    { nombre: "Fasciculaciones y atrofia denervatoria severa (asta anterior intacta)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La motoneurona superior (corteza → cápsula interna → haz corticoespinal) controla el movimiento voluntario fino y ejerce freno inhibitorio sobre el arco reflejo espinal. Su lesión crónica libera el reflejo (hiperreflexia, espasticidad en navaja y Babinski) sin producir fasciculaciones ni atrofia denervatoria rápida porque la motoneurona inferior (asta anterior) permanece intacta.",
                    descarte: "Arreflexia, hipotonía flácida, fasciculaciones y atrofia muscular marcada pertenecen a la lesión de motoneurona inferior (asta anterior, raíz o nervio periférico), no a la cápsula interna.",
                    perla: "La esclerosis lateral amiotrófica (ELA) es el cuadro prototípico que combina en un mismo paciente signos de motoneurona superior (hiperreflexia, Babinski) e inferior (fasciculaciones, atrofia) con sensibilidad intacta."
                }
            },
            {
                vineta: "Mujer de 30 años consulta por ptosis palpebral y diplopía mínimas al despertar que empeoran marcadamente hacia la tarde o al mantener la mirada fija hacia arriba. Se confirman autoanticuerpos $IgG$ contra receptores nicotínicos musculares ($AChR$, miastenia gravis).",
                consigna: "Predice el comportamiento de la placa neuromuscular y la respuesta al administrar piridostigmina (inhibidor de $AChE$):",
                parametros: [
                    { nombre: "Densidad de receptores nicotínicos funcionales ($AChR$) en pliegues postsinápticos", esperado: "down" },
                    { nombre: "Margen de seguridad del potencial de placa ante estímulos repetidos (fatigabilidad)", esperado: "down" },
                    { nombre: "Excitación de receptores remanentes al frenar la acetilcolinesterasa ($AChE$)", esperado: "up" },
                    { nombre: "Reflejos osteotendinosos basales y sensibilidad somática cutánea", esperado: "same" },
                    { nombre: "Liberación presináptica basal de vesículas de acetilcolina (terminal nerviosa sana)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "Los autoanticuerpos anti-$AChR$ entrecruzan, internalizan y destruyen vía complemento los receptores nicotínicos postsinápticos (dejando intacta la terminal presináptica, los reflejos y la sensibilidad). Al disminuir el margen de seguridad, los estímulos repetidos hacen caer el potencial de placa bajo el umbral (fatigabilidad). La piridostigmina frena la $AChE$, prolongando la $ACh$ en la hendidura para activar más receptores remanentes.",
                    descarte: "En el síndrome miasténico de Lambert-Eaton los anticuerpos atacan canales de $Ca^{2+}$ presinápticos ($P/Q$): la fuerza suele mejorar tras contracciones repetidas y los reflejos están disminuidos.",
                    perla: "La asociación frecuente de miastenia gravis con hiperplasia tímica o timoma refleja el papel del timo en la pérdida de tolerancia frente a antígenos del receptor nicotínico."
                }
            },
            {
                vineta: "Hombre de 63 años presenta un infarto agudo aislado del hemisferio cerebeloso derecho. Al examen neurológico muestra marcha inestable de base amplia, dismetría al intentar tocar un objeto con la mano derecha y habla escandida.",
                consigna: "Predice las alteraciones del control motor y las funciones preservadas tras esta lesión cerebelosa:",
                parametros: [
                    { nombre: "Corrección en tiempo real del error entre plan motor cortical y propiocepción", esperado: "down" },
                    { nombre: "Temblor de intención (oscilación al acercarse a un blanco) en el lado derecho", esperado: "up" },
                    { nombre: "Precisión de movimientos alternantes rápidos (adiadococinesia) y tono basal", esperado: "down" },
                    { nombre: "Fuerza muscular contráctil primaria (vía corticoespinal intacta)", esperado: "same" },
                    { nombre: "Sensibilidad táctil y propioceptiva consciente de cordones posteriores", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El cerebelo actúa como comparador en tiempo real entre intención motora cortical y retroalimentación propioceptiva. Su lesión destruye la coordinación fina (ataxia, dismetría, adiadococinesia, hipotonía y temblor de intención) en el mismo lado de la lesión (ipsilateral por doble decusación), pero no produce parálisis ni pérdida sensitiva primaria.",
                    descarte: "Contraste clave: el temblor de Parkinson (ganglios basales) es de reposo y cede al mover la mano; el temblor cerebeloso es de intención/acción y empeora al acercarse al blanco.",
                    perla: "El signo de Romberg diferencia ataxia sensitiva (el paciente cae al cerrar los ojos porque compensaba visualmente la falta de propiocepción) de ataxia cerebelosa (inestable incluso con los ojos abiertos)."
                }
            },
            {
                vineta: "Hombre de 66 años sufre oclusión aguda de la arteria cerebral media izquierda. En la zona de penumbra isquémica circundante al núcleo necrótico se desencadena rápidamente la cascada de excitotoxicidad por glutamato.",
                consigna: "Predice los eventos bioeléctricos, sinápticos e intracelulares en las neuronas de la penumbra isquémica:",
                parametros: [
                    { nombre: "Actividad de la bomba $Na^+/K^+$-ATPasa y potencial de reposo polarizado", esperado: "down" },
                    { nombre: "Recaptación astrocitaria de glutamato dependiente de gradiente de $Na^+$", esperado: "down" },
                    { nombre: "Concentración extracelular de glutamato y apertura sostenida de canales $NMDA$", esperado: "up" },
                    { nombre: "Concentración de calcio libre citosólico ($Ca^{2+}$) en neuronas postsinápticas", esperado: "up" },
                    { nombre: "Activación de calpaínas, fosfolipasas, $nNOS$ (peroxinitrito) y daño mitocondrial", esperado: "up" }
                ],
                explicacion: {
                    cadena: "La isquemia agota el ATP → falla $Na^+/K^+$-ATPasa → despolarización anóxica con liberación masiva de glutamato y colapso de su recaptación astrocitaria → la despolarización remueve el tapón de $Mg^{2+}$ de los canales $NMDA$ → entrada masiva de $Ca^{2+}$ → activación de proteasas (calpaínas), $nNOS$ (ROS/RNS) y colapso mitocondrial.",
                    descarte: "El daño en el ACV isquémico no ocurre solo por falta pasiva de ATP: el exceso de glutamato sobreactiva receptores $NMDA$ convirtiendo un neurotransmisor fisiológico en un gatillante letal de muerte celular.",
                    perla: "A diferencia del núcleo del infarto (que muere en minutos), la penumbra isquémica mantiene perfusión colateral marginal durante horas y constituye el tejido rescatable con trombólisis o trombectomía."
                }
            },
            {
                vineta: "Un paciente sufre una resección quirúrgica bilateral de ambos hipocampos y lóbulos temporales mediales por epilepsia refractaria (patrón clásico del caso H.M.), conservando intactos la neocorteza, la corteza prefrontal, los ganglios basales y el cerebelo.",
                consigna: "Predice el desempeño de los distintos sistemas anatómicos de memoria tras la pérdida hipocampal bilateral:",
                parametros: [
                    { nombre: "Consolidación de nuevas memorias declarativas/episódicas (amnesia anterógrada)", esperado: "down" },
                    { nombre: "Capacidad de formar mapas espaciales nuevos (células de lugar hipocampales)", esperado: "down" },
                    { nombre: "Evocación de recuerdos remotos de la infancia ya consolidados en neocorteza", esperado: "same" },
                    { nombre: "Aprendizaje de nuevas destrezas motoras (memoria procedimental en ganglios/cerebelo)", esperado: "same" },
                    { nombre: "Memoria de trabajo inmediata de unos segundos sin distracción (corteza prefrontal)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El hipocampo es el centro indispensable de consolidación para transferir nuevos hechos y eventos hacia el almacenamiento estable neocortical (su daño produce amnesia anterógrada severa y desorientación espacial). En cambio, los recuerdos antiguos ya consolidados residen en la neocorteza, la memoria de trabajo depende de la corteza prefrontal y el aprendizaje motor implícito (dibujar en espejo) depende de ganglios basales y cerebelo.",
                    descarte: "El hipocampo no es el disco duro permanente donde se guardan los recuerdos de la infancia ni controla las destrezas motoras implícitas.",
                    perla: "Esta disociación demostró neurobiológicamente que la memoria declarativa (explícita) y la memoria no declarativa (procedimental/implícita) operan sobre circuitos cerebrales independientes."
                }
            },
            {
                vineta: "En un corte de hipocampo sano se aplica una estimulación presináptica de alta frecuencia sobre las colaterales de Schaffer hacia neuronas piramidales $CA1$, induciendo potenciación a largo plazo ($LTP$) temprana y tardía (base sináptica de la memoria).",
                consigna: "Predice la dirección de los eventos moleculares y estructurales en la espina dendrítica postsináptica durante la $LTP$:",
                parametros: [
                    { nombre: "Activación inicial de receptores $AMPA$ (entrada de $Na^+$) y despolarización", esperado: "up" },
                    { nombre: "Bloqueo físico del poro del receptor $NMDA$ por el ion magnesio ($Mg^{2+}$)", esperado: "down" },
                    { nombre: "Entrada de $Ca^{2+}$ vía $NMDA$ y activación de la cinasa $CaMKII$", esperado: "up" },
                    { nombre: "Inserción de nuevos receptores $AMPA$ en la densidad postsináptica ($LTP$ temprana)", esperado: "up" },
                    { nombre: "Activación nuclear de $CREB$, síntesis proteica y crecimiento de espinas ($LTP$ tardía)", esperado: "up" }
                ],
                explicacion: {
                    cadena: "El glutamato abre canales $AMPA$ (entra $Na^+$) despolarizando la espina dendrítica → la despolarización expulsa el tapón de $Mg^{2+}$ del receptor $NMDA$ → entra $Ca^{2+}$ → activa $CaMKII$ que fosforila e inserta más receptores $AMPA$ (fortaleciendo la sinapsis en minutos: $LTP$ temprana) y luego activa $CREB$ para sintetizar proteínas y agrandar espinas dendríticas ($LTP$ tardía duradera).",
                    descarte: "El receptor $NMDA$ no se abre solo con glutamato en reposo: es un 'detector de coincidencias' que requiere simultáneamente unión de glutamato y despolarización previa para remover el $Mg^{2+}$.",
                    perla: "Los oligómeros solubles de $\\beta$-amiloide en el Alzheimer temprano inducen internalización de receptores $AMPA$ y $NMDA$, bloqueando la $LTP$ mucho antes de la muerte neuronal masiva."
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
                    descarte: "Durante la abstinencia crónica, la dopamina basal en el núcleo accumbens está disminuida (estado hipodopaminérgico), por lo que el adicto consume ya no solo por euforia sino por refuerzo negativo (aliviar la disforia).",
                    perla: "$\\Delta FosB$ posee una vida media inusualmente larga (semanas) y modifica la expresión de subunidades de receptores $AMPA$ y espinas dendríticas, explicando las recaídas meses después de dejar la droga."
                }
            },
            {
                vineta: "Joven de 22 años con esquizofrenia sin tratamiento presenta alucinaciones auditivas comentadoras y delirios persecutorios (síntomas positivos) junto con aplanamiento afectivo, abulia y déficit ejecutivo severo (síntomas negativos y cognitivos).",
                consigna: "Predice la actividad regional de las vías dopaminérgicas y glutamatérgicas en la esquizofrenia no tratada:",
                parametros: [
                    { nombre: "Transmisión dopaminérgica ($D_2$) en la vía mesolímbica (saliencia aberrante)", esperado: "up" },
                    { nombre: "Transmisión dopaminérgica ($D_1$) en la vía mesocortical hacia corteza prefrontal", esperado: "down" },
                    { nombre: "Función de receptores $NMDA$ en interneuronas $GABA$érgicas corticales", esperado: "down" },
                    { nombre: "Secreción basal de prolactina (vía tuberoinfundibular sin fármacos)", esperado: "same" },
                    { nombre: "Integridad de la vía nigroestriatal antes de iniciar antipsicóticos", esperado: "same" }
                ],
                explicacion: {
                    cadena: "La hipótesis dopaminérgica-glutamatérgica disocia las regiones: la hiperactividad mesolímbica ($D_2$) produce síntomas positivos, mientras la hipofunción mesocortical ($D_1$) sumada a hipofunción de receptores $NMDA$ en interneuronas $GABA$érgicas corticales explica los síntomas negativos y cognitivos. Antes de dar fármacos, las vías nigroestriatal y tuberoinfundibular están preservadas.",
                    descarte: "En la esquizofrenia no existe un exceso uniforme de dopamina en todo el cerebro: hay exceso mesolímbico coexistiendo con déficit dopaminérgico prefrontal.",
                    perla: "Los antagonistas $NMDA$ en dosis altas (como fenciclidina o ketamina recreativa) reproducen tanto síntomas positivos como negativos y cognitivos, respaldando el rol primario de la hipofunción $NMDA$."
                }
            },
            {
                vineta: "Paciente de 26 años con episodio psicótico agudo recibe haloperidol (antipsicótico típico antagonista potente y no selectivo de receptores dopaminérgicos $D_2$). A las 2 semanas ceden las alucinaciones, pero aparece rigidez parkinsoniana y secreción láctea bilateral (galactorrea).",
                consigna: "Predice los efectos terapéuticos y adversos del bloqueo $D_2$ no selectivo en las distintas vías dopaminérgicas:",
                parametros: [
                    { nombre: "Señalización $D_2$ mesolímbica e intensidad de delirios/alucinaciones", esperado: "down" },
                    { nombre: "Actividad de la vía indirecta nigroestriatal (desinhibida al bloquear $D_2$)", esperado: "up" },
                    { nombre: "Riesgo de síntomas extrapiramidales (parkinsonismo, distonía, acatisia)", esperado: "up" },
                    { nombre: "Secreción hipofisaria de prolactina (bloqueo $D_2$ tuberoinfundibular)", esperado: "up" },
                    { nombre: "Mejoría directa de síntomas negativos por bloqueo $D_2$ mesocortical", esperado: "down" }
                ],
                explicacion: {
                    cadena: "El bloqueo $D_2$ apaga los síntomas positivos en la vía mesolímbica, pero al actuar sin selectividad en las otras vías: (1) desinhibe la vía indirecta nigroestriatal (parkinsonismo secundario); (2) levanta el freno tónico dopaminérgico tuberoinfundibular sobre lactotrofos (↑prolactina → galactorrea/amenorrea); (3) puede empeorar síntomas negativos al reducir aún más la señal mesocortical.",
                    descarte: "La galactorrea ocurre por bloquear —no estimular— receptores $D_2$ hipofisarios, ya que la dopamina ejerce control inhibitorio sobre la prolactina.",
                    perla: "Los antipsicóticos atípicos añaden antagonismo serotoninérgico $5\\text{-}HT_{2A}$, lo que facilita liberación parcial de dopamina en las vías nigroestriatal y tuberoinfundibular reduciendo el extrapiramidalismo."
                }
            },
            {
                vineta: "Mujer de 35 años con depresión mayor moderada inicia sertralina (inhibidor selectivo de la recaptación de serotonina, ISRS). Se evalúan los cambios neuroadaptativos ocurridos entre la semana 1 y la semana 4 de tratamiento continuo.",
                consigna: "Predice la dirección de los eventos sinápticos y plásticos que explican la latencia terapéutica de los ISRS:",
                parametros: [
                    { nombre: "Recaptación presináptica de serotonina a través del transportador $SERT$", esperado: "down" },
                    { nombre: "Sensibilidad de autorreceptores inhibitorios $5\\text{-}HT_{1A}$ en el rafe (semana 3–4)", esperado: "down" },
                    { nombre: "Frecuencia de disparo serotoninérgico y activación de la vía $CREB \\to BDNF$", esperado: "up" },
                    { nombre: "Neurogénesis hipocampal y densidad de espinas sinápticas prefrontales", esperado: "up" },
                    { nombre: "Bloqueo directo de receptores dopaminérgicos $D_2$ estriatales por sertralina", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El ISRS bloquea $SERT$ desde el primer día, elevando serotonina somatodendrítica en el núcleo del rafe → inicialmente activa autorreceptores inhibitorios $5\\text{-}HT_{1A}$ frenando el disparo. Tras 2–4 semanas los $5\\text{-}HT_{1A}$ se desensibilizan e internalizan → aumenta el disparo neuronal sostenido → activación de $CREB$, síntesis de $BDNF$ y remodelación sináptica frontolímbica.",
                    descarte: "La latencia de 3–4 semanas no se debe a que el fármaco tarde semanas en cruzar la barrera hematoencefálica ni en bloquear $SERT$, sino al tiempo biológico de desensibilización de $5\\text{-}HT_{1A}$ y neuroplasticidad.",
                    perla: "La combinación de un ISRS con un inhibidor de $MAO$ (u otro serotoninérgico potente) puede desencadenar síndrome serotoninérgico (hipertermia, clonus, agitación e inestabilidad autonómica)."
                }
            },
            {
                vineta: "Paciente de 41 años con depresión mayor grave refractaria a tres antidepresivos orales recibe una infusión controlada de dosis subanestésica de ketamina, mostrando alivio rápido de la ideación suicida en menos de 24 horas.",
                consigna: "Predice el mecanismo sináptico acelerado de la ketamina sobre circuitos glutamatérgicos y plasticidad:",
                parametros: [
                    { nombre: "Actividad de receptores $NMDA$ en interneuronas inhibitorias $GABA$ corticales", esperado: "down" },
                    { nombre: "Pulso transitorio de glutamato sobre receptores $AMPA$ piramidales", esperado: "up" },
                    { nombre: "Liberación rápida de $BDNF$ y activación intracelular de la vía $mTOR$", esperado: "up" },
                    { nombre: "Formación de nuevas espinas dendríticas en corteza prefrontal en 24 horas", esperado: "up" },
                    { nombre: "Inhibición directa del transportador presináptico de serotonina ($SERT$)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En dosis subanestésicas la ketamina antagoniza preferentemente receptores $NMDA$ tónicamente activos en interneuronas $GABA$érgicas → desinhibe neuronas piramidales generando un estallido breve de glutamato sobre receptores $AMPA$ → entrada de $Ca^{2+}$, liberación rápida de $BDNF$ y activación de $mTOR$ → sinaptogénesis en corteza prefrontal e hipocampo en horas, sin depender de $SERT$.",
                    descarte: "Si se bloquean farmacológicamente los receptores $AMPA$ o la cinasa $mTOR$, se anula por completo el efecto antidepresivo rápido de la ketamina.",
                    perla: "La eficacia en horas de la ketamina consolidó el modelo neuroplástico de la depresión: restaurar sinapsis desconectadas en circuitos frontolímbicos es el mecanismo efector final común."
                }
            },
            {
                vineta: "Hombre de 47 años con consumo crónico intenso de alcohol permanece hospitalizado 36 horas sin acceso a etanol, desarrollando temblor grueso, taquicardia ($132\\text{ lpm}$), hipertensión, diaforesis profusa, agitación y convulsiones tónico-clónicas (abstinencia alcohólica severa).",
                consigna: "Predice las neuroadaptaciones sinápticas desarrolladas durante el consumo crónico y desatadas en la abstinencia:",
                parametros: [
                    { nombre: "Densidad y sensibilidad de receptores inhibitorios $GABA_A$ (down-regulation)", esperado: "down" },
                    { nombre: "Expresión de receptores excitatorios glutamatérgicos $NMDA$ (up-regulation)", esperado: "up" },
                    { nombre: "Excitabilidad cortical neta y riesgo de convulsiones al retirar el etanol", esperado: "up" },
                    { nombre: "Descarga simpática noradrenérgica (frecuencia cardíaca, PA y temblor)", esperado: "up" },
                    { nombre: "Inhibición $GABA_A$ y control convulsivo al administrar benzodiacepinas", esperado: "up" }
                ],
                explicacion: {
                    cadena: "En agudo el alcohol potencia $GABA_A$ e inhibe $NMDA$; frente a exposición crónica el cerebro compensa bajando $GABA_A$ y sobreexpresando $NMDA$. Al suspender el etanol bruscamente desaparece el freno depresor y queda un cerebro hiperexcitable con tormenta glutamatérgica y autonómica (delirium tremens y convulsiones). Las benzodiacepinas restauran de forma cruzada la inhibición $GABA_A$.",
                    descarte: "A diferencia de la abstinencia de opioides (muy molesta pero rara vez mortal por sí sola), la abstinencia de alcohol o benzodiacepinas puede ser letal por convulsiones o colapso autonómico.",
                    perla: "En pacientes con alcoholismo crónico siempre se administra tiamina ($B_1$) antes de soluciones glucosadas para prevenir la encefalopatía de Wernicke (ataxia, oftalmoplejía y confusión)."
                }
            },
            {
                vineta: "Paciente de 29 años con dependencia severa a fentanilo (agonista opioide $\\mu$ potente) suspende bruscamente el consumo hace 24 horas, ingresando con ansiedad intensa, midriasis, diaforesis, piloerección, taquicardia, rinorrea y diarrea profusa.",
                consigna: "Predice la neuroadaptación de la vía $AMPc/CREB$ en el locus coeruleus durante la abstinencia aguda de opioides:",
                parametros: [
                    { nombre: "Freno inhibitorio $G_{i/o}$ sobre la adenilato ciclasa al retirarse el opioide", esperado: "down" },
                    { nombre: "Concentración de $AMPc$ y actividad de $PKA/CREB$ por rebote compensatorio", esperado: "up" },
                    { nombre: "Descarga noradrenérgica desde el locus coeruleus (síntomas autonómicos)", esperado: "up" },
                    { nombre: "Liberación tónica basal de dopamina en núcleo accumbens (disforia)", esperado: "down" },
                    { nombre: "Alteración primaria de la densidad de receptores $GABA_A$ corticales", esperado: "same" }
                ],
                explicacion: {
                    cadena: "El opioide agudo activa receptores $\\mu$ ($G_{i/o}$), inhibiendo adenilato ciclasa (↓$AMPc$) e hiperpolarizando neuronas del locus coeruleus. En consumo crónico la neurona hipertrofia la vía $AMPc/PKA/CREB$ (tolerancia). Al retirar el opioide se levanta el freno $G_i$ sobre una maquinaria sobreexpresada → rebote masivo de $AMPc$ y descarga noradrenérgica (taquicardia, midriasis, sudoración, diarrea) junto con estado hipodopaminérgico.",
                    descarte: "La abstinencia pura de opioides no obedece a down-regulation de $GABA_A$ ni suele provocar convulsiones mortales directas como la abstinencia alcohólica; además, en la intoxicación aguda hay miosis puntiforme y en la abstinencia hay midriasis.",
                    perla: "Agonistas $\\alpha_2$-adrenérgicos centrales (como clonidina o lofexidina) atenúan los síntomas autonómicos de la abstinencia opioide al frenar directamente el disparo del locus coeruleus."
                }
            },
            {
                vineta: "Un joven consume por primera vez una dosis alta de anfetamina, experimentando euforia intensa, hipervigilancia, verborrea, taquicardia e hipertensión por acción presináptica directa sobre las terminales dopaminérgicas del núcleo accumbens.",
                consigna: "Predice los efectos agudos presinápticos de la anfetamina en el circuito mesolímbico (en contraste con cocaína):",
                parametros: [
                    { nombre: "Desplazamiento de dopamina desde vesículas sinápticas hacia el citosol ($VMAT2$)", esperado: "up" },
                    { nombre: "Liberación no vesicular por inversión de flujo del transportador $DAT$", esperado: "up" },
                    { nombre: "Recaptación fisiológica neta de dopamina desde la hendidura sináptica", esperado: "down" },
                    { nombre: "Señalización dopaminérgica fásica en núcleo accumbens (refuerzo positivo)", esperado: "up" },
                    { nombre: "Down-regulation crónica consolidada de receptores $D_2$ tras esta primera dosis", esperado: "same" }
                ],
                explicacion: {
                    cadena: "A diferencia de la cocaína (que solo bloquea el transportador $DAT$), la anfetamina ingresa a la terminal vía $DAT$, desplaza dopamina de las vesículas inhibiendo/revirtiendo $VMAT2$ y luego invierte la dirección del $DAT$ bombeando dopamina citosólica hacia la hendidura → pico masivo fásico en núcleo accumbens (euforia y refuerzo positivo), sin haberse instalado aún la down-regulation crónica de $D_2$.",
                    descarte: "Ni la cocaína ni la anfetamina actúan primariamente como agonistas directos de receptores postsinápticos $D_1/D_2$: ambas disparan la concentración de dopamina endógena en la hendidura.",
                    perla: "Mientras la dopamina fásica aguda media el aprendizaje asociativo y la saliencia de recompensa, la transición a adicción compulsiva traslada el control progresivamente del estriado ventral (accumbens) al estriado dorsal."
                }
            },
            {
                vineta: "Mujer de 31 años con trastorno de pánico ingresa durante una crisis aguda de ansiedad intensa, taquicardia, sensación de muerte inminente e hiperventilación, y recibe una dosis única de lorazepam (benzodiacepina moduladora alostérica positiva del receptor $GABA_A$).",
                consigna: "Predice los cambios en el circuito del miedo y en la cinética del canal $GABA_A$ al administrar una benzodiacepina:",
                parametros: [
                    { nombre: "Frecuencia de apertura del canal de $Cl^-$ del receptor $GABA_A$ (con $GABA$)", esperado: "up" },
                    { nombre: "Entrada de $Cl^-$ e hiperpolarización postsináptica (IPSP) en la amígdala", esperado: "up" },
                    { nombre: "Disparo hiperactivo de la amígdala y del locus coeruleus durante la crisis", esperado: "down" },
                    { nombre: "Descarga autonómica simpática y sensación aguda de pánico", esperado: "down" },
                    { nombre: "Duración media de cada apertura individual del canal $Cl^-$ (efecto barbitúrico)", esperado: "same" }
                ],
                explicacion: {
                    cadena: "En el pánico agudo existe hiperreactividad de la amígdala y del locus coeruleus con insuficiente control inhibitorio prefrontal. Las benzodiacepinas se unen al sitio alostérico $\\alpha/\\gamma$ del receptor $GABA_A$ aumentando la frecuencia de apertura del canal de $Cl^-$ solo en presencia de $GABA$ endógeno → hiperpolarización neuronal y freno rápido de amígdala y tono simpático.",
                    descarte: "Diferencia farmacofisiológica esencial: las benzodiacepinas aumentan la frecuencia de apertura (requieren $GABA$ presente, por eso tienen mayor margen de seguridad), mientras los barbitúricos prolongan la duración de apertura y pueden abrir el canal sin $GABA$ (alto riesgo de depresión respiratoria fatal).",
                    perla: "El flumazenil actúa como antagonista competitivo del sitio benzodiacepínico en el receptor $GABA_A$, revirtiendo la sedación por benzodiacepinas (pero puede precipitar convulsiones en pacientes con uso crónico)."
                }
            }
        ]
    }
};
