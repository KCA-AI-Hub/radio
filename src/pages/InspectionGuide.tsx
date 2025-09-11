import React, { useState } from 'react'
import { 
  Radio, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  BookOpen,
  FileText,
  Download,
  Search,
  Filter,
  ChevronDown,
  ChevronRight
} from 'lucide-react'

interface InspectionGuide {
  id: string
  title: string
  category: string
  riskLevel: 'low' | 'medium' | 'high'
  content: string
  safetyChecklist: string[]
  requiredEquipment: string[]
  precautions: string[]
  emergencyProcedures: string[]
}

const InspectionGuide: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [expandedGuides, setExpandedGuides] = useState<Set<string>>(new Set())

  const categories = [
    { id: 'all', name: '전체', count: 0 },
    { id: 'broadcasting', name: '방송용 무선국', count: 0 },
    { id: 'mobile', name: '이동통신 기지국', count: 0 },
    { id: 'aviation', name: '항공무선국', count: 0 },
    { id: 'maritime', name: '해상무선국', count: 0 },
    { id: 'amateur', name: '아마추어무선국', count: 0 }
  ]

  const inspectionGuides: InspectionGuide[] = [
    {
      id: 'broadcasting-1',
      title: '방송용 무선국 검사 가이드',
      category: 'broadcasting',
      riskLevel: 'high',
      content: '방송용 무선국은 높은 전력과 복잡한 설비로 구성되어 있어 검사 시 특별한 주의가 필요합니다.',
      safetyChecklist: [
        '개인보호장비(PPE) 착용 확인',
        '전기 설비 안전 상태 점검',
        '방사선 노출량 측정',
        '접지 상태 확인',
        '비상 정지 장치 작동 테스트'
      ],
      requiredEquipment: [
        '방사선 측정기',
        '전기 측정기',
        '안전헬멧 및 안전화',
        '고소작업 안전벨트',
        '응급구호키트'
      ],
      precautions: [
        '고전압 작업 시 절연장갑 착용 필수',
        '방사선 노출 시간 최소화',
        '2인 이상 동반 작업',
        '기상 조건 확인 후 작업'
      ],
      emergencyProcedures: [
        '전기 감전 시 전원 차단',
        '방사선 노출 시 즉시 대피',
        '119 신고 및 응급처치',
        '사고 현장 보존'
      ]
    },
    {
      id: 'mobile-1',
      title: '이동통신 기지국 검사 가이드',
      category: 'mobile',
      riskLevel: 'medium',
      content: '이동통신 기지국은 도시 지역에 밀집되어 있어 접근성과 안전성이 중요합니다.',
      safetyChecklist: [
        '기지국 접근 경로 안전성 확인',
        '전기 설비 상태 점검',
        '안테나 설치 상태 확인',
        '방화 시설 점검',
        '환경 영향 평가'
      ],
      requiredEquipment: [
        '전기 측정기',
        '안전헬멧',
        '작업복 및 안전화',
        '통신장비',
        '안전 표지판'
      ],
      precautions: [
        '고소작업 시 안전벨트 사용',
        '전기 작업 시 절연장갑 착용',
        '작업 구역 경계 설정',
        '주변 환경 보호'
      ],
      emergencyProcedures: [
        '전기 사고 시 전원 차단',
        '고소 낙하 시 응급처치',
        '119 신고 및 현장 대피',
        '사고 보고서 작성'
      ]
    },
    {
      id: 'aviation-1',
      title: '항공무선국 검사 가이드',
      category: 'aviation',
      riskLevel: 'high',
      content: '항공무선국은 항공 안전에 직접적인 영향을 미치므로 정밀하고 신중한 검사가 필요합니다.',
      safetyChecklist: [
        '항공기 운항 일정 확인',
        '전자파 간섭 측정',
        '신호 품질 테스트',
        '비상 전원 시스템 점검',
        '통신 품질 검증'
      ],
      requiredEquipment: [
        '전자파 측정기',
        '신호 분석기',
        '안전헬멧 및 반사복',
        '통신장비',
        '비상구호키트'
      ],
      precautions: [
        '항공기 운항 시간 외 작업',
        '전자파 노출 최소화',
        '정밀 측정 장비 사용',
        '기상 조건 확인'
      ],
      emergencyProcedures: [
        '통신 장애 시 즉시 복구',
        '비상 전원 시스템 가동',
        '관제소에 상황 보고',
        '항공기 운항 영향 최소화'
      ]
    },
    {
      id: 'maritime-1',
      title: '해상무선국 검사 가이드',
      category: 'maritime',
      riskLevel: 'medium',
      content: '해상무선국은 해양 환경의 특수성으로 인해 부식 방지와 방수 설계가 중요합니다.',
      safetyChecklist: [
        '부식 상태 점검',
        '방수 성능 테스트',
        '안테나 설치 상태 확인',
        '전원 공급 시스템 점검',
        '통신 품질 측정'
      ],
      requiredEquipment: [
        '부식 측정기',
        '방수 테스트 장비',
        '안전헬멧 및 구명조끼',
        '해양용 통신장비',
        '부식 방지제'
      ],
      precautions: [
        '해양 환경 보호',
        '부식 방지 처리',
        '안전한 접근 경로 확보',
        '기상 및 조수 상태 확인'
      ],
      emergencyProcedures: [
        '통신 장애 시 즉시 복구',
        '해양 사고 시 구조 신호',
        '관련 기관에 상황 보고',
        '환경 오염 방지'
      ]
    },
    {
      id: 'amateur-1',
      title: '아마추어무선국 검사 가이드',
      category: 'amateur',
      riskLevel: 'low',
      content: '아마추어무선국은 상대적으로 낮은 전력을 사용하지만 안전 수칙 준수가 중요합니다.',
      safetyChecklist: [
        '전력 출력 확인',
        '안테나 설치 상태 점검',
        '접지 상태 확인',
        '주변 환경 영향 평가',
        '운영 허가증 확인'
      ],
      requiredEquipment: [
        '전력 측정기',
        '안테나 분석기',
        '기본 안전장비',
        '운영 허가증',
        '검사 체크리스트'
      ],
      precautions: [
        '허가된 주파수 사용',
        '적정 전력 출력 유지',
        '주변 전자기기 간섭 방지',
        '안전한 안테나 설치'
      ],
      emergencyProcedures: [
        '통신 장애 시 즉시 점검',
        '안전 문제 발견 시 사용 중단',
        '관련 규정 준수',
        '정기 점검 실시'
      ]
    }
  ]

  // 카테고리별 개수 계산
  categories.forEach(category => {
    if (category.id === 'all') {
      category.count = inspectionGuides.length
    } else {
      category.count = inspectionGuides.filter(guide => guide.category === category.id).length
    }
  })

  const filteredGuides = inspectionGuides.filter(guide => {
    const matchesSearch = guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         guide.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || guide.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const toggleGuide = (guideId: string) => {
    const newExpanded = new Set(expandedGuides)
    if (newExpanded.has(guideId)) {
      newExpanded.delete(guideId)
    } else {
      newExpanded.add(guideId)
    }
    setExpandedGuides(newExpanded)
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-success-600 bg-success-50 border-success-200'
      case 'medium': return 'text-warning-600 bg-warning-50 border-warning-200'
      case 'high': return 'text-danger-600 bg-danger-50 border-danger-200'
      default: return 'text-gray-600 bg-gray-50 border-gray-200'
    }
  }

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case 'low': return '낮음'
      case 'medium': return '보통'
      case 'high': return '높음'
      default: return '알 수 없음'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 페이지 헤더 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            무선국 검사 가이드
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            무선국 유형별 전문 검사 가이드와 안전 수칙을 제공합니다.
            검사 전 반드시 해당 가이드를 확인하여 안전한 검사를 진행하세요.
          </p>
        </div>

        {/* 검색 및 필터 */}
        <div className="card mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="검사 가이드 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 가이드 목록 */}
        <div className="space-y-6">
          {filteredGuides.map((guide) => (
            <div key={guide.id} className="card">
              <div 
                className="flex items-center justify-between cursor-pointer"
                onClick={() => toggleGuide(guide.id)}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-primary-100 rounded-lg">
                    <Radio className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{guide.title}</h3>
                    <p className="text-sm text-gray-600">{guide.content}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskLevelColor(guide.riskLevel)}`}>
                    {getRiskLevelText(guide.riskLevel)}
                  </div>
                  {expandedGuides.has(guide.id) ? (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </div>

              {expandedGuides.has(guide.id) && (
                <div className="mt-6 pt-6 border-t border-gray-200 space-y-6">
                  {/* 안전 체크리스트 */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                      <CheckCircle className="w-4 h-4 mr-2 text-success-600" />
                      안전 체크리스트
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {guide.safetyChecklist.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-success-600" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 필요 장비 */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                      <Shield className="w-4 h-4 mr-2 text-primary-600" />
                      필요 장비
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {guide.requiredEquipment.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Shield className="w-4 h-4 text-primary-600" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 주의사항 */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                      <AlertTriangle className="w-4 h-4 mr-2 text-warning-600" />
                      주의사항
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {guide.precautions.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-warning-600" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 비상 절차 */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3 flex items-center">
                      <XCircle className="w-4 h-4 mr-2 text-danger-600" />
                      비상 절차
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {guide.emergencyProcedures.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <XCircle className="w-4 h-4 text-danger-600" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 다운로드 버튼 */}
                  <div className="pt-4 border-t border-gray-200">
                    <button className="btn-secondary flex items-center space-x-2">
                      <Download className="w-4 h-4" />
                      <span>가이드 PDF 다운로드</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* 검색 결과가 없을 때 */}
        {filteredGuides.length === 0 && (
          <div className="card text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              검색 결과가 없습니다
            </h3>
            <p className="text-gray-500">
              다른 검색어나 카테고리를 선택해보세요.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default InspectionGuide



