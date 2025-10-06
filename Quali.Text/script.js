// Text Analyzer - Text Analysis Application
class TextAnalyzer {
    constructor() {
        this.uploadedFiles = [];
        this.analysisResults = null;
        this.currentData = [];
        this.charts = {};
        this.aiEnabled = JSON.parse(localStorage.getItem('ai_enabled') || 'false');
        this.hfModel = 'pysentimiento/robertuito-sentiment-analysis';
        this.init();
    }

    // New: Generic file processor using FileReader
    processFile(file) {
        if (!file) return;
        const extension = '.' + file.name.split('.').pop().toLowerCase();

        // Excel handled via ArrayBuffer
        if (extension === '.xlsx' || extension === '.xls') {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                    const rows = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
                    if (rows.length > 0) {
                        this.populateColumnSelect(rows[0]);
                        // Para Excel, requerimos que el usuario seleccione una columna
                        const analyzeBtn = document.getElementById('analyze-btn');
                        if (analyzeBtn) analyzeBtn.disabled = true;
                    }
                    // Estado del botón analizar según tipos de archivos
                    const analyzeBtn = document.getElementById('analyze-btn');
                    if (analyzeBtn) {
                        const hasStructured = this.uploadedFiles.some(f => /\.(csv|xlsx|xls)$/i.test(f.name));
                        const hasTxt = this.uploadedFiles.some(f => /\.txt$/i.test(f.name));
                        // Si hay estructurados, esperar selección de columna (queda deshabilitado)
                        // Si solo hay TXT, habilitar
                        analyzeBtn.disabled = hasStructured ? true : (hasTxt ? false : true);
                    }
                } catch (error) {
                    console.error('Error processing Excel file:', error);
                    this.showNotification(`Error al procesar ${file.name}: ${error.message}`, 'error');
                }
            };
            reader.onerror = () => this.showNotification('Error leyendo el archivo Excel', 'error');
            reader.readAsArrayBuffer(file);
            return;
        }

        // Text-like files (txt, csv, etc.) via readAsText
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target.result;
            this.onFileTextRead(text, file);
        };
        reader.onerror = () => this.showNotification('Error leyendo el archivo', 'error');
        reader.readAsText(file, 'UTF-8');
    }

    // New: Handle text content after FileReader finished
    onFileTextRead(text, file) {
        const extension = '.' + file.name.split('.').pop().toLowerCase();
        try {
            if (extension === '.txt') {
                document.getElementById('column-selection').classList.add('hidden');
                document.getElementById('analyze-btn').disabled = false;
            } else if (extension === '.csv') {
                const lines = text.split(/\r?\n/);
                if (lines.length > 0) {
                    const headers = this.parseCSVLine(lines[0]);
                    this.populateColumnSelect(headers);
                }
            } else {
                // Treat unknown as plain text
                document.getElementById('column-selection').classList.add('hidden');
                document.getElementById('analyze-btn').disabled = false;
            }
        } catch (error) {
            console.error('Error processing text file:', error);
            this.showNotification(`Error al procesar ${file.name}: ${error.message}`, 'error');
            document.getElementById('column-selection').classList.add('hidden');
            document.getElementById('analyze-btn').disabled = true;
        }
    }

    setupExportButtons() {
        const excelBtn = document.getElementById('export-excel-btn');
        const zipBtn = document.getElementById('export-zip-btn');
        const newAnalysisBtn = document.getElementById('new-analysis-btn');
        if (excelBtn) {
            excelBtn.addEventListener('click', () => this.exportToExcel());
        }
        if (zipBtn) {
            zipBtn.addEventListener('click', () => this.exportToZip());
        }
        if (newAnalysisBtn) {
            newAnalysisBtn.addEventListener('click', () => this.startNewAnalysis());
        }
    }

    init() {
        this.setupEventListeners();
        this.setupDragAndDrop();
        this.setupExportButtons();
    }

    setupEventListeners() {
        const fileInput = document.getElementById('file-input');
        const uploadArea = document.getElementById('upload-area');
        const analyzeBtn = document.getElementById('analyze-btn');
        const columnSelect = document.getElementById('column-select');
        const aiToggle = document.getElementById('ai-enhanced-toggle');
        const aiConfigBtn = document.getElementById('ai-config-btn');

        uploadArea.addEventListener('click', () => fileInput.click());
        // Keyboard activation for upload area (accessibility)
        uploadArea.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInput.click();
            }
        });
        fileInput.addEventListener('change', (e) => this.handleFileSelect(e.target.files));
        analyzeBtn.addEventListener('click', () => this.startAnalysis());
        columnSelect.addEventListener('change', (e) => {
            analyzeBtn.disabled = !e.target.value;
        });

        document.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', () => this.switchTab(tab.dataset.tab));
        });

        // AI controls
        if (aiToggle) {
            aiToggle.checked = this.aiEnabled;
            aiToggle.addEventListener('change', (e) => {
                this.aiEnabled = e.target.checked;
                localStorage.setItem('ai_enabled', JSON.stringify(this.aiEnabled));
                if (this.aiEnabled && !localStorage.getItem('hf_token')) {
                    this.showNotification('Configura tu token de Hugging Face para usar IA', 'info');
                }
            });
        }
        if (aiConfigBtn) {
            aiConfigBtn.addEventListener('click', () => this.configureAI());
        }
    }

    setupDragAndDrop() {
        const uploadArea = document.getElementById('upload-area');

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            this.handleFileSelect(e.dataTransfer.files);
        });
    }

    async handleFileSelect(files) {
        const supportedTypes = ['.csv', '.xlsx', '.xls', '.txt'];
        const maxFileSize = 50 * 1024 * 1024; // 50MB limit
        
        const validFiles = Array.from(files).filter(file => {
            const extension = '.' + file.name.split('.').pop().toLowerCase();
            
            if (!supportedTypes.includes(extension)) {
                this.showNotification(`Archivo ${file.name}: formato no soportado`, 'error');
                return false;
            }
            
            if (file.size > maxFileSize) {
                this.showNotification(`Archivo ${file.name}: demasiado grande (máximo 50MB)`, 'error');
                return false;
            }
            
            return true;
        });

        if (validFiles.length === 0) {
            this.showNotification('No se encontraron archivos válidos', 'error');
            return;
        }

        this.uploadedFiles = validFiles;
        this.displayUploadedFiles();
        
        if (validFiles.length > 0) {
            // Use FileReader-based processor
            this.processFile(validFiles[0]);
        }
    }

    async processFileForColumns(file) {
        const extension = '.' + file.name.split('.').pop().toLowerCase();
        
        try {
            if (extension === '.txt') {
                document.getElementById('column-selection').classList.add('hidden');
                document.getElementById('analyze-btn').disabled = false;
            } else if (extension === '.csv') {
                const text = await this.readFileAsText(file);
                const lines = text.split('\n');
                if (lines.length > 0) {
                    const headers = this.parseCSVLine(lines[0]);
                    this.populateColumnSelect(headers);
                }
            } else if (extension === '.xlsx' || extension === '.xls') {
                const arrayBuffer = await this.readFileAsArrayBuffer(file);
                const workbook = XLSX.read(arrayBuffer, { type: 'array' });
                const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                const data = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
                
                if (data.length > 0) {
                    this.populateColumnSelect(data[0]);
                }
            }
        } catch (error) {
            console.error('Error processing file:', error);
            this.showNotification(`Error al procesar ${file.name}: ${error.message}`, 'error');
            document.getElementById('column-selection').classList.add('hidden');
            document.getElementById('analyze-btn').disabled = true;
        }
    }

    populateColumnSelect(headers) {
        const columnSelect = document.getElementById('column-select');
        const columnSelection = document.getElementById('column-selection');
        
        columnSelect.innerHTML = '<option value="">Selecciona una columna...</option>';
        
        headers.forEach((header, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = header || `Columna ${index + 1}`;
            columnSelect.appendChild(option);
        });
        
        columnSelection.classList.remove('hidden');
        // Deshabilitar el botón hasta que el usuario seleccione
        const analyzeBtn = document.getElementById('analyze-btn');
        if (analyzeBtn) analyzeBtn.disabled = true;
        // Habilitar al seleccionar una columna
        columnSelect.onchange = () => {
            const val = columnSelect.value;
            if (analyzeBtn) analyzeBtn.disabled = !val;
        };
    }

    displayUploadedFiles() {
        const fileList = document.getElementById('file-list');
        const filesContainer = document.getElementById('files-container');

        if (!filesContainer || !fileList) return;

        filesContainer.innerHTML = '';

        if (this.uploadedFiles.length === 0) {
            fileList.classList.add('hidden');
            document.getElementById('column-selection').classList.add('hidden');
            document.getElementById('analyze-btn').disabled = true;
            return;
        }

        fileList.classList.remove('hidden');

        this.uploadedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';

            const info = document.createElement('div');
            info.className = 'file-info';
            info.innerHTML = `
                <i class="fas fa-file-alt file-icon" aria-hidden="true"></i>
                <div class="file-details">
                    <h5>${file.name}</h5>
                    <p>${this.formatFileSize ? this.formatFileSize(file.size) : (Math.round(file.size/1024) + ' KB')} • ${file.type || 'Archivo'}</p>
                </div>
            `;

            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove-file';
            removeBtn.setAttribute('type', 'button');
            removeBtn.setAttribute('aria-label', `Quitar archivo ${file.name}`);
            removeBtn.setAttribute('title', 'Quitar archivo');
            removeBtn.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
            removeBtn.addEventListener('click', () => this.removeFile(index));

            fileItem.appendChild(info);
            fileItem.appendChild(removeBtn);
            filesContainer.appendChild(fileItem);
        });
    }

    removeFile(index) {
        if (index < 0 || index >= this.uploadedFiles.length) return;
        this.uploadedFiles.splice(index, 1);
        this.displayUploadedFiles();

        if (this.uploadedFiles.length === 0) {
            // Reset UI related to column selection and analysis
            document.getElementById('column-selection').classList.add('hidden');
            document.getElementById('analyze-btn').disabled = true;
            const select = document.getElementById('column-select');
            if (select) select.innerHTML = '<option value="">Selecciona una columna...</option>';
            return;
        }

        // Re-process first file to refresh column selection if needed
        this.processFile(this.uploadedFiles[0]);
    }

    async startAnalysis() {
        // Validación: si hay CSV/Excel, exigir columna seleccionada
        const hasStructured = this.uploadedFiles.some(f => /\.(csv|xlsx|xls)$/i.test(f.name));
        const columnValue = document.getElementById('column-select').value;
        if (hasStructured && (columnValue === '' || columnValue === null)) {
            this.showNotification('Selecciona una columna de texto antes de iniciar el análisis', 'error');
            return;
        }

        this.showSection('loading-section');
        this.updateLoadingStatus('Cargando archivos...', 10);
        
        try {
            const textData = await this.extractTextData();
            console.log('[Qualytext] Textos extraídos:', Array.isArray(textData) ? textData.length : 'N/A');
            if (!textData || (Array.isArray(textData) && textData.length === 0)) {
                this.showSection('upload-section');
                this.showNotification('No se encontraron textos para analizar. Verifica el archivo y/o la columna seleccionada.', 'warning');
                return;
            }
            this.updateLoadingStatus('Procesando texto...', 30);
            
            this.currentData = textData;
            const results = await this.performTextAnalysis(textData);
            this.updateLoadingStatus('Generando visualizaciones...', 70);
            
            this.analysisResults = results;
            
            this.updateLoadingStatus('Finalizando...', 90);
            await this.displayResults();
            this.updateLoadingStatus('Completado', 100);
            
            setTimeout(() => {
                this.showSection('results-section');
            }, 500);
            
        } catch (error) {
            console.error('Analysis error:', error && error.stack ? error.stack : error);
            this.showNotification(`Error durante el análisis: ${error && error.message ? error.message : error}`, 'error');
            this.showSection('upload-section');
        }
    }

    async extractTextData() {
        const allTexts = [];
        const columnIndex = document.getElementById('column-select').value;
        
        for (const file of this.uploadedFiles) {
            try {
                const extension = '.' + file.name.split('.').pop().toLowerCase();
                
                if (extension === '.txt') {
                    const text = await this.readFileAsText(file);
                    const lines = text.split(/\r?\n/).filter(line => line.trim());
                    allTexts.push(...lines);
                } else if (extension === '.csv') {
                    const text = await this.readFileAsText(file);
                    const lines = text.split(/\r?\n/).slice(1);
                    lines.forEach(line => {
                        if (line.trim()) {
                            const columns = this.parseCSVLine(line);
                            if (columns[columnIndex] && columns[columnIndex].trim()) {
                                allTexts.push(columns[columnIndex].trim());
                            }
                        }
                    });
                } else if (extension === '.xlsx' || extension === '.xls') {
                    const arrayBuffer = await this.readFileAsArrayBuffer(file);
                    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
                    
                    if (workbook.SheetNames.length === 0) {
                        throw new Error('El archivo Excel está vacío');
                    }
                    
                    const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
                    const data = XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
                    
                    if (data.length <= 1) {
                        throw new Error('El archivo Excel no contiene datos');
                    }
                    
                    data.slice(1).forEach(row => {
                        if (row[columnIndex] && row[columnIndex].toString().trim()) {
                            allTexts.push(row[columnIndex].toString().trim());
                        }
                    });
                }
            } catch (error) {
                this.showNotification(`Error procesando ${file.name}: ${error.message}`, 'error');
                continue;
            }
        }
        
        if (allTexts.length === 0) {
            throw new Error('No se encontraron textos válidos para analizar');
        }
        
        return allTexts.filter(text => text && text.length > 3);
    }

    async performTextAnalysis(texts) {
        const results = {
            totalTexts: texts.length,
            keywords: this.extractKeywords(texts),
            sentiment: await this.analyzeSentiment(texts),
            themes: this.identifyThemes(texts),
            uniqueWords: 0
        };
        
        const allWords = new Set();
        texts.forEach(text => {
            const words = this.tokenize(text);
            words.forEach(word => allWords.add(word));
        });
        results.uniqueWords = allWords.size;
        
        return results;
    }

    extractKeywords(texts) {
        const wordFreq = {};
        const stopWords = new Set([
            'el', 'la', 'de', 'que', 'y', 'a', 'en', 'un', 'es', 'se', 'no', 'te', 'lo', 'le', 'da', 'su', 'por', 'son', 'con', 'para', 'al', 'del', 'los', 'las', 'una', 'pero', 'sus', 'le', 'ha', 'me', 'si', 'sin', 'sobre', 'este', 'ya', 'entre', 'cuando', 'todo', 'esta', 'ser', 'son', 'dos', 'también', 'fue', 'había', 'era', 'muy', 'años', 'hasta', 'desde', 'está', 'mi', 'porque', 'qué', 'sólo', 'han', 'yo', 'hay', 'vez', 'puede', 'todos', 'así', 'nos', 'ni', 'parte', 'tiene', 'él', 'uno', 'donde', 'bien', 'tiempo', 'mismo', 'ese', 'ahora', 'cada', 'e', 'vida', 'otro', 'después', 'te', 'otros', 'aunque', 'esa', 'eso', 'hace', 'otra', 'gobierno', 'tan', 'durante', 'siempre', 'día', 'tanto', 'ella', 'tres', 'sí', 'dijo', 'sido', 'gran', 'país', 'según', 'menos', 'mundo', 'año', 'antes', 'estado', 'contra', 'sino', 'forma', 'caso', 'nada', 'hacer', 'general', 'estaba', 'poco', 'estos', 'presidente', 'mayor', 'y', 'o', 'u'
        ]);
        
        texts.forEach(text => {
            const words = this.tokenize(text);
            words.forEach(word => {
                if (word.length > 2 && !stopWords.has(word)) {
                    wordFreq[word] = (wordFreq[word] || 0) + 1;
                }
            });
        });
        
        return Object.entries(wordFreq)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 50)
            .map(([word, count]) => ({ word, count }));
    }

    // Wrapper that uses AI if enabled and token provided; falls back to heuristic
    async analyzeSentiment(texts) {
        try {
            if (this.aiEnabled && localStorage.getItem('hf_token')) {
                return await(this.analyzeSentimentAI(texts));
            }
        } catch (e) {
            console.warn('AI sentiment failed, using heuristic:', e);
        }
        return this.analyzeSentimentHeuristic(texts);
    }

    // Heuristic sentiment (original)
    analyzeSentimentHeuristic(texts) {
        const positiveWords = new Set([
            'bueno', 'excelente', 'genial', 'fantástico', 'increíble', 'maravilloso', 'perfecto', 'amor', 'feliz', 'alegre', 'contento', 'satisfecho', 'exitoso', 'positivo', 'beneficio', 'ventaja', 'oportunidad', 'éxito', 'ganancia', 'progreso', 'mejora', 'calidad', 'eficiente', 'efectivo', 'útil', 'valioso', 'importante', 'necesario', 'recomendable', 'fácil', 'simple', 'claro', 'rápido', 'cómodo', 'seguro', 'confiable', 'estable', 'sólido', 'fuerte', 'potente', 'innovador', 'creativo', 'inteligente', 'brillante', 'hermoso', 'atractivo', 'interesante', 'divertido', 'emocionante'
        ]);
        
        const negativeWords = new Set([
            'malo', 'terrible', 'horrible', 'pésimo', 'desastroso', 'odio', 'triste', 'deprimido', 'enojado', 'molesto', 'frustrado', 'decepcionado', 'fracaso', 'negativo', 'problema', 'dificultad', 'obstáculo', 'pérdida', 'daño', 'error', 'falla', 'defecto', 'ineficiente', 'inefectivo', 'inútil', 'innecesario', 'difícil', 'complicado', 'confuso', 'lento', 'incómodo', 'inseguro', 'peligroso', 'inestable', 'débil', 'aburrido', 'feo', 'desagradable', 'molesto', 'preocupante', 'alarmante', 'grave', 'serio', 'crítico', 'urgente', 'imposible', 'improbable', 'dudoso', 'sospechoso'
        ]);
        
        const sentiments = texts.map(text => {
            const words = this.tokenize(text);
            let positiveScore = 0;
            let negativeScore = 0;
            
            words.forEach(word => {
                if (positiveWords.has(word)) positiveScore++;
                if (negativeWords.has(word)) negativeScore++;
            });
            
            if (positiveScore > negativeScore) return 'positive';
            if (negativeScore > positiveScore) return 'negative';
            return 'neutral';
        });
        
        const counts = {
            positive: sentiments.filter(s => s === 'positive').length,
            negative: sentiments.filter(s => s === 'negative').length,
            neutral: sentiments.filter(s => s === 'neutral').length
        };
        
        return { sentiments, counts };
    }

    // AI-powered sentiment via Hugging Face Inference API
    async analyzeSentimentAI(texts) {
        const token = localStorage.getItem('hf_token');
        if (!token) {
            this.showNotification('Token de Hugging Face no configurado. Usando análisis básico.', 'info');
            return this.analyzeSentimentHeuristic(texts);
        }
        const limit = 200;
        const batchSize = 20;
        const trimmed = texts.map(t => (t || '').toString().slice(0, 512));
        const fallback = this.analyzeSentimentHeuristic(texts);
        const sentiments = [...fallback.sentiments];

        const toProcess = trimmed.slice(0, Math.min(limit, trimmed.length));
        for (let i = 0; i < toProcess.length; i += batchSize) {
            const batch = toProcess.slice(i, i + batchSize);
            for (let j = 0; j < batch.length; j++) {
                const idx = i + j;
                try {
                    const label = await this.hfSentiment(batch[j], token);
                    sentiments[idx] = this.mapHFSentimentLabel(label);
                } catch (e) {
                    if (i === 0 && j === 0) {
                        console.warn('HF API error (first item). Partial fallback.', e);
                        this.showNotification('Fallo parcial de IA. Usando análisis básico donde sea necesario.', 'info');
                    }
                }
            }
            await new Promise(r => setTimeout(r, 150));
        }

        const counts = {
            positive: sentiments.filter(s => s === 'positive').length,
            negative: sentiments.filter(s => s === 'negative').length,
            neutral: sentiments.filter(s => s === 'neutral').length
        };
        return { sentiments, counts };
    }

    async hfSentiment(text, token) {
        const resp = await fetch(`https://api-inference.huggingface.co/models/${encodeURIComponent(this.hfModel)}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ inputs: text })
        });
        if (!resp.ok) throw new Error(`HF API ${resp.status}`);
        const data = await resp.json();
        const arr = Array.isArray(data) ? data : data[0];
        const top = (arr && arr[0] && arr.sort ? arr.sort((a,b)=>b.score-a.score)[0] : null) || arr;
        return top && top.label ? top.label : 'NEU';
    }

    mapHFSentimentLabel(label) {
        const l = String(label).toUpperCase();
        if (l.includes('POS')) return 'positive';
        if (l.includes('NEG')) return 'negative';
        return 'neutral';
    }

    configureAI() {
        const current = localStorage.getItem('hf_token') || '';
        const token = prompt('Pega tu token de Hugging Face (se guarda localmente):', current);
        if (token !== null) {
            if (token.trim().length < 10) {
                this.showNotification('Token no válido', 'error');
                return;
            }
            localStorage.setItem('hf_token', token.trim());
            this.showNotification('Token de IA guardado', 'success');
        }
    }

    identifyThemes(texts) {
        const themes = [];
        const keywords = this.extractKeywords(texts);
        
        const themeGroups = [
            {
                name: 'Tecnología',
                keywords: ['tecnología', 'digital', 'internet', 'software', 'aplicación', 'sistema', 'datos', 'información'],
                matches: []
            },
            {
                name: 'Negocios',
                keywords: ['empresa', 'negocio', 'mercado', 'cliente', 'venta', 'producto', 'servicio', 'comercial'],
                matches: []
            },
            {
                name: 'Educación',
                keywords: ['educación', 'aprendizaje', 'estudiante', 'curso', 'enseñanza', 'conocimiento', 'formación'],
                matches: []
            },
            {
                name: 'Salud',
                keywords: ['salud', 'médico', 'hospital', 'tratamiento', 'medicina', 'paciente', 'enfermedad'],
                matches: []
            },
            {
                name: 'Comunicación',
                keywords: ['comunicación', 'mensaje', 'información', 'contacto', 'respuesta', 'pregunta', 'conversación'],
                matches: []
            }
        ];
        
        keywords.forEach(({ word, count }) => {
            themeGroups.forEach(theme => {
                if (theme.keywords.some(keyword => word.includes(keyword) || keyword.includes(word))) {
                    theme.matches.push({ word, count });
                }
            });
        });
        
        themeGroups.forEach(theme => {
            if (theme.matches.length > 0) {
                const totalFreq = theme.matches.reduce((sum, match) => sum + match.count, 0);
                themes.push({
                    name: theme.name,
                    keywords: theme.matches.map(m => m.word),
                    frequency: totalFreq
                });
            }
        });
        
        return themes.sort((a, b) => b.frequency - a.frequency);
    }

    tokenize(text) {
        return text.toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 0);
    }

    async displayResults() {
        const results = this.analysisResults;
        
        document.getElementById('total-texts').textContent = results.totalTexts;
        document.getElementById('unique-words').textContent = results.uniqueWords;
        document.getElementById('themes-count').textContent = results.themes.length;
        
        const { positive, negative, neutral } = results.sentiment.counts;
        let avgSentiment = 'Neutro';
        if (positive > negative && positive > neutral) avgSentiment = 'Positivo';
        else if (negative > positive && negative > neutral) avgSentiment = 'Negativo';
        document.getElementById('avg-sentiment').textContent = avgSentiment;
        
        this.displayWordCloud(results.keywords);
        this.displayKeywordsTable(results.keywords);
        this.displaySentimentData(results.sentiment);
        this.displayThemes(results.themes);
        
        await this.createCharts();
    }

    displayWordCloud(keywords) {
        const wordcloud = document.getElementById('wordcloud');
        wordcloud.innerHTML = '';
        
        keywords.slice(0, 30).forEach(({ word, count }) => {
            const wordElement = document.createElement('span');
            wordElement.className = 'word-item';
            wordElement.textContent = word;
            wordElement.style.fontSize = `${Math.max(0.8, Math.min(2, count / 5))}rem`;
            wordcloud.appendChild(wordElement);
        });
    }

    displayKeywordsTable(keywords) {
        const table = document.getElementById('keywords-table');
        table.innerHTML = '';
        
        keywords.slice(0, 20).forEach(({ word, count }) => {
            const row = document.createElement('div');
            row.className = 'keyword-row';
            row.innerHTML = `
                <span class="keyword-word">${word}</span>
                <span class="keyword-count">${count}</span>
            `;
            table.appendChild(row);
        });
    }

    displaySentimentData(sentiment) {
        document.getElementById('positive-count').textContent = sentiment.counts.positive;
        document.getElementById('neutral-count').textContent = sentiment.counts.neutral;
        document.getElementById('negative-count').textContent = sentiment.counts.negative;
    }

    displayThemes(themes) {
        const themesList = document.getElementById('themes-list');
        themesList.innerHTML = '';
        
        if (themes.length === 0) {
            themesList.innerHTML = '<p>No se identificaron temas específicos en los datos.</p>';
            return;
        }
        
        themes.forEach(theme => {
            const themeElement = document.createElement('div');
            themeElement.className = 'theme-item';
            themeElement.innerHTML = `
                <div class="theme-title">${theme.name}</div>
                <div class="theme-keywords">
                    ${theme.keywords.map(keyword => `<span class="theme-keyword">${keyword}</span>`).join('')}
                </div>
                <div class="theme-frequency">Frecuencia: ${theme.frequency} menciones</div>
            `;
            themesList.appendChild(themeElement);
        });
    }

    async createCharts() {
        this.createKeywordsChart();
        this.createSentimentChart();
    }

    createKeywordsChart() {
        const ctx = document.getElementById('keywords-chart').getContext('2d');
        const keywords = this.analysisResults.keywords.slice(0, 10);
        
        if (this.charts.keywords) {
            this.charts.keywords.destroy();
        }
        
        this.charts.keywords = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: keywords.map(k => k.word),
                datasets: [{
                    label: 'Frecuencia',
                    data: keywords.map(k => k.count),
                    backgroundColor: '#4f46e5',
                    borderColor: '#4338ca',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    createSentimentChart() {
        const ctx = document.getElementById('sentiment-chart').getContext('2d');
        const { positive, negative, neutral } = this.analysisResults.sentiment.counts;
        
        if (this.charts.sentiment) {
            this.charts.sentiment.destroy();
        }
        
        this.charts.sentiment = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Positivo', 'Neutro', 'Negativo'],
                datasets: [{
                    data: [positive, neutral, negative],
                    backgroundColor: ['#10b981', '#6b7280', '#ef4444'],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    switchTab(tabName) {
        document.querySelectorAll('.tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
        
        document.querySelectorAll('.tab-panel').forEach(panel => {
            panel.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    showSection(sectionId) {
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    updateLoadingStatus(status, progress) {
        document.getElementById('loading-status').textContent = status;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 0.5rem;
            color: white;
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        
        if (type === 'error') {
            notification.style.background = '#ef4444';
        } else if (type === 'success') {
            notification.style.background = '#10b981';
        } else {
            notification.style.background = '#4f46e5';
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }

    readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => {
                try {
                    let result = e.target.result;
                    // Handle different encodings
                    if (result.includes('\ufffd')) {
                        // Try with different encoding if replacement characters found
                        const reader2 = new FileReader();
                        reader2.onload = e2 => resolve(e2.target.result);
                        reader2.onerror = reject;
                        reader2.readAsText(file, 'ISO-8859-1');
                        return;
                    }
                    resolve(result);
                } catch (error) {
                    reject(new Error('Error leyendo el archivo: ' + error.message));
                }
            };
            reader.onerror = () => reject(new Error('Error leyendo el archivo'));
            reader.readAsText(file, 'UTF-8');
        });
    }

    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = e => resolve(e.target.result);
            reader.onerror = reject;
            reader.readAsArrayBuffer(file);
        });
    }

    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        let i = 0;
        
        while (i < line.length) {
            const char = line[i];
            
            if (char === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    // Handle escaped quotes
                    current += '"';
                    i += 2;
                    continue;
                }
                inQuotes = !inQuotes;
            } else if ((char === ',' || char === ';') && !inQuotes) {
                result.push(current.trim().replace(/^"|"$/g, ''));
                current = '';
                i++;
                continue;
            } else {
                current += char;
            }
            i++;
        }
        
        result.push(current.trim().replace(/^"|"$/g, ''));
        // Do NOT filter empty strings to preserve column positions
        return result;
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    startNewAnalysis() {
        this.uploadedFiles = [];
        this.analysisResults = null;
        this.currentData = [];
        
        document.getElementById('file-list').classList.add('hidden');
        document.getElementById('column-selection').classList.add('hidden');
        document.getElementById('file-input').value = '';
        document.getElementById('user-notes').value = '';
        
        Object.values(this.charts).forEach(chart => {
            if (chart) chart.destroy();
        });
        this.charts = {};
        
        this.showSection('upload-section');
    }

    saveNotes() {
        const notes = document.getElementById('user-notes').value;
        localStorage.setItem('text-analyzer-notes', notes);
        this.showNotification('Notas guardadas correctamente', 'success');
    }

    loadNotes() {
        const notes = localStorage.getItem('qualytext-notes');
        const notesNewKey = localStorage.getItem('text-analyzer-notes');
        const value = notesNewKey ?? notes;
        if (value) document.getElementById('user-notes').value = value;
    }

    // Export: Excel
    async exportToExcel() {
        if (!this.analysisResults) {
            this.showNotification('No hay datos para exportar', 'error');
            return;
        }
        const wb = XLSX.utils.book_new();
        const results = this.analysisResults;

        const overviewData = [
            ['Métrica', 'Valor'],
            ['Total de Textos', results.totalTexts],
            ['Palabras Únicas', results.uniqueWords],
            ['Temas Identificados', results.themes.length],
            ['Sentimiento Positivo', results.sentiment.counts.positive],
            ['Sentimiento Neutro', results.sentiment.counts.neutral],
            ['Sentimiento Negativo', results.sentiment.counts.negative]
        ];
        const overviewWs = XLSX.utils.aoa_to_sheet(overviewData);
        XLSX.utils.book_append_sheet(wb, overviewWs, 'Resumen');

        const keywordsData = [['Palabra', 'Frecuencia']];
        results.keywords.forEach(k => keywordsData.push([k.word, k.count]));
        const keywordsWs = XLSX.utils.aoa_to_sheet(keywordsData);
        XLSX.utils.book_append_sheet(wb, keywordsWs, 'Palabras Clave');

        const themesData = [['Tema', 'Palabras Clave', 'Frecuencia']];
        results.themes.forEach(t => themesData.push([t.name, t.keywords.join(', '), t.frequency]));
        const themesWs = XLSX.utils.aoa_to_sheet(themesData);
        XLSX.utils.book_append_sheet(wb, themesWs, 'Temas');

        const notes = document.getElementById('user-notes').value;
        const notesData = [['Análisis Interpretativo'], [notes]];
        const notesWs = XLSX.utils.aoa_to_sheet(notesData);
        XLSX.utils.book_append_sheet(wb, notesWs, 'Notas');

        XLSX.writeFile(wb, 'text-analyzer-analysis.xlsx');
    }

    // Export: ZIP
    async exportToZip() {
        if (!this.analysisResults) {
            this.showNotification('No hay datos para exportar', 'error');
            return;
        }
        const zip = new JSZip();
        const results = this.analysisResults;

        zip.file('analysis-results.json', JSON.stringify(results, null, 2));

        const keywordsCsv = 'Palabra,Frecuencia\n' + results.keywords.map(k => `"${k.word}",${k.count}`).join('\n');
        zip.file('keywords.csv', keywordsCsv);

        const themesCsv = 'Tema,Palabras Clave,Frecuencia\n' + results.themes.map(t => `"${t.name}","${t.keywords.join(', ')}",${t.frequency}`).join('\n');
        zip.file('themes.csv', themesCsv);

        const notes = document.getElementById('user-notes').value;
        zip.file('notes.txt', notes);

        const content = await zip.generateAsync({ type: 'blob' });
        saveAs(content, 'text-analyzer-analysis.zip');
    }
}


function toggleHelp() {
    const helpSection = document.getElementById('help-section');
    helpSection.classList.toggle('hidden');
}

let textAnalyzer;
document.addEventListener('DOMContentLoaded', () => {
    textAnalyzer = new TextAnalyzer();
    textAnalyzer.loadNotes();
});

// Global error handlers to surface real errors in console and UI
window.addEventListener('error', (event) => {
    try {
        const err = event.error || event.message || 'Error desconocido';
        console.error('Uncaught error:', err && err.stack ? err.stack : err);
        if (window.textAnalyzer && typeof window.textAnalyzer.showNotification === 'function') {
            window.textAnalyzer.showNotification(`Error: ${err.message || err}`, 'error');
        }
    } catch {}
});

window.addEventListener('unhandledrejection', (event) => {
    try {
        const reason = event.reason || 'Promise rejection sin detalle';
        console.error('Unhandled promise rejection:', reason && reason.stack ? reason.stack : reason);
        if (window.textAnalyzer && typeof window.textAnalyzer.showNotification === 'function') {
            window.textAnalyzer.showNotification(`Fallo asíncrono: ${reason.message || reason}`, 'error');
        }
    } catch {}
});

const style = document.createElement('style');
style.textContent = `
@keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}
`;
document.head.appendChild(style);

