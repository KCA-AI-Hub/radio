import React from 'react'
import { Shield, Phone, Mail, MapPin, ExternalLink } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 로고 및 설명 */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">KCA 안전 AI</h3>
                <p className="text-sm text-gray-400">무선국 검사 안전 시스템</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              AI 기술을 활용하여 무선국 검사 현장의 위험요소를 사전에 분석하고 
              안전한 검사 환경을 제공하는 시스템입니다. 검사원의 안전을 최우선으로 
              하여 효율적이고 안전한 검사 업무를 지원합니다.
            </p>
          </div>

          {/* 연락처 정보 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">연락처</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary-400" />
                <span className="text-sm text-gray-300">02-2110-6114</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary-400" />
                <span className="text-sm text-gray-300">info@kca.kr</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-primary-400 mt-1" />
                <span className="text-sm text-gray-300">
                  서울특별시 마포구 상암산로 76<br />
                  한국방송통신전파진흥원
                </span>
              </div>
            </div>
          </div>

          {/* 유용한 링크 */}
          <div>
            <h4 className="text-lg font-semibold mb-4">유용한 링크</h4>
            <div className="space-y-3">
              <a 
                href="https://www.kca.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                <span>KCA 공식 홈페이지</span>
              </a>
              <a 
                href="https://www.msit.go.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                <span>과학기술정보통신부</span>
              </a>
              <a 
                href="https://www.rra.go.kr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-gray-300 hover:text-white transition-colors duration-200"
              >
                <ExternalLink className="w-4 h-4" />
                <span>전파관리소</span>
              </a>
            </div>
          </div>
        </div>

        {/* 저작권 정보 */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © 2024 한국방송통신전파진흥원. 모든 권리 보유.
          </p>
          <p className="text-xs text-gray-500 mt-2">
            본 시스템은 무선국 검사원의 안전을 위해 개발되었습니다.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer



