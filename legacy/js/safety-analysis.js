// Safety Analysis JavaScript for KCA Safety AI System

class SafetyAnalyzer {
    constructor() {
        this.form = document.getElementById('analysisForm');
        this.resultSection = document.getElementById('analysisResult');
        this.uploadedImages = [];
        
        this.init();
    }
    
    init() {
        if (!this.form) return;
        
        this.setupEventListeners();
        this.setupImageUpload();
        this.setDefaultDateTime();
    }
    
    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.performAnalysis();
        });
        
        // Image upload
        const imageUploadArea = document.getElementById('imageUploadArea');
        const imageUpload = document.getElementById('imageUpload');
        
        if (imageUploadArea && imageUpload) {
            imageUploadArea.addEventListener('click', () => imageUpload.click());
            imageUpload.addEventListener('change', (e) => this.handleImageUpload(e));
        }
    }
    
    setupImageUpload() {
        const uploadArea = document.getElementById('imageUploadArea');
        
        if (!uploadArea) return;
        
        // Drag and drop handlers
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });
        
        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });
        
        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            
            const files = Array.from(e.dataTransfer.files);
            this.processImageFiles(files);
        });
    }
    
    setDefaultDateTime() {
        const dateInput = document.getElementById('inspectionDate');
        const timeInput = document.getElementById('inspectionTime');
        
        if (dateInput && timeInput) {
            const now = new Date();
            const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
            
            dateInput.value = tomorrow.toISOString().split('T')[0];
            timeInput.value = '09:00';
        }
    }
    
    handleImageUpload(event) {
        const files = Array.from(event.target.files);
        this.processImageFiles(files);
    }
    
    processImageFiles(files) {
        const validFiles = files.filter(file => {
            const isValidType = file.type.startsWith('image/');
            const isValidSize = file.size <= 5 * 1024 * 1024; // 5MB
            
            if (!isValidType) {
                alert(\`\${file.name}은(는) 지원되지 않는 파일 형식입니다.\`);
                return false;
            }
            
            if (!isValidSize) {
                alert(\`\${file.name}의 크기가 너무 큽니다. (최대 5MB)\`);
                return false;
            }
            
            return true;
        });
        
        validFiles.forEach(file => {
            this.addUploadedImage(file);
        });
    }
    
    addUploadedImage(file) {
        const reader = new FileReader();
        
        reader.onload = (e) => {
            const imageData = {
                file: file,
                url: e.target.result,
                name: file.name,
                size: file.size,
                id: Date.now() + Math.random()
            };
            
            this.uploadedImages.push(imageData);
            this.renderUploadedImages();
        };
        
        reader.readAsDataURL(file);
    }
    
    renderUploadedImages() {
        const container = document.getElementById('uploadedImages');
        if (!container) return;
        
        container.innerHTML = this.uploadedImages.map(image => \`
            <div class="uploaded-image-item" data-id="\${image.id}">
                <div class="image-preview">
                    <img src="\${image.url}" alt="\${image.name}">
                </div>
                <div class="image-info">
                    <span class="image-name">\${image.name}</span>
                    <span class="image-size">\${this.formatFileSize(image.size)}</span>
                </div>
                <button type="button" class="remove-image-btn" onclick="safetyAnalyzer.removeImage('\${image.id}')">
                    <i data-lucide="trash-2"></i>
                </button>
            </div>
        \`).join('');
        
        // Re-initialize Lucide icons
        lucide.createIcons();
    }
    
    removeImage(imageId) {
        this.uploadedImages = this.uploadedImages.filter(img => img.id !== imageId);
        this.renderUploadedImages();
    }
    
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
    
    async performAnalysis() {
        const formData = new FormData(this.form);
        const analyzeBtn = document.getElementById('analyzeBtn');
        
        // Show loading state
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = \`
            <div class="loading-spinner small"></div>
            <span>분석 중...</span>
        \`;
        
        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 3000));
            
            const analysisData = this.generateMockAnalysis(formData);
            this.displayResults(analysisData);
            
        } catch (error) {
            console.error('Analysis error:', error);
            alert('분석 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            // Reset button
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = \`
                <i data-lucide="zap"></i>
                <span>AI 안전 분석 시작</span>
            \`;
            lucide.createIcons();
        }
    }
    
    generateMockAnalysis(formData) {
        const location = formData.get('location');
        const stationType = formData.get('stationType');
        const additionalInfo = formData.get('additionalInfo');
        
        // Generate risk factors based on input
        const riskFactors = [
            { level: 'medium', text: '고압 전력선 근접 (30m 이내)' },
            { level: 'low', text: '작업 공간 제약' },
            { level: 'medium', text: '기상 조건 변동성' }
        ];
        
        if (additionalInfo && additionalInfo.includes('고압')) {
            riskFactors.push({ level: 'high', text: '고압선 인근 작업 위험' });
        }
        
        if (stationType === '방송국') {
            riskFactors.push({ level: 'medium', text: '고출력 RF 노출 위험' });
        }
        
        // Generate recommendations
        const recommendations = [
            '절연 장갑 및 안전화 필수 착용',
            '작업 전 전원 차단 확인',
            '2인 1조 작업 시행',
            '응급처치 키트 현장 비치'
        ];
        
        if (this.uploadedImages.length > 0) {
            recommendations.push('현장 이미지 분석: 추가 안전 조치 필요');
        }
        
        // Calculate overall risk level
        const highRisks = riskFactors.filter(r => r.level === 'high').length;
        const mediumRisks = riskFactors.filter(r => r.level === 'medium').length;
        
        let overallRisk = 'low';
        if (highRisks > 0) overallRisk = 'high';
        else if (mediumRisks > 1) overallRisk = 'medium';
        
        return {
            riskLevel: overallRisk,
            riskScore: this.calculateRiskScore(riskFactors),
            riskFactors: riskFactors,
            recommendations: recommendations,
            weatherConditions: {
                temperature: Math.round(Math.random() * 20 + 5),
                humidity: Math.round(Math.random() * 40 + 40),
                windSpeed: Math.round(Math.random() * 10 + 2),
                visibility: Math.round(Math.random() * 5 + 5)
            },
            equipmentStatus: {
                antenna: '양호',
                powerSupply: '점검 필요',
                grounding: '양호',
                radiation: '정상 범위'
            },
            location: location,
            stationType: stationType,
            hasImages: this.uploadedImages.length > 0
        };
    }
    
    calculateRiskScore(riskFactors) {
        let score = 0;
        riskFactors.forEach(factor => {
            switch (factor.level) {
                case 'high': score += 30; break;
                case 'medium': score += 20; break;
                case 'low': score += 10; break;
            }
        });
        return Math.min(score, 100);
    }
    
    displayResults(data) {
        // Show result section
        this.resultSection.style.display = 'block';
        
        // Update risk level indicator
        this.updateRiskLevelIndicator(data.riskLevel, data.riskScore);
        
        // Update risk factors
        this.updateRiskFactors(data.riskFactors);
        
        // Update recommendations
        this.updateRecommendations(data.recommendations);
        
        // Update equipment status
        this.updateEquipmentStatus(data.equipmentStatus);
        
        // Create weather widget for result
        this.createResultWeatherWidget(data.location);
        
        // Scroll to results
        this.resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // Re-initialize icons
        lucide.createIcons();
    }
    
    updateRiskLevelIndicator(level, score) {
        const indicator = document.getElementById('riskLevelIndicator');
        
        const levels = {
            low: { text: '낮음', class: 'risk-low', color: 'var(--success-600)' },
            medium: { text: '보통', class: 'risk-medium', color: 'var(--warning-600)' },
            high: { text: '높음', class: 'risk-high', color: 'var(--danger-600)' }
        };
        
        const levelInfo = levels[level] || levels.low;
        
        indicator.innerHTML = \`
            <span class="risk-level">위험도</span>
            <span class="risk-score \${levelInfo.class}" style="color: \${levelInfo.color}">
                \${levelInfo.text} (\${score}점)
            </span>
        \`;
    }
    
    updateRiskFactors(factors) {
        const container = document.getElementById('riskFactors');
        
        container.innerHTML = factors.map(factor => \`
            <div class="risk-factor-item risk-\${factor.level}">
                <div class="risk-icon">
                    <i data-lucide="alert-triangle"></i>
                </div>
                <div class="risk-text">
                    <span class="risk-level-badge">\${this.getRiskLevelText(factor.level)}</span>
                    <span class="risk-description">\${factor.text}</span>
                </div>
            </div>
        \`).join('');
    }
    
    updateRecommendations(recommendations) {
        const container = document.getElementById('safetyRecommendations');
        
        container.innerHTML = \`
            <ul class="recommendations-list">
                \${recommendations.map(rec => \`
                    <li class="recommendation-item">
                        <i data-lucide="check-circle"></i>
                        <span>\${rec}</span>
                    </li>
                \`).join('')}
            </ul>
        \`;
    }
    
    updateEquipmentStatus(status) {
        const container = document.getElementById('equipmentStatus');
        
        container.innerHTML = Object.entries(status).map(([key, value]) => \`
            <div class="equipment-item">
                <span class="equipment-name">\${this.getEquipmentName(key)}</span>
                <span class="equipment-status \${this.getStatusClass(value)}">\${value}</span>
            </div>
        \`).join('');
    }
    
    createResultWeatherWidget(location) {
        const weatherContainer = document.getElementById('weatherAnalysis');
        
        // Create a mini weather widget for results
        weatherContainer.innerHTML = \`
            <div id="resultWeatherWidget" class="mini-weather-widget">
                <div class="weather-loading">
                    <div class="loading-spinner"></div>
                    <p>기상 정보 로딩 중...</p>
                </div>
            </div>
        \`;
        
        // Initialize weather widget for the specific location
        setTimeout(() => {
            if (window.WeatherWidget) {
                new WeatherWidget('resultWeatherWidget', {
                    location: location || '서울특별시'
                });
            }
        }, 500);
    }
    
    getRiskLevelText(level) {
        const levels = {
            low: '낮음',
            medium: '보통',
            high: '높음',
            critical: '매우 높음'
        };
        return levels[level] || '알 수 없음';
    }
    
    getEquipmentName(key) {
        const names = {
            antenna: '안테나',
            powerSupply: '전원 공급',
            grounding: '접지',
            radiation: '전자파'
        };
        return names[key] || key;
    }
    
    getStatusClass(status) {
        if (status.includes('양호') || status.includes('정상')) return 'status-good';
        if (status.includes('점검') || status.includes('주의')) return 'status-warning';
        if (status.includes('불량') || status.includes('위험')) return 'status-danger';
        return 'status-neutral';
    }
}

// Global functions for buttons
function downloadReport() {
    alert('PDF 다운로드 기능은 실제 구현에서 제공됩니다.');
}

function resetAnalysis() {
    if (confirm('새로운 분석을 시작하시겠습니까? 현재 결과가 초기화됩니다.')) {
        document.getElementById('analysisResult').style.display = 'none';
        document.getElementById('analysisForm').reset();
        
        // Reset uploaded images
        if (window.safetyAnalyzer) {
            window.safetyAnalyzer.uploadedImages = [];
            window.safetyAnalyzer.renderUploadedImages();
        }
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.safetyAnalyzer = new SafetyAnalyzer();
});

// Additional CSS for safety analysis page
const safetyAnalysisStyles = \`
    <style>
        /* Page Header Styles */
        .page-header {
            background: linear-gradient(135deg, var(--primary-50), var(--blue-50));
            padding: 3rem 0;
            border-bottom: 1px solid var(--gray-200);
        }
        
        .page-header-content {
            text-align: center;
        }
        
        .page-title {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            font-size: 2rem;
            font-weight: 700;
            color: var(--gray-900);
            margin-bottom: 1rem;
        }
        
        .page-title i {
            width: 2rem;
            height: 2rem;
            color: var(--primary-600);
        }
        
        .page-description {
            font-size: 1.125rem;
            color: var(--gray-600);
            max-width: 32rem;
            margin: 0 auto;
        }
        
        /* Form Styles */
        .analysis-form-section {
            padding: 3rem 0;
            background-color: white;
        }
        
        .analysis-form-container {
            max-width: 48rem;
            margin: 0 auto;
        }
        
        .analysis-form {
            background-color: white;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            border: 1px solid var(--gray-200);
            padding: 2rem;
        }
        
        .form-section {
            margin-bottom: 2rem;
        }
        
        .form-section:last-child {
            margin-bottom: 0;
        }
        
        .form-section-title {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            color: var(--gray-900);
            margin-bottom: 1rem;
            padding-bottom: 0.5rem;
            border-bottom: 1px solid var(--gray-200);
        }
        
        .form-section-title i {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--primary-600);
        }
        
        .form-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
        }
        
        .form-group {
            display: flex;
            flex-direction: column;
        }
        
        .form-group label {
            font-weight: 500;
            color: var(--gray-700);
            margin-bottom: 0.5rem;
        }
        
        .input-field {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid var(--gray-300);
            border-radius: 0.375rem;
            font-size: 1rem;
            transition: border-color 0.2s, box-shadow 0.2s;
        }
        
        .input-field:focus {
            outline: none;
            border-color: var(--primary-500);
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
        }
        
        .btn-large {
            padding: 1rem 2rem;
            font-size: 1.125rem;
        }
        
        /* Image Upload Styles */
        .image-upload-area {
            border: 2px dashed var(--gray-300);
            border-radius: 0.5rem;
            padding: 2rem;
            text-align: center;
            cursor: pointer;
            transition: border-color 0.2s, background-color 0.2s;
        }
        
        .image-upload-area:hover,
        .image-upload-area.dragover {
            border-color: var(--primary-500);
            background-color: var(--primary-50);
        }
        
        .upload-placeholder i {
            width: 2rem;
            height: 2rem;
            color: var(--gray-400);
            margin-bottom: 0.5rem;
        }
        
        .upload-hint {
            font-size: 0.875rem;
            color: var(--gray-500);
            margin-top: 0.25rem;
        }
        
        .uploaded-images {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .uploaded-image-item {
            position: relative;
            border: 1px solid var(--gray-200);
            border-radius: 0.375rem;
            overflow: hidden;
        }
        
        .image-preview {
            aspect-ratio: 1;
            overflow: hidden;
        }
        
        .image-preview img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }
        
        .image-info {
            padding: 0.5rem;
            font-size: 0.75rem;
        }
        
        .image-name {
            display: block;
            font-weight: 500;
            color: var(--gray-900);
            margin-bottom: 0.25rem;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        
        .image-size {
            color: var(--gray-500);
        }
        
        .remove-image-btn {
            position: absolute;
            top: 0.25rem;
            right: 0.25rem;
            background: rgba(220, 38, 38, 0.8);
            color: white;
            border: none;
            border-radius: 50%;
            width: 1.5rem;
            height: 1.5rem;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: background-color 0.2s;
        }
        
        .remove-image-btn:hover {
            background: rgba(220, 38, 38, 1);
        }
        
        .remove-image-btn i {
            width: 0.75rem;
            height: 0.75rem;
        }
        
        .form-actions {
            text-align: center;
            margin-top: 2rem;
        }
        
        /* Result Styles */
        .analysis-result-section {
            padding: 3rem 0;
            background-color: var(--gray-50);
        }
        
        .analysis-result-container {
            max-width: 64rem;
            margin: 0 auto;
        }
        
        .result-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2rem;
            padding-bottom: 1rem;
            border-bottom: 1px solid var(--gray-200);
        }
        
        .result-title {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 1.875rem;
            font-weight: 700;
            color: var(--gray-900);
        }
        
        .result-title i {
            width: 2rem;
            height: 2rem;
            color: var(--primary-600);
        }
        
        .risk-level-indicator {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1rem;
            background-color: white;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
        }
        
        .risk-level {
            font-weight: 500;
            color: var(--gray-600);
        }
        
        .risk-score {
            font-weight: 700;
            font-size: 1.125rem;
        }
        
        .risk-low { color: var(--success-600); }
        .risk-medium { color: var(--warning-600); }
        .risk-high { color: var(--danger-600); }
        
        .result-cards {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .result-card {
            background-color: white;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
            border: 1px solid var(--gray-200);
            overflow: hidden;
        }
        
        .card-header {
            padding: 1rem 1.5rem;
            background-color: var(--gray-50);
            border-bottom: 1px solid var(--gray-200);
        }
        
        .card-header h3 {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1.125rem;
            font-weight: 600;
            color: var(--gray-900);
            margin: 0;
        }
        
        .card-header i {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--primary-600);
        }
        
        .card-content {
            padding: 1.5rem;
        }
        
        /* Risk Factors */
        .risk-factor-item {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            padding: 1rem;
            border-radius: 0.375rem;
            margin-bottom: 0.75rem;
        }
        
        .risk-factor-item:last-child {
            margin-bottom: 0;
        }
        
        .risk-low {
            background-color: var(--success-50);
            border: 1px solid var(--success-200);
        }
        
        .risk-medium {
            background-color: var(--warning-50);
            border: 1px solid var(--warning-200);
        }
        
        .risk-high {
            background-color: var(--danger-50);
            border: 1px solid var(--danger-200);
        }
        
        .risk-icon i {
            width: 1.25rem;
            height: 1.25rem;
        }
        
        .risk-level-badge {
            display: inline-block;
            padding: 0.25rem 0.5rem;
            border-radius: 0.25rem;
            font-size: 0.75rem;
            font-weight: 600;
            margin-bottom: 0.25rem;
        }
        
        .risk-low .risk-level-badge {
            background-color: var(--success-600);
            color: white;
        }
        
        .risk-medium .risk-level-badge {
            background-color: var(--warning-600);
            color: white;
        }
        
        .risk-high .risk-level-badge {
            background-color: var(--danger-600);
            color: white;
        }
        
        .risk-description {
            display: block;
            color: var(--gray-700);
        }
        
        /* Recommendations */
        .recommendations-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .recommendation-item {
            display: flex;
            align-items: flex-start;
            gap: 0.75rem;
            padding: 0.75rem 0;
            border-bottom: 1px solid var(--gray-100);
        }
        
        .recommendation-item:last-child {
            border-bottom: none;
        }
        
        .recommendation-item i {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--success-600);
            flex-shrink: 0;
            margin-top: 0.125rem;
        }
        
        /* Equipment Status */
        .equipment-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0.75rem 0;
            border-bottom: 1px solid var(--gray-100);
        }
        
        .equipment-item:last-child {
            border-bottom: none;
        }
        
        .equipment-name {
            font-weight: 500;
            color: var(--gray-700);
        }
        
        .equipment-status {
            padding: 0.25rem 0.75rem;
            border-radius: 1rem;
            font-size: 0.875rem;
            font-weight: 500;
        }
        
        .status-good {
            background-color: var(--success-100);
            color: var(--success-700);
        }
        
        .status-warning {
            background-color: var(--warning-100);
            color: var(--warning-700);
        }
        
        .status-danger {
            background-color: var(--danger-100);
            color: var(--danger-700);
        }
        
        .status-neutral {
            background-color: var(--gray-100);
            color: var(--gray-700);
        }
        
        /* Result Actions */
        .result-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            justify-content: center;
        }
        
        .loading-spinner.small {
            width: 1rem;
            height: 1rem;
            border-width: 2px;
        }
        
        /* Responsive Design */
        @media (min-width: 640px) {
            .form-grid {
                grid-template-columns: repeat(2, 1fr);
            }
        }
        
        @media (min-width: 768px) {
            .result-cards {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .result-actions {
                justify-content: flex-start;
            }
        }
        
        @media (min-width: 1024px) {
            .analysis-form {
                padding: 3rem;
            }
        }
    </style>
\`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', safetyAnalysisStyles);