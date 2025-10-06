// Datos de problemas cardíacos
const problemsData = {
    infarto: {
        title: "Infarto de Miocardio",
        icon: "fas fa-heart-broken",
        description: "El infarto de miocardio ocurre cuando se bloquea el flujo de sangre que llega a una parte del músculo cardíaco.",
        causes: [
            "Acumulación de placa en las arterias coronarias",
            "Coágulos sanguíneos",
            "Espasmo de las arterias coronarias",
            "Disección de la arteria coronaria"
        ],
        symptoms: [
            "Dolor intenso en el pecho",
            "Dolor que se extiende al brazo, cuello, mandíbula o espalda",
            "Dificultad para respirar",
            "Sudoración excesiva",
            "Náuseas y vómitos",
            "Mareos o desmayos"
        ],
        treatment: [
            "Llamar al 131 inmediatamente",
            "Medicamentos anticoagulantes",
            "Angioplastia coronaria",
            "Cirugía de bypass coronario",
            "Medicamentos para el corazón"
        ],
        prevention: [
            "Mantener una dieta saludable",
            "Ejercicio regular",
            "No fumar",
            "Controlar la presión arterial",
            "Mantener el colesterol bajo"
        ]
    },
    arritmia: {
        title: "Arritmias Cardíacas",
        icon: "fas fa-wave-square",
        description: "Las arritmias son alteraciones en el ritmo normal del corazón, que puede latir muy rápido, muy lento o de manera irregular.",
        causes: [
            "Enfermedad coronaria",
            "Desequilibrios electrolíticos",
            "Cambios en el músculo cardíaco",
            "Lesión por ataque cardíaco",
            "Proceso de curación después de cirugía cardíaca"
        ],
        symptoms: [
            "Palpitaciones",
            "Latidos cardíacos rápidos o lentos",
            "Dolor en el pecho",
            "Dificultad para respirar",
            "Mareos",
            "Sudoración",
            "Desmayos"
        ],
        treatment: [
            "Medicamentos antiarrítmicos",
            "Cardioversión eléctrica",
            "Ablación por catéter",
            "Marcapasos",
            "Desfibrilador implantable"
        ],
        prevention: [
            "Evitar estimulantes excesivos",
            "Manejar el estrés",
            "Mantener electrolitos equilibrados",
            "Ejercicio moderado regular",
            "Evitar el tabaco y alcohol excesivo"
        ]
    },
    hipertension: {
        title: "Hipertensión Arterial",
        icon: "fas fa-tachometer-alt",
        description: "La hipertensión es una condición en la que la presión arterial está elevada de forma persistente.",
        causes: [
            "Factores genéticos",
            "Edad avanzada",
            "Sobrepeso u obesidad",
            "Falta de actividad física",
            "Dieta alta en sodio",
            "Consumo excesivo de alcohol",
            "Estrés crónico"
        ],
        symptoms: [
            "A menudo no presenta síntomas",
            "Dolores de cabeza",
            "Dificultad para respirar",
            "Sangrado nasal",
            "Mareos",
            "Dolor en el pecho",
            "Cambios en la visión"
        ],
        treatment: [
            "Cambios en el estilo de vida",
            "Medicamentos antihipertensivos",
            "Diuréticos",
            "Inhibidores de la ECA",
            "Bloqueadores de los canales de calcio",
            "Monitoreo regular de la presión"
        ],
        prevention: [
            "Dieta baja en sodio",
            "Ejercicio regular",
            "Mantener peso saludable",
            "Limitar el alcohol",
            "No fumar",
            "Manejar el estrés",
            "Dormir lo suficiente"
        ]
    },
    insuficiencia: {
        title: "Insuficiencia Cardíaca",
        icon: "fas fa-heart",
        description: "La insuficiencia cardíaca ocurre cuando el corazón no puede bombear sangre de manera eficiente para satisfacer las necesidades del cuerpo.",
        causes: [
            "Enfermedad coronaria",
            "Ataque cardíaco previo",
            "Hipertensión arterial",
            "Válvulas cardíacas defectuosas",
            "Miocardiopatía",
            "Defectos cardíacos congénitos"
        ],
        symptoms: [
            "Dificultad para respirar",
            "Fatiga y debilidad",
            "Hinchazón en piernas, tobillos y pies",
            "Latidos cardíacos rápidos o irregulares",
            "Tos persistente",
            "Aumento de peso repentino",
            "Falta de apetito"
        ],
        treatment: [
            "Medicamentos para el corazón",
            "Diuréticos",
            "Inhibidores de la ECA",
            "Betabloqueadores",
            "Dispositivos implantables",
            "Cirugía cardíaca",
            "Trasplante de corazón (casos severos)"
        ],
        prevention: [
            "Controlar la presión arterial",
            "Mantener niveles saludables de colesterol",
            "Ejercicio regular apropiado",
            "Dieta baja en sodio",
            "No fumar",
            "Limitar el alcohol",
            "Manejar el estrés"
        ]
    },
    coronaria: {
        title: "Enfermedad Coronaria",
        icon: "fas fa-project-diagram",
        description: "La enfermedad coronaria ocurre cuando las arterias que suministran sangre al corazón se estrechan o bloquean.",
        causes: [
            "Acumulación de placa (aterosclerosis)",
            "Colesterol alto",
            "Hipertensión",
            "Diabetes",
            "Tabaquismo",
            "Factores genéticos",
            "Edad"
        ],
        symptoms: [
            "Dolor o molestia en el pecho (angina)",
            "Dolor que se irradia al brazo, cuello o espalda",
            "Dificultad para respirar",
            "Fatiga",
            "Debilidad",
            "Náuseas",
            "Sudoración"
        ],
        treatment: [
            "Cambios en el estilo de vida",
            "Medicamentos para el colesterol",
            "Medicamentos anticoagulantes",
            "Angioplastia",
            "Stents coronarios",
            "Cirugía de bypass",
            "Rehabilitación cardíaca"
        ],
        prevention: [
            "Dieta saludable para el corazón",
            "Ejercicio regular",
            "No fumar",
            "Controlar el colesterol",
            "Manejar la diabetes",
            "Controlar la presión arterial",
            "Mantener peso saludable"
        ]
    },
    valvular: {
        title: "Enfermedad Valvular",
        icon: "fas fa-cog",
        description: "La enfermedad valvular ocurre cuando una o más válvulas del corazón no funcionan correctamente.",
        causes: [
            "Defectos congénitos",
            "Fiebre reumática",
            "Infecciones (endocarditis)",
            "Envejecimiento",
            "Ataque cardíaco",
            "Enfermedad coronaria",
            "Hipertensión"
        ],
        symptoms: [
            "Dificultad para respirar",
            "Debilidad o mareos",
            "Molestia en el pecho",
            "Palpitaciones",
            "Hinchazón en tobillos, pies o abdomen",
            "Fatiga",
            "Desmayos"
        ],
        treatment: [
            "Medicamentos",
            "Reparación valvular",
            "Reemplazo valvular",
            "Valvuloplastia con balón",
            "Procedimientos transcatéter",
            "Cirugía a corazón abierto"
        ],
        prevention: [
            "Prevenir fiebre reumática",
            "Tratar infecciones rápidamente",
            "Mantener buena higiene dental",
            "Ejercicio regular apropiado",
            "Dieta saludable",
            "No fumar",
            "Controlar otros factores de riesgo"
        ]
    }
};

