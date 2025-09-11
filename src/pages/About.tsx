import React from 'react'
import { 
  Shield, 
  Users, 
  Award, 
  Globe, 
  Phone, 
  Mail, 
  MapPin,
  ExternalLink,
  TrendingUp,
  Zap,
  BarChart3,
  CheckCircle
} from 'lucide-react'

const About: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: '실시간 AI 분석',
      description: '머신러닝 알고리즘을 통해 검사 현장의 위험요소를 실시간으로 분석하고 예측합니다.'
    },
    {
      icon: Shield,
      title: '종합 안전 관리',
      description: '검사 전, 중, 후 모든 단계에서 안전을 보장하는 통합 시스템을 제공합니다.'
    },
    {
      icon: BarChart3,
      title: '데이터 기반 인사이트',
      description: '과거 검사 데이터를 분석하여 안전성 향상을 위한 인사이트를 제공합니다.'
    },
    {
      icon: Users,
      title: '전문가 지원',
      description: '무선국 검사 전문가들이 직접 참여하여 검증된 정보와 가이드를 제공합니다.'
    }
  ]

  const milestones = [
    {
      year: '2020',
      title: '시스템 기획 및 설계',
      description: '무선국 검사 안전 시스템의 필요성 인식 및 기본 설계 완료'
    },
    {
      year: '2021',
      title: 'AI 모델 개발',
      description: '위험요소 분석을 위한 머신러닝 모델 개발 및 테스트'
    },
    {
      year: '2022',
      title: '시범 운영',
      description: '선택된 검사 현장에서 시범 운영 및 피드백 수집'
    },
    {
      year: '2023',
      title: '시스템 고도화',
      description: '사용자 피드백을 반영한 시스템 개선 및 기능 확장'
    },
    {
      year: '2024',
      title: '전면 서비스',
      description: '전국 무선국 검사 현장에서 본격적인 서비스 제공'
    }
  ]

  const team = [
    {
      name: '김철수',
      position: '시스템 총괄',
      department: '정보통신기술팀',
      expertise: 'AI 시스템 설계, 무선통신 기술'
    },
    {
      name: '이영희',
      position: 'AI 모델 개발',
      department: '인공지능연구팀',
      expertise: '머신러닝, 딥러닝, 데이터 분석'
    },
    {
      name: '박민수',
      position: '안전 관리',
      department: '안전관리팀',
      expertise: '산업안전, 위험요소 분석'
    },
    {
      name: '정수진',
      position: '무선국 검사',
      department: '전파관리팀',
      expertise: '무선국 검사, 전파법규'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-600 via-blue-600 to-indigo-700 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            KCA 안전 AI 시스템
          </h1>
          <p className="text-xl md:text-2xl text-primary-100 max-w-4xl mx-auto leading-relaxed">
            한국방송통신전파진흥원이 개발한 AI 기반 무선국 검사 안전 시스템으로,
            검사원의 안전을 최우선으로 하여 효율적이고 안전한 검사 업무를 지원합니다.
          </p>
        </div>
      </section>

      {/* 시스템 소개 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              혁신적인 AI 안전 시스템
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              최신 인공지능 기술을 활용하여 무선국 검사 현장의 안전성을 혁신적으로 향상시킵니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* KCA 소개 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                한국방송통신전파진흥원
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                한국방송통신전파진흥원(KCA)은 방송통신의 발전과 전파의 효율적 이용을 도모하고, 
                방송통신사업의 건전한 발전과 이용자의 권익을 보호하기 위해 설립된 공공기관입니다.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                무선국 검사 및 전파 관리 분야에서 20년 이상의 전문성을 바탕으로, 
                AI 기술을 접목한 혁신적인 안전 시스템을 개발하여 검사원의 안전을 보장하고 
                업무 효율성을 향상시키고 있습니다.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary-600">20+</div>
                  <div className="text-sm text-gray-600">년간 전문성</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-primary-600">1,000+</div>
                  <div className="text-sm text-gray-600">검사 현장</div>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">주요 업무</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-gray-700">무선국 검사 및 인증</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-gray-700">전파 간섭 조사 및 해결</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-gray-700">방송통신 기술 연구개발</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-gray-700">전파 관리 및 정책 수립</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-success-600" />
                  <span className="text-gray-700">국제 협력 및 표준화</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 개발 과정 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              시스템 개발 과정
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              2020년부터 시작된 시스템 개발의 주요 마일스톤을 소개합니다
            </p>
          </div>

          <div className="relative">
            {/* 타임라인 라인 */}
            <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-primary-200"></div>
            
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  {/* 타임라인 포인트 */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  {/* 콘텐츠 */}
                  <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card">
                      <div className="text-2xl font-bold text-primary-600 mb-2">{milestone.year}</div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 개발팀 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              개발팀 소개
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              AI 안전 시스템 개발을 담당한 전문가들의 소개입니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.position}</p>
                <p className="text-sm text-gray-600 mb-2">{member.department}</p>
                <p className="text-xs text-gray-500">{member.expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 연락처 및 링크 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              연락처 및 추가 정보
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              더 자세한 정보나 문의사항이 있으시면 언제든 연락주세요
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 연락처 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">전화 문의</h3>
              <p className="text-gray-600 mb-2">02-2110-6114</p>
              <p className="text-sm text-gray-500">평일 09:00 - 18:00</p>
            </div>

            {/* 이메일 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">이메일 문의</h3>
              <p className="text-gray-600 mb-2">info@kca.kr</p>
              <p className="text-sm text-gray-500">24시간 접수 가능</p>
            </div>

            {/* 주소 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">주소</h3>
              <p className="text-gray-600 mb-2">서울특별시 마포구</p>
              <p className="text-sm text-gray-500">상암산로 76</p>
            </div>
          </div>

          {/* 추가 링크 */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">관련 링크</h3>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://www.kca.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 btn-secondary"
              >
                <ExternalLink className="w-4 h-4" />
                <span>KCA 공식 홈페이지</span>
              </a>
              <a
                href="https://www.msit.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 btn-secondary"
              >
                <ExternalLink className="w-4 h-4" />
                <span>과학기술정보통신부</span>
              </a>
              <a
                href="https://www.rra.go.kr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 btn-secondary"
              >
                <ExternalLink className="w-4 h-4" />
                <span>전파관리소</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About



