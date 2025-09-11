"""
무선국검사 안전정보 예측 시스템 (Radio Station Inspection Safety Information Prediction System)
Flask Web Application

한국방송통신전파진흥원(KCA) AI 기반 무선국 검사 안전 시스템
"""

from flask import Flask, render_template, request, jsonify, redirect, url_for, flash
from datetime import datetime
import os
import json
from werkzeug.utils import secure_filename
import logging

# Flask 앱 생성
app = Flask(__name__)
app.secret_key = 'kca-safety-ai-system-2024'  # 실제 운영에서는 환경변수로 관리

# 설정
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB 최대 파일 크기
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['ALLOWED_EXTENSIONS'] = {'png', 'jpg', 'jpeg', 'gif'}

# 업로드 폴더 생성
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# 로깅 설정
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def allowed_file(filename):
    """업로드 파일 확장자 검증"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in app.config['ALLOWED_EXTENSIONS']

# ============================================================================
# 메인 페이지 라우트
# ============================================================================

@app.route('/')
def index():
    """홈페이지"""
    return render_template('index.html')

@app.route('/safety-analysis')
def safety_analysis():
    """안전 분석 페이지"""
    return render_template('safety_analysis.html')

@app.route('/inspection-guide')
def inspection_guide():
    """검사 가이드 페이지"""
    return render_template('inspection_guide.html')

@app.route('/about')
def about():
    """시스템 소개 페이지"""
    return render_template('about.html')

# ============================================================================
# API 엔드포인트
# ============================================================================

@app.route('/api/weather')
def get_weather():
    """기상 정보 API"""
    location = request.args.get('location', '서울특별시')
    
    # 실제 구현에서는 OpenWeatherMap API 등을 사용
    # 현재는 Mock 데이터 반환
    mock_weather_data = {
        'location': location,
        'temperature': 18,
        'feelsLike': 16,
        'humidity': 65,
        'windSpeed': 3.2,
        'visibility': 8.5,
        'description': '맑음',
        'icon': 'sun',
        'pressure': 1013,
        'sunrise': '06:30',
        'sunset': '18:45',
        'safetyLevel': 'good',
        'timestamp': datetime.now().isoformat()
    }
    
    return jsonify(mock_weather_data)

@app.route('/api/analyze', methods=['POST'])
def analyze_safety():
    """AI 안전 분석 API"""
    try:
        # 폼 데이터 수집
        data = {
            'location': request.form.get('location'),
            'stationType': request.form.get('stationType'),
            'inspectionDate': request.form.get('inspectionDate'),
            'inspectionTime': request.form.get('inspectionTime'),
            'additionalInfo': request.form.get('additionalInfo', '')
        }
        
        # 파일 업로드 처리
        uploaded_files = []
        if 'images' in request.files:
            files = request.files.getlist('images')
            for file in files:
                if file and file.filename != '' and allowed_file(file.filename):
                    filename = secure_filename(file.filename)
                    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                    file.save(file_path)
                    uploaded_files.append(filename)
        
        # AI 분석 시뮬레이션 (실제 구현에서는 ML 모델 사용)
        analysis_result = simulate_ai_analysis(data, uploaded_files)
        
        logger.info(f"Safety analysis completed for location: {data['location']}")
        
        return jsonify({
            'success': True,
            'data': analysis_result
        })
        
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        return jsonify({
            'success': False,
            'error': '분석 중 오류가 발생했습니다.'
        }), 500

def simulate_ai_analysis(data, uploaded_files):
    """AI 분석 시뮬레이션 함수"""
    # 위험 요소 계산
    risk_factors = []
    risk_score = 0
    
    # 기본 위험 요소
    if data['stationType'] == '방송국':
        risk_factors.append({'level': 'medium', 'text': '고출력 RF 노출 위험'})
        risk_score += 20
    elif data['stationType'] == '이동통신기지국':
        risk_factors.append({'level': 'medium', 'text': '고소작업 위험'})
        risk_score += 25
    
    # 추가 정보 기반 위험 평가
    if '고압' in data.get('additionalInfo', ''):
        risk_factors.append({'level': 'high', 'text': '고압선 인근 작업 위험'})
        risk_score += 30
    
    if '협소' in data.get('additionalInfo', ''):
        risk_factors.append({'level': 'medium', 'text': '작업 공간 제약'})
        risk_score += 15
    
    # 이미지 분석 시뮬레이션
    if uploaded_files:
        risk_factors.append({'level': 'low', 'text': '현장 이미지 분석 완료'})
        risk_score += 5
    
    # 기본 위험 요소 추가
    risk_factors.extend([
        {'level': 'low', 'text': '기상 조건 변동성'},
        {'level': 'medium', 'text': '전기 안전 점검 필요'}
    ])
    risk_score += 15
    
    # 전체 위험도 계산
    if risk_score >= 50:
        risk_level = 'high'
    elif risk_score >= 30:
        risk_level = 'medium'
    else:
        risk_level = 'low'
    
    # 안전 권고사항 생성
    recommendations = [
        '개인보호장비 착용 필수 (안전모, 절연장갑, 안전화)',
        '2인 1조 작업 시행',
        '작업 전 전원 차단 및 안전 확인',
        '응급처치 키트 현장 비치',
        '기상 조건 지속 모니터링'
    ]
    
    if risk_level == 'high':
        recommendations.insert(0, '작업 중단 권고 - 안전 조치 후 재개')
    
    return {
        'riskLevel': risk_level,
        'riskScore': min(risk_score, 100),
        'riskFactors': risk_factors,
        'recommendations': recommendations,
        'weatherConditions': {
            'temperature': 18,
            'humidity': 65,
            'windSpeed': 3.2,
            'visibility': 8.5
        },
        'equipmentStatus': {
            'antenna': '양호',
            'powerSupply': '점검 필요',
            'grounding': '양호',
            'radiation': '정상 범위'
        },
        'hasImages': len(uploaded_files) > 0,
        'analysisTime': datetime.now().isoformat()
    }

@app.route('/api/upload', methods=['POST'])
def upload_file():
    """파일 업로드 API"""
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': '파일이 없습니다.'}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({'success': False, 'error': '파일이 선택되지 않았습니다.'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(file_path)
            
            return jsonify({
                'success': True,
                'filename': filename,
                'message': '파일이 성공적으로 업로드되었습니다.'
            })
        
        return jsonify({'success': False, 'error': '허용되지 않는 파일 형식입니다.'}), 400
        
    except Exception as e:
        logger.error(f"Upload error: {str(e)}")
        return jsonify({'success': False, 'error': '파일 업로드 중 오류가 발생했습니다.'}), 500

# ============================================================================
# 오류 핸들러
# ============================================================================

@app.errorhandler(404)
def not_found_error(error):
    """404 에러 핸들러"""
    return render_template('errors/404.html'), 404

@app.errorhandler(500)
def internal_error(error):
    """500 에러 핸들러"""
    logger.error(f"Internal error: {str(error)}")
    return render_template('errors/500.html'), 500

@app.errorhandler(413)
def too_large(error):
    """파일 크기 초과 에러"""
    return jsonify({'success': False, 'error': '파일 크기가 너무 큽니다. (최대 16MB)'}), 413

# ============================================================================
# 템플릿 필터 및 컨텍스트 프로세서
# ============================================================================

@app.template_filter('datetime')
def datetime_filter(date):
    """날짜/시간 포맷 필터"""
    if isinstance(date, str):
        date = datetime.fromisoformat(date.replace('Z', '+00:00'))
    return date.strftime('%Y년 %m월 %d일 %H:%M')

@app.context_processor
def inject_globals():
    """전역 템플릿 변수"""
    return {
        'app_name': 'KCA 안전 AI',
        'app_description': '무선국 검사 안전 시스템',
        'current_year': datetime.now().year,
        'version': '1.0.0'
    }

# ============================================================================
# 메인 실행
# ============================================================================

if __name__ == '__main__':
    # 개발 서버 실행
    app.run(debug=True, host='0.0.0.0', port=5000)