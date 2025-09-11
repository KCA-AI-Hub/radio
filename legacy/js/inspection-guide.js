// Inspection Guide JavaScript for KCA Safety AI System

const GUIDE_DATA = {
    broadcast: {
        title: '방송국 검사 가이드',
        icon: 'radio',
        steps: [
            {
                step: 1,
                title: '사전 준비',
                content: [
                    '검사 계획서 검토',
                    '필요 장비 및 계측기 준비',
                    '안전장비 점검 (안전모, 절연장갑, 안전화)',
                    '기상상태 확인',
                    '비상연락망 확인'
                ],
                safety: [
                    '고압 주의: 방송국은 고전압 설비가 많음',
                    'RF 노출 주의: 송신 중단 후 작업',
                    '고소작업 대비: 안전벨트 준비'
                ]
            },
            {
                step: 2,
                title: '현장 도착 및 초기 점검',
                content: [
                    '현장 안전상태 육안 점검',
                    '관계자와 작업 계획 공유',
                    '송신 중단 요청 및 확인',
                    '접근 경로 안전성 확인',
                    '응급처치 키트 비치'
                ],
                safety: [
                    '전력 차단 확인 필수',
                    '접지 상태 점검',
                    '가스 누출 여부 확인',
                    '구조물 안전성 점검'
                ]
            },
            {
                step: 3,
                title: '기술 검사',
                content: [
                    '안테나 및 급전선 점검',
                    '송신기 성능 측정',
                    '주파수 정확도 측정',
                    '전계강도 측정',
                    '혼신 여부 확인'
                ],
                safety: [
                    'RF 측정시 안전거리 유지',
                    '계측기 접지 확인',
                    '측정 중 타인 접근 금지',
                    '이상 발생시 즉시 중단'
                ]
            },
            {
                step: 4,
                title: '검사 완료 및 정리',
                content: [
                    '검사 결과 기록',
                    '이상사항 확인 및 개선사항 통보',
                    '장비 정리 및 철수',
                    '검사증명서 발급 준비',
                    '사후 관리 사항 안내'
                ],
                safety: [
                    '전원 복구 전 최종 점검',
                    '장비 손상 여부 확인',
                    '현장 정리정돈',
                    '안전사항 인계'
                ]
            }
        ]
    },
    mobile: {
        title: '이동통신기지국 검사 가이드',
        icon: 'antenna',
        steps: [
            {
                step: 1,
                title: '사전 준비',
                content: [
                    '기지국 정보 사전 조사',
                    'RF 측정 장비 준비',
                    '고소작업 안전장비 점검',
                    '통신사 협조 요청',
                    '작업 허가서 확인'
                ],
                safety: [
                    '고소작업 안전교육 이수 확인',
                    'RF 노출 안전기준 숙지',
                    '기상상태 특별 주의',
                    '추락방지장비 점검'
                ]
            },
            {
                step: 2,
                title: '현장 접근 및 안전확보',
                content: [
                    '출입통제구역 설정',
                    '안전표지판 설치',
                    '작업자 안전교육',
                    'RF 출력 중단 확인',
                    '비상계획 점검'
                ],
                safety: [
                    '타워 구조 안전성 점검',
                    '전기 안전 확인',
                    'RF 노출량 사전 측정',
                    '응급상황 대응체계 구축'
                ]
            },
            {
                step: 3,
                title: '기술 검사 수행',
                content: [
                    '안테나 성능 측정',
                    '출력 전력 측정',
                    '주파수 특성 확인',
                    '전자파 강도 측정',
                    '간섭 신호 점검'
                ],
                safety: [
                    '측정 중 RF 노출 모니터링',
                    '고소작업시 3점 지지 원칙',
                    '계측기 추락 방지',
                    '작업시간 제한 준수'
                ]
            },
            {
                step: 4,
                title: '검사 완료',
                content: [
                    '측정 데이터 검증',
                    '검사 보고서 작성',
                    '개선사항 권고',
                    '안전점검 완료 확인',
                    '향후 일정 협의'
                ],
                safety: [
                    '장비 철수시 안전 확인',
                    '현장 복구 상태 점검',
                    '안전표지 회수',
                    '최종 안전점검'
                ]
            }
        ]
    },
    amateur: {
        title: '아마추어무선국 검사 가이드',
        icon: 'tower',
        steps: [
            {
                step: 1,
                title: '검사 준비',
                content: [
                    '개국신고서 및 관련 서류 확인',
                    '소형 측정장비 준비',
                    '운용자 면담 준비',
                    '설치 환경 사전 확인',
                    '검사 일정 조율'
                ],
                safety: [
                    '가정용 전기 안전 확인',
                    '소규모 안테나 설치 상태 점검',
                    'RF 노출 기준 확인',
                    '주변 환경 안전성 검토'
                ]
            },
            {
                step: 2,
                title: '현장 검사',
                content: [
                    '무선설비 외관 점검',
                    '설치 상태 확인',
                    '접지 시설 점검',
                    '안테나 성능 측정',
                    '운용 상태 확인'
                ],
                safety: [
                    '전기 안전 기본 수칙 준수',
                    'RF 출력 적정 수준 확인',
                    '안테나 지지물 안전성 점검',
                    '주변 간섭 여부 확인'
                ]
            },
            {
                step: 3,
                title: '성능 측정',
                content: [
                    '송신 출력 측정',
                    '주파수 정확도 확인',
                    '고조파 억압도 측정',
                    '안테나 임피던스 측정',
                    '수신 감도 확인'
                ],
                safety: [
                    '측정 장비 안전 사용',
                    'RF 노출 최소화',
                    '단순 측정으로 신속 처리',
                    '운용자 안전교육'
                ]
            },
            {
                step: 4,
                title: '검사 완료',
                content: [
                    '검사 결과 설명',
                    '개선사항 안내',
                    '운용 방법 지도',
                    '검사필증 발급',
                    '향후 관리 방법 안내'
                ],
                safety: [
                    '안전 운용 방법 교육',
                    '정기 점검 방법 안내',
                    '비상시 대처 방법 설명',
                    '관련 규정 안내'
                ]
            }
        ]
    },
    marine: {
        title: '선박무선국 검사 가이드',
        icon: 'ship',
        steps: [
            {
                step: 1,
                title: '선박 접근 및 준비',
                content: [
                    '선박 출입 허가 확인',
                    '해상 기상 조건 확인',
                    '선박용 안전장비 준비',
                    '선장 및 승무원과 협의',
                    '검사 계획 수립'
                ],
                safety: [
                    '선박 승하선시 안전 주의',
                    '구명조끼 착용 필수',
                    '미끄럼 방지 안전화 착용',
                    '선박 안전규정 준수'
                ]
            },
            {
                step: 2,
                title: '선박 내 안전 확보',
                content: [
                    '작업 구역 안전 확인',
                    '비상 대피로 확인',
                    '화재 예방 조치',
                    '전기 안전 점검',
                    '작업 공간 확보'
                ],
                safety: [
                    '선박 화재 예방 특별 주의',
                    '폐쇄공간 작업 안전',
                    '전기 누전 방지',
                    '독성가스 노출 방지'
                ]
            },
            {
                step: 3,
                title: '무선설비 검사',
                content: [
                    'VHF 무선전화 점검',
                    'MF/HF 무선설비 점검',
                    'GMDSS 장비 점검',
                    '비상용 무선설비 점검',
                    '안테나 시스템 점검'
                ],
                safety: [
                    '선박 전원 시스템 이해',
                    'RF 노출 선박 특성 고려',
                    '습기 및 염분 영향 고려',
                    '진동 및 충격 안전'
                ]
            },
            {
                step: 4,
                title: '검사 완료 및 승무원 교육',
                content: [
                    '검사 결과 기록',
                    '이상사항 개선 지도',
                    '승무원 운용 교육',
                    '비상시 대응 절차 확인',
                    '검사필증 발급'
                ],
                safety: [
                    '해상 비상통신 절차 교육',
                    '장비 유지보수 방법 안내',
                    '안전 운용 수칙 교육',
                    '정기 점검 일정 안내'
                ]
            }
        ]
    }
};