// Variables globales
let currentProblem = null;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeProblemCards();
    initializeModal();
    initializeRiskCalculator();
    initializeScrollEffects();
});

// Navegación
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle menu móvil
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Cerrar menu al hacer click en un enlace
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Smooth scroll para enlaces internos
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
    });
}

// Tarjetas de problemas
function initializeProblemCards() {
    const problemCards = document.querySelectorAll('.problem-card');
    
    problemCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.learn-more-btn');
        const problemType = card.getAttribute('data-problem');
        
        learnMoreBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showProblemDetails(problemType);
        });
        
        // También permitir click en toda la tarjeta
        card.addEventListener('click', () => {
            showProblemDetails(problemType);
        });
    });
}

// Modal
function initializeModal() {
    const modal = document.getElementById('problemModal');
    const closeBtn = document.querySelector('.close');
    
    closeBtn.addEventListener('click', closeModal);
    
    // Cerrar modal al hacer click fuera
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Cerrar modal con tecla Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// Mostrar detalles del problema
function showProblemDetails(problemType) {
    const problem = problemsData[problemType];
    if (!problem) return;
    
    currentProblem = problemType;
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="problem-detail">
            <div class="problem-header">
                <i class="${problem.icon}"></i>
                <h2>${problem.title}</h2>
            </div>
            
            <div class="problem-description">
                <p>${problem.description}</p>
            </div>
            
            <div class="problem-sections">
                <div class="problem-section">
                    <h3><i class="fas fa-exclamation-circle"></i> Causas Principales</h3>
                    <ul>
                        ${problem.causes.map(cause => `<li>${cause}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="problem-section">
                    <h3><i class="fas fa-stethoscope"></i> Síntomas</h3>
                    <ul>
                        ${problem.symptoms.map(symptom => `<li>${symptom}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="problem-section">
                    <h3><i class="fas fa-pills"></i> Tratamiento</h3>
                    <ul>
                        ${problem.treatment.map(treatment => `<li>${treatment}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="problem-section">
                    <h3><i class="fas fa-shield-alt"></i> Prevención</h3>
                    <ul>
                        ${problem.prevention.map(prevention => `<li>${prevention}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="problem-footer">
                <p><strong>Importante:</strong> Esta información es solo educativa. Siempre consulta con un profesional de la salud para diagnóstico y tratamiento.</p>
            </div>
        </div>
    `;
    
    // Agregar estilos específicos para el modal
    const style = document.createElement('style');
    style.textContent = `
        .problem-detail {
            max-width: 100%;
        }
        
        .problem-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 1.5rem;
            padding-bottom: 1rem;
            border-bottom: 2px solid #e9ecef;
        }
        
        .problem-header i {
            font-size: 2.5rem;
            color: var(--primary-color);
        }
        
        .problem-header h2 {
            color: var(--text-color);
            margin: 0;
        }
        
        .problem-description {
            margin-bottom: 2rem;
            padding: 1rem;
            background: var(--light-bg);
            border-radius: var(--border-radius);
        }
        
        .problem-sections {
            display: grid;
            gap: 1.5rem;
        }
        
        .problem-section h3 {
            color: var(--text-color);
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .problem-section h3 i {
            color: var(--primary-color);
        }
        
        .problem-section ul {
            list-style: none;
            padding: 0;
        }
        
        .problem-section li {
            padding: 0.5rem 0;
            padding-left: 1.5rem;
            position: relative;
            border-bottom: 1px solid #f1f3f4;
        }
        
        .problem-section li:before {
            content: "•";
            color: var(--primary-color);
            font-weight: bold;
            position: absolute;
            left: 0;
        }
        
        .problem-footer {
            margin-top: 2rem;
            padding: 1rem;
            background: rgba(231, 76, 60, 0.1);
            border-left: 4px solid var(--primary-color);
            border-radius: var(--border-radius);
        }
        
        .problem-footer p {
            margin: 0;
            color: var(--text-color);
        }
    `;
    
    if (!document.querySelector('#modal-styles')) {
        style.id = 'modal-styles';
        document.head.appendChild(style);
    }
    
    document.getElementById('problemModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Cerrar modal
function closeModal() {
    document.getElementById('problemModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    currentProblem = null;
}

// Calculadora de riesgo
function initializeRiskCalculator() {
    const calculateBtn = document.getElementById('calculateRisk');
    const resultDiv = document.getElementById('riskResult');
    
    calculateBtn.addEventListener('click', calculateRisk);
}

function calculateRisk() {
    const age = parseInt(document.getElementById('age').value);
    const smoking = document.getElementById('smoking').value;
    const exercise = document.getElementById('exercise').value;
    const familyHistory = document.getElementById('family-history').value;
    const resultDiv = document.getElementById('riskResult');
    
    // Validar campos
    if (!age || age < 18 || age > 100) {
        alert('Por favor, ingresa una edad válida (18-100 años)');
        return;
    }
    
    // Calcular puntuación de riesgo
    let riskScore = 0;
    
    // Edad
    if (age >= 65) riskScore += 3;
    else if (age >= 55) riskScore += 2;
    else if (age >= 45) riskScore += 1;
    
    // Fumar
    if (smoking === 'yes') riskScore += 3;
    
    // Ejercicio
    if (exercise === 'no') riskScore += 2;
    
    // Antecedentes familiares
    if (familyHistory === 'yes') riskScore += 2;
    
    // Determinar nivel de riesgo
    let riskLevel, riskClass, riskMessage, recommendations;
    
    if (riskScore <= 2) {
        riskLevel = 'Bajo';
        riskClass = 'risk-low';
        riskMessage = 'Tu riesgo cardiovascular es bajo. ¡Sigue así!';
        recommendations = [
            'Mantén tu estilo de vida saludable',
            'Continúa con ejercicio regular',
            'Realiza chequeos médicos anuales',
            'Mantén una dieta equilibrada'
        ];
    } else if (riskScore <= 5) {
        riskLevel = 'Moderado';
        riskClass = 'risk-medium';
        riskMessage = 'Tu riesgo cardiovascular es moderado. Es importante tomar medidas preventivas.';
        recommendations = [
            'Consulta con tu médico regularmente',
            'Considera dejar de fumar si fumas',
            'Aumenta tu actividad física',
            'Mejora tu dieta',
            'Controla tu presión arterial y colesterol'
        ];
    } else {
        riskLevel = 'Alto';
        riskClass = 'risk-high';
        riskMessage = 'Tu riesgo cardiovascular es alto. Es importante que consultes con un médico.';
        recommendations = [
            'Programa una cita médica pronto',
            'Deja de fumar inmediatamente si fumas',
            'Inicia un programa de ejercicio supervisado',
            'Sigue una dieta estricta para el corazón',
            'Monitorea regularmente tu presión y colesterol',
            'Considera medicación preventiva'
        ];
    }
    
    // Mostrar resultado
    resultDiv.innerHTML = `
        <h3>Nivel de Riesgo: ${riskLevel}</h3>
        <p>${riskMessage}</p>
        <h4>Recomendaciones:</h4>
        <ul>
            ${recommendations.map(rec => `<li>${rec}</li>`).join('')}
        </ul>
        <p><small><strong>Nota:</strong> Esta es solo una evaluación básica. Consulta siempre con un profesional de la salud.</small></p>
    `;
    
    resultDiv.className = `risk-result ${riskClass}`;
    resultDiv.style.display = 'block';
    
    // Scroll suave al resultado
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Efectos de scroll
function initializeScrollEffects() {
    // Animación de aparición de elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animación
    const animatedElements = document.querySelectorAll('.problem-card, .prevention-card, .symptom-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Función para scroll suave a sección
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Función para mostrar/ocultar loading
function showLoading(element) {
    element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
    element.disabled = true;
}

function hideLoading(element, originalText) {
    element.innerHTML = originalText;
    element.disabled = false;
}

// Función de utilidad para formatear números
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// Agregar efectos de hover dinámicos
document.addEventListener('DOMContentLoaded', function() {
    // Efecto de pulso en el botón CTA
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        setInterval(() => {
            ctaButton.classList.add('pulse');
            setTimeout(() => {
                ctaButton.classList.remove('pulse');
            }, 2000);
        }, 5000);
    }
    
    // Contador animado para estadísticas
    animateCounters();
});

// Animación de contadores
function animateCounters() {
    const stats = document.querySelectorAll('.stat h3');
    
    stats.forEach(stat => {
        const target = stat.textContent;
        const isPercentage = target.includes('%');
        const isMillion = target.includes('M');
        
        let finalNumber;
        if (isPercentage) {
            finalNumber = parseInt(target);
        } else if (isMillion) {
            finalNumber = parseFloat(target) * 10; // Para animación más suave
        }
        
        if (finalNumber) {
            let current = 0;
            const increment = finalNumber / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= finalNumber) {
                    current = finalNumber;
                    clearInterval(timer);
                }
                
                if (isPercentage) {
                    stat.textContent = Math.floor(current) + '%';
                } else if (isMillion) {
                    stat.textContent = (current / 10).toFixed(1) + 'M';
                }
            }, 50);
        }
    });
}

// Manejo de errores global
window.addEventListener('error', function(e) {
    console.error('Error en la aplicación:', e.error);
});

// Función para compartir en redes sociales (opcional)
function shareOnSocial(platform) {
    const url = window.location.href;
    const text = 'Información importante sobre salud cardíaca';
    
    let shareUrl;
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`;
            break;
    }
    
    if (shareUrl) {
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }
}
