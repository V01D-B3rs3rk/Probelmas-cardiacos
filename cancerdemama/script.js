/*
==================================================
TRÍPTICO INTERACTIVO: CÁNCER DE MAMA
Archivo JavaScript principal - Versión limpia
==================================================
*/

document.addEventListener('DOMContentLoaded', function() {
    TabManager.init();
    AccordionManager.init();
    TabManager.initActiveTabFeatures();
});

// ===== GESTOR DE PESTAÑAS =====
const TabManager = {
    tabButtons: null,
    tabContents: null,
    
    init() {
        this.tabButtons = document.querySelectorAll('.tab-btn');
        this.tabContents = document.querySelectorAll('.tab-content');
        if (this.tabButtons.length === 0) return;
        this.bindEvents();
        this.loadSavedTab();
    },
    
    bindEvents() {
        this.tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const tabId = button.getAttribute('data-tab');
                this.switchTab(tabId, button);
            });
        });
    },
    
    switchTab(tabId, button) {
        this.tabButtons.forEach(btn => {
            btn.classList.remove('active', 'text-pink-600', 'border-pink-600');
            btn.classList.add('text-gray-600', 'border-transparent');
        });
        
        this.tabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        button.classList.add('active', 'text-pink-600', 'border-pink-600');
        button.classList.remove('text-gray-600');
        document.getElementById(tabId).classList.add('active');
        
        localStorage.setItem('activeTab', tabId);
        this.initTabFeatures(tabId);
    },
    
    loadSavedTab() {
        const savedTab = localStorage.getItem('activeTab');
        if (savedTab) {
            const savedButton = document.querySelector(`.tab-btn[data-tab="${savedTab}"]`);
            if (savedButton) {
                savedButton.click();
                return;
            }
        }
        
        if (document.getElementById('info')?.classList.contains('active')) {
            this.tabButtons[0]?.classList.add('active', 'text-pink-600', 'border-pink-600');
            this.tabButtons[0]?.classList.remove('text-gray-600');
        }
    },
    
    initTabFeatures(tabId) {
        switch(tabId) {
            case 'statistics':
                if (typeof Chart !== 'undefined') {
                    setTimeout(() => initCharts(), 100);
                }
                break;
            case 'quiz':
                setTimeout(() => initQuiz(), 100);
                break;
            case 'pdf':
                setTimeout(() => initPDFViewer(), 100);
                break;
        }
    },
    
    initActiveTabFeatures() {
        if (document.getElementById('statistics')?.classList.contains('active') && typeof Chart !== 'undefined') {
            setTimeout(() => initCharts(), 100);
        }
        if (document.getElementById('quiz')?.classList.contains('active')) {
            setTimeout(() => initQuiz(), 100);
        }
        if (document.getElementById('pdf')?.classList.contains('active')) {
            setTimeout(() => initPDFViewer(), 100);
        }
    }
};

// ===== GESTOR DE ACORDEONES =====
const AccordionManager = {
    init() {
        const accordionHeaders = document.querySelectorAll('.accordion-header');
        
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const content = header.nextElementSibling;
                const icon = header.querySelector('i');
                
                if (content) {
                    content.classList.toggle('active');
                    if (icon) {
                        icon.style.transform = content.classList.contains('active') 
                            ? 'rotate(180deg)' 
                            : 'rotate(0deg)';
                    }
                }
            });
        });
    }
};

// ===== FUNCIONES PRINCIPALES =====