function showGuideContent(type) {
    const guideData = GUIDE_DATA[type];
    if (!guideData) return;
    
    const guideContent = document.getElementById('guideContent');
    const guideTitle = document.getElementById('guideTitle');
    const guideSteps = document.getElementById('guideSteps');
    
    // Update title
    guideTitle.innerHTML = `
        <i data-lucide="${guideData.icon}"></i>
        ${guideData.title}
    `;
    
    // Generate steps content
    guideSteps.innerHTML = guideData.steps.map(step => `
        <div class="guide-step">
            <div class="step-header">
                <div class="step-number">${step.step}</div>
                <h3 class="step-title">${step.title}</h3>
            </div>
            
            <div class="step-content">
                <div class="step-checklist">
                    <h4>
                        <i data-lucide="check-square"></i>
                        검사 항목
                    </h4>
                    <ul>
                        ${step.content.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="step-safety">
                    <h4>
                        <i data-lucide="alert-triangle"></i>
                        안전 주의사항
                    </h4>
                    <ul class="safety-list">
                        ${step.safety.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `).join('');
    
    // Show content
    guideContent.style.display = 'block';
    
    // Scroll to content
    guideContent.scrollIntoView({ behavior: 'smooth' });
    
    // Re-initialize icons
    lucide.createIcons();
}

