// =========================================================================
// BANCO DE EXAMEN FINAL Y SIMULACROS (DOBLE EJE) — FISIOPATOLOGÍA BIOQ276
// Para agregar una pregunta nueva, busca la unidad (ej. "endocrino: [...]")
// o "multisistemicos: [...]" y añade { vineta, pregunta, opciones, respuesta,
// explicacion }.
// =========================================================================
window.bancoExamen = {
    // ==========================================
    // UNIDAD 1: BASES E INFLAMACIÓN
    // ==========================================
    bases: [
        {
            vineta: "Se analiza el líquido pleural de dos pacientes: el Paciente A tiene proteínas de $1.4\\text{ g/dL}$ y escasas células (insuficiencia cardíaca), mientras el Paciente B tiene proteínas de $4.6\\text{ g/dL}$, LDH elevada y abundantes neutrófilos (neumonía bacteriana).",
            pregunta: "¿Qué combinación distingue correctamente el mecanismo fisiopatológico de ambos derrames?",
            opciones: [
                "Paciente A presenta trasudado por elevada presión hidrostática con endotelio intacto; Paciente B presenta exudado por permeabilidad venular aumentada mediada por citocinas y aminas vasoactivas.",
                "Paciente A presenta trasudado por caída de la presión oncótica intersticial con fuga proteica leve; Paciente B presenta exudado por obstrucción linfática pleural sin apertura de brechas endoteliales.",
                "Paciente A presenta exudado de baja celularidad por estiramiento mecánico del endotelio capilar; Paciente B presenta trasudado concentrado debido a reabsorción acelerada de agua libre pleural.",
                "Paciente A acumula líquido por vasoconstricción arteriolar sostenida que eleva la filtración; Paciente B pierde proteínas hacia la pleura por activación directa de selectinas sobre los capilares sanos."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El trasudado obedece a un desequilibrio de fuerzas de Starling (↑$P_c$ o ↓$\\pi_c$) con barrera endotelial intacta; el exudado refleja brechas interendoteliales inflamatorias (histamina, bradicinina, $TNF\\text{-}\\alpha$) que dejan escapar proteínas plasmáticas y leucocitos.",
                descarte: "En el exudado la presión oncótica intersticial sube (no baja) al fugarse albúmina y fibrinógeno; las selectinas median el rodamiento leucocitario pero no abren brechas proteicas, y la vasoconstricción arteriolar reduce la presión capilar.",
                perla: "Los criterios de Light diferencian exudado de trasudado pleural usando las razones líquido/suero de proteínas ($>0.5$) y de LDH ($>0.6$)."
            }
        },
        {
            vineta: "Un lactante presenta retraso en la caída del cordón umbilical e infecciones cutáneas bacterianas recurrentes sin formación de pus, pese a tener recuentos de neutrófilos en sangre periférica superiores a $45.000/\\mu\\text{L}$.",
            pregunta: "¿Qué defecto molecular y consecuencia funcional explican simultáneamente la neutrofilia extrema y la ausencia de pus en los tejidos?",
            opciones: [
                "Deficiencia de integrinas leucocitarias ($\\beta_2 / CD18$), que impide la adhesión firme a $ICAM\\text{-}1$ endotelial y bloquea la transmigración hacia los focos infecciosos tisulares.",
                "Deficiencia de la enzima $NADPH$ oxidasa, que bloquea la activación conformacional de selectinas en vénulas e impide la salida de neutrófilos desde la circulación hacia la dermis.",
                "Mutación con pérdida de función en $PECAM\\text{-}1$ ($CD31$), que impide la liberación medular de neutrófilos maduros y acelera la destrucción periférica de leucocitos circulantes.",
                "Deficiencia del componente $C5a$ del complemento, que impide la marginación en el vaso sanguíneo y bloquea la unión inicial de ligandos sialil-Lewis X a las selectinas endoteliales."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Deficiencia de adhesión leucocitaria tipo 1 (LAD-1): sin integrinas $\\beta_2$ funcionales ($LFA\\text{-}1$, $Mac\\text{-}1$), los neutrófilos ruedan sobre selectinas pero no logran adherirse firmemente a $ICAM\\text{-}1$ ni migrar al tejido; por eso se acumulan en la sangre ($>45.000/\\mu\\text{L}$) mientras las heridas carecen de pus.",
                descarte: "En la deficiencia de $NADPH$ oxidasa (enfermedad granulomatosa crónica) los neutrófilos migran bien y sí forman abscesos purulentos; $C5a$ media la quimiotaxis posterior a la diapédesis, no la unión a selectinas.",
                perla: "El retraso en la caída del cordón umbilical (proceso normal que depende de infiltración neutrofílica) junto con leucocitosis extrema sin pus es la pista clásica de LAD-1."
            }
        },
        {
            vineta: "En estudios de inmunometabolismo sobre inflamación crónica, se compara un macrófago activado clásicamente (M1, estimulado por LPS + $IFN\\text{-}\\gamma$) frente a un macrófago reparativo (M2, estimulado por $IL\\text{-}4$/$IL\\text{-}13$).",
            pregunta: "¿Qué perfil bioenergético mitocondrial y consecuencia inflamatoria caracteriza correctamente al macrófago M1?",
            opciones: [
                "Predominio de glucólisis aeróbica con ciclo de Krebs interrumpido (acumula succinato), lo que estabiliza $HIF\\text{-}1\\alpha$, eleva ROS mitocondriales e impulsa la transcripción de $IL\\text{-}1\\beta$.",
                "Dependencia preferencial de fosforilación oxidativa y $\\beta$-oxidación de ácidos grasos con baja producción de lactato, lo que estabiliza $HIF\\text{-}1\\alpha$ para sostener la síntesis de $iNOS$ y $TNF\\text{-}\\alpha$.",
                "Supresión de la vía de las pentosas fosfato con ciclo de Krebs acelerado, consumiendo arginina mediante arginasa-1 para generar prolina y sostener la secreción de $IL\\text{-}1\\beta$ e $IL\\text{-}12$.",
                "Desacoplamiento mitocondrial que degrada el succinato citosólico y activa el proteasoma contra $HIF\\text{-}1\\alpha$, redirigiendo la glucosa hacia glucogenogénesis y síntesis de $IL\\text{-}10$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Los macrófagos M1 reprograman su metabolismo hacia glucólisis aeróbica rápida (efecto Warburg inmune) y cortan el ciclo de Krebs: el succinato acumulado inhibe prolil-hidroxilasas, estabiliza $HIF\\text{-}1\\alpha$ y potencia la expresión de $IL\\text{-}1\\beta$, mientras la vía de las pentosas aporta $NADPH$ para ROS y $iNOS$.",
                descarte: "La fosforilación oxidativa intacta, la $\\beta$-oxidación de ácidos grasos y el uso de arginina por arginasa-1 (síntesis de prolina/colágeno, $IL\\text{-}10$) corresponden al macrófago reparativo M2.",
                perla: "El destino de la arginina distingue ambos fenotipos: M1 usa $iNOS$ para producir óxido nítrico microbicida; M2 usa arginasa-1 para reparar tejido y depositar matriz."
            }
        },
        {
            vineta: "Durante una injuria isquémica aguda en el miocardio, se observan primero hinchazón celular y pérdida de microvellosidades (minuto 10), y posteriormente ruptura de membranas lisosomales, calcificación mitocondrial y lisis plasmática (minuto 45).",
            pregunta: "¿Qué transición bioquímica marca el punto de no retorno entre la lesión celular reversible y la muerte por necrosis?",
            opciones: [
                "A los 10 min la caída de ATP inactiva la bomba $Na^+/K^+$-ATPasa (edema celular reversible); a los 45 min el daño severo de membranas y la entrada masiva de $Ca^{2+}$ vuelven irreversible la lesión.",
                "A los 10 min la activación reversible de caspasa-3 y fosfolipasas produce edema celular; a los 45 min la recuperación parcial del potencial mitocondrial induce lisis osmótica por sobrecarga de $K^+$.",
                "A los 10 min la glucólisis anaeróbica eleva el pH intracelular y acumula glucógeno protector; a los 45 min el descenso del $Ca^{2+}$ libre citosólico desestabiliza los lisosomas liberando hidrolasas ácidas.",
                "A los 10 min se abre irreversiblemente el poro mitocondrial ($mPTP$) sin afectar la bomba de sodio; a los 45 min la condensación nuclear y la formación de cuerpos apoptóticos completan la necrosis."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Lesión reversible: ↓ATP → falla $Na^+/K^+$-ATPasa → entra $Na^+$ y agua (edema celular) + glucólisis anaeróbica (↓pH y consumo de glucógeno). Punto de no retorno (necrosis): colapso mitocondrial ($mPTP$), daño grave de membranas celulares/lisosomales y entrada masiva de $Ca^{2+}$ que activa fosfolipasas, proteasas y endonucleasas.",
                descarte: "La caspasa-3 y los cuerpos apoptóticos corresponden a apoptosis (no a necrosis ni lesión reversible), y la glucólisis anaeróbica acidifica —no alcaliniza— el citosol mientras agota el glucógeno.",
                perla: "La fuga de proteínas intracelulares tras perderse la integridad de la membrana plasmática (troponinas cardíacas, transaminasas, CK) es la base de los biomarcadores séricos de necrosis."
            }
        },
        {
            vineta: "Un paciente con infección bacteriana recibe un fármaco inhibidor selectivo de la ciclooxigenasa-2 ($COX\\text{-}2$). Al cabo de 2 horas disminuye su fiebre y el dolor articular, pero el infiltrado neutrofílico en el foco infeccioso continúa activo.",
            pregunta: "¿Qué explicación fisiopatológica justifica esta respuesta clínica disociada?",
            opciones: [
                "Bloquea la síntesis de prostaglandinas ($PGE_2$, $PGI_2$) responsables de fiebre, vasodilatación y sensibilización al dolor, pero deja intacta la vía 5-lipooxigenasa productora de $LTB_4$ (quimiotáctico).",
                "Inhibe la fosfolipasa $A_2$ reduciendo prostaglandinas y leucotrienos por igual, pero deja activa la síntesis hipotalámica de tromboxano $A_2$ y la vasodilatación mediada por histamina en el foco.",
                "Bloquea la conversión de ácido araquidónico hacia leucotrienos cisteinílicos ($LTC_4/LTD_4$) que causan fiebre y dolor, permitiendo que la vía de la $COX\\text{-}1$ siga produciendo $PGE_2$ quimiotáctica.",
                "Inhibe la $COX\\text{-}2$ en el hipotálamo aboliendo la fiebre por $IL\\text{-}1$, pero activa de forma refleja la $COX\\text{-}1$ endotelial que secreta $C5a$ e $IL\\text{-}8$ para mantener el reclutamiento de neutrófilos."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El ácido araquidónico se bifurca en vía ciclooxigenasa (prostaglandinas y tromboxanos) y vía lipooxigenasa (leucotrienos como $LTB_4$, $LTC_4$). Inhibir $COX\\text{-}2$ atenúa fiebre y dolor ($PGE_2$), pero no frena la quimiotaxis neutrofílica mediada por $LTB_4$, $C5a$ ni quimiocinas ($IL\\text{-}8$).",
                descarte: "Los fármacos que inhiben la fosfolipasa $A_2$ (vía anexina-1) frenando ambas ramas son los glucocorticoides, no los inhibidores de $COX\\text{-}2$; y ni $C5a$ ni $IL\\text{-}8$ son producidos por $COX\\text{-}1$.",
                perla: "Los inhibidores selectivos de $COX\\text{-}2$ preservan $COX\\text{-}1$ gástrica y plaquetaria ($TXA_2$), pero al reducir $PGI_2$ endotelial antitrombótica pueden inclinar el balance vascular hacia mayor riesgo trombótico."
            }
        },
        {
            vineta: "En un modelo de estrés oxidativo crónico, las células hepáticas muestran un aumento marcado de malondialdehído (producto de peroxidación lipídica) junto con una caída de la actividad de superóxido dismutasa ($SOD$) y glutatión peroxidasa ($GPx$).",
            pregunta: "¿Qué secuencia enzimática fisiológica falló en la detoxificación segura del anión superóxido ($O_2^{\\bullet -}$)?",
            opciones: [
                "La $SOD$ convierte $O_2^{\\bullet -}$ en $H_2O_2$, y luego catalasa o $GPx$ (usando $GSH$) reducen $H_2O_2$ a $H_2O$; sin este paso el $H_2O_2$ forma $\\bullet OH$ (vía Fenton) que peroxida membranas.",
                "La $GPx$ reduce directamente $O_2^{\\bullet -}$ a $H_2O$ oxidando $NADPH$, mientras la $SOD$ degrada el $H_2O_2$ acumulado en los peroxisomas para impedir la formación de ácido hipocloroso ($HOCl$).",
                "La catalasa convierte $O_2^{\\bullet -}$ en radical hidroxilo ($\\bullet OH$) menos reactivo, y la $GPx$ lo conjuga con glutatión oxidado ($GSSG$) para expulsarlo de los fosfolípidos sin dañar la membrana.",
                "La $SOD$ transforma $H_2O_2$ en $O_2$ y agua dentro de las mitocondrias, mientras la mieloperoxidasa hepatocitaria regenera las reservas de glutatión reducido ($GSH$) a partir del malondialdehído."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Defensa antioxidante enzimática en dos pasos: $2O_2^{\\bullet -} + 2H^+ \\xrightarrow{SOD} H_2O_2 + O_2$, seguido de $H_2O_2 \\xrightarrow{\\text{Catalasa / } GPx} H_2O$. Si falla la depuración de $H_2O_2$, este reacciona con $Fe^{2+}$ (reacción de Fenton) generando $\\bullet OH$, que propaga peroxidación lipídica (↑malondialdehído).",
                descarte: "El radical hidroxilo ($\\bullet OH$) es la especie más destructiva (no menos reactiva), la $GPx$ requiere glutatión reducido ($GSH$, no $GSSG$) y el $HOCl$ es generado por mieloperoxidasa en neutrófilos.",
                perla: "Para reciclar $GSSG$ de vuelta a $GSH$, la glutatión reductasa depende críticamente del $NADPH$ suministrado por la vía de las pentosas fosfato."
            }
        }
    ],

    // ==========================================
    // UNIDAD 2: SISTEMA DIGESTIVO
    // ==========================================
    digestivo: [
        {
            vineta: "Dos pacientes presentan gastritis crónica: el Paciente 1 tiene gastritis antral por Helicobacter pylori con úlcera duodenal; el Paciente 2 tiene gastritis autoinmune del cuerpo gástrico con anemia megaloblástica.",
            pregunta: "¿Qué comparación fisiopatológica describe correctamente la secreción de $HCl$ y la gastrina sérica en ambos casos?",
            opciones: [
                "Ambos presentan hipergastrinemia, pero el Paciente 1 tiene hipersecreción de $HCl$ (pérdida de somatostatina antral con parietales sanas) y el Paciente 2 aclorhidria (destrucción de parietales).",
                "El Paciente 1 presenta hipogastrinemia con $HCl$ elevado por estimulación directa del amonio sobre el cuerpo; el Paciente 2 presenta hipogastrinemia y aclorhidria por destrucción de células G antrales.",
                "Ambos presentan aclorhidria con pH intraluminal elevado, pero solo el Paciente 1 eleva la gastrina sérica mientras el Paciente 2 la mantiene suprimida por exceso de anticuerpos anti-célula parietal.",
                "El Paciente 1 tiene hipergastrinemia con déficit temprano de factor intrínseco y pH gástrico alto; el Paciente 2 conserva secreción basal de $HCl$ elevada con somatostatina antral muy aumentada."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En ambos casos la gastrina sube, pero el efecto sobre el ácido es opuesto: en H. pylori antral se pierden células D (somatostatina) y la gastrina alta estimula células parietales intactas del cuerpo (↑$HCl$ → úlcera duodenal); en la gastritis autoinmune se destruyen células parietales del cuerpo (↓$HCl$ y ↓factor intrínseco) y la falta de ácido elimina el freno sobre células G antrales (↑gastrina compensatoria).",
                descarte: "Las células parietales (ácido y factor intrínseco) residen en cuerpo y fondo, mientras las células G (gastrina) y D (somatostatina) se ubican en el antro; por eso la gastritis autoinmune respeta el antro y dispara la gastrina.",
                perla: "En la gastritis autoinmune, la hipergastrinemia crónica estimula la hiperplasia de células enterocromafines (ECL), elevando el riesgo de tumores neuroendocrinos gástricos."
            }
        },
        {
            vineta: "Un paciente de 24 años presenta ictericia leve en escleras, esplenomegalia, reticulocitos elevados ($9\\%$) y lactato deshidrogenasa ($LDH$) alta. Su orina es de color amarillo normal (sin coluria) y las deposiciones son oscuras.",
            pregunta: "¿Qué perfil de bilirrubina y mecanismo fisiopatológico explican estos hallazgos clínicos?",
            opciones: [
                "Ictericia prehepática hemolítica: sube la bilirrubina indirecta (unida a albúmina, no filtra en el glomérulo → sin coluria), y la conjugación máxima eleva estercobilina fecal y urobilinógeno.",
                "Ictericia colestásica obstructiva temprana: sube la bilirrubina directa liposoluble que no se filtra en el riñón (sin coluria), mientras el reflujo biliar hacia el duodeno oscurece las deposiciones.",
                "Ictericia hepatocelular aguda: cae la actividad de UDP-glucuronosiltransferasa elevando la bilirrubina directa en plasma sin coluria, lo que detiene la formación intestinal de urobilinógeno.",
                "Ictericia prehepática por déficit de excreción canalicular: aumenta la bilirrubina conjugada hidrosoluble unida a haptoglobina, impidiendo su paso urinario y elevando la estercobilina fecal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Hemólisis (↑reticulocitos, ↑LDH, esplenomegalia) → sobrecarga de hemo → ↑bilirrubina no conjugada/indirecta (liposoluble, unida fuertemente a albúmina → no filtra en el riñón → ictericia acolúrica). El hígado sano conjuga al máximo y excreta gran cantidad al intestino → ↑estercobilina (heces oscuras) y ↑urobilinógeno.",
                descarte: "La bilirrubina directa (conjugada) es hidrosoluble y sí filtra por el glomérulo generando coluria; la obstrucción biliar produce acolia (heces pálidas) y coluria, exactamente lo inverso de este caso.",
                perla: "La excreción biliar crónica de grandes cantidades de bilirrubina en anemias hemolíticas predispone a cálculos biliares pigmentarios negros (bilirrubinato de calcio)."
            }
        },
        {
            vineta: "Un hombre de 49 años con reflujo gastroesofágico crónico severo (ERGE) se realiza una endoscopía que revela lengüetas de mucosa asalmonada ascendiendo desde la unión gastroesofágica. La biopsia informa epitelio columnar con células caliciformes (esófago de Barrett).",
            pregunta: "¿Qué alteración motora primaria favorece el reflujo y qué significado fisiopatológico tiene este hallazgo histológico?",
            opciones: [
                "Relajaciones transitorias inapropiadas o hipotonía del esfínter esofágico inferior (EEI), generando injuria ácido-biliar crónica y metaplasia intestinal adaptativa con mayor riesgo de adenocarcinoma.",
                "Falla de relajación del EEI por pérdida de neuronas inhibitorias ($NO/VIP$) del plexo mientérico, provocando estasis ácida y metaplasia escamosa benigna con mayor riesgo de carcinoma epidermoide.",
                "Hipertonía sostenida del EEI inducida por hipergastrinemia que bloquea el aclaramiento esofágico, transformando el músculo liso distal en epitelio gástrico sin potencial preneoplásico.",
                "Pérdida de ondas peristálticas primarias con tono aumentado del EEI que retiene secreciones alcalinas, induciendo hiperplasia de células caliciformes reversible sin riesgo de malignización."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El principal mecanismo del ERGE son las relajaciones transitorias del EEI no asociadas a la deglución (junto a hipotonía basal o hernia hiatal). Ante la exposición crónica a ácido y bilis, las células madre reprograman el epitelio escamoso estratificado hacia epitelio columnar intestinal productor de moco (esófago de Barrett), más resistente al ácido pero preneoplásico hacia adenocarcinoma esofágico.",
                descarte: "La pérdida de neuronas inhibitorias ($NO/VIP$) del plexo mientérico con falla de relajación del EEI corresponde a acalasia (no a ERGE), y el esófago de Barrett predispone a adenocarcinoma, no a carcinoma epidermoide.",
                perla: "La secuencia clásica de progresión es ERGE crónico → metaplasia intestinal (Barrett) → displasia de bajo/alto grado → adenocarcinoma del tercio distal esofágico."
            }
        },
        {
            vineta: "Se comparan dos pacientes con diarrea acuosa de 48 horas. Al suspender por completo la alimentación oral (manteniendo hidratación endovenosa), el Paciente X detiene su diarrea y tenía brecha osmolar fecal de $145\\text{ mOsm/kg}$; el Paciente Y mantiene evacuaciones abundantes con brecha osmolar fecal de $22\\text{ mOsm/kg}$.",
            pregunta: "¿Qué clasificación fisiopatológica y ejemplo clínico corresponde correctamente a cada paciente?",
            opciones: [
                "Paciente X tiene diarrea osmótica (ej. déficit de lactasa o laxantes con $Mg^{2+}$) dependiente de solutos ingeridos; Paciente Y tiene diarrea secretora (ej. toxina colérica o VIPoma) por transporte iónico activo.",
                "Paciente X tiene diarrea secretora mediada por $AMPc$ (ej. enterotoxina de V. cholerae) con alto sodio fecal; Paciente Y tiene diarrea osmótica (ej. malabsorción de carbohidratos) que persiste en ayuno.",
                "Paciente X tiene diarrea inflamatoria exudativa con pérdida proteica que eleva la brecha osmolar; Paciente Y tiene diarrea por hipermotilidad pura donde el ayuno no altera el vaciamiento colónico.",
                "Paciente X pierde activamente $Cl^-$ y $HCO_3^-$ por canales $CFTR$ (elevando la brecha osmolar fecal); Paciente Y acumula lípidos no hidrolizados en el lumen manteniendo la brecha osmolar bajo $50\\text{ mOsm/kg}$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Diarrea osmótica: soluto no absorbible retenido en lumen (lactosa, sorbitol, $Mg^{2+}$) → brecha osmolar fecal alta ($>100\\text{ mOsm/kg}$) y cede al ayunar. Diarrea secretora: secreción iónica activa hacia el lumen ($Cl^-$ vía $CFTR$) → $Na^+$ y $K^+$ fecales altos explican casi toda la osmolaridad → brecha osmolar baja ($<50\\text{ mOsm/kg}$) y persiste durante el ayuno.",
                descarte: "En la secreción activa por canales $CFTR$ (cólera) los electrolitos fecales son altos, lo que hace bajar (no subir) la brecha osmolar fecal ($290 - 2 \\times [Na^+_f + K^+_f]$).",
                perla: "Las sales de rehidratación oral funcionan en la diarrea secretora del cólera porque el cotransportador $SGLT1$ ($Na^+$/glucosa) de las vellosidades permanece intacto."
            }
        },
        {
            vineta: "Un joven de 25 años presenta diarrea crónica, dolor en fosa ilíaca derecha, pérdida de peso, déficit de vitamina $B_{12}$ y una fístula perianal. La colonoscopía revela úlceras lineales profundas alternadas con áreas de mucosa sana ('lesiones en parche') y granulomas no caseificantes en la biopsia.",
            pregunta: "¿Qué mecanismo inflamatorio y patrón anatómico explican simultáneamente las fístulas y la deficiencia de vitamina $B_{12}$?",
            opciones: [
                "Enfermedad de Crohn: inflamación crónica transmural (facilitando fístulas y estenosis) que compromete con frecuencia el íleon terminal, sitio de absorción del complejo $B_{12}$-factor intrínseco.",
                "Colitis ulcerosa extensa: inflamación continua limitada a mucosa y submucosa del colon que genera fístulas perianales profundas e impide la absorción colónica del complejo $B_{12}$-factor intrínseco.",
                "Enfermedad celíaca refractaria: atrofia vellositaria transmural confinada al duodeno y yeyuno proximal que forma granulomas no caseificantes y bloquea la captación duodenal de vitamina $B_{12}$.",
                "Colitis isquémica segmentaria: oclusión microvascular en parches de la arteria mesentérica superior que destruye las células parietales del íleon y favorece trayectos fistulosos perianales."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Enfermedad de Crohn: respuesta inmune Th1/Th17 desregulada frente a la microbiota produce inflamación transmural en parches y granulomas no caseificantes → fisuras profundas que originan fístulas y estenosis. Su predilección por el íleon terminal compromete la absorción exclusiva de vitamina $B_{12}$ y sales biliares.",
                descarte: "La colitis ulcerosa es continua desde el recto, se limita a mucosa/submucosa (rara vez hace fístulas ni granulomas) y no afecta el íleon; el colon no absorbe vitamina $B_{12}$ ni el íleon tiene células parietales.",
                perla: "El compromiso de íleon terminal en Crohn explica tres hallazgos frecuentes: anemia megaloblástica ($\\downarrow B_{12}$), diarrea por sales biliares y cálculos renales de oxalato de calcio."
            }
        },
        {
            vineta: "Un paciente con cirrosis avanzada presenta fiebre leve y dolor abdominal difuso, sin perforación de víscera hueca. Al realizar paracentesis, el líquido ascítico tiene $420\\text{ polimorfonucleares}/\\mu\\text{L}$ y cultivo positivo para Escherichia coli.",
            pregunta: "¿Qué secuencia fisiopatológica explica el desarrollo de esta peritonitis bacteriana espontánea (PBE)?",
            opciones: [
                "La hipertensión portal causa edema parietal intestinal y mayor permeabilidad mucosa (translocación bacteriana hacia ganglios y ascitis), sumada a baja capacidad opsonizante de un líquido pobre en proteínas y $C3$.",
                "La hipertensión portal provoca microperforaciones duodenales silentes por hipersecreción ácida, liberando flora polimicrobiana anaerobia que sobrepasa la alta concentración de $IgG$ y complemento del líquido ascítico.",
                "La colestasis hepática inactiva las enzimas pancreáticas permitiendo el ascenso retrógrado de E. coli desde la vía biliar hacia la cápsula de Glisson, donde se multiplica pese a la elevada opsonización peritoneal.",
                "La hipoalbuminemia eleva la presión oncótica del líquido ascítico atrayendo neutrófilos desde los vasos mesentéricos, los cuales liberan enterobacterias fagocitadas previamente en la circulación portal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En la cirrosis convergen sobrecrecimiento bacteriano intestinal, alteración de la barrera mucosa por congestión portal (translocación de enterobacterias como E. coli hacia ganglios mesentéricos y sangre/ascitis) y falla inmune local: al ser un líquido pobre en proteínas ($<1\\text{ g/dL}$) y complemento ($C3$), la ascitis tiene mínima actividad opsonizante.",
                descarte: "La PBE suele ser monomicrobiana (frecuentemente E. coli o Klebsiella), sin perforación de víscera hueca (una perforación causa peritonitis secundaria polimicrobiana), y el líquido ascítico cirrótico tiene concentraciones bajas —no altas— de proteínas y complemento.",
                perla: "El criterio diagnóstico operativo de PBE es un recuento de polimorfonucleares $\\ge 250/\\mu\\text{L}$ en el líquido ascítico, aun antes de tener el resultado del cultivo."
            }
        }
    ],

    // ==========================================
    // UNIDAD 3: BIOLOGÍA DEL CÁNCER
    // ==========================================
    cancer: [
        {
            vineta: "En una familia con síndrome de retinoblastoma hereditario, los niños desarrollan tumores retinianos bilaterales a edades muy tempranas, mientras que la forma esporádica en la población general suele ser unilateral y más tardía.",
            pregunta: "¿Qué principio genético del gen supresor tumoral $RB1$ explica esta diferencia clínica (hipótesis de los dos golpes de Knudson)?",
            opciones: [
                "Los genes supresores son recesivos a nivel celular (requieren perder ambos alelos): en la forma hereditaria se nace con un golpe germinal y basta una mutación somática; en la esporádica se necesitan dos golpes en la misma célula.",
                "El gen $RB1$ actúa como proto-oncogén dominante en la retina: una sola mutación heredada basta para transformar ambos ojos precozmente, mientras la forma esporádica requiere amplificación génica tardía en un solo ojo.",
                "En la forma hereditaria los dos alelos de $RB1$ vienen mutados desde el cigoto generando tumores bilaterales congénitos, mientras en la forma esporádica la pérdida de un solo alelo heterocigoto inicia el tumor unilateral.",
                "La mutación germinal en $RB1$ activa constitutivamente la enzima telomerasa en la retina bilateral, mientras en la forma esporádica el gen $RB1$ permanece intacto y la transformación depende de mutaciones somáticas en $KRAS$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Hipótesis de los dos golpes de Knudson: a nivel del organismo la predisposición hereditaria se transmite como rasgo autosómico dominante, pero a nivel celular el gen supresor $RB1$ es recesivo (requiere inactivación bialélica). Heredar un alelo dañado en todas las células retinianas vuelve muy probable perder el segundo alelo en varios focos (bilateral y precoz).",
                descarte: "Un cigoto con pérdida homocigota de $RB1$ no es viable en humanos, y la pérdida de un solo alelo en un supresor no basta para transformar la célula (a diferencia de un proto-oncogén activado como $KRAS$ o $EGFR$).",
                perla: "El mismo modelo de los dos golpes explica los síndromes hereditarios por otros genes supresores como $APC$ (poliposis adenomatosa familiar) y $BRCA1/2$."
            }
        },
        {
            vineta: "Un laboratorio compara la supervivencia de células tumorales tratadas con un fármaco citotóxico. Las células de la línea tumoral A presentan una translocación cromosómica $t(14;18)$ que coloca el gen $BCL2$ bajo el promotor de inmunoglobulinas (linfoma folicular).",
            pregunta: "¿Qué alteración funcional provoca esta sobreexpresión de $BCL2$ y cuál es su impacto directo en la cinética tumoral?",
            opciones: [
                "Estabiliza la membrana mitocondrial bloqueando $BAX/BAK$ y la fuga de citocromo c; el tumor crece por acumulación de células longevas que evaden la apoptosis más que por mitosis rápida.",
                "Inhibe la proteína $RB$ en el núcleo acelerando la transición $G_1/S$ y la fase M; el tumor crece por una tasa mitótica extrema acompañada de necrosis central por consumo de oxígeno.",
                "Activa la caspasa-8 de la vía extrínseca impidiendo la señalización del receptor $Fas$ ($CD95$), mientras induce la degradación lisosomal de $p53$ para acelerar el acortamiento telomérico.",
                "Permeabiliza la membrana mitocondrial externa liberando factores antiapoptóticos hacia el citosol, lo que bloquea el apoptosoma tras la unión de citocromo c y duplica la velocidad de replicación."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La translocación $t(14;18)$ yuxtapone $BCL2$ al potenciador de cadenas pesadas de inmunoglobulina ($IGH$) → sobreexpresión masiva de proteína antiapoptótica $BCL2$ → secuestra proteínas proapoptóticas e impide la oligomerización de $BAX/BAK$ (vía intrínseca mitocondrial) → los linfocitos B sobreviven indefinidamente y se acumulan en ganglios.",
                descarte: "$BCL2$ inhibe la permeabilización mitocondrial de la vía intrínseca (no la induce ni activa caspasa-8 de la vía extrínseca) y no acelera directamente el ciclo mitótico.",
                perla: "Los fármacos miméticos de BH3 (como venetoclax) inhiben selectivamente a $BCL2$ para liberar a $BAX/BAK$ y reactivar la apoptosis en neoplasias linfoides."
            }
        },
        {
            vineta: "Al estudiar los vasos sanguíneos dentro de un glioblastoma multiforme, se observa que son tortuosos, con fenestraciones amplias, cobertura incompleta de pericitos y zonas alternantes de hipoxia severa.",
            pregunta: "¿Qué mecanismo del microambiente origina esta angiogénesis aberrante y qué consecuencia terapéutica produce?",
            opciones: [
                "El predominio crónico de $VEGF$ (inducido por $HIF\\text{-}1\\alpha$) sobre antiangiogénicos como trombospondina-1 crea vasos permeables que elevan la presión intersticial y frenan la entrega farmacológica.",
                "El predominio sostenido de trombospondina-1 y pericitos contráctiles cierra las fenestraciones capilares, reduciendo la presión intersticial e impidiendo el ingreso pasivo de quimioterapia citotóxica.",
                "La activación de $VHL$ en la hipoxia degrada $HIF\\text{-}1\\alpha$ y genera vasos arteriales maduros de pared gruesa, los cuales previenen la intravasación metastásica pero aumentan la radiorresistencia.",
                "La hipoxia nuclear suprime la transcripción de $VEGF$ y desvía el flujo hacia los capilares periféricos sanos, bajando la presión hidrostática intersticial y facilitando la infiltración de linfocitos $CD8^+$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El 'switch angiogénico' desregulado (hipoxia → acumulación de $HIF\\text{-}1\\alpha$ → exceso crónico de $VEGF$ frente a inhibidores como trombospondina-1) produce neovasculatura inmadura, sin pericitos y permeable: facilita la intravasación tumoral, eleva la presión hidrostática intersticial (colapsando vasos y frenando fármacos) y deja focos hipóxicos radiorresistentes.",
                descarte: "En la hipoxia el complejo $VHL$ deja de degradar a $HIF\\text{-}1\\alpha$ (subiendo $VEGF$, no suprimiéndolo), y los vasos tumorales son inmaduros y pobres en pericitos (alta presión intersticial, no baja).",
                perla: "Dosis controladas de anticuerpos anti-$VEGF$ (bevacizumab) pueden abrir una ventana transitoria de 'normalización vascular' que reduce la presión intersticial y mejora el ingreso de quimioterapia."
            }
        },
        {
            vineta: "Un paciente con leucemia mieloide crónica (LMC) presenta el cromosoma Filadelfia, producto de la translocación $t(9;22)$ que genera la proteína de fusión $BCR\\text{-}ABL$. Al iniciar imatinib (inhibidor específico de la tirosina cinasa $BCR\\text{-}ABL$), el recuento leucocitario se normaliza drásticamente.",
            pregunta: "¿Por qué la fusión $BCR\\text{-}ABL$ induce leucemia y qué categoría tecnológica representa el imatinib?",
            opciones: [
                "Crea una tirosina cinasa citoplasmática constitutivamente activa que impulsa proliferación mieloide y bloquea apoptosis; el imatinib es una molécula pequeña dirigida que compite por su sitio de unión al ATP.",
                "Inactiva un gen supresor de reparación de ADN en el cromosoma 22 provocando inestabilidad genómica; el imatinib es un anticuerpo monoclonal que marca las células mieloides para citólisis por complemento.",
                "Genera un receptor tirosina cinasa de membrana dependiente de ligando que sobreactiva la telomerasa; el imatinib es un anticuerpo conjugado que bloquea el dominio extracelular de $BCR\\text{-}ABL$.",
                "Suprime la expresión de $PD\\text{-}L1$ y $MHC\\text{-}I$ en los progenitores hematopoyéticos evadiendo linfocitos T; el imatinib es un inhibidor de punto de control inmunitario que reactiva células NK."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En la translocación $t(9;22)$, el dominio $BCR$ induce oligomerización y activación autónoma de la tirosina cinasa citoplasmática $ABL$ → señalización sostenida de $RAS$, $PI3K$ y $STAT5$ (proliferación + antiapoptosis). El imatinib es un inhibidor de molécula pequeña (terminado en -nib) que cruza la membrana y encaja en el bolsillo de ATP de $BCR\\text{-}ABL$.",
                descarte: "Los anticuerpos monoclonales (-mab) son proteínas grandes que actúan sobre dianas extracelulares o de membrana, no sobre cinasas citoplasmáticas intracelulares como $BCR\\text{-}ABL$.",
                perla: "La eficacia del imatinib en la LMC constituye el paradigma histórico de terapia molecular dirigida explotando la adicción oncogénica."
            }
        },
        {
            vineta: "Se analizan dos carcinomas colorrectales en pacientes distintos: el Tumor 1 tiene deficiencia en el sistema de reparación de apareamientos erróneos del ADN (dMMR / inestabilidad de microsatélites alta), mientras el Tumor 2 tiene el sistema $MMR$ intacto.",
            pregunta: "¿Qué consecuencia molecular y terapéutica distingue al Tumor 1 frente al Tumor 2?",
            opciones: [
                "La falla en $MMR$ acumula numerosas mutaciones puntuales y cambios de marco que originan abundantes neoantígenos peptídicos, volviendo al Tumor 1 altamente sensible a inmunoterapia anti-$PD\\text{-}1$.",
                "La falla en $MMR$ impide completar la replicación de roturas de doble hebra, bloqueando nuevas mutaciones somáticas y volviendo al Tumor 1 sensible a inhibidores de $PARP$ pero resistente a inmunoterapia.",
                "El Tumor 1 pierde de forma obligada la expresión de $MHC\\text{-}I$ y no presenta proteínas anómalas en su superficie, haciendo fracasar el bloqueo de puntos de control $PD\\text{-}1/PD\\text{-}L1$.",
                "El sistema $MMR$ repara fallas en la cadena respiratoria mitocondrial, de modo que su deficiencia revierte el efecto Warburg y reduce la carga mutacional nuclear del Tumor 1 frente al Tumor 2."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Sin reparación de apareamientos erróneos ($MLH1$, $MSH2$, $MSH6$, $PMS2$), los errores de la ADN polimerasa en secuencias repetitivas (microsatélites) generan cientos de proteínas truncadas y neoantígenos (alta carga mutacional) → fuerte infiltración de linfocitos T que el tumor frena mediante $PD\\text{-}L1$ → respuesta sobresaliente a anticuerpos anti-$PD\\text{-}1$.",
                descarte: "La reparación de roturas de doble hebra (sensibilidad a inhibidores de $PARP$) corresponde a recombinación homóloga ($BRCA1/2$), no al sistema $MMR$; y la deficiencia de $MMR$ aumenta drásticamente la carga mutacional y la inmunogenicidad.",
                perla: "La deficiencia de $MMR$ ($MSI\\text{-}H$) fue la primera indicación 'agnóstica de tejido' aprobada para inmunoterapia: se indica por su biología molecular independientemente del órgano."
            }
        },
        {
            vineta: "Cinco días después de recibir una infusión de células CAR-T anti-$CD19$ por un linfoma difuso de células B refractario, un paciente desarrolla fiebre de $40^\\circ\\text{C}$, hipotensión ($PA\\text{ }82/46\\text{ mmHg}$), hipoxemia y elevación extrema de ferritina, PCR e $IL\\text{-}6$.",
            pregunta: "¿Cuál es el mecanismo fisiopatológico de esta complicación aguda y su blanco terapéutico específico?",
            opciones: [
                "Síndrome de liberación de citocinas: células CAR-T y macrófagos del huésped desatan una tormenta de $IL\\text{-}6$ con fuga capilar y vasoplejía, tratable bloqueando el receptor celular de $IL\\text{-}6$.",
                "Reacción anafiláctica aguda mediada por $IgE$ preformada contra los componentes del vector viral de las células CAR-T, causando broncoespasmo y shock vasodilatado reversible con antihistamínicos $H_1$.",
                "Síndrome de lisis tumoral puro inducido por la citólisis masiva de linfocitos B, caracterizado por fiebre de $40^\\circ\\text{C}$, hipokalemia, hipofosfemia y caída marcada de ácido úrico sin inflamación sistémica.",
                "Rechazo inmune hiperagudo mediado por complemento ($C5b\\text{-}9$) contra los linfocitos infundidos que produce aplasia medular inmediata y shock cardiogénico, cuyo manejo específico es inhibir $TNF\\text{-}\\alpha$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome de liberación de citocinas (CRS): al reconocer $CD19$, los linfocitos CAR-T secretan $IFN\\text{-}\\gamma$ y $GM\\text{-}CSF$ que sobreactivan macrófagos del paciente → tormenta sistémica de $IL\\text{-}6$ e $IL\\text{-}1$ → fiebre alta, activación endotelial, fuga capilar y shock distributivo. Bloquear el receptor de $IL\\text{-}6$ (tocilizumab) controla la toxicidad sin destruir las células CAR-T.",
                descarte: "Las células CAR-T son autólogas (del propio paciente, no sufren rechazo hiperagudo alogénico), y el síndrome de lisis tumoral cursa con hiperkalemia, hiperfosfemia, hiperuricemia e hipocalcemia.",
                perla: "El pico de ferritina y PCR junto con fiebre e hipotensión días después de la infusión de CAR-T traduce activación masiva del eje macrófago-$IL\\text{-}6$."
            }
        }
    ],

    // ==========================================
    // UNIDAD 4: CARDIOVASCULAR
    // ==========================================
    cardio: [
        {
            vineta: "Se comparan los ecocardiogramas de dos pacientes: el Paciente A tiene estenosis valvular aórtica severa (sobrecarga de presión) y el Paciente B tiene insuficiencia mitral crónica severa (sobrecarga de volumen).",
            pregunta: "¿Qué patrón de remodelado miocárdico y disposición de sarcómeros desarrolla correctamente cada ventrículo izquierdo?",
            opciones: [
                "Paciente A desarrolla hipertrofia concéntrica (sarcómeros en paralelo, engrosando la pared sin dilatar la cavidad); Paciente B desarrolla hipertrofia excéntrica (sarcómeros en serie, dilatando la cavidad).",
                "Paciente A desarrolla hipertrofia excéntrica (sarcómeros en serie que dilatan la cámara para amortiguar la poscarga); Paciente B desarrolla hipertrofia concéntrica (sarcómeros en paralelo que estrechan la luz).",
                "Paciente A compensa mediante hiperplasia de cardiomiocitos con adelgazamiento parietal progresivo; Paciente B desarrolla fibrosis concéntrica pura sin cambios en el diámetro telediastólico ventricular.",
                "Ambos ventrículos responden añadiendo sarcómeros en paralelo para reducir la tensión parietal por la Ley de Laplace, diferenciándose en que el Paciente B conserva una cavidad más pequeña."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Los cardiomiocitos adultos responden mediante hipertrofia (no hiperplasia). Sobrecarga de presión (estenosis aórtica, HTA) → estrés sistólico → sarcómeros en paralelo → engrosamiento parietal que reduce el estrés de pared (hipertrofia concéntrica). Sobrecarga de volumen (insuficiencia mitral/aórtica) → estrés diastólico → sarcómeros en serie → elongación celular y dilatación de la cámara (hipertrofia excéntrica).",
                descarte: "Invertir los ejes (paralelo vs. serie) es un error frecuente: recuerda la regla mnemotécnica 'Presión = Paralelo = Pared gruesa' y 'Volumen = Serie = Dilatación'.",
                perla: "La hipertrofia concéntrica predispone precozmente a disfunción diastólica (rigidez ventricular) e isquemia subendocárdica por mayor demanda de oxígeno."
            }
        },
        {
            vineta: "Mujer de 74 años consulta por cefalea temporal unilateral reciente, dolor mandibular al masticar (claudicación mandibular) y pérdida súbita transitoria de visión en el ojo derecho. Presenta VHS muy elevada ($98\\text{ mm/h}$) y la biopsia de arteria temporal muestra inflamación granulomatosa de la pared con fragmentación de la lámina elástica interna.",
            pregunta: "¿Qué clasificación de vasculitis y mecanismo patogénico explican la isquemia visual en esta paciente?",
            opciones: [
                "Vasculitis de grandes vasos (arteritis de células gigantes): respuesta inmune celular por linfocitos T genera inflamación granulomatosa y proliferación intimal estenosante en la arteria oftálmica.",
                "Vasculitis de pequeños vasos pauciinmune asociada a $c\\text{-}ANCA$: activación intravascular de neutrófilos sobre capilares retinianos produce necrosis fibrinoide sin comprometer ramas carotídeas principales.",
                "Vasculitis de vasos medianos por complejos inmunes (poliarteritis nodosa): el depósito subendotelial de $IgG$ forma microaneurismas saculares en la arteria temporal con trombosis venosa oftálmica.",
                "Vasculitis de pequeños vasos por depósito de inmunoglobulina $IgA$: la activación del complemento por vía alterna ocluye las vénulas poscapilares orbitarias elevando la VHS sin daño de la lámina elástica."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Arteritis de células gigantes (vasculitis de grandes vasos en mayores de 50 años): respuesta celular T ($CD4^+$ Th1/Th17) y macrófagos/células gigantes contra antígenos parietales → fragmentación de la lámina elástica interna + hiperplasia intimal estenosante → claudicación mandibular y riesgo de ceguera isquémica por compromiso de la arteria oftálmica.",
                descarte: "Las vasculitis ANCA y por $IgA$ afectan vasos pequeños (capilares/vénulas/arteriolas), y la poliarteritis nodosa compromete arterias musculares medianas con necrosis fibrinoide (no granulomatosa de grandes vasos craneales).",
                perla: "Ante la sospecha clínica de arteritis de células gigantes con síntomas visuales se inician corticoides de inmediato sin esperar la biopsia para prevenir ceguera bilateral irreversible."
            }
        },
        {
            vineta: "Un paciente de 55 años presenta púrpura palpable en extremidades inferiores, sinusitis hemorrágica crónica, nódulos pulmonares cavitados y glomerulonefritis rápidamente progresiva. La serología resulta fuertemente positiva para anticuerpos anticitoplasma de neutrófilos ($c\\text{-}ANCA$ / anti-proteinasa 3).",
            pregunta: "¿Cuál es el mecanismo fisiopatológico mediante el cual los anticuerpos ANCA producen necrosis vascular en pequeños vasos?",
            opciones: [
                "Citocinas exponen enzimas granulares ($PR3/MPO$) en neutrófilos; los ANCA las entrecruzan activando desgranulación y estallido oxidativo in situ sobre el endotelio.",
                "Los anticuerpos ANCA se unen al colágeno tipo IV de las membranas basales pulmonar y glomerular formando depósitos lineales de $IgG$ y complemento que destruyen directamente el endotelio.",
                "Los ANCA forman grandes complejos inmunes circulantes con $PR3$ soluble que precipitan en la íntima de la aorta y arterias musculares medianas, atrayendo linfocitos Th1 y células gigantes.",
                "Los anticuerpos anti-proteinasa 3 inhiben las integrinas $\\beta_2$ impidiendo la adhesión neutrofílica, lo que genera isquemia capilar secundaria a proliferación miointimal estenosante sin necrosis."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En las vasculitis asociadas a ANCA (pequeños vasos, pauciinmunes), estímulos inflamatorios 'ceban' a los neutrófilos exponiendo $PR3$ o $MPO$ en su membrana → los ANCA entrecruzan esas proteínas y activan prematuramente al neutrófilo adherido al endotelio → liberación intravascular de ROS, proteasas y NETs → necrosis fibrinoide de capilares, vénulas y arteriolas.",
                descarte: "Los depósitos lineales de $IgG$ contra colágeno tipo IV definen al síndrome de Goodpasture (no a las vasculitis ANCA, que son pauciinmunes: escaso depósito de inmunoglobulinas en inmunofluorescencia).",
                perla: "La combinación de sinusitis destructiva + nódulos pulmonares cavitados + glomerulonefritis rápidamente progresiva con $c\\text{-}ANCA$ ($PR3$) es característica de la granulomatosis con poliangeítis."
            }
        },
        {
            vineta: "Durante una prueba de esfuerzo, un paciente con hipertrofia ventricular izquierda severa y arterias coronarias epicárdicas con estenosis moderada presenta infradesnivel del segmento ST indicativo de isquemia localizada en el subendocardio.",
            pregunta: "¿Qué combinación de factores fisiológicos vuelve al subendocardio la región más vulnerable a la isquemia en el ventrículo izquierdo?",
            opciones: [
                "Soporta mayor compresión extravascular durante la sístole, depende casi por completo de la perfusión diastólica ($PA_d - PTDVI$) y es el territorio más distal de las ramas perforantes epicárdicas.",
                "Recibe flujo sanguíneo casi de forma predominante durante la sístole isovolumétrica, fase que se acorta marcadamente durante el ejercicio impidiendo el vaciamiento venoso del seno coronario.",
                "Presenta una densidad capilar y reservas de mioglobina muy inferiores a las del subepicardio en reposo, además de carecer de vasodilatación metabólica mediada por adenosina y óxido nítrico.",
                "Se irriga de forma directa por difusión desde la sangre oxigenada de la cavidad ventricular izquierda, gradiente que cae durante el esfuerzo al elevarse la presión telediastólica del ventrículo."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Las arterias coronarias nacen en el epicardio y penetran hacia el endocardio. Durante la sístole, la alta presión intracavitaria colapsa los vasos subendocárdicos, haciendo que el subendocardio dependa de la presión de perfusión diastólica ($PA_{diastólica} - PTDVI$) y de la duración de la diástole (que se acorta con la taquicardia del esfuerzo).",
                descarte: "El miocardio del VI se perfunde principalmente en diástole (no en sístole), no se nutre por difusión directa desde la cavidad ventricular y sí posee autorregulación metabólica por adenosina (pero su reserva se agota en la hipertrofia/estenosis).",
                perla: "Todo lo que suba la $PTDVI$ (falla cardíaca, hipertrofia rígida), baje la $PA$ diastólica (insuficiencia aórtica, hipotensión) o acorte la diástole (taquicardia) precipita isquemia subendocárdica."
            }
        },
        {
            vineta: "Un hombre de 38 años con presión arterial de $176/108\\text{ mmHg}$ resistente a tres antihipertensivos presenta $K^+$ sérico de $2.9\\text{ mEq/L}$, alcalosis metabólica leve, aldosterona plasmática muy elevada y actividad de renina plasmática suprimida.",
            pregunta: "¿Qué diagnóstico fisiopatológico y mecanismo hemodinámico explican esta hipertensión secundaria?",
            opciones: [
                "Hiperaldosteronismo primario: la secreción suprarrenal autónoma expande el volumen plasmático por retención distal de $Na^+$ (suprimiendo la renina) y promueve pérdida urinaria de $K^+$ y $H^+$.",
                "Estenosis bilateral de arterias renales: la hipoperfusión glomerular suprime por retroalimentación la renina plasmática y eleva de forma autónoma la aldosterona generando alcalosis hipokalémica.",
                "Feocromocitoma medular: la descarga sostenida de catecolaminas inhibe los receptores $\\beta_1$ yuxtaglomerulares (suprimiendo renina) y activa directamente la excreción tubular distal de potasio.",
                "Síndrome de Cushing leve por adenoma hipofisario: el exceso de $ACTH$ estimula la zona glomerulosa elevando la aldosterona plasmática y generando acidosis metabólica con renina suprimida."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Aldosterona elevada + renina suprimida (razón aldosterona/renina muy alta) = producción autónoma en corteza suprarrenal (hiperaldosteronismo primario). La aldosterona activa canales ENaC (retención de $Na^+$ → expansión de volumen e HTA → supresión de renina) y excreción distal de $K^+$ y $H^+$ (hipokalemia + alcalosis metabólica).",
                descarte: "En la estenosis de arteria renal (hiperaldosteronismo secundario) la renina está elevada (no suprimida), las catecolaminas estimulan renina vía $\\beta_1$, y el exceso mineralocorticoide produce alcalosis metabólica, no acidosis.",
                perla: "El fenómeno de 'escape de aldosterona' (natriuresis de presión y $ANP$) explica por qué el hiperaldosteronismo primario cursa con HTA sin edemas periféricos marcados."
            }
        },
        {
            vineta: "Al evaluar a un paciente con sospecha de insuficiencia cardíaca izquierda descompensada en urgencias, se solicita un nivel plasmático de péptido natriurético tipo B ($BNP$ o $NT\\text{-}proBNP$), que resulta marcadamente elevado ($1.850\\text{ pg/mL}$).",
            pregunta: "¿Cuál es el estímulo fisiológico que dispara la secreción de $BNP$ y qué efecto compensatorio busca ejercer?",
            opciones: [
                "El estiramiento mecánico de los cardiomiocitos ventriculares por sobrecarga de presión o volumen; el $BNP$ induce vasodilatación vía $GMPc$, natriuresis e inhibición del eje SRAA reduciendo precarga y poscarga.",
                "La hipoperfusión glomerular secundaria al bajo gasto cardíaco; el $BNP$ activa la adenilato ciclasa ($AMPc$) arteriolar para elevar la resistencia vascular sistémica y sostener la presión de perfusión renal.",
                "La caída aguda de la presión auricular izquierda al inicio de la falla sistólica; el $BNP$ estimula la liberación hipotalámica de ADH y aldosterona para expandir la volemia y recuperar la ley de Frank-Starling.",
                "La isquemia subendocárdica con necrosis de cardiomiocitos; el $BNP$ actúa sobre receptores $\\beta_1$ miocárdicos elevando el inotropismo y la frecuencia cardíaca para compensar la caída del volumen sistólico."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Ante sobrecarga de presión o volumen, el estiramiento parietal ventricular dispara la síntesis y secreción de $BNP$. A través de receptores acoplados a guanilato ciclasa (↑$GMPc$), contrarregula al eje SRAA: promueve vasodilatación, natriuresis (dilata arteriola aferente e inhibe ENaC) e inhibe la liberación de renina y aldosterona.",
                descarte: "El $BNP$ actúa vía $GMPc$ (no $AMPc$), es vasodilatador y natriurético (opuesto a ADH y aldosterona), y responde al estrés mecánico parietal (no requiere necrosis como las troponinas).",
                perla: "Los inhibidores de neprilisina (sacubitrilo, combinado con valsartán) frenan la degradación del $BNP$ endógeno, potenciando sus efectos vasodilatadores y antifibróticos en la insuficiencia cardíaca."
            }
        }
    ],

    // ==========================================
    // UNIDAD 5: RENAL Y SALINO
    // ==========================================
    renal: [
        {
            vineta: "Mujer de 58 años con antecedente de uso prolongado de AINEs por artrosis consulta por oliguria de 48 horas. Laboratorio: creatinina $2.8\\text{ mg/dL}$, $BUN/Cr = 24$, $Na^+$ urinario $12\\text{ mEq/L}$ y $FE_{Na} = 0.6\\%$.",
            pregunta: "¿Qué combinación de mecanismo fisiopatológico y perfil urinario explica con mayor precisión este cuadro?",
            opciones: [
                "Inhibición de prostaglandinas vasodilatadoras ($PGE_2/PGI_2$) en la arteriola aferente, generando hipoperfusión glomerular (IRA prerrenal) con reabsorción tubular intacta de $Na^+$ y agua libre.",
                "Inhibición de Angiotensina II en la arteriola eferente que desploma la presión intraglomerular y causa necrosis tubular aguda, manteniendo una $FE_{Na} < 1\\%$ por obstrucción con cilindros.",
                "Toxicidad epitelial directa del fármaco en el túbulo proximal que impide reabsorber urea y sodio, elevando la relación $BUN/Cr$ sobre $20$ y reduciendo el sodio urinario por debajo de $20\\text{ mEq/L}$.",
                "Vasodilatación sostenida de la arteriola aferente mediada por prostaglandinas compensatorias que reduce la $VFG$ por congestión venosa, conservando la $FE_{Na}$ baja por exceso de aldosterona."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Los AINEs inhiben la COX → caen $PGE_2/PGI_2$ vasodilatadoras de la arteriola aferente → vasoconstricción aferente y caída del flujo plasmático renal y de la $VFG$ (IRA prerrenal). Como los túbulos están sanos, el eje SRAA y ADH reabsorben ávidamente sodio ($FE_{Na} < 1\\%$, $Na^+_u < 20\\text{ mEq/L}$) y urea ($BUN/Cr > 20$).",
                descarte: "En la necrosis tubular aguda (IRA intrínseca) el epitelio dañado pierde capacidad de reabsorber sodio, elevando la $FE_{Na} > 2\\%$ y el $Na^+$ urinario $> 40\\text{ mEq/L}$; además, los fármacos que actúan sobre la arteriola eferente son IECA/ARA-II, no AINEs.",
                perla: "Regla hemodinámica glomerular: AINEs cierran la puerta de entrada (arteriola aferente); IECA/ARA-II abren la puerta de salida (arteriola eferente)."
            }
        },
        {
            vineta: "Paciente de 42 años presenta edema periorbitario matutino, orina espumosa, albúmina sérica de $2.1\\text{ g/dL}$, proteinuria de $5.8\\text{ g/24 h}$ e hiperlipidemia marcada.",
            pregunta: "¿Cuál es la relación causal correcta entre el daño estructural y las alteraciones metabólicas observadas?",
            opciones: [
                "Lesión podocitaria y pérdida de la barrera de carga/tamaño glomerular → hipoalbuminemia y caída de presión oncótica plasmática → edema y síntesis hepática compensatoria de lipoproteínas.",
                "Inflamación proliferativa endocapilar con rotura de capilares glomerulares → hematuria dismórfica y caída de presión hidrostática capilar → retención de lípidos y albúmina en el intersticio.",
                "Obstrucción del túbulo colector por cilindros grasos y hemáticos → aumento de presión oncótica plasmática → fuga retrógrada de albúmina y colesterol hacia el espacio de Bowman.",
                "Daño de las células tubulares proximales encargadas de degradar lipoproteínas → reabsorción excesiva de colesterol hacia el plasma → hipoalbuminemia dilucional por retención primaria de agua."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome nefrótico clásico: daño de podocitos y pérdida de cargas negativas → proteinuria masiva ($>3.5\\text{ g/24 h}$) → hipoalbuminemia → cae la presión oncótica plasmática (edema blando) y el hígado compensa aumentando la síntesis global de proteínas, incluidas apolipoproteínas y VLDL/LDL (hiperlipidemia).",
                descarte: "La proliferación endocapilar con hematuria dismórfica y cilindros hemáticos corresponde al síndrome nefrítico (con proteinuria menor y sin hiperlipidemia masiva); además, la presión oncótica plasmática en este paciente está disminuida, no aumentada.",
                perla: "La pérdida urinaria simultánea de antitrombina III e $IgG$ explica las dos grandes complicaciones del síndrome nefrótico: trombosis venosa (vena renal, TEP) e infecciones por gérmenes encapsulados."
            }
        },
        {
            vineta: "Un niño de 9 años consulta dos semanas después de una faringitis estreptocócica por orina oscura color café, edema facial leve, hipertensión arterial ($142/92\\text{ mmHg}$) y creatinina elevada. El sedimento muestra eritrocitos dismórficos y cilindros hemáticos.",
            pregunta: "¿Qué tipo de síndrome glomerular y mecanismo fisiopatológico explican simultáneamente la hematuria con cilindros y la hipertensión arterial?",
            opciones: [
                "Síndrome nefrítico agudo: el depósito de inmunocomplejos activa complemento e inflamación proliferativa que daña capilares (eritrocitos dismórficos/cilindros) y baja la $VFG$, reteniendo $Na^+$ y agua.",
                "Síndrome nefrótico agudo postinfeccioso: la fusión aislada de pedicelos sin inflamación rompe capilares glomerulares y dispara la renina plasmática por caída severa de la presión oncótica.",
                "Necrosis tubular aguda mediada por toxina estreptocócica: la descamación del túbulo proximal moldea cilindros hemáticos y provoca hipertensión por vasoconstricción arteriolar eferente refleja.",
                "Cistitis hemorrágica inmune postestreptocócica: el sangrado de la mucosa vesical forma cilindros hemáticos en la orina mientras la absorción de complejos inmunes eleva la resistencia vascular."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome nefrítico agudo (glomerulonefritis postestreptocócica): complejos inmunes activan complemento (↓$C3$) y reclutan neutrófilos/proliferación endocapilar → (1) rotura capilar glomerular → eritrocitos deformados al atravesar brechas (dismórficos/acantocitos) moldeados en túbulos como cilindros hemáticos; (2) caída aguda de $VFG$ → retención primaria de $Na^+$ y agua → expansión de volemia e HTA.",
                descarte: "El sangrado vesical o ureteral produce eritrocitos isomórficos sin cilindros hemáticos; la necrosis tubular aguda muestra cilindros granulosos pardos (no hemáticos), y el síndrome nefrótico puro no cursa con hematuria dismórfica ni inflamación capilar.",
                perla: "Los cilindros hemáticos y los acantocitos en el sedimento urinario confirman de manera específica un origen glomerular de la hematuria."
            }
        },
        {
            vineta: "Un paciente con hiponatremia crónica severa ($Na^+ = 112\\text{ mEq/L}$ de 5 días de evolución) recibe solución salina hipertónica demasiado rápido, subiendo el $Na^+$ a $132\\text{ mEq/L}$ en menos de 18 horas. Tres días después desarrolla disartria, disfagia y cuadriparesia espástica.",
            pregunta: "¿Qué adaptación celular previa del encéfalo explica por qué la corrección acelerada produjo lesión pontina irreversible?",
            opciones: [
                "Para evitar edema crónico, neuronas y astrocitos expulsaron electrolitos y osmolitos; al subir rápido el $Na^+$, el agua sale bruscamente causando desmielinización osmótica.",
                "Durante los 5 días de hiponatremia las neuronas acumularon exceso de sodio y osmolitos orgánicos; al infundir suero hipertónico entra agua masivamente produciendo herniación y edema pontino.",
                "La hiponatremia crónica aumenta la permeabilidad de la barrera hematoencefálica al cloruro, de modo que el exceso de $Cl^-$ del suero hipertónico precipita acidosis láctica y necrosis directa de la mielina.",
                "La elevación brusca de $Na^+$ plasmático suprime la bomba $Na^+/K^+$-ATPasa de los oligodendrocitos del puente, provocando acumulación intracelular de sodio e hinchazón osmótica irreversible."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En la hiponatremia crónica ($>48\\text{ h}$), el encéfalo evita el edema expulsando $K^+$, $Cl^-$ y osmolitos orgánicos (taurina, glutamato, mioinositol) para igualar la baja osmolaridad del plasma. Como recuperar esos osmolitos tarda días, elevar el $Na^+$ demasiado rápido ($>8\\text{–}10\\text{ mEq/L}$ en $24\\text{ h}$) extrae agua abruptamente de las células cerebrales, causando contracción osmótica, apoptosis oligodendrocitaria y síndrome de desmielinización osmótica.",
                descarte: "El edema cerebral ocurre por la hiponatremia aguda sin tratar, no por la corrección rápida; la mielinólisis pontina se produce por deshidratación osmótica celular (encogimiento), no por hinchazón.",
                perla: "El límite de seguridad práctico para corregir una hiponatremia crónica es no superar los $6\\text{–}8\\text{ mEq/L}$ de aumento en $24\\text{ horas}$."
            }
        },
        {
            vineta: "Un paciente de 74 años con shock séptico e infección pulmonar grave presenta en los gases arteriales: $pH = 7.09$, $PaCO_2 = 44\\text{ mmHg}$, $HCO_3^- = 13\\text{ mEq/L}$, $Na^+ = 140\\text{ mEq/L}$ y $Cl^- = 101\\text{ mEq/L}$.",
            pregunta: "Aplicando el cálculo del Anion Gap y la fórmula de Winter ($PaCO_2\\text{ esp} = 1.5 \\times HCO_3^- + 8 \\pm 2$), ¿qué diagnóstico ácido-base exacto corresponde?",
            opciones: [
                "Trastorno mixto: acidosis metabólica con anión gap elevado ($AG = 26\\text{ mEq/L}$) más acidosis respiratoria concomitante, pues la $PaCO_2$ real ($44\\text{ mmHg}$) supera ampliamente la esperada ($27.5 \\pm 2\\text{ mmHg}$).",
                "Acidosis metabólica simple con anión gap elevado ($AG = 26\\text{ mEq/L}$) bien compensada, dado que una $PaCO_2$ de $44\\text{ mmHg}$ se mantiene dentro del rango fisiológico normal de referencia ($35\\text{–}45\\text{ mmHg}$).",
                "Acidosis metabólica hiperclorémica de anión gap normal ($AG = 13\\text{ mEq/L}$) asociada a alcalosis respiratoria primaria, pues la $PaCO_2$ real quedó por debajo del valor esperado por Winter.",
                "Acidosis respiratoria aguda pura por la neumonía grave con descenso compensatorio acelerado del bicarbonato plasmático hasta $13\\text{ mEq/L}$ y elevación secundaria de la brecha aniónica."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Paso 1: $pH = 7.09$ y $HCO_3^- = 13$ → acidosis metabólica. Paso 2: $AG = 140 - (101 + 13) = 26\\text{ mEq/L}$ (elevado, ej. acidosis láctica séptica). Paso 3: Winter: $1.5(13) + 8 = 27.5 \\pm 2\\text{ mmHg}$. Tener una $PaCO_2$ de $44\\text{ mmHg}$ cuando debería hiperventilar cerca de $27.5\\text{ mmHg}$ confirma una acidosis respiratoria sobreagregada por fatiga/falla ventilatoria.",
                descarte: "Una $PaCO_2$ dentro del rango normal ($40\\text{–}44\\text{ mmHg}$) NO significa compensación adecuada en acidosis metabólica severa; además, en una acidosis respiratoria pura el $HCO_3^-$ sube (no baja a $13\\text{ mEq/L}$).",
                perla: "Siempre evalúa la $PaCO_2$ contra el valor predicho por Winter y nunca contra el rango normal de un sujeto sano."
            }
        },
        {
            vineta: "Un paciente de 50 años con insuficiencia cardíaca inicia espironolactona (antagonista de aldosterona) sumada a enalapril (IECA). Dos semanas después su potasio sérico sube de $4.3$ a $6.2\\text{ mEq/L}$.",
            pregunta: "¿Qué mecanismo nefronal explica la sinergia hiperkalemiante de ambos fármacos?",
            opciones: [
                "El enalapril baja la aldosterona (↓Angiotensina II) y la espironolactona bloquea el receptor mineralocorticoide del túbulo colector, reduciendo canales ENaC y el voltaje negativo que secreta $K^+$.",
                "Ambos fármacos inhiben el cotransportador $Na^+/K^+/2Cl^-$ en la rama ascendente gruesa de Henle, aumentando la oferta distal de sodio y forzando la reabsorción activa de $K^+$ en células intercaladas.",
                "El enalapril inhibe la bomba $Na^+/K^+$-ATPasa del músculo esquelético sacando potasio al plasma, mientras la espironolactona bloquea la filtración glomerular de $K^+$ al contraer la arteriola aferente.",
                "Ambos fármacos inhiben la anhidrasa carbónica en el túbulo proximal provocando bicarbonaturia y alcalosis metabólica, lo que reduce la excreción renal de $K^+$ y lo desplaza fuera de las células."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La secreción renal de $K^+$ ocurre principalmente en células principales del túbulo colector cortical: la aldosterona induce canales ENaC (reabsorbe $Na^+$, creando una carga luminal negativa que atrae $K^+$ hacia la orina vía ROMK). Combinar IECA (↓Angiotensina II → ↓aldosterona) + espironolactona (antagonista del receptor MR) bloquea doblemente este eje → retención de $K^+$ e hiperkalemia.",
                descarte: "Inhibir $Na^+/K^+/2Cl^-$ (diuréticos de asa como furosemida) produce hipokalemia (no hiperkalemia) al elevar el flujo y $Na^+$ distal; además, la alcalosis desplaza $K^+$ hacia el interior celular (bajando la kalemia), no hacia el plasma.",
                perla: "El monitoreo precoz de creatinina y $K^+$ es obligatorio tras iniciar o escalar IECA/ARA-II junto con antagonistas mineralocorticoides, especialmente si existe enfermedad renal crónica."
            }
        }
    ],

    // ==========================================
    // UNIDAD 6: SISTEMA RESPIRATORIO
    // ==========================================
    respiratorio: [
        {
            vineta: "Dos pacientes llegan con $PaO_2 = 58\\text{ mmHg}$ respirando aire ambiental ($FiO_2\\text{ }0.21$). El Paciente 1 tiene sobredosis de opioides con $PaCO_2 = 64\\text{ mmHg}$ y gradiente $P(A\\text{-}a)O_2 = 12\\text{ mmHg}$ (normal). El Paciente 2 tiene neumonía extensa con $PaCO_2 = 34\\text{ mmHg}$ y $P(A\\text{-}a)O_2 = 49\\text{ mmHg}$ (elevado).",
            pregunta: "¿Qué mecanismo fisiopatológico explica correctamente la hipoxemia de cada paciente?",
            opciones: [
                "Paciente 1 presenta hipoventilación alveolar pura con pulmón sano (la $PaCO_2$ alta baja $PAO_2$, gradiente normal); Paciente 2 tiene falla intrínseca del intercambio (shunt/desajuste $V/Q$).",
                "Paciente 1 presenta alteración de la difusión alveolocapilar con gradiente preservado por vasodilatación opioide; Paciente 2 presenta hipoventilación central refleja con lavado excesivo de $CO_2$.",
                "Paciente 1 presenta espacio muerto fisiológico puro por broncoconstricción central manteniendo normal la $PAO_2$; Paciente 2 presenta baja $PiO_2$ inspirada que ensancha el gradiente $P(A\\text{-}a)O_2$.",
                "Ambos presentan shunt intrapulmonar derecha-izquierda, diferenciándose en que el Paciente 1 retiene $CO_2$ por sedación bulbar lo que enmascara matemáticamente el gradiente $P(A\\text{-}a)O_2$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Ecuación del gas alveolar ($PAO_2 = 150 - PaCO_2/0.8$ a nivel del mar): en el Paciente 1, $PaCO_2 = 64\\text{ mmHg}$ baja $PAO_2$ a $70\\text{ mmHg}$; con membrana sana, $PaO_2 = 58\\text{ mmHg}$ y $P(A\\text{-}a)O_2 = 12\\text{ mmHg}$ (normal → hipoventilación pura). En el Paciente 2, el gradiente de $49\\text{ mmHg}$ delata falla real del intercambio pulmonar (shunt/desajuste $V/Q$ por consolidación neumónica).",
                descarte: "El gradiente $P(A\\text{-}a)O_2$ corrige matemáticamente la $PaCO_2$ (no queda enmascarado por ella); tanto el shunt como la alteración de difusión y el espacio muerto elevan el gradiente, mientras la gran altitud (baja $PiO_2$) lo mantiene normal.",
                perla: "Solo existen dos causas de hipoxemia con gradiente $P(A\\text{-}a)O_2$ normal: hipoventilación alveolar pura y baja presión inspirada de oxígeno (gran altitud)."
            }
        },
        {
            vineta: "Se realizan espirometrías y mediciones de volúmenes pulmonares a dos pacientes con disnea crónica: el Paciente A tiene $FEV_1/FVC = 52\\%$ y $CPT = 128\\%$ del predicho; el Paciente B tiene $FEV_1/FVC = 86\\%$ y $CPT = 62\\%$ del predicho.",
            pregunta: "¿Qué clasificación funcional y alteración biomecánica corresponde a cada paciente?",
            opciones: [
                "Paciente A tiene patrón obstructivo (EPOC/enfisema) con limitación espiratoria e hiperinsuflación ($\\uparrow CPT$); Paciente B tiene patrón restrictivo (fibrosis) con rigidez ($\\downarrow CPT$).",
                "Paciente A tiene patrón restrictivo parenquimatoso con alta retracción elástica que amplía la $CPT$; Paciente B tiene patrón obstructivo de pequeña vía aérea que conserva elevada la relación $FEV_1/FVC$.",
                "Paciente A tiene patrón obstructivo con distensibilidad pulmonar muy disminuida y bajo volumen residual; Paciente B presenta una función respiratoria normal porque su relación $FEV_1/FVC$ supera el $80\\%$.",
                "Ambos presentan enfermedad pulmonar obstructiva crónica en distinta etapa evolutiva, diferenciándose en que el Paciente B ha perdido la hiperinsuflación por fatiga crónica del diafragma."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Patrón obstructivo: $FEV_1/FVC < 70\\%$ (dificultad para vaciar rápido las vías aéreas) acompañado típicamente de atrapamiento aéreo ($\\uparrow VR$ y $\\uparrow CPT$, con ↑distensibilidad en enfisema). Patrón restrictivo: caída de la capacidad pulmonar total ($CPT < 80\\%$) con relación $FEV_1/FVC$ preservada o aumentada por mayor rigidez/retracción elástica (↓distensibilidad en fibrosis).",
                descarte: "Una relación $FEV_1/FVC$ alta ($86\\%$) no significa pulmón sano cuando la $CPT$ está en $62\\%$ (confirma restricción), y en el enfisema la distensibilidad está aumentada (no disminuida).",
                perla: "La espirometría simple sugiere restricción (↓$FVC$ con $FEV_1/FVC$ normal), pero el diagnóstico definitivo de patrón restrictivo exige confirmar $CPT < 80\\%$ mediante pletismografía o dilución de gases."
            }
        },
        {
            vineta: "Un paciente con enfermedad pulmonar intersticial difusa (fibrosis) tiene una $SatO_2$ de $95\\%$ sentado en reposo, pero al caminar 3 minutos en una prueba de marcha su saturación cae bruscamente a $84\\%$.",
            pregunta: "¿Cómo explica la Ley de Fick y la fisiología capilar esta desaturación gatillada por el ejercicio?",
            opciones: [
                "El engrosamiento intersticial ($\\uparrow \\Delta x$) retrasa la difusión de $O_2$: en reposo ($0.75\\text{ s}$) equilibra, pero en ejercicio el tránsito rápido ($\\sim 0.25\\text{ s}$) impide completar la oxigenación.",
                "En ejercicio el gasto cardíaco prolonga el tiempo de tránsito capilar a $1.5\\text{ s}$ y abre shunts arteriovenosos, reduciendo el gradiente de presión alveolar ($\\Delta P$) necesario para la difusión pasiva de $O_2$.",
                "La fibrosis pulmonar bloquea principalmente la difusión de $CO_2$ (20 veces más lenta que la de $O_2$), por lo que al caminar sube la $PaCO_2$ y desplaza al oxígeno alveolar provocando hipoxemia.",
                "El esfuerzo físico induce broncoespasmo reflejo e hipoventilación aguda del parénquima sano, reduciendo el área de intercambio ($A$) y causando desaturación con gradiente $P(A\\text{-}a)O_2$ normal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Ley de Fick: $\\dot{V}_{gas} \\propto \\frac{A \\cdot D \\cdot \\Delta P}{\\Delta x}$. En la fibrosis aumenta el espesor $\\Delta x$ y se enlentece la transferencia de $O_2$. En reposo, el glóbulo rojo tarda $\\sim 0.75\\text{ s}$ en cruzar el capilar y alcanza a equilibrarse; en ejercicio, el mayor flujo acorta el tiempo de tránsito a $\\sim 0.25\\text{ s}$ y la sangre abandona el capilar incompletamente oxigenada.",
                descarte: "El ejercicio acorta (no prolonga) el tiempo de tránsito capilar, el $CO_2$ difunde $\\sim 20$ veces más rápido (no más lento) que el $O_2$, y la limitación a la difusión ensancha notablemente el gradiente $P(A\\text{-}a)O_2$.",
                perla: "En las enfermedades intersticiales la caída de $DLCO$ y la desaturación durante la prueba de marcha son mucho más sensibles que la oximetría en reposo."
            }
        },
        {
            vineta: "En una unidad de cuidados intensivos se administra oxígeno al $100\\%$ ($FiO_2 = 1.0$) durante 20 minutos a dos pacientes hipoxémicos: en el Paciente X la $PaO_2$ sube de $55$ a $410\\text{ mmHg}$; en el Paciente Y la $PaO_2$ apenas sube de $50$ a $62\\text{ mmHg}$.",
            pregunta: "¿Qué mecanismo de intercambio gaseoso predomina en cada caso y qué ejemplo clínico lo representa mejor?",
            opciones: [
                "En Paciente X predomina desajuste $V/Q$ bajo (asma/EPOC), donde el $O_2$ enriquece alvéolos abiertos; en Paciente Y predomina un shunt derecha-izquierda (SDRA/atelectasia) refractario.",
                "En el Paciente X predomina un shunt anatómico moderado que corrige al saturar el plasma disuelto con $FiO_2\\text{ }1.0$; en el Paciente Y predomina hipoventilación central pura que resiste al oxígeno suplementario.",
                "En el Paciente X predomina espacio muerto alveolar puro ($V/Q = \\infty$, ej. TEP masivo) que corrige rápido con $O_2$; en el Paciente Y existe fibrosis intersticial donde el $O_2$ al $100\\%$ no logra atravesar la membrana.",
                "En el Paciente X predomina alteración de la ventilación mecánica con gradiente normal; en el Paciente Y el $O_2$ al $100\\%$ induce vasoconstricción pulmonar hipóxica que bloquea la difusión capilar."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La prueba de hiperoxia ($FiO_2 = 1.0$) diferencia desajuste $V/Q$ de shunt verdadero: en unidades mal ventiladas pero abiertas ($V/Q > 0$), reemplazar nitrógeno por $O_2$ eleva drásticamente la $PAO_2$ y corrige la hipoxemia. En un shunt verdadero ($V/Q = 0$, alvéolos colapsados o inundados), la sangre venosa nunca contacta el $O_2$ inspirado y la sangre de zonas sanas ya tiene su hemoglobina cerca del $100\\%$ de saturación → hipoxemia refractaria.",
                descarte: "Tanto la hipoventilación pura como la fibrosis responden muy bien al $O_2$ al $100\\%$ (por mayor gradiente $\\Delta P$), y el oxígeno alto revierte —no induce— la vasoconstricción pulmonar hipóxica.",
                perla: "Cuando la fracción de shunt supera el $30\\%$ del gasto cardíaco, subir la $FiO_2$ apenas eleva la $PaO_2$ y el tratamiento clave pasa a ser reclutar alvéolos (PEEP, posición prono)."
            }
        },
        {
            vineta: "Un estudiante sano asciende rápidamente desde Santiago ($\\sim 570\\text{ m}$) a un campamento andino a $4.200\\text{ m}$ de altitud, donde la presión barométrica cae a $450\\text{ mmHg}$. A las 24 horas presenta cefalea, taquipnea y gases arteriales con $PaO_2 = 48\\text{ mmHg}$, $PaCO_2 = 28\\text{ mmHg}$ y $pH = 7.49$.",
            pregunta: "¿Qué respuesta fisiológica compensatoria explica la caída de $PaCO_2$ y qué riesgo pulmonar hemodinámico ocurre si la hipoxia alveolar persiste?",
            opciones: [
                "La baja $PiO_2$ activa cuerpos carotídeos generando hiperventilación (alcalosis respiratoria que sube $PAO_2$); además, la hipoxia difusa induce vasoconstricción pulmonar y riesgo de edema de altura.",
                "La altitud reduce la fracción de oxígeno ambiental ($FiO_2$) al $12\\%$ activando quimiorreceptores centrales con alcalosis respiratoria, mientras la hipoxia dilata la arteria pulmonar causando edema por bajo gasto.",
                "La baja presión barométrica provoca un shunt intrapulmonar agudo con hiperventilación compensatoria (alcalosis), mientras el riñón retiene bicarbonato en las primeras 24 horas elevando la presión arterial pulmonar.",
                "La hipoxemia inhibe el centro respiratorio causando respiración superficial rápida con lavado de $CO_2$, mientras la alcalemia ($pH = 7.49$) induce vasodilatación pulmonar masiva que previene la hipertensión pulmonar."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "En altura la $FiO_2$ sigue siendo $0.21$, pero al caer la presión barométrica cae $PiO_2$ y $PAO_2$ (con gradiente $P(A\\text{-}a)O_2$ normal). Los cuerpos carotídeos disparan hiperventilación (↓$PaCO_2$, alcalosis respiratoria, dejando más espacio al $O_2$ alveolar). Al ser la hipoxia alveolar difusa en todo el pulmón, la vasoconstricción pulmonar hipóxica generalizada dispara la presión arterial pulmonar, con riesgo de edema pulmonar de gran altitud (HAPE).",
                descarte: "En altura la $FiO_2$ no cambia (siempre es $21\\%$, lo que cae es la presión barométrica), la hipoxia pulmonar produce vasoconstricción (no vasodilatación), y para aclimatarse el riñón debe excretar $HCO_3^-$ (no retenerlo) para corregir el pH alcalino que frena al centro respiratorio.",
                perla: "La acetazolamida (inhibidor de anhidrasa carbónica) acelera la aclimatación a la altura porque induce bicarbonaturia y acidosis metabólica leve, permitiendo sostener la hiperventilación sin freno alcalótico."
            }
        },
        {
            vineta: "En el estudio de pacientes fallecidos por neumonía grave por SARS-CoV-2 en comparación con influenza A (H1N1), las autopsias pulmonares destacaron una incidencia significativamente mayor de microtrombos capilares alveolares, daño endotelial severo (endotelitis) y angiogénesis intususceptiva.",
            pregunta: "¿Cómo impacta fisiopatológicamente esta microtrombosis endotelial sobre la relación $V/Q$ y la mecánica del corazón derecho?",
            opciones: [
                "Ocluye capilares de alvéolos ventilados subiendo el espacio muerto fisiológico (dificulta depurar $CO_2$ y ensancha $P(A\\text{-}a)O_2$) e incrementa la $RVP$ y poscarga del VD.",
                "Redirige el flujo capilar hacia alvéolos colapsados reduciendo a cero el espacio muerto fisiológico y disminuyendo la resistencia vascular pulmonar, lo que descarga la poscarga del ventrículo derecho.",
                "Aumenta la permeabilidad bronquial generando un patrón obstructivo puro reversible con $\\beta_2$-agonistas, sin modificar el espacio muerto alveolar ni las presiones de la arteria pulmonar.",
                "Ocluye selectivamente las venas pulmonares grandes elevando la presión telediastólica del ventrículo izquierdo y produciendo edema trasudativo cardiogénico con relación $V/Q$ normal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La endotelitis viral y la inmunotrombosis (NETs, plaquetas, fibrina) ocluyen el lecho capilar alveolar ($Q \\to 0$) → (1) aumenta el espacio muerto fisiológico ($V/Q \\to \\infty$, exigiendo ventilación minuto muy alta para depurar $CO_2$ y ensanchando $P(A\\text{-}a)O_2$); (2) sube la resistencia vascular pulmonar ($RVP$) imponiendo sobrecarga aguda de poscarga al ventrículo derecho (cor pulmonale agudo).",
                descarte: "Ocluir capilares aumenta tanto el espacio muerto como la resistencia vascular pulmonar (sobrecargando el VD, no descargándolo), y no constituye una obstrucción bronquial reversible ni una falla primaria del VI.",
                perla: "En COVID-19 grave coexisten zonas inundadas con shunt ($V/Q = 0$) y zonas microtrombosadas con espacio muerto ($V/Q = \\infty$), acompañadas clínicamente de dímero D muy elevado."
            }
        }
    ],

    // ==========================================
    // UNIDAD 7: SISTEMA ENDOCRINO
    // ==========================================
    endocrino: [
        {
            vineta: "Un recién nacido con cariotipo $46,XY$ presenta fenotipo externo femenino normal y testículos intraabdominales. Al llegar a la pubertad tiene niveles de testosterona y $LH$ elevados, sin desarrollo de vello axilar/púbico ni útero.",
            pregunta: "¿Qué alteración molecular en la señalización hormonal explica conjuntamente la testosterona alta, la $LH$ alta y la ausencia de útero?",
            opciones: [
                "Pérdida de función en el receptor nuclear de andrógenos (ligado al X): los testículos producen testosterona (sin virilización ni freno hipofisario → ↑$LH$/↑testosterona) y $AMH$ normal que regresa el útero.",
                "Déficit enzimático de $5\\alpha$-reductasa con receptores androgénicos intactos: impide convertir testosterona en dihidrotestosterona, suprimiendo la $LH$ hipofisaria y conservando útero y trompas.",
                "Falla hipofisaria primaria con déficit combinado de $LH$ y $FSH$: los testículos producen testosterona autónoma sin estímulo gonadotrópico, pero carecen de células de Sertoli capaces de secretar $AMH$.",
                "Mutación activadora constitutiva de la enzima aromatasa testicular que convierte toda la testosterona en estradiol, reduciendo la testosterona sérica y bloqueando la regresión de los conductos de Müller."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome de insensibilidad completa a andrógenos: el testículo fetal funciona (gen $SRY$ presente): las células de Sertoli secretan $AMH$ normalmente (regresión de conductos de Müller → sin útero ni trompas) y las de Leydig producen testosterona. Al estar mutado el receptor nuclear androgénico, no hay virilización ni retroalimentación negativa sobre la hipófisis (↑$LH$ y ↑testosterona, que se aromatiza periféricamente a estrógenos desarrollando mamas en la pubertad).",
                descarte: "En el déficit de $5\\alpha$-reductasa el receptor androgénico está sano (sí hay virilización puberal por testosterona y conductos de Wolff intactos), y si hubiera falla hipofisaria tanto $LH$ como testosterona estarían bajas.",
                perla: "El perfil 'hormona periférica alta + hormona trófica hipofisaria alta + clínica de déficit' es la firma diagnóstica universal de una resistencia de receptor."
            }
        },
        {
            vineta: "Un niño de 7 años con talla muy baja armónica presenta niveles plasmáticos elevados de hormona del crecimiento ($GH$), pero concentraciones muy bajas de $IGF\\text{-}1$ que no aumentan tras administrar $GH$ recombinante exógena.",
            pregunta: "¿En qué punto exacto del eje de crecimiento y transducción de señales reside el defecto fisiopatológico?",
            opciones: [
                "Pérdida de función en el receptor hepático de $GH$ ($JAK2/STAT5$): falla la síntesis de $IGF\\text{-}1$ (talla baja sin respuesta a $GH$) y se pierde el feedback negativo (↑$GH$).",
                "Deficiencia hipotalámica aislada de $GHRH$ con receptores hepáticos sanos: se suprime el $IGF\\text{-}1$ basal y se eleva compensatoriamente la $GH$, pero responde de inmediato a $GH$ recombinante exógena.",
                "Mutación activadora del receptor $FGFR3$ en condrocitos epifisarios (acondroplasia): bloquea la señalización hepática $JAK2\\text{-}STAT5$ reduciendo $IGF\\text{-}1$ y provocando talla baja armónica severa.",
                "Adenoma hipotalámico secretor de somatostatina ($GHIH$): inhibe la liberación hipofisaria de $GH$ y bloquea directamente la acción periférica del $IGF\\text{-}1$ sobre los cartílagos de crecimiento."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Enanismo de Laron (insensibilidad a $GH$): el eje $GHRH \\to GH \\to \\text{Receptor } GH (JAK2/STAT5) \\to IGF\\text{-}1$ se interrumpe en el receptor de $GH$. Sin $IGF\\text{-}1$, no hay crecimiento lineal (ni respuesta a $GH$ exógena) y desaparece el feedback negativo hacia la hipófisis, disparando los niveles circulantes de $GH$.",
                descarte: "Tanto en el déficit de $GHRH$ como en el exceso de somatostatina la $GH$ basal está baja (no elevada); la acondroplasia ($FGFR3$) cursa con talla baja disarmónica y niveles normales de $GH$ e $IGF\\text{-}1$.",
                perla: "Para tratar el síndrome de Laron se administra $IGF\\text{-}1$ recombinante directo, puenteando el receptor de $GH$ mutado."
            }
        },
        {
            vineta: "Mujer de 26 años consulta por oligomenorrea, acné severo, hirsutismo facial, índice de masa corporal de $32\\text{ kg/m}^2$ e infertilidad. El laboratorio muestra relación $LH/FSH > 2.5$, insulina en ayunas elevada, testosterona libre alta y globulina fijadora de hormonas sexuales ($SHBG$) disminuida.",
            pregunta: "¿Qué círculo vicioso endocrino-metabólico explica el hiperandrogenismo y la anovulación en este cuadro?",
            opciones: [
                "La mayor frecuencia pulsátil de $GnRH$ eleva $LH$ sobre $FSH$ (producción de andrógenos en células de la teca y detención folicular), mientras la hiperinsulinemia potencia la teca y reduce la $SHBG$ hepática.",
                "El déficit absoluto de insulina activa las células de la granulosa elevando la $FSH$ por encima de $40\\text{ mUI/L}$, lo que agota los folículos antrales y aumenta la síntesis hepática de $SHBG$.",
                "Un microadenoma hipofisario secretor de prolactina frena la pulsatilidad de $GnRH$ y suprime la $LH$ por debajo de la $FSH$, elevando secundariamente la testosterona libre al inhibir la aromatasa.",
                "La insuficiencia ovárica primaria destruye las células de la teca eliminando la producción de estradiol y andrógenos, lo que eleva la relación $LH/FSH$ y dispara la resistencia periférica a la insulina."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome de ovario poliquístico (SOP): (1) La mayor frecuencia de pulsos de $GnRH$ favorece la secreción de $LH$ por sobre $FSH$ → exceso de andrógenos en células de la teca + aromatización insuficiente en granulosa y detención folicular (anovulación); (2) La resistencia insulínica genera hiperinsulinemia compensatoria, que actúa sinérgicamente con $LH$ sobre la teca e inhibe la síntesis hepática de $SHBG$, disparando los andrógenos libres.",
                descarte: "La $FSH > 40\\text{ mUI/L}$ con caída de estradiol corresponde a insuficiencia ovárica primaria (menopausia precoz), no a SOP; la hiperprolactinemia suprime tanto $LH$ como $FSH$; y una $SHBG$ alta reduciría —no aumentaría— la testosterona libre.",
                perla: "Mejorar la sensibilidad a la insulina (reducción de peso, ejercicio o metformina) disminuye la insulinemia, sube la $SHBG$, baja los andrógenos libres y suele restaurar ciclos ovulatorios."
            }
        },
        {
            vineta: "Se evalúan dos pacientes con hipercalcemia ($Ca^{2+} > 11.8\\text{ mg/dL}$): el Paciente A tiene $PTH$ elevada y fosfato bajo; el Paciente B tiene un carcinoma pulmonar escamoso avanzado con $PTH$ suprimida ($<5\\text{ pg/mL}$), fosfato bajo y $PTHrP$ (péptido relacionado con PTH) muy elevado.",
            pregunta: "¿Por qué ambos pacientes presentan hipercalcemia e hipofosfemia pese a tener niveles opuestos de $PTH$ sérica?",
            opciones: [
                "Paciente A tiene hiperparatiroidismo primario (exceso autónomo de $PTH$); en Paciente B el $PTHrP$ tumoral activa el mismo receptor $PTH1R$ en hueso y riñón, elevando $Ca^{2+}$ y suprimiendo la $PTH$ endógena.",
                "Paciente A presenta hiperparatiroidismo secundario por déficit de vitamina D; en Paciente B el tumor invade y destruye las paratiroides impidiendo la reabsorción proximal de fosfato y liberando calcio.",
                "En ambos pacientes el exceso de calcitriol producido por macrófagos tumorales inhibe el receptor $PTH1R$ renal causando hipofosfemia, mientras la $PTH$ se suprime en el Paciente B por falla hepática.",
                "El $PTHrP$ actúa de forma exclusiva aumentando la absorción intestinal de calcio y bloqueando la excreción renal de fosfato, lo que eleva la calcemia y suprime por retroalimentación la $PTH$ en el Paciente B."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El $PTHrP$ paraneoplásico comparte homología estructural en su extremo N-terminal con la $PTH$, activando el mismo receptor $PTH1R$ en hueso (resorción vía $RANKL$) y riñón (reabsorción distal de $Ca^{2+}$ + fosfaturia → hipofosfemia). Como el calcio plasmático sube, las paratiroides sanas detectan la hipercalcemia vía $CaSR$ y apagan la $PTH$ endógena ($<5\\text{ pg/mL}$).",
                descarte: "El hiperparatiroidismo secundario cursa con calcio normal o bajo (no $>11.8\\text{ mg/dL}$), la hipercalcemia por exceso de calcitriol (linfomas/granulomas) cursa con fosfato normal o alto (no bajo), y destruir las paratiroides causaría hipocalcemia e hiperfosfemia.",
                perla: "Aunque $PTH$ y $PTHrP$ comparten receptor, el $PTHrP$ estimula pobremente la $1\\alpha$-hidroxilasa renal, por lo que el calcitriol suele estar bajo o normal en la hipercalcemia humoral maligna."
            }
        },
        {
            vineta: "Un hombre de 39 años consulta por crisis paroxísticas de palpitaciones intensas, cefalea pulsátil, diaforesis profusa y alzas de presión arterial hasta $220/130\\text{ mmHg}$, acompañadas de hiperglicemia transitoria durante los episodios. Las metanefrinas fraccionadas en plasma están 8 veces sobre el límite normal.",
            pregunta: "¿Qué neoplasia suprarrenal explica este cuadro y qué riesgo fisiopatológico grave ocurriría si se administrara un betabloqueador aislado antes de bloquear receptores $\\alpha$-adrenérgicos?",
            opciones: [
                "Feocromocitoma (médula suprarrenal productora de catecolaminas); un betabloqueador aislado anula la vasodilatación $\\beta_2$ dejando vasoconstricción $\\alpha_1$ sin freno (crisis hipertensiva).",
                "Aldosteronoma cortical autónomo; un betabloqueador aislado suprime el freno vagal sobre los canales ENaC del túbulo colector desencadenando una hipokalemia fulminante con arritmias ventriculares.",
                "Adenoma cortical productor de cortisol; el betabloqueador aislado satura la enzima renal $11\\beta\\text{-}HSD2$ provocando vasodilatación esplácnica brusca, hipoglicemia severa y colapso hemodinámico.",
                "Hiperplasia bilateral de la médula suprarrenal productora de metanefrinas activas; el betabloqueador aislado estimula receptores $\\beta_1$ cardíacos duplicando el gasto cardíaco y la presión arterial."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Feocromocitoma (tumor cromafín medular): descargas de adrenalina y noradrenalina activan $\\beta_1$ (taquicardia), $\\alpha_1$ (vasoconstricción/HTA) y $\\alpha_2/\\beta_2$ (↓insulina + glucogenólisis → hiperglicemia). Regla obligatoria: bloquear primero receptores $\\alpha$ y después $\\beta$; un betabloqueador aislado bloquea la vasodilatación $\\beta_2$ dejando la vasoconstricción $\\alpha_1$ sin contrapeso → crisis hipertensiva grave.",
                descarte: "Un betabloqueador antagoniza (no estimula) receptores $\\beta_1$, las metanefrinas son metabolitos inactivos producidos por la COMT intratumoral (excelentes marcadores diagnósticos), y ni aldosteronoma ni Cushing producen metanefrinas elevadas 8 veces.",
                perla: "La tríada clínica clásica de feocromocitoma en crisis es cefalea pulsátil, palpitaciones y diaforesis profusa asociadas a hipertensión paroxística o refractaria."
            }
        },
        {
            vineta: "Un paciente con poliuria de $7\\text{ litros/día}$, polidipsia intensa, $Na^+$ sérico de $149\\text{ mEq/L}$ y osmolaridad urinaria de $110\\text{ mOsm/kg}$ es sometido a una prueba de privación de agua seguida de administración de desmopresina (análogo de ADH / receptor $V_2$). Tras la desmopresina, su osmolaridad urinaria salta de $120$ a $580\\text{ mOsm/kg}$.",
            pregunta: "¿Qué diagnóstico diferencial confirma la respuesta a desmopresina y qué ocurriría si el defecto estuviera en el receptor renal $V_2$?",
            opciones: [
                "Confirma diabetes insípida central (déficit neurohipofisario de ADH con túbulo colector sano capaz de insertar $AQP2$); si fuera nefrogénica (resistencia $V_2/AQP2$), la osmolaridad urinaria apenas subiría.",
                "Confirma diabetes insípida nefrogénica (ej. toxicidad por litio), ya que el salto en la osmolaridad urinaria demuestra desensibilización de los receptores $V_2$; en la forma central la orina permanece diluida.",
                "Confirma polidipsia primaria psicógena porque la privación de agua elevó el $Na^+$ a $149\\text{ mEq/L}$ y la desmopresina concentró la orina; en la forma nefrogénica el sodio basal suele ser menor a $130\\text{ mEq/L}$.",
                "Confirma secreción inapropiada de ADH (SIADH) en fase de recuperación; si el defecto residiera en el receptor $V_2$, la desmopresina duplicaría la osmolaridad urinaria reduciendo la natremia a lo normal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Poliuria diluida ($110\\text{ mOsm/kg}$) con hipernatremia ($149\\text{ mEq/L}$) descarta polidipsia primaria (donde $Na^+$ suele ser bajo-normal) y SIADH (hiponatremia + orina concentrada), confirmando diabetes insípida. El salto masivo de osmolaridad urinaria ($>50\\%$, de $120$ a $580$) tras desmopresina demuestra que el túbulo colector responde bien insertando $AQP2$ → déficit central de ADH.",
                descarte: "En la diabetes insípida nefrogénica (mutación de receptor $V_2/AQP2$, litio o hipercalcemia), el riñón es resistente a la ADH y la desmopresina prácticamente no modifica la osmolaridad urinaria.",
                perla: "En la polidipsia primaria la prueba de privación de agua por sí sola ya concentra la orina (porque la hipófisis y el riñón funcionan), antes siquiera de administrar desmopresina."
            }
        }
    ],

    // ==========================================
    // UNIDAD 8: SISTEMA NERVIOSO
    // ==========================================
    nervioso: [
        {
            vineta: "Un paciente de 69 años con enfermedad de Parkinson recibe levodopa combinada con carbidopa. Sus síntomas de bradicinesia y rigidez mejoran notablemente con menor náusea periférica que si recibiera levodopa sola.",
            pregunta: "¿Cuál es la base fisiopatológica de utilizar levodopa + carbidopa en lugar de administrar dopamina directamente?",
            opciones: [
                "La dopamina no cruza la barrera hematoencefálica; la levodopa ingresa vía transportador de aminoácidos neutros y la carbidopa inhibe la dopa-descarboxilasa periférica sin entrar al cerebro.",
                "La dopamina cruza la barrera hematoencefálica pero se degrada por $MAO\\text{-}B$ en el estriado; la carbidopa penetra al SNC para bloquear su recaptación presináptica y activar la vía directa $D_1$.",
                "La carbidopa atraviesa la barrera hematoencefálica actuando como agonista parcial de receptores $D_2$ en la vía indirecta, mientras la levodopa inhibe el vómito bloqueando el área postrema.",
                "La levodopa atraviesa la barrera y elimina los cuerpos de Lewy de $\\alpha$-sinucleína en la sustancia negra, mientras la carbidopa bloquea receptores muscarínicos periféricos reduciendo el temblor."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La dopamina es polar e incapaz de cruzar la barrera hematoencefálica (BHE). La levodopa sí cruza (transportador $LAT1$) para descarboxilarse a dopamina dentro del SNC. Sin carbidopa, $>95\\%$ se convierte en dopamina en la periferia provocando náuseas (en el área postrema, fuera de la BHE) e hipotensión; la carbidopa no cruza la BHE y frena esa descarboxilación periférica.",
                descarte: "La carbidopa no cruza la BHE ni actúa sobre receptores $D_2$, $DAT$ o muscarínicos; además, la levodopa es terapia de reemplazo sintomático y no disuelve los cuerpos de Lewy.",
                perla: "A largo plazo, la pérdida continua de terminales dopaminérgicas reduce la capacidad de almacenamiento presináptico, causando fluctuaciones motoras ('wearing-off') y discinesias pico de dosis."
            }
        },
        {
            vineta: "En el estudio de las bases moleculares de la memoria, un paciente sufre resección bilateral de los hipocampos y lóbulos temporales mediales (análogo al célebre caso H.M.). Conserva intactos sus recuerdos de infancia y logra aprender nuevas destrezas motoras (dibujar mirando en un espejo), pero olvida a cualquier persona nueva a los 2 minutos.",
            pregunta: "¿Qué disociación fisiopatológica de los sistemas de memoria demuestra este cuadro?",
            opciones: [
                "El hipocampo consolida memorias declarativas nuevas (amnesia anterógrada), mientras los recuerdos remotos residen en neocorteza y la memoria procedimental en ganglios basales y cerebelo.",
                "El hipocampo es el almacén definitivo de la memoria procedimental y de trabajo a corto plazo, mientras la corteza entorrinal y la amígdala consolidan las memorias episódicas verbales de forma independiente.",
                "La resección hipocampal bilateral produce amnesia retrógrada total (borrando la infancia) pero preserva la consolidación declarativa nueva, la cual es ejecutada por la corteza prefrontal dorsolateral.",
                "Las memorias declarativas y procedimentales dependen ambas del circuito $CA3\\text{-}CA1$, pero las destrezas motoras nuevas se preservan porque son codificadas por receptores $GABA_A$ en el tálamo anterior."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El hipocampo es el centro de consolidación que transfiere memorias declarativas/episódicas nuevas hacia almacenamiento neocortical estable (su daño bilateral produce amnesia anterógrada profunda). Los recuerdos remotos ya consolidados residen en neocorteza, la memoria de trabajo inmediata en corteza prefrontal y las destrezas motoras implícitas (procedimentales) en ganglios basales y cerebelo.",
                descarte: "El hipocampo no es el almacén permanente de las memorias de la infancia ni gestiona las destrezas motoras procedimentales (el paciente aprendía a dibujar en espejo día tras día aunque olvidaba haber practicado).",
                perla: "Esta disociación demostró neurobiológicamente que la memoria no es una función unitaria sino un conjunto de sistemas anatómicos paralelos (explícita vs. implícita)."
            }
        },
        {
            vineta: "Un paciente de 22 años presenta alucinaciones auditivas comentadoras, delirios de persecución (síntomas positivos), junto con aplanamiento afectivo, aislamiento social y déficit de atención ejecutiva (síntomas negativos y cognitivos). Se plantea el diagnóstico de esquizofrenia.",
            pregunta: "¿Cómo explica la hipótesis dopaminérgica revisada (y glutamatérgica) la coexistencia de síntomas positivos y negativos en un mismo cerebro?",
            opciones: [
                "Hiperactividad dopaminérgica ($D_2$) mesolímbica genera síntomas positivos (saliencia aberrante), mientras hipofunción dopaminérgica ($D_1$) mesocortical más hipofunción $NMDA$ explican síntomas negativos y cognitivos.",
                "Hiperactividad dopaminérgica uniforme en las vías mesolímbica, mesocortical y nigroestriatal genera simultáneamente alucinaciones, abulia y déficit ejecutivo por sobrecarga de receptores $D_1$ prefrontales.",
                "Hipofunción dopaminérgica mesolímbica combinada con exceso de glutamato en receptores $NMDA$ de la corteza prefrontal origina delirios persecutorios, mientras la vía tuberoinfundibular explica el aplanamiento afectivo.",
                "Hiperactividad de receptores $GABA_A$ en el núcleo accumbens suprime por completo la dopamina estriatal generando síntomas positivos, mientras el exceso de dopamina cortical provoca los síntomas negativos."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Hipótesis dopaminérgica-glutamatérgica: vía mesolímbica hiperactiva ($D_2$) → síntomas positivos (por eso responden a antagonistas $D_2$); vía mesocortical hipoactiva ($D_1$) hacia corteza prefrontal + hipofunción de receptores $NMDA$ en interneuronas $GABA$érgicas corticales → síntomas negativos y cognitivos (pobre respuesta a antagonistas $D_2$ puros).",
                descarte: "En la esquizofrenia no hay exceso de dopamina en la corteza prefrontal ni hipofunción mesolímbica; los antipsicóticos típicos bloquean $D_2$ de forma inespecífica en todas las vías, lo que puede incluso empeorar síntomas negativos y generar parkinsonismo (vía nigroestriatal) e hiperprolactinemia (vía tuberoinfundibular).",
                perla: "Los antagonistas de receptores $NMDA$ (como fenciclidina o ketamina en dosis altas) reproducen en sujetos sanos tanto síntomas positivos como negativos y cognitivos, respaldando el rol central de la hipofunción $NMDA$."
            }
        },
        {
            vineta: "Un paciente de 62 años desarrolla inestabilidad al caminar con base de sustentación amplia (ataxia), temblor que aparece al intentar tocar un objeto con el dedo (temblor de intención), dismetría (se pasa del blanco) y habla escandida, sin pérdida de fuerza muscular ni alteración sensitiva.",
            pregunta: "¿Qué estructura del control motor está lesionada y cuál es su función fisiológica normal que se ha perdido?",
            opciones: [
                "Cerebelo: opera como comparador en tiempo real que corrige el error entre el plan motor cortical y la propiocepción periférica para coordinar precisión y equilibrio; su daño causa ataxia y temblor de intención.",
                "Sustancia negra pars compacta: modula la vía directa e indirecta de los ganglios basales para iniciar el movimiento voluntario; su lesión produce ataxia de base amplia y temblor de intención sin rigidez.",
                "Corteza motora primaria y haz corticoespinal: ejecutan la fuerza contráctil distal y frenan el arco reflejo espinal; su lesión genera dismetría, habla escandida y temblor de intención con fuerza normal.",
                "Asta anterior de la médula espinal: constituye la vía motora final común hacia la placa neuromuscular; su daño conserva intacta la fuerza contráctil pero produce ataxia sensitiva y pérdida del equilibrio."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "El cerebelo no genera la fuerza contráctil (por eso no hay paresia), sino que compara continuamente el comando motor cortical con la retroalimentación propioceptiva y vestibular, ajustando precisión, trayectoria y sinergia. Su lesión causa ataxia, dismetría, adiadococinesia, habla escandida, hipotonía y temblor de intención (aumenta al acercarse al blanco).",
                descarte: "La sustancia negra (Parkinson) produce temblor de reposo y bradicinesia; la motoneurona superior (haz corticoespinal) produce paresia espástica e hiperreflexia; y el asta anterior produce paresia flácida, arreflexia y fasciculaciones.",
                perla: "Las lesiones de un hemisferio cerebeloso producen signos motores ipsilaterales (del mismo lado de la lesión) debido al doble cruce de sus vías eferentes y corticoespinales."
            }
        },
        {
            vineta: "Un hombre de 46 años con consumo crónico intenso de alcohol sufre un accidente y queda hospitalizado sin acceso a alcohol. A las 36 horas presenta temblor intenso, taquicardia ($130\\text{ lpm}$), hipertensión, sudoración profusa, agitación severa y dos convulsiones tónico-clónicas generalizadas.",
            pregunta: "¿Qué desequilibrio neuroquímico adaptativo explica esta hiperexcitabilidad potencialmente mortal durante la abstinencia alcohólica?",
            opciones: [
                "El alcohol crónico potencia $GABA_A$ e inhibe $NMDA$, induciendo reducción de $GABA_A$ y sobreexpresión de $NMDA$; al suspenderlo bruscamente queda un estado de desinhibición y tormenta glutamatérgica.",
                "El alcohol crónico inhibe $GABA_A$ y potencia receptores $NMDA$, por lo que el cerebro sobreexpresa $GABA_A$; al retirarlo surge hiperpolarización cortical masiva que desencadena convulsiones hipóxicas.",
                "La abstinencia alcohólica activa la vía hipertrofiada $AMPc/CREB$ en el locus coeruleus por retiro de agonismo opioide $\\mu$, generando descarga noradrenérgica y convulsiones sin participación de $GABA$ ni $NMDA$.",
                "El etanol crónico bloquea de forma irreversible los canales rápidos de $Na^+$ y la recaptación de dopamina ($DAT$); al suspenderlo se libera dopamina masiva en la corteza motora provocando convulsiones."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Alcohol agudo = depresor (↑$GABA_A$, ↓$NMDA$). Alcohol crónico = compensación homeostática (↓$GABA_A$, ↑$NMDA$). Abstinencia brusca = al desaparecer el alcohol, el cerebro queda con pocos frenos ($GABA$) y exceso de aceleradores ($NMDA$) → hiperexcitabilidad cortical, descarga autonómica, delirium tremens y convulsiones.",
                descarte: "La adaptación $AMPc/CREB$ por receptores $\\mu$ corresponde a la abstinencia de opioides (que rara vez provoca convulsiones mortales), y el alcohol potencia —no inhibe— a $GABA_A$ en agudo.",
                perla: "Las benzodiacepinas son el tratamiento de elección de la abstinencia alcohólica porque restauran de forma cruzada la inhibición mediada por receptores $GABA_A$."
            }
        },
        {
            vineta: "Un paciente con depresión severa resistente a múltiples antidepresivos orales convencionales recibe una dosis subanestésica controlada de ketamina (o esketamina), observándose una reducción significativa de la ideación suicida y síntomas depresivos en menos de 24 horas.",
            pregunta: "¿Qué mecanismo sináptico rápido (distinto de los ISRS) explica esta acción antidepresiva acelerada?",
            opciones: [
                "Bloqueo preferencial de receptores $NMDA$ en interneuronas inhibitorias $GABA$ corticales, generando un pulso de glutamato sobre receptores $AMPA$ que libera $BDNF$ y activa $mTOR$ (sinaptogénesis rápida).",
                "Bloqueo directo del transportador $SERT$ y de autorreceptores presinápticos $5\\text{-}HT_{1A}$ en el núcleo del rafe, duplicando la serotonina sináptica sin modificar la señalización glutamatérgica ni el $BDNF$.",
                "Activación directa de receptores $NMDA$ en neuronas piramidales prefrontales para inducir entrada sostenida de $Ca^{2+}$, elevando el cortisol del eje HPA y frenando la actividad de la vía $mTOR$.",
                "Inhibición irreversible de la enzima monoaminooxidasa ($MAO\\text{-}A$) y bloqueo de receptores dopaminérgicos $D_2$ mesolímbicos, suprimiendo la neurogénesis hipocampal y la excitabilidad cortical en 24 horas."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "La ketamina (antagonista $NMDA$) en dosis subanestésicas bloquea preferentemente receptores $NMDA$ tónicamente activos en interneuronas inhibitorias $GABA$érgicas → desinhibe neuronas piramidales → breve estallido de glutamato sobre receptores $AMPA$ → liberación rápida de $BDNF$ y activación de la vía $mTOR$ → formación de nuevas espinas sinápticas en corteza prefrontal e hipocampo en horas.",
                descarte: "La ketamina no actúa bloqueando $SERT$ ni $MAO\\text{-}A$, no es un agonista $NMDA$ y su efecto depende críticamente de activar $AMPA$, $BDNF$ y $mTOR$ (no de frenarlos).",
                perla: "Este hallazgo consolidó el modelo neuroplástico de la depresión: el núcleo fisiopatológico es la desconexión sináptica frontolímbica inducida por estrés, no solo un déficit simple de monoaminas."
            }
        }
    ],

    // ==========================================
    // CRUCES MULTISISTÉMICOS (EXAMEN FINAL)
    // ==========================================
    multisistemicos: [
        {
            vineta: "Hombre de 71 años con insuficiencia cardíaca crónica ($FEVI\\text{ }28\\%$) ingresa descompensado por disnea y edemas. Su presión arterial cae a $90/58\\text{ mmHg}$, la presión venosa yugular está muy elevada ($PVC\\text{ }18\\text{ cmH}_2\\text{O}$), la creatinina sube de $1.2$ a $2.7\\text{ mg/dL}$, $FE_{Na} = 0.5\\%$ y $Na^+$ sérico $= 127\\text{ mEq/L}$.",
            pregunta: "¿Qué combinación hemodinámica y neurohumoral explica simultáneamente la caída aguda de la $VFG$ y la hiponatremia dilucional?",
            opciones: [
                "Bajo gasto cardíaco más congestión venosa renal (↑$PVC$ reduciendo el gradiente $PAM - PVC$) desploman la $VFG$ y activan SRAA + ADH no osmótica, reteniendo agua libre sobre sodio (hiponatremia hipervolémica).",
                "La elevación masiva de $BNP$ dilata la arteriola eferente desplomando la $VFG$ y provoca pérdida renal masiva de sodio ($FE_{Na} < 1\\%$), mientras la supresión de ADH genera hiponatremia dilucional.",
                "La congestión venosa renal causa necrosis tubular aguda isquémica establecida (explicando $FE_{Na} = 0.5\\%$) y bloquea los canales $AQP2$ del colector, reteniendo agua libre sin activación del eje SRAA.",
                "El bajo gasto cardíaco suprime la secreción de renina y aldosterona para proteger al corazón, generando natriuresis osmótica intensa con hiponatremia hipovolémica y caída transitoria de la $PVC$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Síndrome cardiorrenal tipo 1: el gradiente real de perfusión renal es $PAM - PVC$. Al combinarse bajo gasto anterógrado (↓$PAM$) con congestión venosa renal retrógrada (↑$PVC$), cae la $VFG$. El bajo volumen arterial efectivo dispara SRAA (reabsorción ávida de sodio: $FE_{Na} < 1\\%$) y liberación barorreceptora no osmótica de ADH (retención desproporcionada de agua libre → hiponatremia dilucional).",
                descarte: "La necrosis tubular aguda cursaría con $FE_{Na} > 2\\%$ (no $0.5\\%$), bloquear $AQP2$ o suprimir ADH causaría hipernatremia (no hiponatremia), y el bajo gasto cardíaco activa —no suprime— al SRAA.",
                perla: "La hiponatremia en insuficiencia cardíaca descompensada es un potente marcador de mal pronóstico porque refleja activación neurohumoral (ADH y SRAA) máxima."
            }
        },
        {
            vineta: "Mujer de 65 años con estenosis mitral severa e insuficiencia cardíaca izquierda crónica ingresa con disnea aguda, ortopnea, $SatO_2\\text{ }85\\%$ y crepitaciones difusas. A los 45 minutos de iniciar furosemida EV y ventilación no invasiva con presión positiva (CPAP), su $SatO_2$ sube a $95\\%$.",
            pregunta: "¿Cómo conectan fisiopatológicamente el corazón izquierdo, el intercambio gaseoso alveolar y el efecto de la presión positiva (CPAP)?",
            opciones: [
                "La hipertensión auricular izquierda causa edema alveolar hidrostático (shunt $V/Q = 0$); la furosemida baja la precarga y la CPAP recluta alvéolos reduciendo el shunt y la poscarga del VI.",
                "La estenosis mitral provoca tromboembolismo pulmonar agudo con espacio muerto puro ($V/Q = \\infty$); la CPAP mejora la $SatO_2$ al aumentar el retorno venoso sistémico y elevar la precarga del ventrículo izquierdo.",
                "La congestión venosa rompe la barrera alveolocapilar generando un exudado inflamatorio rico en proteínas (SDRA con $PCP$ normal), donde la furosemida y la CPAP corrigen la hipoxemia al dilatar la arteria pulmonar.",
                "La presión positiva intratorácica de la CPAP incrementa la presión transmural y la poscarga del ventrículo izquierdo, forzando el vaciamiento auricular y mejorando la difusión sin reclutar alvéolos colapsados."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Cardio-Respiratorio: ↑$P_{AI}$ → ↑$P_c$ capilar pulmonar ($>25\\text{ mmHg}$) → trasudado alveolar hidrostático → shunt intrapulmonar ($V/Q = 0$) e hipoxemia. La CPAP actúa en ambos órganos: (1) en el pulmón recluta alvéolos inundados y reduce el shunt; (2) en el corazón baja el retorno venoso (↓precarga excesiva) y reduce la presión transmural del VI (↓poscarga).",
                descarte: "El edema cardiogénico es un trasudado por alta presión hidrostática (no un exudado con $PCP$ normal), y la presión positiva intratorácica disminuye —no aumenta— el retorno venoso y la poscarga del VI.",
                perla: "La ortopnea aparece porque el decúbito redistribuye sangre desde extremidades hacia el tórax, elevando rápidamente la presión venosa pulmonar en un corazón izquierdo al límite."
            }
        },
        {
            vineta: "Hombre de 58 años con cirrosis hepática alcohólica descompensada recibe dosis altas de furosemida para su ascitis. A los 3 días desarrolla $K^+ = 2.6\\text{ mEq/L}$, $pH = 7.51$, $HCO_3^- = 33\\text{ mEq/L}$, creatinina en ascenso ($2.4\\text{ mg/dL}$ con $Na^+_{u} = 6\\text{ mEq/L}$) y encefalopatía hepática aguda con asterixis.",
            pregunta: "¿Por qué la alcalosis metabólica hipokalémica inducida por el diurético precipitó simultáneamente la encefalopatía hepática y empeoró la función renal?",
            opciones: [
                "La hipokalemia estimula la amoniogénesis renal y la alcalemia desplaza $NH_4^+ \\rightleftharpoons NH_3 + H^+$ hacia $NH_3$ liposoluble que cruza la BHE; además, la hipovolemia agrava la vasoconstricción renal (síndrome hepatorrenal).",
                "La alcalosis metabólica desplaza el equilibrio hacia el ion $NH_4^+$ cargado positivamente, que atraviesa activamente la BHE hacia los astrocitos, mientras la furosemida causa necrosis tubular aguda con $Na^+_u < 10\\text{ mEq/L}$.",
                "La hipokalemia inhibe la amoniogénesis renal pero paraliza el ciclo de la urea en los hepatocitos sanos, mientras la depleción de volumen dilata las arteriolas aferentes renales causando hiperfiltración.",
                "La furosemida bloquea la excreción biliar de amonio y desplaza el equilibrio ácido-base hacia acidosis intracelular astrocitaria, mejorando inicialmente la perfusión renal pero reduciendo la $VFG$ por obstrucción tubular."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Triple cruce Digestivo-Renal-Nervioso: en la cirrosis el volumen arterial efectivo ya está comprometido (vasodilatación esplácnica). El exceso de furosemida gatilla: (1) mayor hipovolemia → activación extrema de SRAA/simpático → vasoconstricción renal severa ($Na^+_u < 10\\text{ mEq/L}$, riesgo de síndrome hepatorrenal); (2) hipokalemia (↑producción renal de amonio) + alcalemia (convierte $NH_4^+$ en gas $NH_3$ no ionizado que cruza libremente la BHE) → ↑glutamina y edema astrocitario → encefalopatía.",
                descarte: "En medio alcalino ($\\downarrow H^+$) predomina el gas no ionizado $NH_3$ permeable a membranas (no el ion $NH_4^+$), y una necrosis tubular aguda tendría $Na^+_u > 40\\text{ mEq/L}$ (no $6\\text{ mEq/L}$).",
                perla: "Por esta doble razón, en el cirrótico con ascitis los diuréticos se titulan con cautela (generalmente espironolactona + dosis bajas de furosemida) vigilando creatinina y potasio."
            }
        },
        {
            vineta: "Mujer de 63 años con infección abdominal grave evoluciona a shock séptico ($PA\\text{ }78/44\\text{ mmHg}$, lactato $5.1\\text{ mmol/L}$, $PCR$ muy alta) y a las 24 horas presenta infiltrados alveolares bilaterales con $PaO_2/FiO_2 = 110\\text{ mmHg}$ y $PCP$ normal ($10\\text{ mmHg}$).",
            pregunta: "¿Qué mecanismo fisiopatológico unificador conecta el foco infeccioso abdominal con el shock distributivo y el SDRA pulmonar?",
            opciones: [
                "La activación sistémica de $TLR/NF\\text{-}\\kappa B$ libera $TNF\\text{-}\\alpha$, $IL\\text{-}1\\beta$ e $IL\\text{-}6$: induce $iNOS$ vascular (vasoplejía/fuga capilar) y activa neutrófilos rompiendo la barrera alveolocapilar.",
                "La bacteriemia abdominal obstruye los capilares pulmonares elevando la presión capilar pulmonar en cuña sobre $25\\text{ mmHg}$, lo que genera edema alveolar trasudativo y shock cardiogénico con $RVP$ elevada.",
                "La respuesta séptica suprime la enzima $iNOS$ endotelial produciendo vasoconstricción sistémica intensa (lactato alto por isquemia pura) mientras preserva intacta la membrana alveolocapilar y el surfactante.",
                "La acidosis láctica estimula la liberación de histamina pulmonar y causa broncoespasmo severo con atrapamiento aéreo, elevando el gradiente $P(A\\text{-}a)O_2$ sin ruptura endotelial ni exudado alveolar."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Inflamación-Cardiovascular-Respiratorio: PAMPs/DAMPs activan $TLR/NF\\text{-}\\kappa B$ → tormenta de $TNF\\text{-}\\alpha$, $IL\\text{-}1\\beta$ e $IL\\text{-}6$ → (1) Cardiovascular: ↑$iNOS$ (exceso de $NO$ → vasoplejía/↓$RVP$) + daño del glucocálix endotelial (fuga capilar e hipoperfusión/hipoxia citopática → lactato); (2) Respiratorio: secuestro y activación de neutrófilos en capilares pulmonares → ROS/proteasas → rotura alveolocapilar → edema exudativo no cardiogénico ($PCP$ normal de $10\\text{ mmHg}$) y shunt (SDRA).",
                descarte: "Una $PCP$ normal ($10\\text{ mmHg}$) descarta edema pulmonar cardiogénico hidrostático ($PCP > 18\\text{ mmHg}$), y en el shock séptico la $iNOS$ está sobreexpresada (vasoplejía), no suprimida.",
                perla: "La sepsis extrapulmonar (abdominal, urinaria) es una de las causas más frecuentes de SDRA indirecto, demostrando el daño endotelial a distancia mediado por citocinas circulantes."
            }
        },
        {
            vineta: "Hombre de 62 años, fumador crónico con baja de peso y masa pulmonar hiliar en la radiografía, consulta por confusión y náuseas. Laboratorio: $Na^+ = 116\\text{ mEq/L}$, osmolaridad plasmática $246\\text{ mOsm/kg}$, osmolaridad urinaria $540\\text{ mOsm/kg}$ y $Na^+$ urinario $68\\text{ mEq/L}$, sin edemas ni signos de deshidratación.",
            pregunta: "¿Qué fenómeno tumoral y mecanismo nefronal explican este cuadro paraneoplásico?",
            opciones: [
                "Un carcinoma pulmonar de células pequeñas secreta ectópicamente $ADH$ (SIADH): inserta canales $AQP2$ reteniendo agua libre pese a hipoosmolaridad, mientras la leve expansión inicial mantiene elevado el $Na^+$ urinario.",
                "Un carcinoma pulmonar escamoso secreta $PTHrP$ que bloquea los canales $AQP2$ en el túbulo colector, provocando pérdida renal de agua libre con hiponatremia hiperosmolar y orina inapropiadamente concentrada.",
                "Metástasis cerebrales del tumor destruyen la neurohipófisis suprimiendo la secreción de $ADH$, lo que reduce la osmolaridad plasmática a $246\\text{ mOsm/kg}$ y concentra la orina por hiperaldosteronismo secundario.",
                "La caquexia neoplásica provoca hipoalbuminemia extrema con caída del volumen arterial efectivo, disparando la $ADH$ y el eje SRAA con orina concentrada, edemas masivos y $Na^+$ urinario menor a $20\\text{ mEq/L}$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Cáncer-Endocrino-Renal: el carcinoma pulmonar de células pequeñas (neuroendocrino) sintetiza $ADH$ ectópica no regulada por osmolaridad (síndrome paraneoplásico → SIADH) → inserción sostenida de $AQP2$ en túbulo colector → retención de agua libre (plasma diluido $246$ con orina concentrada $540$) + leve expansión transitoria que frena el SRAA y eleva $ANP$ ($Na^+_u = 68\\text{ mEq/L}$, sin edemas).",
                descarte: "El $PTHrP$ (típico del carcinoma escamoso) produce hipercalcemia (y diabetes insípida nefrogénica con orina diluida), destruir la neurohipófisis causa diabetes insípida central (hipernatremia + orina diluida), y el paciente está euvolémico con $Na^+_u$ alto.",
                perla: "Los dos síndromes paraneoplásicos endocrinos clásicos del cáncer pulmonar son: células pequeñas → SIADH (o $ACTH$ ectópica); escamoso → hipercalcemia por $PTHrP$."
            }
        },
        {
            vineta: "Mujer de 55 años con diabetes mellitus tipo 2 de 18 años de evolución e hipertensión presenta albuminuria de $850\\text{ mg/día}$, $VFG$ de $48\\text{ mL/min}$ e hipertrofia ventricular izquierda. Su médico indica un inhibidor de SGLT2 y un ARA-II (losartán), advirtiendo que la creatinina podría subir levemente un $15\\%$ las primeras semanas antes de estabilizarse.",
            pregunta: "¿Qué mecanismo nefronal explica por qué la caída inicial leve de la $VFG$ es en realidad nefroprotectora a largo plazo en la nefropatía diabética?",
            opciones: [
                "Alivian la hipertensión intraglomerular maladaptativa: el ARA-II dilata la arteriola eferente y el inhibidor SGLT2 aumenta el $NaCl$ en la mácula densa activando vasoconstricción aferente.",
                "El ARA-II contrae la arteriola aferente bloqueando prostaglandinas y el inhibidor SGLT2 dilata la arteriola eferente reduciendo la glucotoxicidad, lo que eleva la presión intraglomerular y la proteinuria inicial.",
                "El inhibidor SGLT2 suprime la llegada de $NaCl$ a la mácula densa dilatando la arteriola aferente para evitar isquemia, mientras el ARA-II contrae la arteriola eferente sosteniendo la hiperfiltración compensatoria.",
                "La elevación inicial de creatinina refleja una necrosis tubular proximal controlada que reduce el consumo renal de oxígeno, acompañada de caída permanente de la reabsorción distal de potasio y sodio."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Endocrino-Cardiovascular-Renal: en diabetes, la alta carga filtrada de glucosa sobreactiva el cotransportador proximal SGLT2 ($\\text{glucosa} + Na^+$) → llega menos $NaCl$ a la mácula densa → el riñón interpreta hipoperfusión y dilata la arteriola aferente (hiperfiltración e hipertensión intraglomerular destructiva). ARA-II (dilata eferente) + inhibidor SGLT2 (restaura entrega de $NaCl$ a mácula densa → vasoconstricción aferente) reducen la presión intraglomerular, el barotrauma y la albuminuria.",
                descarte: "Al contrario de lo que se cree intuitivamente, el daño diabético temprano cursa con hiperfiltración (arteriola aferente dilatada); por eso reducir ligeramente la presión intraglomerular al inicio (caída hemodinámica reversible de $VFG < 30\\%$) protege nefronas a largo plazo.",
                perla: "Los inhibidores de SGLT2 suman además beneficio cardiovascular directo (diuresis osmótica/natriuresis suave y mejor eficiencia energética miocárdica) reduciendo hospitalizaciones por insuficiencia cardíaca."
            }
        },
        {
            vineta: "Hombre de 60 años con enfermedad renal crónica estadio 5 ($VFG\\text{ }11\\text{ mL/min}$) presenta hipertensión severa, hemoglobina de $8.4\\text{ g/dL}$, fosfato de $7.2\\text{ mg/dL}$, $PTH$ de $480\\text{ pg/mL}$ y calcificaciones extensas en las arterias coronarias y aorta.",
            pregunta: "¿Cómo se articulan la falla renal, el eje paratiroideo y el daño cardiovascular acelerado en este paciente?",
            opciones: [
                "Retener fosfato y bajar calcitriol disparan $FGF\\text{-}23/PTH$; el fosfato induce calcificación vascular activa (rigidez) y la sobrecarga de volumen más anemia (↓$EPO$) inducen hipertrofia e isquemia.",
                "El déficit de eritropoyetina impide la excreción intestinal de fosfato y dilata las arterias elásticas reduciendo la poscarga, mientras el exceso de $PTH$ disuelve las placas cálcicas coronarias previniendo la rigidez aórtica.",
                "La hiperfiltración de la IRC estadio 5 eleva masivamente el calcitriol renal provocando hipercalcemia primaria, la cual suprime el $FGF\\text{-}23$ y causa calcificación pasiva de las válvulas venosas sin afectar el miocardio.",
                "La anemia normocítica reduce el gasto cardíaco basal descargando al ventrículo izquierdo, mientras la retención de fosfato activa receptores de calcitonina vasculares que impiden la hipertrofia concéntrica."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Renal-Endocrino-Cardiovascular (causa #1 de muerte en IRC): (1) ↓excreción de $PO_4^{3-}$ + ↓calcitriol → ↑$FGF\\text{-}23$ (que además induce hipertrofia miocárdica directa) y ↑$PTH$; el exceso de fosfato reprograma el músculo liso vascular hacia un fenotipo osteoblástico ($RUNX2$) calcificando la media arterial (rigidez → ↑poscarga); (2) Retención hidrosalina → HTA; (3) ↓$EPO$ → anemia crónica → gasto cardíaco hiperdinámico e isquemia miocárdica.",
                descarte: "En la IRC avanzada el calcitriol está disminuido (no elevado), el $FGF\\text{-}23$ está muy alto (no suprimido) y la anemia severa sobrecarga el miocardio (estado hiperdinámico) en lugar de descargarlo.",
                perla: "La calcificación vascular en enfermedad renal crónica no es solo precipitación pasiva de calcio-fosfato: es un proceso celular activo de osificación de la capa media arterial."
            }
        },
        {
            vineta: "Mujer de 45 años con hipertiroidismo no diagnosticado sufre una infección aguda y evoluciona a tormenta tiroidea: fiebre de $40.2^\\circ\\text{C}$, agitación psicótica y delirium, fibrilación auricular con frecuencia de $165\\text{ lpm}$ y signos de insuficiencia cardíaca de alto gasto.",
            pregunta: "¿Qué mecanismos sinérgicos entre hormona tiroidea y sistema nervioso simpático explican esta descompensación multiorgánica?",
            opciones: [
                "El exceso de $T_3$ sobreexpresa receptores $\\beta$ y $SERCA2a$ (hipersensibilidad simpática → taquiarritmia y falla de alto gasto), sube la termogénesis y vasodilata la periferia bajando la $RVP$.",
                "La tormenta tiroidea eleva las concentraciones plasmáticas de adrenalina diez veces sobre lo normal mientras reduce la densidad de receptores $\\beta_1$ cardíacos, elevando la $RVP$ y provocando falla de bajo gasto.",
                "El exceso de $TSH$ hipofisaria estimula directamente la bomba $Na^+/K^+$-ATPasa cerebral y miocárdica causando fiebre y fibrilación auricular, mientras la vasoconstricción periférica suprime el eje SRAA.",
                "La $T_4$ libre bloquea los receptores $GABA_A$ del sistema nervioso central induciendo delirium y activa canales de calcio vasculares que elevan la resistencia periférica, desencadenando edema pulmonar por bradicardia."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Endocrino-Cardiovascular-Nervioso: la $T_3$ actúa sobre receptores nucleares multiplicando la expresión de receptores $\\beta$-adrenérgicos, $SERCA2a$ y $Na^+/K^+$-ATPasa → hipersensibilidad extrema a catecolaminas (aunque sus niveles plasmáticos suelen ser normales) → taquiarritmia ($FA$ rápida), fiebre extrema y delirium adrenérgico. La hipertermia y vasodilatación metabólica periférica desploman la $RVP$, activan el SRAA (expansión de volumen) y llevan a insuficiencia cardíaca de alto gasto.",
                descarte: "En el hipertiroidismo la $TSH$ está suprimida (no elevada), la $RVP$ está disminuida por vasodilatación metabólica (no aumentada) y la hipersensibilidad adrenérgica ocurre por sobreexpresión de receptores $\\beta$ (no por caída de receptores).",
                perla: "El propranolol es especialmente valioso en la tormenta tiroidea por doble acción: bloquea receptores $\\beta$ cardíacos/centrales e inhibe la desyodasa periférica que convierte $T_4$ en $T_3$ activa."
            }
        },
        {
            vineta: "Hombre de 68 años con EPOC avanzado ($FEV_1/FVC = 46\\%$, $PaO_2 = 51\\text{ mmHg}$, $PaCO_2 = 57\\text{ mmHg}$, $HCO_3^- = 31\\text{ mEq/L}$) presenta ingurgitación yugular, hepatomegalia congestiva, edema maleolar bilateral y presión capilar pulmonar en cuña ($PCP$) normal ($10\\text{ mmHg}$).",
            pregunta: "¿Qué cadena fisiopatológica conecta su patología pulmonar crónica con la congestión venosa sistémica y el perfil gasométrico observado?",
            opciones: [
                "La hipoxia alveolar difusa induce vasoconstricción pulmonar hipóxica sostenida y remodelado arteriolar (↑$RVP$ → falla del VD y ↑$PVC$), mientras el riñón compensó la hipercapnia elevando la reabsorción de $HCO_3^-$.",
                "La hiperinsuflación crónica eleva la presión telediastólica del ventrículo izquierdo transmitiendo congestión venosa hacia el pulmón (↑$PCP$) y el VD, mientras la hipoxemia produce alcalosis metabólica primaria.",
                "La hipercapnia crónica dilata las arteriolas pulmonares generando insuficiencia cardíaca de alto gasto con sobrecarga de volumen sobre el VD, mientras el riñón excreta $HCO_3^-$ para normalizar el pH.",
                "La destrucción capilar del enfisema desploma la resistencia vascular pulmonar vaciando la aurícula izquierda, lo que activa el eje SRAA causando edema periférico con presión venosa central disminuida."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Respiratorio-Cardiovascular-Renal: en el EPOC avanzado la hipoxia alveolar difusa (cierre de canales de $K^+$ en músculo liso arteriolar pulmonar) más la destrucción del lecho capilar disparan la $RVP$ → sobrecarga crónica de poscarga del VD (cor pulmonale) → ↑$PVC$ (yugulares, hígado congestivo, edemas) con $PCP$ normal (VI sano). En paralelo, el riñón compensa la acidosis respiratoria crónica aumentando la amoniogénesis y reabsorción de $HCO_3^-$ ($31\\text{ mEq/L}$).",
                descarte: "Una $PCP$ normal ($10\\text{ mmHg}$) descarta falla izquierda como causa de la congestión; en la circulación pulmonar la hipoxia causa vasoconstricción (no vasodilatación), y la compensación renal de acidosis respiratoria retiene —no excreta— bicarbonato.",
                perla: "En el cor pulmonale aislado hay signos congestivos sistémicos marcados (yugulares, edemas, hepatomegalia) sin edema pulmonar cardiogénico porque el ventrículo izquierdo está preservado."
            }
        },
        {
            vineta: "Hombre de 64 años con carcinoma pulmonar escamoso avanzado ingresa confuso, deshidratado y con poliuria intensa ($5\\text{ L/día}$). Laboratorio: calcio sérico $14.3\\text{ mg/dL}$, fosfato $2.2\\text{ mg/dL}$, $PTH$ suprimida ($<4\\text{ pg/mL}$), creatinina $2.3\\text{ mg/dL}$ y osmolaridad urinaria de $160\\text{ mOsm/kg}$ pese a hipernatremia.",
            pregunta: "¿Qué ejes tumorales, renales y neurológicos explican conjuntamente la hipercalcemia con $PTH$ baja, la poliuria diluida y la confusión?",
            opciones: [
                "El tumor secreta $PTHrP$ que activa receptores $PTH1R$ (resorción ósea, fosfaturia y freno de $PTH$); la hipercalcemia deprime la excitabilidad neuronal y activa $CaSR$ tubulares causando resistencia a ADH (↓$AQP2$).",
                "Las metástasis óseas estimulan las paratiroides elevando $PTHrP$ y calcitriol; el exceso de calcio activa los canales $AQP2$ del colector produciendo retención de agua libre (SIADH) y edema cerebral.",
                "El carcinoma escamoso secreta ectópicamente $PTH$ intacta que bloquea la reabsorción de fosfato y destruye la neurohipófisis, desencadenando diabetes insípida central e hiperexcitabilidad cortical con tetania.",
                "El tumor produce $IL\\text{-}6$ que inhibe la bomba $Na^+/K^+$-ATPasa renal provocando pérdida tubular de sodio y calcio, lo que concentra la orina por sobre $500\\text{ mOsm/kg}$ y genera convulsiones por hipocalcemia."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Cáncer-Endocrino-Renal-Nervioso: el carcinoma escamoso secreta $PTHrP$, que activa el receptor $PTH1R$ en hueso y riñón (↑$Ca^{2+}$, ↓$PO_4^{3-}$, feedback negativo que suprime la $PTH$ endógena). La hipercalcemia severa: (1) en el SNC hace el potencial umbral menos negativo reduciendo la excitabilidad neuronal (letargo/confusión); (2) en el riñón activa receptores $CaSR$ en la rama ascendente gruesa y túbulo colector, degradando $AQP2$ (diabetes insípida nefrogénica → poliuria diluida, deshidratación e IRA prerrenal).",
                descarte: "La hipercalcemia deprime la excitabilidad neuromuscular (la tetania es propia de la hipocalcemia), y la orina diluida ($160\\text{ mOsm/kg}$) con hipernatremia descarta SIADH.",
                perla: "La hipercalcemia severa se agrava en un círculo vicioso renal: induce vasoconstricción aferente y diabetes insípida nefrogénica → depleción de volumen → ↓$VFG$ → menor excreción urinaria de calcio."
            }
        },
        {
            vineta: "Mujer de 36 años con tiroiditis autoinmune previa ingresa en urgencias con hiperpigmentación de pliegues palmares y encías, vómitos, glicemia de $48\\text{ mg/dL}$, $Na^+ = 126\\text{ mEq/L}$, $K^+ = 6.3\\text{ mEq/L}$ (ondas T picudas) y PA de $74/42\\text{ mmHg}$ refractaria a volumen y noradrenalina.",
            pregunta: "¿Qué mecanismos endocrinos, cardiovasculares y renales explican esta tríada de shock refractario, hiperkalemia e hiperpigmentación?",
            opciones: [
                "Destrucción cortical autoinmune (Addison): falta cortisol (pierde efecto permisivo $\\alpha_1$ y gluconeogénesis), falta aldosterona (pierde $Na^+$ y retiene $K^+/H^+$) y el alza de $POMC$ eleva $ACTH$ y $\\alpha\\text{-}MSH$.",
                "Infarto hipofisario agudo (insuficiencia suprarrenal secundaria): cae la $ACTH$ aboliendo cortisol y aldosterona (hiperkalemia y shock), mientras el exceso de $CRH$ hipotalámica pigmenta directamente la piel.",
                "Suspensión brusca de corticoides orales (supresión del eje HPA): atrofia toda la corteza suprarrenal generando déficit severo de aldosterona (ondas T picudas) y elevación refleja de $ACTH$ y $\\alpha\\text{-}MSH$.",
                "Feocromocitoma agotado con necrosis medular: desaparecen las catecolaminas basales causando vasoplejía e hipoglicemia, mientras el exceso compensatorio de aldosterona retiene $K^+$ y oscurece las mucosas."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Endocrino-Cardiovascular-Renal (crisis addisoniana primaria): la destrucción autoinmune de las tres capas corticales elimina cortisol y aldosterona. Sin cortisol se pierde el efecto permisivo sobre receptores $\\alpha_1$ vasculares (shock refractario a catecolaminas) y falla la gluconeogénesis (hipoglicemia); sin aldosterona falla la reabsorción distal de $Na^+$ y la secreción de $K^+/H^+$ (hiponatremia, hiperkalemia con T picudas, acidosis); sin freno de cortisol se dispara el precursor hipofisario $POMC$, liberando $ACTH$ y $\\alpha\\text{-}MSH$ (hiperpigmentación).",
                descarte: "Ni la insuficiencia suprarrenal secundaria (hipofisaria) ni la suspensión de corticoides exógenos producen hiperpigmentación (en ambas la $ACTH/POMC$ está baja) ni suelen causar hiperkalemia severa porque la zona glomerulosa sigue controlada por Angiotensina II.",
                perla: "Asociar hipoglicemia + hiponatremia + hiperkalemia + shock resistente a vasopresores obliga a administrar hidrocortisona endovenosa inmediata."
            }
        },
        {
            vineta: "Hombre de 48 años con estenosis pilórica secundaria a úlcera péptica crónica presenta 5 días de vómitos gástricos abundantes. Ingresa taquicárdico ($116\\text{ lpm}$), hipotenso ($92/58\\text{ mmHg}$) y con laboratorio: $pH = 7.53$, $PaCO_2 = 49\\text{ mmHg}$, $HCO_3^- = 40\\text{ mEq/L}$, $Cl^- = 84\\text{ mEq/L}$, $K^+ = 2.8\\text{ mEq/L}$ y pH urinario ácido ($5.5$).",
            pregunta: "¿Qué interacción digestiva, hemodinámica y renal explica la persistencia de la alcalemia, la hipokalemia severa y la orina paradójicamente ácida?",
            opciones: [
                "Perder $HCl$ gástrico genera alcalosis hipoclorémica; la hipovolemia activa el eje SRAA forzando reabsorción proximal de $Na^+/HCO_3^-$ y secreción distal de $K^+$ y $H^+$ en el colector (aciduria paradójica).",
                "El vómito pierde grandes cantidades de potasio y bicarbonato pancreático provocando alcalosis metabólica; la hipovolemia suprime la aldosterona y abre canales pendrina que excretan $H^+$ a la orina.",
                "La taquicardia y caída de perfusión renal impiden filtrar bicarbonato en el glomérulo, mientras la hipoventilación compensatoria ($PaCO_2 = 49\\text{ mmHg}$) estimula la secreción renal de cloro y potasio.",
                "La pérdida de $HCl$ estimula secreción autónoma de somatostatina y $ANP$, lo que frena la reabsorción tubular proximal de $Na^+$ pero obliga a las células intercaladas a retener $H^+$ y excretar $HCO_3^-$."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Digestivo-Cardiovascular-Renal: por cada $H^+$ perdido en el jugo gástrico ($HCl$) queda un $HCO_3^-$ neto en la sangre (generación de alcalosis metabólica e hipocloremia). La depleción de volumen (taquicardia/hipotensión) activa intensamente Angiotensina II y aldosterona: el riñón prioriza defender la volemia reabsorbiendo $Na^+$ junto con $HCO_3^-$ en el túbulo proximal (sin $Cl^-$ disponible), mientras en el colector la aldosterona y la hipokalemia fuerzan secreción de $K^+$ y $H^+$ (orina ácida pese a alcalemia: aciduria paradójica).",
                descarte: "El contenido de $K^+$ del jugo gástrico es bajo (la mayor parte del $K^+$ se pierde por el riñón bajo estímulo de aldosterona), y la hipovolemia activa —no suprime— al eje SRAA.",
                perla: "Es una alcalosis metabólica 'cloro-sensible' ($Cl^-$ urinario $<20\\text{ mEq/L}$): al infundir $NaCl\\text{ }0.9\\%$ más $KCl$, se apaga el SRAA, llega $Cl^-$ a la pendrina del colector y el riñón excreta el exceso de $HCO_3^-$."
            }
        },
        {
            vineta: "Hombre de 52 años con colitis ulcerosa extensa mal controlada durante 20 años desarrolla un adenocarcinoma de colon con intensa infiltración de macrófagos M2 y alta expresión de $COX\\text{-}2$ y $STAT3$ activado en la mucosa adyacente.",
            pregunta: "¿Qué puente molecular conecta la inflamación crónica persistente del epitelio digestivo con la iniciación y progresión neoplásica?",
            opciones: [
                "ROS/RNS inflamatorios dañan el ADN (ej. $TP53$) mientras $NF\\text{-}\\kappa B$ y el eje $IL\\text{-}6/STAT3$ bloquean apoptosis y sostienen proliferación y angiogénesis ($VEGF$, $PGE_2$).",
                "La inflamación crónica induce sobreexpresión sostenida de $p53$ y $p21$ que detiene la mitosis epitelial durante años, provocando atrofia mucosa irreversible que se transforma en carcinoma sin mutaciones.",
                "Los macrófagos polarizados a fenotipo M2 secretan $IFN\\text{-}\\gamma$ y perforina destruyendo las células madre crípticas, lo que suprime $NF\\text{-}\\kappa B$ y evita la reparación de apareamientos erróneos.",
                "La activación persistente de $COX\\text{-}2$ reduce los niveles locales de $PGE_2$ y $\\beta$-catenina en el colon, seleccionando clones que pierden receptores de crecimiento y crecen por necrosis estromal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Inflamación-Digestivo-Cáncer: la inflamación crónica sostenida actúa como promotora e iniciadora tumoral por doble vía: (1) los neutrófilos y macrófagos liberan ROS y especies reactivas de nitrógeno que generan mutaciones en genes supresores ($TP53$, $APC$); (2) la activación continua de $NF\\text{-}\\kappa B$, $IL\\text{-}6/STAT3$ y $COX\\text{-}2/PGE_2$ inhibe la apoptosis, acelera la proliferación regenerativa compensatoria e impulsa angiogénesis e inmunosupresión (macrófagos M2/TAMs).",
                descarte: "Los macrófagos M2 son inmunosupresores y proangiogénicos ($TGF\\text{-}\\beta$, $IL\\text{-}10$, $VEGF$; no secretan $IFN\\text{-}\\gamma$ ni perforina), y $COX\\text{-}2$ aumenta la síntesis de $PGE_2$ proproliferativa.",
                perla: "El mismo eje inflamación crónica → daño oxidativo + proliferación sostenida → cáncer explica el hepatocarcinoma en cirrosis, el cáncer gástrico por H. pylori y el adenocarcinoma en esófago de Barrett."
            }
        },
        {
            vineta: "Hombre de 50 años con obesidad visceral marcada, triglicéridos elevados, glicemia de ayuno de $122\\text{ mg/dL}$ e hipertensión ($154/96\\text{ mmHg}$) presenta disfunción endotelial demostrada por menor vasodilatación dependiente de flujo y placas ateroscleróticas coronarias precoces.",
            pregunta: "¿Qué secuencia fisiopatológica enlaza la inflamación del tejido adiposo visceral con la resistencia insulínica y la aterogénesis vascular acelerada?",
            opciones: [
                "La hipertrofia adiposa polariza macrófagos a M1 (↑$TNF\\text{-}\\alpha/IL\\text{-}6$, ↓adiponectina) bloqueando $IRS\\text{-}1/PI3K$: cae el $NO$ endotelial, sube $VCAM\\text{-}1$ y se oxidan partículas LDL.",
                "El tejido adiposo visceral secreta exceso de adiponectina e $IL\\text{-}10$ que activan la enzima $eNOS$ endotelial, provocando hiperfiltración lipídica y calcificación pasiva de las arterias coronarias.",
                "La hiperinsulinemia compensatoria suprime la vía lipogénica hepática ($SREBP\\text{-}1c$) bajando los triglicéridos, pero activa la vía $PI3K/AKT$ endotelial en exceso causando vasoconstricción por óxido nítrico.",
                "La resistencia insulínica bloquea tanto la vía $PI3K$ (producción de $NO$) como la vía $MAPK$ (endotelina-1 y proliferación muscular lisa), impidiendo la migración celular hacia la íntima coronaria."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Inflamación-Endocrino-Cardiovascular: la hipertrofia adipocitaria visceral recluta macrófagos M1 (↑$TNF\\text{-}\\alpha$, ↑$IL\\text{-}6$, ↑ácidos grasos libres, ↓adiponectina) → fosforilación en serina de $IRS\\text{-}1$ → resistencia selectiva a la insulina. En el endotelio, bloquear $PI3K/AKT$ desploma la activación de $eNOS$ (↓$NO$ vasodilatador/antiadhesivo) mientras la hiperinsulinemia mantiene activa la vía $MAPK$ (↑endotelina-1, ↑$VCAM\\text{-}1$, proliferación muscular lisa) → HTA, entrada y oxidación de LDL y aterosclerosis acelerada.",
                descarte: "En la obesidad visceral la adiponectina está disminuida (no aumentada), la hiperinsulinemia estimula la lipogénesis hepática ($SREBP\\text{-}1c$ → hipertrigliceridemia), y el óxido nítrico es vasodilatador y antiaterogénico.",
                perla: "La 'resistencia selectiva' a la insulina también ocurre dentro de la célula endotelial: fracasa la rama $PI3K \\to NO$ (vasodilatadora) mientras sigue sobreactivada la rama $MAPK \\to \\text{endotelina-1}$ (vasoconstrictora y aterogénica)."
            }
        },
        {
            vineta: "Hombre de 56 años sin control antihipertensivo ingresa con cefalea intensa, visión borrosa, confusión y una convulsión generalizada. Presenta PA de $234/138\\text{ mmHg}$, edema de papila bilateral, creatinina de $3.4\\text{ mg/dL}$ con hematuria y resonancia cerebral con edema vasogénico parietooccipital posterior.",
            pregunta: "¿Qué falla hemodinámica cerebral y lesión arteriolar renal explican simultáneamente la encefalopatía hipertensiva y el deterioro renal agudo?",
            opciones: [
                "La PA rebasa la autorregulación cerebral causando hiperperfusión y edema vasogénico posterior, mientras la arteriolosclerosis hiperplásica con necrosis fibrinoide renal provoca isquemia y dispara renina.",
                "La PA extrema provoca vasoconstricción cerebral irreversible con infarto isquémico masivo del lóbulo frontal (edema citotóxico), mientras la arteriolosclerosis hialina renal suprime por completo la renina.",
                "La hipertensión maligna reduce el flujo sanguíneo cerebral por debajo del límite inferior de autorregulación generando hipoxia difusa, y dilata las arteriolas glomerulares produciendo síndrome nefrótico puro.",
                "El edema cerebral se debe a hiponatremia dilucional por exceso de $BNP$ liberado ante la crisis hipertensiva, mientras el daño renal obedece a obstrucción ureteral refleja sin necrosis vascular."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Cardiovascular-Nervioso-Renal (emergencia hipertensiva maligna / PRES): normalmente las arteriolas cerebrales autorregulan un flujo constante entre $PAM\\text{ }60\\text{–}150\\text{ mmHg}$. Al rebasar el límite superior, la presión vence la vasoconstricción protectora → vasodilatación forzada, hiperperfusión y fuga plasmática a través de la BHE (edema vasogénico posterior → cefalea, alteración visual, convulsiones). En el riñón, el estrés endotelial genera necrosis fibrinoide y proliferación en 'capas de cebolla' → isquemia glomerular → descarga masiva de renina que perpetúa la crisis.",
                descarte: "El edema cerebral en la encefalopatía hipertensiva es vasogénico por hiperperfusión (no citotóxico por hipoperfusión), y la lesión renal aguda típica de la HTA maligna es la arteriolosclerosis hiperplásica con necrosis fibrinoide (elevando la renina), no la hialina benigna.",
                perla: "Al tratar una emergencia hipertensiva se baja la $PAM$ gradualmente ($\\le 20\\text{–}25\\%$ inicial), pues en hipertensos crónicos la curva de autorregulación está desplazada a la derecha y una caída brusca a presiones 'normales' puede provocar isquemia cerebral."
            }
        },
        {
            vineta: "Mujer de 62 años tras un vuelo transoceánico sufre síncope súbito al ponerse de pie, hipotensión ($PA\\text{ }76/48\\text{ mmHg}$), $SatO_2\\text{ }83\\%$, $PVC$ muy elevada y desplazamiento ecocardiográfico del tabique interventricular hacia la izquierda; al recuperarse presenta déficit neurológico transitorio por hipoperfusión.",
            pregunta: "¿Qué secuencia integrada entre lecho pulmonar, mecánica biventricular y perfusión encefálica explica el síncope y el shock?",
            opciones: [
                "Un TEP masivo dispara la $RVP$ (obstrucción más $TXA_2$/serotonina) dilatando el VD; el abombamiento septal comprime al VI, desploma el gasto cardíaco y cae la perfusión encefálica ($PAM - PIC$).",
                "Un trombo venoso bloquea directamente la arteria carótida interna elevando la $PIC$, lo que desencadena descarga vagal refleja que dilata el ventrículo derecho y aumenta el espacio muerto alveolar.",
                "La hipoxemia aguda del vuelo provoca vasodilatación pulmonar masiva que sobrecarga por volumen al ventrículo izquierdo, abombando el tabique hacia la derecha y causando edema cerebral hipertensivo.",
                "La embolia pulmonar genera shock distributivo por exceso de óxido nítrico endotelial pulmonar, reduciendo la resistencia vascular pulmonar y vaciando las venas yugulares antes de producir el síncope."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Respiratorio-Cardiovascular-Nervioso: TEP masivo → obstrucción mecánica más vasoconstricción refleja ($TXA_2$/serotonina) → ↑↑$RVP$ y espacio muerto alveolar ($V/Q \\to \\infty$) + hipoxemia → dilatación aguda e isquemia del VD → el tabique interventricular se abomba hacia el VI dentro del pericardio rígido (interdependencia ventricular) → cae drásticamente la precarga del VI y el gasto cardíaco (shock obstructivo) → desplome de la presión de perfusión cerebral ($PPC = PAM - PIC$) → síncope e isquemia transitoria.",
                descarte: "En el TEP masivo la $RVP$ y la $PVC$ (venas yugulares) están muy elevadas (no disminuidas), el tabique se desplaza hacia la izquierda (comprimiendo al VI), y el síncope es por hipoperfusión sistémica aguda.",
                perla: "El síncope como debut en un paciente con factores de riesgo trombótico y desaturación es un marcador clásico de TEP hemodinámicamente significativo con disfunción del ventrículo derecho."
            }
        },
        {
            vineta: "Mujer de 58 años con gastritis crónica autoinmune del cuerpo gástrico (autoanticuerpos anti-célula parietal) consulta por parestesias simétricas en pies, marcha inestable que empeora al cerrar los ojos (signo de Romberg positivo), reflejos plantares extensores (Babinski) y $VCM$ de $116\\text{ fL}$.",
            pregunta: "¿Qué cadena digestiva, hematológica y neurobiológica conecta la gastritis autoinmune con la ataxia sensitiva y el signo de Babinski?",
            opciones: [
                "La pérdida de células parietales elimina el factor intrínseco para absorber $B_{12}$ ileal: falla la síntesis de ADN (megaloblastosis) y el metilmalonil-CoA desmieliniza cordones posteriores y vía piramidal.",
                "La aclorhidria gástrica impide absorber hierro y ácido fólico en el duodeno, bloqueando la síntesis de dopamina nigroestriatal y provocando desmielinización exclusiva de raíces motoras periféricas sin daño medular.",
                "La hipergastrinemia compensatoria cruza la barrera hematoencefálica destruyendo los astrocitos cerebelosos (signo de Romberg positivo), mientras los autoanticuerpos lisan directamente los eritrocitos maduros.",
                "La inflamación del antro gástrico reduce las células D y la somatostatina, lo que acelera el vaciamiento hacia el colon y causa déficit aislado de vitamina K con hemorragias en los cordones posteriores."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Inmune-Digestivo-Nervioso (degeneración combinada subaguda medular): destrucción autoinmune de células parietales → aclorhidria + déficit de factor intrínseco → malabsorción de vitamina $B_{12}$ en el íleon terminal. La falta de $B_{12}$ bloquea: (1) metionina sintasa (síntesis de timidilato/ADN → anemia megaloblástica, $VCM = 116\\text{ fL}$); (2) metilmalonil-CoA mutasa → acumulación de ácido metilmalónico y síntesis de ácidos grasos anómalos que desmielinizan los cordones posteriores (pérdida de propiocepción → Romberg positivo) y los tractos corticoespinales laterales (signo de Babinski).",
                descarte: "El déficit aislado de ácido fólico produce anemia megaloblástica pero NO causa desmielinización neurológica (porque no participa en la conversión de metilmalonil-CoA a succinil-CoA); y el signo de Romberg positivo indica ataxia sensitiva propioceptiva (cordones posteriores), no lesión cerebelosa pura.",
                perla: "Dar ácido fólico solo a un paciente con déficit de $B_{12}$ puede corregir parcialmente el hemograma mientras deja avanzar silenciosamente el daño medular irreversible."
            }
        },
        {
            vineta: "Joven de 19 años con linfoma de Burkitt de altísima tasa proliferativa inicia quimioterapia intensiva. A las 24 horas evoluciona con oliguria ($Cr\\text{ }3.1\\text{ mg/dL}$), espasmos carpopedales dolorosos, $K^+ = 6.6\\text{ mEq/L}$ (QRS ensanchado), fosfato $8.4\\text{ mg/dL}$, ácido úrico $15.2\\text{ mg/dL}$ y calcio $6.4\\text{ mg/dL}$.",
            pregunta: "¿Cómo se conectan la lisis tumoral masiva, el deterioro renal agudo, la tetania y el ensanchamiento del complejo QRS?",
            opciones: [
                "La lisis libera $K^+$ (despolariza el reposo e inactiva canales de $Na^+$ → QRS ancho), $PO_4^{3-}$ (precipita $Ca^{2+}$ → tetania) y ácido úrico más fosfato cálcico que obstruyen túbulos renales.",
                "La quimioterapia estimula la secreción tumoral de $PTHrP$ que precipita calcio en los túbulos renales y retiene potasio, mientras la hipofosfemia secundaria hiperpolariza la placa neuromuscular causando espasmos.",
                "La muerte celular programada induce síndrome de liberación de citocinas con shock vasodilatado (IRA prerrenal pura), elevando el $Ca^{2+}$ libre por acidosis y bloqueando los canales de potasio cardíacos.",
                "La destrucción linfocitaria libera albúmina intracelular que atrapa todo el calcio iónico (tetania) e inhibe la bomba $Na^+/K^+$-ATPasa renal, provocando hiperkalemia con hiperpolarización ventricular (QRS ancho)."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Cáncer-Renal-Cardiovascular-Nervioso (síndrome de lisis tumoral): la destrucción masiva de blastos libera contenido intracelular al plasma: (1) ↑↑$K^+$ → potencial de reposo miocárdico menos negativo → inactivación de canales rápidos de $Na^+$ → conducción lenta (QRS ancho, riesgo de fibrilación ventricular); (2) ↑↑$PO_4^{3-}$ → se une al $Ca^{2+}$ plasmático causando hipocalcemia (menor umbral de apertura de canales de $Na^+$ en nervios periféricos → tetania/espasmos); (3) ↑↑ácido úrico (de purinas) + fosfato cálcico precipitan en los túbulos renales causando IRA intrínseca que agrava aún más la retención de $K^+$ y $PO_4^{3-}$.",
                descarte: "En la hiperkalemia el potencial de reposo se despolariza parcialmente (no se hiperpolariza), y el $PTHrP$ produce hipercalcemia con hipofosfemia (lo opuesto a la lisis tumoral).",
                perla: "La prevención fisiológica del síndrome de lisis tumoral incluye hidratación vigorosa y fármacos que frenan la formación de ácido úrico (alopurinol inhibiendo xantina oxidasa) o lo degradan a alantoína soluble (rasburicasa)."
            }
        },
        {
            vineta: "Mujer de 78 años con hipotiroidismo severo abandonado ingresa en invierno tras una neumonía con temperatura de $33.8^\\circ\\text{C}$, bradicardia de $42\\text{ lpm}$, coma, $Na^+ = 119\\text{ mEq/L}$, $pH = 7.22$, $PaCO_2 = 62\\text{ mmHg}$ y gradiente $P(A\\text{-}a)O_2$ normal.",
            pregunta: "¿Qué efectos convergentes del déficit extremo de $T_3$ sobre el SNC, el pulmón, el corazón y el riñón explican este cuadro crítico?",
            opciones: [
                "Cae la termogénesis ($Na^+/K^+$-ATPasa) y receptores $\\beta_1$ (bradicardia/↓gasto); se deprime el centro respiratorio (hipoventilación pura, gradiente normal) y la ADH retiene agua libre (↓$Na^+$).",
                "La falta de $T_3$ dispara la expresión de canales $AQP2$ por caída total de ADH generando hiponatremia hipovolémica, mientras la rigidez fibrosa pulmonar ensancha el gradiente $P(A\\text{-}a)O_2$ reteniendo $CO_2$.",
                "La neumonía induce tormenta de $TSH$ que paraliza el diafragma por bloqueo nicotínico y aumenta la sensibilidad simpática cardíaca, produciendo hipoventilación con acidosis metabólica pura e hipertermia paradójica.",
                "El déficit tiroideo acelera la depuración renal de cortisol provocando hiperaldosteronismo secundario (hiponatremia con hiperkalemia) y shunt intrapulmonar masivo caracterizado por gradiente $P(A\\text{-}a)O_2$ normal."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Endocrino-Respiratorio-Cardiovascular-Renal-Nervioso (coma mixedematoso): sin señal nuclear de $T_3$ colapsan múltiples sistemas: (1) cae $Na^+/K^+$-ATPasa y metabolismo basal → hipotermia ($33.8^\\circ\\text{C}$); (2) caen receptores $\\beta_1$ y contractilidad → bradicardia y bajo gasto cardíaco; (3) se deprime la respuesta quimiorreceptora central a hipoxia/$CO_2$ → hipoventilación alveolar pura ($PaCO_2 = 62$, gradiente $P(A\\text{-}a)O_2$ normal); (4) bajo gasto + menor flujo renal + liberación no osmótica de ADH → incapacidad de excretar agua libre e hiponatremia dilucional ($119\\text{ mEq/L}$) que profundiza el coma.",
                descarte: "Una caída de ADH reduciría —no aumentaría— los canales $AQP2$ (causando hipernatremia), el shunt masivo eleva el gradiente $P(A\\text{-}a)O_2$, y el déficit tiroideo enlentece el metabolismo del cortisol (dar $T_4$ sin cubrir glucocorticoides es lo que puede precipitar crisis suprarrenal).",
                perla: "En urgencias, todo paciente con coma mixedematoso debe recibir hidrocortisona endovenosa junto con levotiroxina y soporte ventilatorio por la posible insuficiencia suprarrenal autoinmune asociada."
            }
        },
        {
            vineta: "Hombre de 40 años con enfermedad inflamatoria crónica activa y depresión mayor grave refractaria presenta PCR e $IL\\text{-}6$ persistentemente elevadas, cortisol nocturno alto que no suprime con dexametasona, disminución del volumen hipocampal y anhedonia severa.",
            pregunta: "¿Qué mecanismos neuroinmunes y neuroendocrinos vinculan la inflamación sistémica crónica con la disfunción sináptica y afectiva?",
            opciones: [
                "Citocinas ($IL\\text{-}6/TNF\\text{-}\\alpha$) activan el eje HPA (↑cortisol → ↓$BDNF$ hipocampal) e inducen $IDO$, desviando triptófano desde serotonina hacia quinurenina (agonistas $NMDA$ excitotóxicos).",
                "La elevación crónica de $IL\\text{-}6$ suprime completamente la liberación hipotalámica de $CRH$ y cortisol, provocando un exceso de $BDNF$ y neurogénesis hipocampal que bloquea la transmisión dopaminérgica.",
                "Las citocinas periféricas inhiben la enzima $IDO$ acumulando exceso de triptófano cerebral y serotonina sináptica, lo que desensibiliza los receptores $AMPA$ y destruye la amígdala basolateral.",
                "El cortisol elevado protege las espinas dendríticas prefrontales frente a la neuroinflamación, pero la $PCR$ cruza la barrera hematoencefálica bloqueando los receptores $GABA_A$ y causando síntomas psicóticos positivos."
            ],
            respuesta: 0,
            explicacion: {
                cadena: "Cruce Inflamación-Endocrino-Nervioso (psiconeuroinmunología de la depresión): citocinas periféricas ($IL\\text{-}6$, $TNF\\text{-}\\alpha$, $IL\\text{-}1\\beta$) señalizan al SNC (vía nervio vago, órganos circunventriculares y microglía) produciendo doble impacto: (1) hiperactivan el eje HPA (↑$CRH$/cortisol con resistencia del receptor glucocorticoide) → ↓$BDNF$, retracción dendrítica y menor neurogénesis hipocampal/prefrontal; (2) inducen la enzima indolamina 2,3-dioxigenasa ($IDO$), desviando el triptófano desde síntesis de serotonina hacia la vía de la quinurenina (ácido quinolínico, agonista $NMDA$ excitotóxico) y reduciendo la dopamina estriatal (anhedonia).",
                descarte: "Las citocinas inflamatorias activan (no suprimen) el eje HPA y la enzima $IDO$, el cortisol crónico reduce (no protege) el $BDNF$ y las espinas dendríticas, y la amígdala queda hiperreactiva (no destruida).",
                perla: "Este puente explica por qué los pacientes con enfermedades inflamatorias crónicas (autoinmunes, obesidad visceral, cáncer) tienen tasas mucho más altas de depresión mayor y menor respuesta a ISRS puros."
            }
        }
    ]
};
