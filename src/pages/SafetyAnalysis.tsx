import React, { useState, useRef } from 'react'
import { 
  AlertTriangle, 
  Shield, 
  Radio, 
  MapPin, 
  Calendar,
  Thermometer,
  Wind,
  Cloud,
  Activity,
  TrendingUp,
  CheckCircle,
  XCircle,
  Clock,
  Camera,
  Upload,
  Image,
  Trash2
} from 'lucide-react'
import WeatherWidget from '../components/WeatherWidget'

interface SafetyReport {
  riskLevel: 'low' | 'medium' | 'high' | 'critical'
  riskScore: number
  recommendations: string[]
  weatherConditions: {
    temperature: number
    humidity: number
    windSpeed: number
    visibility: number
  }
  equipmentStatus: {
    antenna: string
    powerSupply: string
    grounding: string
    radiation: string
  }
  environmentalFactors: string[]
  safetyMeasures: string[]
  imageAnalysis?: {
    detectedHazards: string[]
    riskAreas: string[]
    safetyViolations: string[]
    recommendations: string[]
  }
}

const SafetyAnalysis: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysisComplete, setAnalysisComplete] = useState(false)
  const [safetyReport, setSafetyReport] = useState<SafetyReport | null>(null)
  const [formData, setFormData] = useState({
    stationType: '',
    location: '',
    inspectionDate: '',
    weather: '',
    equipmentAge: '',
    previousIncidents: ''
  })
  
  const [uploadedImages, setUploadedImages] = useState<File[]>([])
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([])
  const [isImageAnalyzing, setIsImageAnalyzing] = useState(false)
  const [currentWeather, setCurrentWeather] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const stationTypes = [
    '방송용 무선국',
    '이동통신 기지국',
    '항공무선국',
    '해상무선국',
    '아마추어무선국',
    '기타 무선국'
  ]

  const weatherConditions = [
    '맑음',
    '흐림',
    '비',
    '눈',
    '안개',
    '강풍',
    '폭염',
    '한파'
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const generateMockReport = (): SafetyReport => {
    // 실제로는 AI API를 호출하여 분석 결과를 받아옵니다
    const riskLevels: Array<'low' | 'medium' | 'high' | 'critical'> = ['low', 'medium', 'high', 'critical']
    let randomRiskLevel = riskLevels[Math.floor(Math.random() * riskLevels.length)]
    
    // 실시간 기상 정보가 있으면 위험도 조정
    if (currentWeather) {
      if (currentWeather.windSpeed > 20) { // 강풍
        randomRiskLevel = 'high'
      }
      if (currentWeather.visibility < 5) { // 낮은 가시거리
        randomRiskLevel = randomRiskLevel === 'low' ? 'medium' : randomRiskLevel
      }
      if (currentWeather.temperature > 35 || currentWeather.temperature < -10) { // 극한 온도
        randomRiskLevel = randomRiskLevel === 'low' ? 'medium' : randomRiskLevel
      }
    }
    
    const baseReport: SafetyReport = {
      riskLevel: randomRiskLevel,
      riskScore: Math.floor(Math.random() * 40) + 60, // 60-100
      recommendations: [
        '개인보호장비(PPE) 착용 필수',
        '접근 제한 구역 설정',
        '응급상황 대비 계획 수립',
        '정기 안전점검 실시'
      ],
      weatherConditions: {
        temperature: currentWeather ? currentWeather.temperature : Math.floor(Math.random() * 30) + 10,
        humidity: currentWeather ? currentWeather.humidity : Math.floor(Math.random() * 40) + 40,
        windSpeed: currentWeather ? currentWeather.windSpeed : Math.floor(Math.random() * 20) + 5,
        visibility: currentWeather ? currentWeather.visibility : Math.floor(Math.random() * 10) + 5
      },
      equipmentStatus: {
        antenna: '정상',
        powerSupply: '정상',
        grounding: '정상',
        radiation: '허용치 이내'
      },
      environmentalFactors: [
        '고지대 설치로 인한 접근 어려움',
        '전기 설비 노후화',
        '자연재해 위험 지역'
      ],
      safetyMeasures: [
        '안전헬멧 및 안전화 착용',
        '고소작업 안전벨트 사용',
        '전기 안전 수칙 준수',
        '응급구호키트 비치'
      ]
    }

    // 위험도에 따른 추가 권장사항
    if (randomRiskLevel === 'high' || randomRiskLevel === 'critical') {
      baseReport.recommendations.push('전문 안전관리자 동반 필수')
      baseReport.recommendations.push('검사 일정 재검토 권장')
    }

    // 기상 조건에 따른 추가 권장사항
    if (currentWeather) {
      if (currentWeather.windSpeed > 20) {
        baseReport.recommendations.push('강풍으로 인한 고소작업 중단 권장')
        baseReport.recommendations.push('안전벨트 및 안전줄 추가 점검')
      }
      if (currentWeather.visibility < 5) {
        baseReport.recommendations.push('낮은 가시거리로 인한 검사 일정 연기 권장')
        baseReport.recommendations.push('추가 조명 장비 준비')
      }
      if (currentWeather.temperature > 35) {
        baseReport.recommendations.push('폭염으로 인한 작업 시간 조정 권장')
        baseReport.recommendations.push('충분한 휴식 및 수분 섭취')
      }
      if (currentWeather.temperature < -10) {
        baseReport.recommendations.push('한파로 인한 작업 중단 권장')
        baseReport.recommendations.push('방한 장비 추가 점검')
      }
      if (currentWeather.humidity > 80) {
        baseReport.recommendations.push('높은 습도로 인한 전기 설비 점검 강화')
      }
    }

    // 이미지 분석 결과 추가
    if (uploadedImages.length > 0) {
      baseReport.imageAnalysis = {
        detectedHazards: [
          '고전압 전선 노출',
          '안전장비 미착용',
          '작업구역 경계 불명확'
        ],
        riskAreas: [
          '전기 설비 주변',
          '고소작업 구역',
          '방사선 노출 위험 구역'
        ],
        safetyViolations: [
          '안전헬멧 미착용',
          '작업복 미착용',
          '안전벨트 미사용'
        ],
        recommendations: [
          '즉시 안전장비 착용',
          '작업구역 경계 설정',
          '전문 안전관리자 동반'
        ]
      }
    }

    return baseReport
  }

  const handleAnalysis = async () => {
    setIsAnalyzing(true)
    
    // 실제 구현에서는 AI API 호출
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const report = generateMockReport()
    setSafetyReport(report)
    setAnalysisComplete(true)
    setIsAnalyzing(false)
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-success-600 bg-success-50 border-success-200'
      case 'medium': return 'text-warning-600 bg-warning-50 border-warning-200'
      case 'high': return 'text-danger-600 bg-danger-50 border-danger-200'
      case 'critical': return 'text-red-800 bg-red-100 border-red-300'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case 'low': return '낮음'
      case 'medium': return '보통'
      case 'high': return '높음'
      case 'critical': return '매우 높음'
      default: return '알 수 없음'
    }
  }

  // 이미지 업로드 관련 함수들
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files) {
      const newFiles = Array.from(files)
      
      // 최대 5장까지만 업로드 가능
      if (uploadedImages.length + newFiles.length > 5) {
        alert('최대 5장까지만 업로드할 수 있습니다.')
        return
      }
      
      setUploadedImages(prev => [...prev, ...newFiles])
      
      // 이미지 미리보기 URL 생성
      newFiles.forEach(file => {
        const reader = new FileReader()
        reader.onload = (e) => {
          if (e.target?.result) {
            setImagePreviewUrls(prev => [...prev, e.target!.result as string])
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }

  const removeImage = (index: number) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index))
    setImagePreviewUrls(prev => prev.filter((_, i) => i !== index))
  }

  const analyzeImages = async () => {
    if (uploadedImages.length === 0) return
    
    setIsImageAnalyzing(true)
    
    // 실제 구현에서는 AI API 호출
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsImageAnalyzing(false)
    // 분석 완료 후 안전 분석 실행
    handleAnalysis()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 페이지 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            AI 안전 분석 시스템
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            무선국 검사 현장의 위험요소를 AI가 분석하여 안전한 검사 환경을 제공합니다.
            검사 정보를 입력하시면 실시간으로 위험도를 평가하고 안전 수칙을 제시합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 입력 폼 */}
          <div className="card">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <Radio className="w-6 h-6 mr-2 text-primary-600" />
              검사 현장 정보 입력
            </h2>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  무선국 유형 *
                </label>
                <select
                  name="stationType"
                  value={formData.stationType}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">유형을 선택하세요</option>
                  {stationTypes.map((type, index) => (
                    <option key={index} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  설치 위치 *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="예: 서울특별시 마포구 상암산로 76"
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  검사 예정일 *
                </label>
                <input
                  type="date"
                  name="inspectionDate"
                  value={formData.inspectionDate}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  기상 조건
                </label>
                <select
                  name="weather"
                  value={formData.weather}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="">기상 조건을 선택하세요</option>
                  {weatherConditions.map((condition, index) => (
                    <option key={index} value={condition}>{condition}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  설비 연식
                </label>
                <input
                  type="text"
                  name="equipmentAge"
                  value={formData.equipmentAge}
                  onChange={handleInputChange}
                  placeholder="예: 5년, 10년 이상"
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이전 사고/사고 이력
                </label>
                <textarea
                  name="previousIncidents"
                  value={formData.previousIncidents}
                  onChange={handleInputChange}
                  placeholder="이전에 발생한 사고나 사고가 있다면 기록해주세요"
                  rows={3}
                  className="input-field"
                />
              </div>

                             {/* 실시간 기상 정보 */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   실시간 기상 정보
                 </label>
                 <WeatherWidget 
                   location={formData.location}
                   onWeatherUpdate={setCurrentWeather}
                 />
               </div>

               {/* 현장 사진 업로드 섹션 */}
               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">
                   현장 사진 업로드
                 </label>
                <div className="space-y-4">
                  {/* 이미지 업로드 영역 */}
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors duration-200">
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex flex-col items-center space-y-2 text-gray-600 hover:text-primary-600"
                    >
                      <Upload className="w-8 h-8" />
                      <span className="text-sm">클릭하여 사진 업로드</span>
                      <span className="text-xs text-gray-500">JPG, PNG, GIF (최대 5장)</span>
                    </button>
                  </div>

                  {/* 업로드된 이미지 미리보기 */}
                  {uploadedImages.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-sm font-medium text-gray-700">업로드된 사진 ({uploadedImages.length}/5)</h4>
                      <div className="grid grid-cols-2 gap-3">
                        {imagePreviewUrls.map((url, index) => (
                          <div key={index} className="relative group">
                            <img
                              src={url}
                              alt={`현장 사진 ${index + 1}`}
                              className="w-full h-24 object-cover rounded-lg border border-gray-200"
                            />
                            <button
                              type="button"
                              onClick={() => removeImage(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                      
                      {/* 이미지 분석 버튼 */}
                      <button
                        type="button"
                        onClick={analyzeImages}
                        disabled={isImageAnalyzing}
                        className="w-full btn-primary py-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                      >
                        {isImageAnalyzing ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            <span>AI 이미지 분석 중...</span>
                          </>
                        ) : (
                          <>
                            <Image className="w-4 h-4" />
                            <span>AI로 현장 사진 분석하기</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={handleAnalysis}
                disabled={isAnalyzing || !formData.stationType || !formData.location || !formData.inspectionDate}
                className="w-full btn-primary py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>AI 분석 중...</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-5 h-5" />
                    <span>안전 분석 시작</span>
                  </>
                )}
              </button>
              
              {/* 안내 메시지 */}
              <div className="text-center text-sm text-gray-500">
                <p>💡 <strong>팁:</strong> 현장 사진을 업로드하면 AI가 자동으로 위험요소를 분석합니다!</p>
              </div>
            </form>
          </div>

          {/* 분석 결과 */}
          <div className="space-y-6">
            {!analysisComplete ? (
              <div className="card text-center py-12">
                <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  안전 분석을 시작하세요
                </h3>
                <p className="text-gray-500">
                  왼쪽에 검사 현장 정보를 입력하고 분석 버튼을 클릭하면<br />
                  AI가 위험요소를 분석하여 안전 보고서를 생성합니다.
                </p>
              </div>
            ) : (
              safetyReport && (
                <>
                  {/* 위험도 요약 */}
                  <div className="card">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-semibold text-gray-900">위험도 분석 결과</h3>
                      <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskLevelColor(safetyReport.riskLevel)}`}>
                        {getRiskLevelText(safetyReport.riskLevel)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{safetyReport.riskScore}</div>
                        <div className="text-sm text-gray-600">위험도 점수</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-gray-900">{safetyReport.recommendations.length}</div>
                        <div className="text-sm text-gray-600">권장사항</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900">주요 권장사항</h4>
                      {safetyReport.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 기상 조건 */}
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Cloud className="w-5 h-5 mr-2 text-blue-600" />
                      기상 조건 분석
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-3">
                        <Thermometer className="w-5 h-5 text-red-500" />
                        <div>
                          <div className="text-sm text-gray-600">온도</div>
                          <div className="font-medium">{safetyReport.weatherConditions.temperature}°C</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Wind className="w-5 h-5 text-blue-500" />
                        <div>
                          <div className="text-sm text-gray-600">풍속</div>
                          <div className="font-medium">{safetyReport.weatherConditions.windSpeed} m/s</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Activity className="w-5 h-5 text-green-500" />
                        <div>
                          <div className="text-sm text-gray-600">습도</div>
                          <div className="font-medium">{safetyReport.weatherConditions.humidity}%</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPin className="w-5 h-5 text-purple-500" />
                        <div>
                          <div className="text-sm text-gray-600">가시거리</div>
                          <div className="font-medium">{safetyReport.weatherConditions.visibility} km</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 설비 상태 */}
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Radio className="w-5 h-5 mr-2 text-green-600" />
                      설비 상태 점검
                    </h3>
                    <div className="space-y-3">
                      {Object.entries(safetyReport.equipmentStatus).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600 capitalize">
                            {key === 'antenna' ? '안테나' : 
                             key === 'powerSupply' ? '전원공급장치' :
                             key === 'grounding' ? '접지' :
                             key === 'radiation' ? '방사선' : key}
                          </span>
                          <span className={`text-sm font-medium ${
                            value === '정상' || value === '허용치 이내' ? 'text-success-600' : 'text-danger-600'
                          }`}>
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 환경 요인 */}
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <AlertTriangle className="w-5 h-5 mr-2 text-warning-600" />
                      환경 위험 요인
                    </h3>
                    <div className="space-y-2">
                      {safetyReport.environmentalFactors.map((factor, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <XCircle className="w-4 h-4 text-warning-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 안전 수칙 */}
                  <div className="card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-primary-600" />
                      안전 수칙
                    </h3>
                    <div className="space-y-2">
                      {safetyReport.safetyMeasures.map((measure, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{measure}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI 이미지 분석 결과 */}
                  {safetyReport.imageAnalysis && (
                    <div className="card">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <Image className="w-5 h-5 mr-2 text-blue-600" />
                        AI 이미지 분석 결과
                      </h3>
                      
                      <div className="space-y-4">
                        {/* 감지된 위험요소 */}
                        <div>
                          <h4 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                            <AlertTriangle className="w-4 h-4 mr-2 text-danger-600" />
                            감지된 위험요소
                          </h4>
                          <div className="space-y-2">
                            {safetyReport.imageAnalysis.detectedHazards.map((hazard, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <XCircle className="w-4 h-4 text-danger-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{hazard}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 위험 구역 */}
                        <div>
                          <h4 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-warning-600" />
                            위험 구역
                          </h4>
                          <div className="space-y-2">
                            {safetyReport.imageAnalysis.riskAreas.map((area, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <AlertTriangle className="w-4 h-4 text-warning-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{area}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 안전 위반 사항 */}
                        <div>
                          <h4 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                            <XCircle className="w-4 h-4 mr-2 text-red-600" />
                            안전 위반 사항
                          </h4>
                          <div className="space-y-2">
                            {safetyReport.imageAnalysis.safetyViolations.map((violation, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <XCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{violation}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* 이미지 분석 기반 권장사항 */}
                        <div>
                          <h4 className="text-md font-medium text-gray-900 mb-2 flex items-center">
                            <CheckCircle className="w-4 h-4 mr-2 text-success-600" />
                            이미지 분석 기반 권장사항
                          </h4>
                          <div className="space-y-2">
                            {safetyReport.imageAnalysis.recommendations.map((rec, index) => (
                              <div key={index} className="flex items-start space-x-2">
                                <CheckCircle className="w-4 h-4 text-success-600 mt-0.5 flex-shrink-0" />
                                <span className="text-sm text-gray-700">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SafetyAnalysis
