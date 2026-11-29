document.addEventListener("DOMContentLoaded", () => {
    // --- 1. NAVEGACIÓN DE 4 PESTAÑAS + MINI TUTORIAL ---
    const nav = document.getElementById("js-nav");
    const pointer = document.getElementById("js-pointer");
    const modeBanner = document.getElementById("mode-banner");
    const links = nav ? Array.from(nav.getElementsByTagName("a")) : [];
    const secciones = document.querySelectorAll(".container");
    let pestanaActiva = 0;

    const TUTORIAL_MODOS = [
        {
            texto: "Entrenamiento de mecanismos de regulación. Predice si cada variable fisiológica aumenta(↑), se mantiene(↔) o disminuye(↓) frente a un caso clínico."
        },
        {
            texto: "Mantén presionada y arrastra cada tarjeta para ordenar la secuencia desde el evento primario (1) hasta el desenlace clínico."
        },
        {
            texto: "Pacientes longitudinales en 3 etapas: fisiopatología primaria, respuesta compensatoria y desenlace. Comprueba cada etapa para desbloquear la siguiente."
        },
        {
            texto: "Mezcla estratificada de los 8 sistemas con casos de doble eje. Formula mentalmente tu hipótesis antes de revelar alternativas y revisa tu rendimiento por sistema."
        }
    ];

    function actualizarTutorial(indice) {
        if (!modeBanner || !TUTORIAL_MODOS[indice]) return;
        const info = TUTORIAL_MODOS[indice];
        modeBanner.innerHTML = `
            <p class="mode-banner-text">${info.texto}</p>
        `;
    }

    function activarPestana(indice, actualizarHistorial = true) {
        pestanaActiva = indice;
        if (pointer) {
            pointer.style.transform = `translate3d(${indice * 100}%, 0, 0)`;
        }
        secciones.forEach((sec, idx) => sec.classList.toggle("oculto", idx !== indice));
        actualizarTutorial(indice);

        if (actualizarHistorial && links[indice]) {
            const hash = links[indice].getAttribute("href");
            history.replaceState({ tab: indice, inExam: false }, "", hash);
        }
    }

    if (pointer && links.length > 0) {
        pointer.style.width = `calc((100% - 0.4em) / ${links.length})`;
        links.forEach((link, idx) => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                activarPestana(idx, true);
            });
        });
    }

    const idxHash = links.findIndex((l) => l.getAttribute("href") === window.location.hash);
    activarPestana(idxHash >= 0 ? idxHash : 0, idxHash < 0);

    // --- 2. UTILIDADES (ALEATORIEDAD + KATEX) ---
    function mezclarArray(arr) {
        const copia = [...arr];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    function repararEscapesLatex(texto) {
        if (!texto || typeof texto !== "string") return "";
        return texto.replace(/\$([^$]+)\$/g, (_, expr) => {
            const rep = expr
                .replace(/\t(ext|imes|au|heta|an|o|riangle)/g, "\\t$1")
                .replace(/\f(rac|orall)/g, "\\f$1")
                .replace(/[\b](eta|ar|inom)/g, "\\b$1")
                .replace(/\r(ho|ight)/g, "\\r$1")
                .replace(/\n(u|abla|eq|ot)/g, "\\n$1");
            return `$${rep}$`;
        });
    }

    function renderizarFormulas(contenedor) {
        if (!contenedor) return;
        if (typeof renderMathInElement === "function") {
            renderMathInElement(contenedor, {
                delimiters: [
                    { left: "$$", right: "$$", display: true },
                    { left: "$", right: "$", display: false }
                ],
                throwOnError: false
            });
        }
    }

    function renderFeedback3Capas(exp, clase, tituloEstado) {
        if (!exp) return "";
        if (typeof exp === "string") {
            return `<div class="feedback-box ${clase}"><strong>${tituloEstado}</strong><p class="feedback-layer">${repararEscapesLatex(exp)}</p></div>`;
        }
        return `
            <div class="feedback-box ${clase}">
                <strong>${tituloEstado}</strong>
                ${exp.cadena ? `<p class="feedback-layer"><strong>Cadena fisiopatológica:</strong> ${repararEscapesLatex(exp.cadena)}</p>` : ""}
                ${exp.descarte ? `<p class="feedback-layer"><strong>Descarte clave:</strong> ${repararEscapesLatex(exp.descarte)}</p>` : ""}
                ${exp.perla ? `<p class="feedback-layer"><strong>Perla diferencial:</strong> ${repararEscapesLatex(exp.perla)}</p>` : ""}
            </div>
        `;
    }

    // --- 3. REFERENCIAS VISTA EXAMEN ---
    const examView = document.getElementById("exam-view");
    const examHeader = document.querySelector(".exam-header");
    const examTitleEl = document.getElementById("exam-title");
    const quizProgressNav = document.getElementById("quiz-progress-nav");
    const questionsContainer = document.getElementById("questions-container");
    const submitExamBtn = document.getElementById("submit-exam-btn");
    const examResultsDiv = document.getElementById("exam-results");
    const backBtn = document.getElementById("back-btn");

    let evalOriginalActual = null;
    let evalRenderizadaActual = null;
    let tituloActual = "";
    let tickingScroll = false;

    // --- 4. BARRA LATERAL DE PROGRESO ---
    function marcarPillActiva(idx) {
        if (!quizProgressNav) return;
        quizProgressNav.querySelectorAll(".quiz-pill").forEach((p, i) => p.classList.toggle("active", i === idx));
    }

    function marcarPillRespondida(idx) {
        if (!quizProgressNav || !quizProgressNav.children[idx]) return;
        quizProgressNav.children[idx].classList.add("answered");
    }

    function construirBarraProgreso(total) {
        if (!quizProgressNav) return;
        quizProgressNav.classList.toggle("compact", total > 15);
        quizProgressNav.innerHTML = Array.from({ length: total }, (_, idx) =>
            `<button type="button" class="quiz-pill ${idx === 0 ? "active" : ""}" data-target="${idx}" aria-label="Ir a ítem ${idx + 1}"></button>`
        ).join("");

        quizProgressNav.querySelectorAll(".quiz-pill").forEach((pill) => {
            pill.addEventListener("click", () => {
                const targetIdx = parseInt(pill.dataset.target, 10);
                const cards = questionsContainer.querySelectorAll(".question-card");
                const targetCard = cards[targetIdx];
                if (!targetCard) return;
                const offset = (examHeader ? examHeader.offsetHeight : 60) + 16;
                examView.scrollTo({ top: targetCard.offsetTop - offset, behavior: "smooth" });
                marcarPillActiva(targetIdx);
            });
        });
    }

    examView.addEventListener("scroll", () => {
        if (!tickingScroll) {
            window.requestAnimationFrame(() => {
                if (!examView.classList.contains("hidden")) {
                    const cards = questionsContainer.querySelectorAll(".question-card");
                    if (cards.length > 0) {
                        const offset = (examHeader ? examHeader.offsetHeight : 60) + 32;
                        const linea = examView.scrollTop + offset;
                        let actual = 0;
                        cards.forEach((c, i) => { if (c.offsetTop <= linea) actual = i; });
                        marcarPillActiva(actual);
                    }
                }
                tickingScroll = false;
            });
            tickingScroll = true;
        }
    });

    // --- 5. RENDERIZADORES POR TIPO DE EVALUACIÓN ---
    function renderVectorCard(item, idx) {
        return `
            <article class="question-card" data-qindex="${idx}" data-type="vector">
                ${item.sistemaNombre ? `<span class="badge-sistema">${item.sistemaNombre} · Vectores</span>` : ""}
                <div class="vignette-box">${repararEscapesLatex(item.vineta)}</div>
                <p class="question-text"><strong>${idx + 1}.</strong> ${repararEscapesLatex(item.consigna || "Indica la dirección esperada de cada variable fisiológica:")}</p>
                <div class="vector-list">
                    ${item.parametros.map((p, pIdx) => `
                        <div class="vector-row" data-pindex="${pIdx}">
                            <span class="vector-label">${repararEscapesLatex(p.nombre)}</span>
                            <div class="vector-controls">
                                <button type="button" class="vec-btn" data-val="up" title="Aumentado">↑</button>
                                <button type="button" class="vec-btn" data-val="same" title="Sin cambios">↔</button>
                                <button type="button" class="vec-btn" data-val="down" title="Disminuido">↓</button>
                            </div>
                        </div>
                    `).join("")}
                </div>
            </article>
        `;
    }

    function renderCascadeCard(item, idx) {
        return `
            <article class="question-card" data-qindex="${idx}" data-type="cascade">
                ${item.sistemaNombre ? `<span class="badge-sistema">${item.sistemaNombre} · Cascada Causal</span>` : ""}
                <div class="vignette-box">${repararEscapesLatex(item.vineta)}</div>
                <p class="question-text"><strong>${idx + 1}.</strong> ${repararEscapesLatex(item.consigna || "Ordena los eventos desde la causa primaria (1) hasta el desenlace:")}</p>
                <p class="cascade-hint">Mantén presionado y arrastra cada bloque para reordenar.</p>
                <div class="cascade-list" data-locked="false">
                    ${item.pasosMezclados.map((paso, pIdx) => `
                        <div class="cascade-item" data-stepid="${paso.id}">
                            <span class="cascade-num">${pIdx + 1}</span>
                            <span class="cascade-text">${repararEscapesLatex(paso.texto)}</span>
                            <span class="cascade-handle" aria-hidden="true">
                                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round">
                                    <line x1="4" y1="7" x2="20" y2="7"></line>
                                    <line x1="4" y1="12" x2="20" y2="12"></line>
                                    <line x1="4" y1="17" x2="20" y2="17"></line>
                                </svg>
                            </span>
                        </div>
                    `).join("")}
                </div>
            </article>
        `;
    }

    function renderStagedCard(item, idx) {
        return `
            <article class="question-card" data-qindex="${idx}" data-type="staged">
                ${item.sistemaNombre ? `<span class="badge-sistema">${item.sistemaNombre} · Caso en 3 Etapas</span>` : ""}
                <p class="question-text"><strong>${repararEscapesLatex(item.titulo)}</strong></p>
                <div class="vignette-box">${repararEscapesLatex(item.vinetaInicial)}</div>
                ${item.etapas.map((etapa, eIdx) => `
                    <div class="stage-block ${eIdx > 0 ? "stage-locked" : ""}" data-stage="${eIdx}">
                        <div class="stage-title">Etapa ${eIdx + 1}: ${etapa.fase}</div>
                        ${etapa.evolucion ? `<div class="vignette-box">${repararEscapesLatex(etapa.evolucion)}</div>` : ""}
                        <p class="question-text">${repararEscapesLatex(etapa.pregunta)}</p>
                        <div class="options-group">
                            ${etapa.opciones.map((opt, optIdx) => `
                                <label class="option-label">
                                    <input type="radio" name="staged_${idx}_${eIdx}" value="${optIdx}">
                                    <span class="custom-radio"></span>
                                    <span class="option-text">${repararEscapesLatex(opt)}</span>
                                </label>
                            `).join("")}
                        </div>
                        <button type="button" class="stage-check-btn" data-qindex="${idx}" data-stage="${eIdx}">
                            Comprobar Etapa ${eIdx + 1}
                        </button>
                    </div>
                `).join("")}
            </article>
        `;
    }

    function renderMcqCard(item, idx) {
        return `
            <article class="question-card" data-qindex="${idx}" data-type="mcq" data-sistema="${item.sistemaNombre || "General"}">
                ${item.sistemaNombre ? `<span class="badge-sistema">${item.sistemaNombre}</span>` : ""}
                <div class="vignette-box">${repararEscapesLatex(item.vineta)}</div>
                <p class="question-text"><strong>${idx + 1}.</strong> ${repararEscapesLatex(item.pregunta)}</p>

                <div class="hypothesis-box">
                    <textarea class="hypothesis-input" placeholder="Opcional: escribrir hipótesis fisiopatológica antes de ver alternativas"></textarea>
                    <button type="button" class="reveal-btn">Alternativas</button>
                </div>

                <div class="mcq-hidden-area hidden">
                    <div class="options-group">
                        ${item.opciones.map((opt, optIdx) => `
                            <label class="option-label">
                                <input type="radio" name="mcq_${idx}" value="${optIdx}">
                                <span class="custom-radio"></span>
                                <span class="option-text">${repararEscapesLatex(opt)}</span>
                            </label>
                        `).join("")}
                    </div>
                </div>
            </article>
        `;
    }

    // --- 6. MOTOR ARRASTRAR Y SOLTAR PARA CASCADAS (TÁCTIL + MOUSE) ---
    let dragState = null;

    function renumerarCascada(list) {
        let contador = 1;
        Array.from(list.children).forEach((child) => {
            if (child.classList.contains("cascade-placeholder")) {
                contador++;
            } else if (child.classList.contains("cascade-item")) {
                const num = child.querySelector(".cascade-num");
                if (num) num.textContent = contador;
                contador++;
            }
        });
    }

    function finalizarArrastre() {
        if (!dragState) return;
        const { item, placeholder, list, cardIndex } = dragState;

        item.classList.remove("is-dragging");
        item.style.position = "";
        item.style.top = "";
        item.style.left = "";
        item.style.width = "";
        item.style.pointerEvents = "";

        if (placeholder.parentNode === list) {
            list.insertBefore(item, placeholder);
            placeholder.remove();
        }

        list.querySelectorAll(".cascade-item .cascade-num").forEach((n, i) => {
            n.textContent = i + 1;
        });

        marcarPillRespondida(cardIndex);
        dragState = null;
    }

    questionsContainer.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;

        const item = e.target.closest(".cascade-item");
        if (!item) return;

        const list = item.closest(".cascade-list");
        if (!list || list.dataset.locked === "true") return;

        e.preventDefault();

        const rect = item.getBoundingClientRect();
        const placeholder = document.createElement("div");
        placeholder.className = "cascade-placeholder";
        placeholder.style.height = `${rect.height}px`;

        list.insertBefore(placeholder, item);

        item.classList.add("is-dragging");
        item.style.position = "fixed";
        item.style.top = `${rect.top}px`;
        item.style.left = `${rect.left}px`;
        item.style.width = `${rect.width}px`;
        item.style.pointerEvents = "none";

        const card = list.closest(".question-card");
        dragState = {
            item,
            placeholder,
            list,
            pointerId: e.pointerId,
            offsetY: e.clientY - rect.top,
            cardIndex: card ? parseInt(card.dataset.qindex, 10) : 0
        };

        try {
            item.setPointerCapture(e.pointerId);
        } catch (_) {
            // Fallback seguro si el navegador restringe la captura
        }
    });

    window.addEventListener("pointermove", (e) => {
        if (!dragState || e.pointerId !== dragState.pointerId) return;

        const { item, placeholder, list, offsetY } = dragState;
        const newTop = e.clientY - offsetY;
        item.style.top = `${newTop}px`;

        // Desplazamiento automático suave si el dedo llega al borde superior o inferior
        const zonaBorde = 75;
        if (e.clientY < zonaBorde) {
            examView.scrollTop -= 8;
        } else if (e.clientY > window.innerHeight - zonaBorde) {
            examView.scrollTop += 8;
        }

        // Reubicar el espacio (placeholder) según el punto medio de los demás bloques
        const hermanos = Array.from(list.children).filter(
            (el) => el !== item && el !== placeholder && el.classList.contains("cascade-item")
        );

        let insertado = false;
        for (const hermano of hermanos) {
            const box = hermano.getBoundingClientRect();
            const mitad = box.top + box.height / 2;
            if (e.clientY < mitad) {
                list.insertBefore(placeholder, hermano);
                insertado = true;
                break;
            }
        }
        if (!insertado) {
            list.appendChild(placeholder);
        }

        renumerarCascada(list);
    });

    window.addEventListener("pointerup", (e) => {
        if (dragState && e.pointerId === dragState.pointerId) {
            finalizarArrastre();
        }
    });

    window.addEventListener("pointercancel", (e) => {
        if (dragState && e.pointerId === dragState.pointerId) {
            finalizarArrastre();
        }
    });

    // --- 7. ABRIR EVALUACIÓN ---
    function abrirEvaluacion(evalOriginal, tituloHeader) {
        evalOriginalActual = evalOriginal;
        tituloActual = tituloHeader;

        const clon = JSON.parse(JSON.stringify(evalOriginal));
        clon.items = evalOriginal.mezclarItems !== false ? mezclarArray(clon.items) : clon.items;

        clon.items.forEach((item) => {
            if (item.tipo === "cascade") {
                const conId = item.pasos.map((texto, id) => ({ id, texto }));
                let mezclados = mezclarArray(conId);
                if (conId.length > 1 && mezclados.every((x, i) => x.id === i)) {
                    [mezclados[0], mezclados[1]] = [mezclados[1], mezclados[0]];
                }
                item.pasosMezclados = mezclados;
            } else if (item.tipo === "mcq") {
                const mapped = item.opciones.map((texto, i) => ({ texto, ok: i === item.respuesta }));
                const shuf = mezclarArray(mapped);
                item.opciones = shuf.map((x) => x.texto);
                item.respuesta = shuf.findIndex((x) => x.ok);
            } else if (item.tipo === "staged") {
                item.etapas.forEach((etapa) => {
                    const mapped = etapa.opciones.map((texto, i) => ({ texto, ok: i === etapa.respuesta }));
                    const shuf = mezclarArray(mapped);
                    etapa.opciones = shuf.map((x) => x.texto);
                    etapa.respuesta = shuf.findIndex((x) => x.ok);
                });
            }
        });

        evalRenderizadaActual = clon;
        examTitleEl.textContent = tituloHeader;
        submitExamBtn.style.display = "block";
        examResultsDiv.classList.add("hidden");
        examResultsDiv.innerHTML = "";

        questionsContainer.innerHTML = clon.items.map((item, idx) => {
            if (item.tipo === "vector") return renderVectorCard(item, idx);
            if (item.tipo === "cascade") return renderCascadeCard(item, idx);
            if (item.tipo === "staged") return renderStagedCard(item, idx);
            return renderMcqCard(item, idx);
        }).join("");

        renderizarFormulas(questionsContainer);
        construirBarraProgreso(clon.items.length);

        examView.classList.remove("hidden");
        examView.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        examView.scrollTo(0, 0);

        if (!history.state || !history.state.inExam) {
            history.pushState({ inExam: true, tab: pestanaActiva }, "", "#evaluacion");
        }
    }

    function cerrarExamenVisualmente() {
        finalizarArrastre();
        examView.classList.add("hidden");
        examView.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    // --- 8. INTERACCIONES DENTRO DE LAS TARJETAS ---
    questionsContainer.addEventListener("click", (e) => {
        // A. Botones de vectores (↑ / ↔ / ↓)
        const vecBtn = e.target.closest(".vec-btn");
        if (vecBtn && !vecBtn.disabled) {
            const row = vecBtn.closest(".vector-row");
            row.querySelectorAll(".vec-btn").forEach((b) => b.classList.remove("selected"));
            vecBtn.classList.add("selected");
            row.dataset.selected = vecBtn.dataset.val;

            const card = vecBtn.closest(".question-card");
            const allAnswered = Array.from(card.querySelectorAll(".vector-row")).every((r) => r.dataset.selected);
            if (allAnswered) marcarPillRespondida(parseInt(card.dataset.qindex, 10));
            return;
        }

        // B. Revelar alternativas (Bloqueo inicial Active Recall)
        const revealBtn = e.target.closest(".reveal-btn");
        if (revealBtn) {
            const card = revealBtn.closest(".question-card");
            card.querySelector(".mcq-hidden-area").classList.remove("hidden");
            revealBtn.classList.add("hidden");
            return;
        }

        // C. Comprobar etapa individual en Caso Evolutivo
        const stageBtn = e.target.closest(".stage-check-btn");
        if (stageBtn) {
            const qIdx = parseInt(stageBtn.dataset.qindex, 10);
            const sIdx = parseInt(stageBtn.dataset.stage, 10);
            validarEtapaCaso(qIdx, sIdx);
        }
    });

    questionsContainer.addEventListener("change", (e) => {
        if (e.target.matches('input[type="radio"]')) {
            const card = e.target.closest(".question-card");
            if (card) marcarPillRespondida(parseInt(card.dataset.qindex, 10));
        }
    });

    function validarEtapaCaso(qIdx, sIdx) {
        const card = questionsContainer.querySelector(`.question-card[data-qindex="${qIdx}"]`);
        const stageEl = card.querySelector(`.stage-block[data-stage="${sIdx}"]`);
        if (!stageEl || stageEl.dataset.checked === "true") return false;

        const etapaData = evalRenderizadaActual.items[qIdx].etapas[sIdx];
        const checkedInput = stageEl.querySelector(`input[name="staged_${qIdx}_${sIdx}"]:checked`);
        const selIdx = checkedInput ? parseInt(checkedInput.value, 10) : -1;
        const ok = selIdx === etapaData.respuesta;

        stageEl.dataset.checked = "true";
        stageEl.dataset.correct = ok ? "true" : "false";
        stageEl.querySelectorAll("input").forEach((inp) => { inp.disabled = true; });
        const btn = stageEl.querySelector(".stage-check-btn");
        if (btn) btn.remove();

        stageEl.querySelectorAll(".option-label").forEach((lbl) => {
            const val = parseInt(lbl.querySelector("input").value, 10);
            if (val === etapaData.respuesta) lbl.classList.add("is-correct");
            else if (val === selIdx && !ok) lbl.classList.add("is-wrong");
        });

        stageEl.insertAdjacentHTML("beforeend", renderFeedback3Capas(etapaData.explicacion, ok ? "correct" : "incorrect", ok ? "Correcto" : "Incorrecto"));
        renderizarFormulas(stageEl);

        const nextStage = card.querySelector(`.stage-block[data-stage="${sIdx + 1}"]`);
        if (nextStage) {
            nextStage.classList.remove("stage-locked");
        }
        return ok;
    }

    // --- 9. EVENTOS DE TARJETAS DEL MENÚ PRINCIPAL ---
    const NOMBRES_SISTEMAS = {
        bases: "Bases e Inflamación",
        digestivo: "Sistema Digestivo",
        cancer: "Biología del Cáncer",
        cardio: "Cardiovascular",
        renal: "Renal y Salino",
        respiratorio: "Sistema Respiratorio",
        endocrino: "Sistema Endocrino",
        nervioso: "Sistema Nervioso",
        multisistemicos: "Casos Multisistémicos"
    };

    document.querySelectorAll(".contenedor-botones button:not(.cuadrado-examen-especial)").forEach((btn) => {
        btn.addEventListener("click", () => {
            const { modo, sistema, tema, indice } = btn.dataset;
            const nombreSis = NOMBRES_SISTEMAS[sistema] || sistema;

            if (modo === "vectores") {
                const lista = window.bancoVectores?.[sistema]?.[tema];
                if (Array.isArray(lista) && lista.length > 0) {
                    const items = lista.map((x) => ({ ...x, tipo: "vector", sistemaNombre: nombreSis }));
                    abrirEvaluacion({ items }, `${nombreSis} · ${btn.textContent}`);
                } else {
                    alert(`Todavía no hay vectores cargados en ${nombreSis} (${btn.textContent}).`);
                }
            } else if (modo === "cascadas") {
                const lista = window.bancoCascadas?.[sistema]?.[tema];
                if (Array.isArray(lista) && lista.length > 0) {
                    const items = lista.map((x) => ({ ...x, tipo: "cascade", sistemaNombre: nombreSis }));
                    abrirEvaluacion({ items }, `${nombreSis} · ${btn.textContent}`);
                } else {
                    alert(`Todavía no hay cascadas cargadas en ${nombreSis} (${btn.textContent}).`);
                }
            } else if (modo === "casos") {
                const caso = window.bancoCasos?.[sistema]?.[parseInt(indice, 10)];
                if (caso) {
                    const item = { ...caso, tipo: "staged", sistemaNombre: nombreSis };
                    abrirEvaluacion({ items: [item], mezclarItems: false }, `${nombreSis} · ${btn.textContent}`);
                } else {
                    alert(`Todavía no hay casos cargados en ${nombreSis} (${btn.textContent}).`);
                }
            }
        });
    });

    // --- 10. GENERADOR ESTRATIFICADO DE EXÁMENES GLOBALES ---
    function generarExamenEstratificado(clavesSistemas, porSistema, titulo) {
        let seleccion = [];
        clavesSistemas.forEach((clave) => {
            const lista = window.bancoExamen?.[clave];
            if (Array.isArray(lista) && lista.length > 0) {
                const nombreSis = NOMBRES_SISTEMAS[clave] || clave;
                mezclarArray(lista).slice(0, porSistema).forEach((p) => {
                    seleccion.push({ ...p, tipo: "mcq", sistemaNombre: nombreSis });
                });
            }
        });
        return { items: mezclarArray(seleccion), titulo };
    }

    document.querySelectorAll(".cuadrado-examen-especial").forEach((btn) => {
        btn.addEventListener("click", () => {
            const tipo = btn.dataset.especial;
            let paquete = null;

            if (tipo === "final") {
                paquete = generarExamenEstratificado(
                    ["bases", "digestivo", "cancer", "cardio", "renal", "respiratorio", "endocrino", "nervioso", "multisistemicos"],
                    4, "Examen Final Integrado (AE1–AE8)"
                );
            } else if (tipo === "rapido") {
                const base8 = generarExamenEstratificado(
                    ["bases", "digestivo", "cancer", "cardio", "renal", "respiratorio", "endocrino", "nervioso"],
                    1, ""
                ).items;
                const cruces2 = generarExamenEstratificado(["multisistemicos"], 2, "").items;
                paquete = {
                    items: mezclarArray(base8.concat(cruces2)),
                    titulo: "Examen Rápido (10 preguntas)"
                };
            } else if (tipo === "multisistemico") {
                paquete = generarExamenEstratificado(["multisistemicos"], 10, "Casos Multisistémicos");
            } else if (tipo === "bloque1") {
                paquete = generarExamenEstratificado(["bases", "digestivo", "cancer"], 8, "Simulacro Solemne I");
            } else if (tipo === "bloque2") {
                paquete = generarExamenEstratificado(["cardio", "renal"], 12, "Simulacro Solemne II");
            } else if (tipo === "bloque3") {
                paquete = generarExamenEstratificado(["respiratorio", "endocrino", "nervioso"], 8, "Simulacro Solemne III");
            }

            if (paquete && paquete.items.length > 0) {
                abrirEvaluacion({ items: paquete.items }, paquete.titulo);
            } else {
                alert("Aún no hay preguntas de examen cargadas en estos sistemas.");
            }
        });
    });

    // --- 11. CORRECCIÓN GLOBAL (SOLO CORRECTAS / INCORRECTAS) ---
    submitExamBtn.addEventListener("click", () => {
        if (!evalRenderizadaActual) return;
        finalizarArrastre();

        let puntajeObtenido = 0;
        let puntajeTotal = 0;
        const statsSistema = {};

        const cards = questionsContainer.querySelectorAll(".question-card");
        const pills = quizProgressNav ? quizProgressNav.querySelectorAll(".quiz-pill") : [];
        const simbolo = { up: "↑", same: "↔", down: "↓" };

        cards.forEach((card, idx) => {
            const data = evalRenderizadaActual.items[idx];
            const tipo = data.tipo;
            const sisNombre = data.sistemaNombre || "General";
            if (!statsSistema[sisNombre]) statsSistema[sisNombre] = { ok: 0, total: 0 };

            if (tipo === "vector") {
                const rows = card.querySelectorAll(".vector-row");
                let aciertos = 0;
                rows.forEach((row, rIdx) => {
                    const esperado = data.parametros[rIdx].esperado;
                    const elegido = row.dataset.selected;
                    row.querySelectorAll(".vec-btn").forEach((b) => {
                        b.disabled = true;
                        if (b.dataset.val === esperado) b.classList.add("expected-hint");
                    });
                    if (elegido === esperado) {
                        aciertos++;
                        row.classList.add("is-correct");
                    } else {
                        row.classList.add("is-wrong");
                    }
                });
                puntajeObtenido += aciertos;
                puntajeTotal += rows.length;
                statsSistema[sisNombre].ok += aciertos;
                statsSistema[sisNombre].total += rows.length;

                const perfecto = aciertos === rows.length;
                if (pills[idx]) {
                    pills[idx].classList.remove("answered");
                    pills[idx].classList.add(perfecto ? "is-correct" : "is-wrong");
                }
                const detalle = data.parametros.map((p) => `${p.nombre}: <strong>${simbolo[p.esperado]}</strong>`).join(" · ");
                card.insertAdjacentHTML("beforeend", renderFeedback3Capas(
                    data.explicacion || detalle,
                    perfecto ? "correct" : "incorrect",
                    `Aciertos en matriz: ${aciertos} / ${rows.length}`
                ));
            }

            else if (tipo === "cascade") {
                const list = card.querySelector(".cascade-list");
                if (list) list.dataset.locked = "true";

                const els = card.querySelectorAll(".cascade-item");
                let aciertos = 0;
                els.forEach((el, pos) => {
                    const idReal = parseInt(el.dataset.stepid, 10);
                    if (idReal === pos) {
                        aciertos++;
                        el.classList.add("is-correct");
                    } else {
                        el.classList.add("is-wrong");
                        el.querySelector(".cascade-text").insertAdjacentHTML("beforeend", ` <strong>(Posición real: #${idReal + 1})</strong>`);
                    }
                });
                puntajeObtenido += aciertos;
                puntajeTotal += els.length;
                statsSistema[sisNombre].ok += aciertos;
                statsSistema[sisNombre].total += els.length;

                const perfecto = aciertos === els.length;
                if (pills[idx]) {
                    pills[idx].classList.remove("answered");
                    pills[idx].classList.add(perfecto ? "is-correct" : "is-wrong");
                }
                card.insertAdjacentHTML("beforeend", renderFeedback3Capas(
                    data.explicacion,
                    perfecto ? "correct" : "incorrect",
                    `Eslabones en posición exacta: ${aciertos} / ${els.length}`
                ));
            }

            else if (tipo === "staged") {
                let aciertosCaso = 0;
                data.etapas.forEach((_, sIdx) => {
                    const stageEl = card.querySelector(`.stage-block[data-stage="${sIdx}"]`);
                    stageEl.classList.remove("stage-locked");
                    if (stageEl.dataset.checked !== "true") {
                        validarEtapaCaso(idx, sIdx);
                    }
                    if (stageEl.dataset.correct === "true") aciertosCaso++;
                });
                puntajeObtenido += aciertosCaso;
                puntajeTotal += data.etapas.length;
                statsSistema[sisNombre].ok += aciertosCaso;
                statsSistema[sisNombre].total += data.etapas.length;

                if (pills[idx]) {
                    pills[idx].classList.remove("answered");
                    pills[idx].classList.add(aciertosCaso === data.etapas.length ? "is-correct" : "is-wrong");
                }
            }

            else if (tipo === "mcq") {
                card.querySelector(".mcq-hidden-area").classList.remove("hidden");
                const rev = card.querySelector(".reveal-btn");
                if (rev) rev.classList.add("hidden");

                const checked = card.querySelector(`input[name="mcq_${idx}"]:checked`);
                const selIdx = checked ? parseInt(checked.value, 10) : -1;
                const ok = selIdx === data.respuesta;

                card.querySelectorAll("input").forEach((el) => { el.disabled = true; });
                card.querySelectorAll(".option-label").forEach((lbl) => {
                    const val = parseInt(lbl.querySelector("input").value, 10);
                    if (val === data.respuesta) lbl.classList.add("is-correct");
                    else if (val === selIdx && !ok) lbl.classList.add("is-wrong");
                });

                if (pills[idx]) {
                    pills[idx].classList.remove("answered");
                    pills[idx].classList.add(ok ? "is-correct" : "is-wrong");
                }

                puntajeTotal += 1;
                statsSistema[sisNombre].total += 1;
                if (ok) {
                    puntajeObtenido += 1;
                    statsSistema[sisNombre].ok += 1;
                }

                card.insertAdjacentHTML("beforeend", renderFeedback3Capas(
                    data.explicacion,
                    ok ? "correct" : "incorrect",
                    ok ? "Correcto" : "Incorrecto"
                ));
            }
        });

        renderizarFormulas(questionsContainer);

        // Escala chilena 1.0 a 7.0 con 60% de exigencia
        let nota = 1.0;
        if (puntajeTotal > 0) {
            const pct = puntajeObtenido / puntajeTotal;
            nota = pct >= 0.6 ? 4.0 + 3.0 * ((pct - 0.6) / 0.4) : 1.0 + 3.0 * (pct / 0.6);
        }
        const notaFinal = nota.toFixed(1);
        const totalIncorrectas = puntajeTotal - puntajeObtenido;

        const filasSistema = Object.entries(statsSistema).map(([nombre, st]) => {
            const pct = st.total > 0 ? Math.round((st.ok / st.total) * 100) : 0;
            return `
                <div class="breakdown-row">
                    <div><strong>${nombre}:</strong> ${pct}% (${st.ok}/${st.total})</div>
                    <div class="breakdown-bar-bg"><div class="breakdown-bar-fill" style="width:${pct}%"></div></div>
                </div>
            `;
        }).join("");

        submitExamBtn.style.display = "none";
        examResultsDiv.classList.remove("hidden");
        examResultsDiv.innerHTML = `
            <h3>Resumen de la Evaluación</h3>
            <p>Puntaje logrado: <strong>${puntajeObtenido} / ${puntajeTotal}</strong></p>
            <h2 style="color: ${parseFloat(notaFinal) >= 4.0 ? "#198754" : "#dc3545"};">Nota: ${notaFinal}</h2>
            <div class="summary-grid">
                <div class="summary-pill ok">Correctas: ${puntajeObtenido}</div>
                <div class="summary-pill err">Incorrectas: ${totalIncorrectas}</div>
            </div>
            <div class="breakdown-list">${filasSistema}</div>
            <div class="result-buttons">
                <button type="button" id="retry-btn" class="action-btn">Reintentar</button>
                <button type="button" id="menu-btn" class="action-btn">Volver al menú</button>
            </div>
        `;

        document.getElementById("retry-btn").addEventListener("click", () => abrirEvaluacion(evalOriginalActual, tituloActual));
        document.getElementById("menu-btn").addEventListener("click", () => history.back());
        examResultsDiv.scrollIntoView({ behavior: "smooth", block: "end" });
    });

    // --- 12. NAVEGACIÓN ATRÁS ---
    backBtn.addEventListener("click", () => {
        if (history.state && history.state.inExam) history.back();
        else cerrarExamenVisualmente();
    });

    window.addEventListener("popstate", (e) => {
        if (!e.state || !e.state.inExam) {
            cerrarExamenVisualmente();
            if (e.state && typeof e.state.tab === "number") activarPestana(e.state.tab, false);
        }
    });
});