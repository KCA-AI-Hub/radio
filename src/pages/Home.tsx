import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, 
  AlertTriangle, 
  Radio, 
  TrendingUp, 
  Users, 
  Clock,
  CheckCircle,
  Zap,
  BarChart3,
  MapPin
} from 'lucide-react'
import WeatherWidget from '../components/WeatherWidget'

const Home: React.FC = () => {
  const features = [
    {
      icon: AlertTriangle,
      title: 'AI 위험요소 분석',
      description: '머신러닝 알고리즘을 통해 검사 현장의 잠재적 위험을 사전에 분석하고 예측합니다.',
      color: 'text-danger-600'
    },
    {
      icon: Shield,
      title: '실시간 안전 모니터링',
      description: '검사 현장의 안전 상태를 실시간으로 모니터링하고 즉시 알림을 제공합니다.',
      color: 'text-primary-600'
    },
    {
      icon: Radio,
      title: '전문 검사 가이드',
      description: '무선국 유형별 맞춤형 검사 절차와 안전 수칙을 제공합니다.',
      color: 'text-success-600'
    },
    {
      icon: TrendingUp,
      title: '데이터 기반 인사이트',
      description: '과거 검사 데이터를 분석하여 안전성 향상을 위한 인사이트를 제공합니다.',
      color: 'text-warning-600'
    }
  ]

  const stats = [
    { label: '분석된 검사 현장', value: '2,847', icon: BarChart3 },
    { label: '예방된 사고', value: '156', icon: CheckCircle },
    { label: '검사원 보호', value: '1,200+', icon: Users },
    { label: '응답 시간', value: '< 3초', icon: Clock }
  ]

  return (
    <div className="min-h-screen">
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-50 via-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              AI로 더 안전한
              <span className="text-primary-600 block">무선국 검사</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              한국방송통신전파진흥원의 AI 기술이 검사 현장의 위험요소를 사전에 분석하여
              검사원의 안전을 보호합니다. 실시간 모니터링과 예측 분석으로 
              안전한 검사 환경을 만들어갑니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/safety-analysis"
                className="btn-primary text-lg px-8 py-3 flex items-center justify-center space-x-2"
              >
                <Zap className="w-5 h-5" />
                <span>안전 분석 시작하기</span>
              </Link>
              <Link
                to="/inspection-guide"
                className="btn-secondary text-lg px-8 py-3 flex items-center justify-center space-x-2"
              >
                <Radio className="w-5 h-5" />
                <span>검사 가이드 보기</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 통계 섹션 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 실시간 기상 정보 섹션 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
              <MapPin className="w-8 h-8 mr-3 text-primary-600" />
              실시간 기상 정보
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              검사 현장의 실시간 기상 정보를 확인하고 안전한 검사 계획을 수립하세요.
            </p>
          </div>
          
          <div className="max-w-md mx-auto">
            <WeatherWidget location="서울특별시" />
          </div>
          
          <div className="text-center mt-8">
            <p className="text-sm text-gray-500">
              💡 <strong>팁:</strong> 안전 분석 페이지에서 특정 위치의 기상 정보를 확인할 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* 주요 기능 섹션 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              AI 기반 안전 관리 시스템
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              최신 인공지능 기술을 활용하여 무선국 검사 현장의 안전성을 혁신적으로 향상시킵니다
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <div key={index} className="card hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-gray-100 ${feature.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            지금 바로 안전한 검사를 시작하세요
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            AI 기술이 검사 현장의 모든 위험요소를 분석하고 예측하여 
            검사원의 안전을 보장합니다
          </p>
          <Link
            to="/safety-analysis"
            className="inline-flex items-center space-x-2 bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg text-lg transition-colors duration-200"
          >
            <Shield className="w-5 h-5" />
            <span>무료 안전 분석 받기</span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