function hideGuideContent() {
    const guideContent = document.getElementById('guideContent');
    guideContent.style.display = 'none';
    
    // Scroll back to guide types
    const guideTypesSection = document.querySelector('.guide-types-section');
    guideTypesSection.scrollIntoView({ behavior: 'smooth' });
}

// Additional CSS for inspection guide
const inspectionGuideStyles = `
    <style>
        /* Guide Types Section */
        .guide-types-section {
            padding: 3rem 0;
            background-color: white;
        }
        
        .guide-types-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
        }
        
        .guide-type-card {
            background-color: white;
            border: 2px solid var(--gray-200);
            border-radius: 0.75rem;
            padding: 2rem;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .guide-type-card:hover {
            border-color: var(--primary-500);
            box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
            transform: translateY(-2px);
        }
        
        .guide-icon {
            width: 4rem;
            height: 4rem;
            background-color: var(--primary-100);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 1rem;
        }
        
        .guide-icon i {
            width: 2rem;
            height: 2rem;
            color: var(--primary-600);
        }
        
        .guide-type-card h3 {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--gray-900);
            margin-bottom: 0.5rem;
        }
        
        .guide-type-card p {
            color: var(--gray-600);
            line-height: 1.5;
        }
        
        /* Guide Content Section */
        .guide-content-section {
            padding: 3rem 0;
            background-color: var(--gray-50);
        }
        
        .guide-content-container {
            max-width: 56rem;
            margin: 0 auto;
        }
        
        .guide-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background-color: white;
            padding: 1.5rem 2rem;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            margin-bottom: 2rem;
        }
        
        .guide-header h2 {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--gray-900);
            margin: 0;
        }
        
        .guide-header i {
            width: 1.5rem;
            height: 1.5rem;
            color: var(--primary-600);
        }
        
        .guide-step {
            background-color: white;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
            margin-bottom: 1.5rem;
            overflow: hidden;
        }
        
        .step-header {
            display: flex;
            align-items: center;
            gap: 1rem;
            background-color: var(--primary-50);
            padding: 1.5rem 2rem;
            border-bottom: 1px solid var(--primary-200);
        }
        
        .step-number {
            width: 2.5rem;
            height: 2.5rem;
            background-color: var(--primary-600);
            color: white;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 700;
            font-size: 1.125rem;
            flex-shrink: 0;
        }
        
        .step-title {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--gray-900);
            margin: 0;
        }
        
        .step-content {
            padding: 2rem;
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        
        .step-checklist h4,
        .step-safety h4 {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-size: 1rem;
            font-weight: 600;
            color: var(--gray-900);
            margin-bottom: 1rem;
        }
        
        .step-checklist i {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--success-600);
        }
        
        .step-safety i {
            width: 1.25rem;
            height: 1.25rem;
            color: var(--warning-600);
        }
        
        .step-checklist ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .step-checklist li {
            display: flex;
            align-items: flex-start;
            gap: 0.5rem;
            padding: 0.5rem 0;
            border-bottom: 1px solid var(--gray-100);
        }
        
        .step-checklist li:before {
            content: "✓";
            color: var(--success-600);
            font-weight: 600;
            flex-shrink: 0;
            margin-top: 0.125rem;
        }
        
        .safety-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .safety-list li {
            display: flex;
            align-items: flex-start;
            gap: 0.5rem;
            padding: 0.5rem 0;
            border-bottom: 1px solid var(--warning-100);
            background-color: var(--warning-50);
            padding: 0.75rem;
            border-radius: 0.375rem;
            margin-bottom: 0.5rem;
        }
        
        .safety-list li:before {
            content: "⚠";
            color: var(--warning-600);
            font-weight: 600;
            flex-shrink: 0;
            margin-top: 0.125rem;
        }
        
        /* Safety Rules Section */
        .safety-rules-section {
            padding: 4rem 0;
            background-color: white;
        }
        
        .safety-rules-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        
        .safety-rule-card {
            background-color: white;
            border: 1px solid var(--gray-200);
            border-radius: 0.5rem;
            padding: 2rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .rule-icon {
            width: 3rem;
            height: 3rem;
            background-color: var(--primary-100);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 1rem;
        }
        
        .rule-icon i {
            width: 1.5rem;
            height: 1.5rem;
            color: var(--primary-600);
        }
        
        .safety-rule-card h3 {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--gray-900);
            margin-bottom: 1rem;
        }
        
        .safety-rule-card ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .safety-rule-card li {
            display: flex;
            align-items: flex-start;
            gap: 0.5rem;
            padding: 0.5rem 0;
            color: var(--gray-600);
        }
        
        .safety-rule-card li:before {
            content: "•";
            color: var(--primary-600);
            font-weight: 600;
            flex-shrink: 0;
        }
        
        /* Emergency Section */
        .emergency-section {
            padding: 3rem 0;
            background-color: var(--danger-50);
            border-top: 3px solid var(--danger-500);
        }
        
        .emergency-container {
            max-width: 48rem;
            margin: 0 auto;
            text-align: center;
        }
        
        .emergency-header h2 {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.75rem;
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--danger-700);
            margin-bottom: 2rem;
        }
        
        .emergency-header i {
            width: 1.5rem;
            height: 1.5rem;
        }
        
        .emergency-contacts {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1rem;
        }
        
        .emergency-contact {
            display: flex;
            align-items: center;
            gap: 1rem;
            background-color: white;
            padding: 1.5rem;
            border-radius: 0.5rem;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .contact-icon {
            width: 3rem;
            height: 3rem;
            background-color: var(--danger-100);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
        }
        
        .contact-icon i {
            width: 1.5rem;
            height: 1.5rem;
            color: var(--danger-600);
        }
        
        .contact-info {
            text-align: left;
        }
        
        .contact-info h3 {
            font-size: 1.5rem;
            font-weight: 700;
            color: var(--danger-700);
            margin: 0 0 0.25rem 0;
        }
        
        .contact-info p {
            color: var(--gray-600);
            margin: 0;
        }
        
        /* Responsive Design */
        @media (min-width: 640px) {
            .guide-types-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .step-content {
                grid-template-columns: 1fr 1fr;
            }
            
            .safety-rules-grid {
                grid-template-columns: repeat(2, 1fr);
            }
            
            .emergency-contacts {
                grid-template-columns: repeat(3, 1fr);
            }
        }
        
        @media (min-width: 1024px) {
            .guide-types-grid {
                grid-template-columns: repeat(4, 1fr);
            }
            
            .safety-rules-grid {
                grid-template-columns: repeat(4, 1fr);
            }
        }
    </style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', inspectionGuideStyles);

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Inspection Guide initialized');
});