function initCharts() {
    if (window.chartsInitialized) return;
    
    // Gráfica de incidencia
    const incidenceCtx = document.getElementById('incidenceChart')?.getContext('2d');
    if (incidenceCtx) {
        new Chart(incidenceCtx, {
            type: 'pie',
            data: {
                labels: ['Cáncer de mama', 'Otros tipos de cáncer en mujeres'],
                datasets: [{
                    data: [25, 75],
                    backgroundColor: ['#e84393', '#b2bec3'],
                    borderColor: ['#fff', '#fff'],
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' },
                    title: { display: true, text: 'Incidencia del cáncer de mama en mujeres' }
                }
            }
        });
    }
    
    // Gráfica de supervivencia
    const survivalCtx = document.getElementById('survivalChart')?.getContext('2d');
    if (survivalCtx) {
        new Chart(survivalCtx, {
            type: 'bar',
            data: {
                labels: ['Etapa 0-I', 'Etapa II', 'Etapa III', 'Etapa IV'],
                datasets: [{
                    label: 'Tasa de supervivencia a 5 años (%)',
                    data: [99, 85, 66, 27],
                    backgroundColor: '#fd79a8',
                    borderColor: '#e84393',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true, max: 100 } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
    
    // Gráfica de distribución por edad
    const ageCtx = document.getElementById('ageDistributionChart')?.getContext('2d');
    if (ageCtx) {
        new Chart(ageCtx, {
            type: 'line',
            data: {
                labels: ['<30', '30-39', '40-49', '50-59', '60-69', '70+'],
                datasets: [{
                    label: 'Incidencia por edad (%)',
                    data: [2, 9, 22, 25, 24, 18],
                    fill: true,
                    backgroundColor: 'rgba(253, 121, 168, 0.2)',
                    borderColor: '#e84393',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: { y: { beginAtZero: true } },
                plugins: { legend: { position: 'bottom' } }
            }
        });
    }
    
    window.chartsInitialized = true;
}

function initQuiz() {
    const quizQuestions = document.querySelectorAll('.quiz-question');
    const quizOptions = document.querySelectorAll('.quiz-option');
    const progressBar = document.getElementById('quiz-progress-bar');
    const progressText = document.getElementById('quiz-progress-text');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const resultsDiv = document.getElementById('quiz-results');
    const scoreElement = document.getElementById('score');
    const resultMessage = document.getElementById('result-message');
    const restartBtn = document.getElementById('restart-quiz');
    
    let currentQuestion = 1;
    let totalQuestions = 10; // Fijo a 10 preguntas principales
    let score = 0;
    let answered = [];
    
    loadQuizState();
    updateQuizUI();
    
    // Event listeners para opciones
    quizOptions.forEach(option => {
        option.addEventListener('click', () => {
            const questionDiv = option.closest('.quiz-question');
            const questionNumber = parseInt(questionDiv.getAttribute('data-question'));
            
            if (answered.includes(questionNumber)) return;
            
            const isCorrect = option.getAttribute('data-correct') === 'true';
            const allOptions = questionDiv.querySelectorAll('.quiz-option');
            
            allOptions.forEach(opt => {
                opt.classList.remove('correct', 'incorrect');
                opt.querySelector('input[type="radio"]').checked = false;
            });
            
            option.querySelector('input[type="radio"]').checked = true;
            
            if (isCorrect) {
                option.classList.add('correct');
                questionDiv.querySelector('.feedback-correct').classList.remove('hidden');
                questionDiv.querySelector('.feedback-incorrect').classList.add('hidden');
                if (!answered.includes(questionNumber)) score++;
            } else {
                option.classList.add('incorrect');
                questionDiv.querySelector('.feedback-incorrect').classList.remove('hidden');
                questionDiv.querySelector('.feedback-correct').classList.add('hidden');
                
                allOptions.forEach(opt => {
                    if (opt.getAttribute('data-correct') === 'true') {
                        opt.classList.add('correct');
                    }
                });
            }
            
            if (!answered.includes(questionNumber)) {
                answered.push(questionNumber);
            }
            
            nextBtn.disabled = false;
            saveQuizState();
        });
    });
    
    // Botones de navegación
    nextBtn.addEventListener('click', () => {
        if (currentQuestion < totalQuestions) {
            currentQuestion++;
            updateQuizUI();
        } else {
            showResults();
        }
        saveQuizState();
    });
    
    prevBtn.addEventListener('click', () => {
        if (currentQuestion > 1) {
            currentQuestion--;
            updateQuizUI();
        }
        saveQuizState();
    });
    
    restartBtn.addEventListener('click', () => {
        resetQuiz();
    });
    
    function updateQuizUI() {
        const progress = (currentQuestion / totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;
        progressText.textContent = `Pregunta ${currentQuestion} de ${totalQuestions}`;
        
        prevBtn.classList.toggle('hidden', currentQuestion === 1);
        
        if (currentQuestion === totalQuestions) {
            nextBtn.innerHTML = 'Ver resultados<i class="fas fa-check-circle ml-2"></i>';
        } else {
            nextBtn.innerHTML = 'Siguiente<i class="fas fa-arrow-right ml-2"></i>';
        }
        
        nextBtn.disabled = !answered.includes(currentQuestion);
        
        quizQuestions.forEach(question => {
            const questionNumber = parseInt(question.getAttribute('data-question'));
            if (questionNumber === currentQuestion) {
                question.classList.remove('hidden');
                question.classList.add('active');
            } else {
                question.classList.add('hidden');
                question.classList.remove('active');
            }
        });
    }
    
    function showResults() {
        quizQuestions.forEach(question => question.classList.add('hidden'));
        document.getElementById('quiz-navigation').classList.add('hidden');
        document.getElementById('quiz-progress-text').classList.add('hidden');
        document.querySelector('#quiz-container .mb-4').classList.add('hidden');
        
        resultsDiv.classList.remove('hidden');
        scoreElement.textContent = score;
        
        if (score === totalQuestions) {
            resultMessage.innerHTML = '¡Excelente! Tienes un conocimiento sobresaliente sobre el cáncer de mama.';
        } else if (score >= Math.ceil(totalQuestions * 0.8)) {
            resultMessage.innerHTML = '¡Muy bien! Tienes un buen conocimiento sobre el cáncer de mama.';
        } else if (score >= Math.ceil(totalQuestions * 0.6)) {
            resultMessage.innerHTML = 'Bien hecho. Tienes conocimientos básicos sobre el cáncer de mama.';
        } else {
            resultMessage.innerHTML = 'Gracias por completar el cuestionario. Te recomendamos revisar la información.';
        }
    }
    
    function resetQuiz() {
        currentQuestion = 1;
        score = 0;
        answered = [];
        
        quizOptions.forEach(option => {
            option.classList.remove('correct', 'incorrect');
            option.querySelector('input[type="radio"]').checked = false;
        });
        
        document.querySelectorAll('.feedback-correct, .feedback-incorrect').forEach(feedback => {
            feedback.classList.add('hidden');
        });
        
        resultsDiv.classList.add('hidden');
        document.getElementById('quiz-navigation').classList.remove('hidden');
        document.getElementById('quiz-progress-text').classList.remove('hidden');
        document.querySelector('#quiz-container .mb-4').classList.remove('hidden');
        
        nextBtn.disabled = true;
        updateQuizUI();
        localStorage.removeItem('quizState');
    }
    
    function saveQuizState() {
        const state = { currentQuestion, score, answered };
        localStorage.setItem('quizState', JSON.stringify(state));
    }
    
    function loadQuizState() {
        const savedState = localStorage.getItem('quizState');
        if (savedState) {
            const state = JSON.parse(savedState);
            currentQuestion = state.currentQuestion;
            score = state.score;
            answered = state.answered;
            
            answered.forEach(questionNumber => {
                const questionDiv = document.querySelector(`.quiz-question[data-question="${questionNumber}"]`);
                const options = questionDiv.querySelectorAll('.quiz-option');
                
                options.forEach(option => {
                    if (option.getAttribute('data-correct') === 'true') {
                        option.classList.add('correct');
                        questionDiv.querySelector('.feedback-correct').classList.remove('hidden');
                    }
                });
            });
        }
    }
}

function initPDFViewer() {
    if (window.pdfViewerInitialized) return;

    const pdfLoading = document.getElementById('pdf-loading');
    const pdfCanvas = document.getElementById('pdf-canvas');
    const pageNumSpan = document.getElementById('pdf-page-num');
    const pageCountSpan = document.getElementById('pdf-page-count');
    const pdfSelect = document.getElementById('pdf-select');
    const downloadLink = document.getElementById('pdf-download');

    // URL para iframe de Google Drive
    const pdfViewUrl = 'https://drive.google.com/file/d/1TJDEPML8xZPiLTkhXn3YrxJ_-zx4xn40/preview';
    
    // Crear iframe para mostrar PDF
    createPDFIframe(pdfViewUrl);

    function createPDFIframe(url) {
        pdfLoading.classList.remove('hidden');
        
        // Ocultar canvas y crear iframe
        pdfCanvas.style.display = 'none';
        
        // Verificar si ya existe iframe
        let existingIframe = document.getElementById('pdf-iframe');
        if (existingIframe) {
            existingIframe.remove();
        }
        
        const iframe = document.createElement('iframe');
        iframe.id = 'pdf-iframe';
        iframe.src = url;
        iframe.style.width = '100%';
        iframe.style.height = '600px';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '8px';
        iframe.style.backgroundColor = '#f5f5f5';
        
        // Manejar carga del iframe
        iframe.onload = function() {
            pdfLoading.classList.add('hidden');
            pageNumSpan.textContent = '1';
            pageCountSpan.textContent = '1';
        };
        
        iframe.onerror = function() {
            pdfLoading.classList.add('hidden');
            showPDFError();
        };
        
        // Insertar iframe después del canvas
        pdfCanvas.parentNode.insertBefore(iframe, pdfCanvas.nextSibling);
        
        // Timeout para manejar casos donde onload no se dispara
        setTimeout(() => {
            pdfLoading.classList.add('hidden');
        }, 3000);
    }

    function showPDFError() {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'text-center p-8 text-gray-600';
        errorDiv.innerHTML = `
            <div class="mb-6">
                <i class="fas fa-file-pdf text-6xl mb-4 text-pink-400"></i>
                <h3 class="text-xl font-semibold mb-2 text-gray-800">Calendario de Autoexamen</h3>
                <p class="mb-4">El PDF no se puede mostrar directamente en esta página debido a restricciones del navegador.</p>
            </div>
            <div class="space-y-3">
                <a href="${downloadLink.href}" target="_blank" class="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg inline-flex items-center font-medium">
                    <i class="fas fa-external-link-alt mr-2"></i>Ver PDF en nueva ventana
                </a>
                <br>
                <a href="${downloadLink.href}" download class="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg inline-flex items-center font-medium">
                    <i class="fas fa-download mr-2"></i>Descargar PDF
                </a>
            </div>
        `;
        
        // Limpiar área de PDF y mostrar error
        const pdfViewer = document.getElementById('pdf-viewer');
        pdfViewer.innerHTML = '';
        pdfViewer.appendChild(errorDiv);
    }

    pdfSelect.addEventListener('change', () => {
        createPDFIframe(pdfViewUrl);
    });

    window.pdfViewerInitialized = true;
}
