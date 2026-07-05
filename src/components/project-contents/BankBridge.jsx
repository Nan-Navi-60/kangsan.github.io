import { Section } from '../ui/Section';
import { Item } from '../ui/Item';
import Mermaid from '../ui/Mermaid';
import ProjectImage from '../ui/ProjectImage';
import Code from '../ui/Code';

export default async function ProjectDetail() {
    return (
        <div className="project-detail-container">
            <h1 className="detail-title">BaaS 기반 은행대리업 중계 플랫폼 (BankBridge)</h1>

            <div style={{
                display: 'flex',
                gap: '2vw',
                marginBottom: '3vw',
                fontSize: 'clamp(14px, 1.2vw, 18px)',
                color: '#4e5066',
                borderBottom: '2px solid rgba(40, 41, 62, 0.08)',
                paddingBottom: '1.5vw',
                flexWrap: 'wrap'
            }}>
                <span><strong>참여 역할:</strong> Project Manager (PM) 기획 및 공통 설계</span>
                <span><strong>개발 기간:</strong> 2026.04 ~ 2026.06 (8주, MVP)</span>
                <span><strong>팀 구성:</strong> PM 1명, PL 1명, 팀원 3명</span>
            </div>

            <Section title={'INDEX'}>
                <Item subTitle={'금융 소외 문제를 해결하는 BaaS 중계 플랫폼 기획'}>
                    <p>1. <strong>[비즈니스 모델 기획]</strong> 시중은행 지점 폐쇄 대응을 위한 우체국·상호금융 창구 대리업 모델 구상 및 규제 분석</p>
                    <p>2. <strong>[컴플라이언스 설계]</strong> 은행법 제43조의20(손해배상책임)에 따른 위탁은행의 리스크 방어를 위한 mTLS + JWS + E2EE 3중 보안 구조화</p>
                    <p>3. <strong>[사용자 경험 조율]</strong> 장시간 소요 여신(대출) 프로세스 처리를 위한 SSE 실시간 푸시 및 Webhook 흐름 기획</p>
                    <p>4. <strong>[데이터 정합성 및 안전성]</strong> 금융 사고 예방을 위한 멱등성(Idempotency-Key) 및 전 구간 거래 추적(Trace-ID) 아키텍처 스펙 정의</p>
                </Item>
            </Section>

            <Section title={'INTRODUCE'}>
                <Item subTitle={'PM(Project Manager) 리스크 분석 및 금융 컴플라이언스 설계'}>
                    <p>
                        본 프로젝트의 기획자이자 PM으로서, 단순 기능 구현을 넘어 <strong>은행법 개정안(은행대리업) 및 관련 금융 규제 리스크를 분석</strong>하고 이를 시스템 아키텍처 핵심 요건으로 정의했습니다.
                    </p>
                    <p>
                        특히 은행의 '관리·감독 주의 의무'를 입증하여 금융 사고 시 면책력을 가질 수 있도록 <strong>부인방지 JWS 서명</strong>, 플랫폼이 고객 민감 정보를 취득할 수 없는 <strong>Zero-Knowledge Pass-through</strong> 구조를 제안하고 상세 스펙을 관리했습니다.
                    </p>
                </Item>
                <Item subTitle={'주요 금융 법령 반영 및 기술 요건 정의'}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5vw', marginTop: '1vw' }}>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>은행법 개정안 (은행대리업)</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>은행법 제43조의20에 따른 위탁은행의 손해배상책임 리스크 방어 요건. 사고 발생 시 은행의 '관리·감독 주의 의무'를 증명할 수 있는 부인방지 로그 파이프라인 설계</p>
                        </div>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>전자금융거래법</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>거래의 안전성과 신뢰성을 위해 구간 보안(mTLS) 및 요청 위변조 방지(JWS 전자서명) 기술 스펙화</p>
                        </div>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>개인정보보호법</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>고객 주민번호 및 비밀번호의 DB 암호화(AES-256) 저장 및 로그 마스킹 처리 가이드라인 제정</p>
                        </div>
                    </div>
                </Item>
            </Section>

            <Section title={'PROGRESS'}>
                <Item subTitle={'8주간의 프로젝트 WBS 및 마일스톤'}>
                    <p>주제 선정 및 리스크 분석부터 설계, 코어 기능 개발, AWS 클라우드 배포와 최종 안정화까지의 주차별 WBS 진행 흐름입니다.</p>
                    <Mermaid chart={`
gantt
    title 프로젝트 진행 로드맵 (WBS)
    dateFormat YY/MM/DD
    axisFormat %m/%d
    
    section 기획 및 설계
    주제 선정 및 해외 규정 분석 :26/04/23, 26/05/06
    와이어프레임 & 아키텍처 설계 :26/04/30, 26/05/06
    기능명세 및 DB/ERD 설계     :26/05/07, 26/05/13
    
    section 핵심 기능 개발
    AI Context 및 기본기능 개발   :26/05/14, 26/05/20
    로그인/이체/출금 코어 개발     :26/05/21, 26/05/27
    비동기 대출 & RAG 챗봇 구현    :26/05/28, 26/06/03
    
    section 배포 및 안정화
    의존성 통일 및 AWS 배포 설정  :26/06/04, 26/06/10
    테스트 & 화면 UI 리팩토링      :26/06/11, 26/06/17
                    `} />
                </Item>
                <Item subTitle={'주차별 업무 정리 및 진척 관리'}>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85em', textAlign: 'left', marginTop: '1vw' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'rgba(0,0,0,0.03)', borderBottom: '2px solid rgba(0,0,0,0.08)' }}>
                                    <th style={{ padding: '0.8vw', width: '12%' }}>구분</th>
                                    <th style={{ padding: '0.8vw', width: '38%' }}>진행 내용 및 현황</th>
                                    <th style={{ padding: '0.8vw', width: '25%' }}>이슈 및 리스크</th>
                                    <th style={{ padding: '0.8vw', width: '25%' }}>해결 및 다음 계획</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>1주차<br/>(04.23~04.29)</td>
                                    <td style={{ padding: '0.8vw' }}>주제 선정 및 비즈니스 리서치 진행 (기획 시작)</td>
                                    <td style={{ padding: '0.8vw' }}>은행대리업이라는 신규 금융 키워드 관련 국내 레퍼런스 부족</td>
                                    <td style={{ padding: '0.8vw' }}>해외 BaaS 및 대리업 사례 조사로 규정 확인 및 서비스 모델 기획 수립</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>2주차<br/>(04.30~05.06)</td>
                                    <td style={{ padding: '0.8vw' }}>서비스 기능 취합 및 멘토링 진행, 와이어프레임 작성 및 중계 아키텍처 다이어그램 제작</td>
                                    <td style={{ padding: '0.8vw' }}>단순 BaaS 제공에서 중계 플랫폼으로 기획 변경, 신규 통신 환경 설계 필요</td>
                                    <td style={{ padding: '0.8vw' }}>아키텍처 고도화, CI/CD 배포 계획 구체화, 모니터링 데이터 분석을 통한 DB 기본 설계</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>3주차<br/>(05.07~05.13)</td>
                                    <td style={{ padding: '0.8vw' }}>BaaS 기능별 상세 프로세스 정의, 기능 명세서 완성 및 개발 뼈대 구축</td>
                                    <td style={{ padding: '0.8vw' }}>실시간 관제를 위한 AWS CloudWatch 및 관련 솔루션의 고비용 문제</td>
                                    <td style={{ padding: '0.8vw' }}>비용 최소화를 위해 Prometheus+Grafana 오픈소스 도입 결정, AI 에이전트 개발 협업 설정</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>4주차<br/>(05.14~05.20)</td>
                                    <td style={{ padding: '0.8vw' }}>공통 AI Context(FE/BE 개발 규칙) 정의서 작성 및 UI 디자인, 개발 돌입</td>
                                    <td style={{ padding: '0.8vw' }}>E2EE 암호화 스펙(Web Crypto API) 선정 및 LLM Context 일관성 유지 리스크</td>
                                    <td style={{ padding: '0.8vw' }}>JWS/JWE 하이브리드 암호화 규격 수립, 프론트엔드/백엔드 본 개발 본격화</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>5주차<br/>(05.21~05.27)</td>
                                    <td style={{ padding: '0.8vw' }}>코어 기능 개발 (이체, 출금, 조회, 로그인 및 JWT 세션 제어, 사원 등록/관리)</td>
                                    <td style={{ padding: '0.8vw' }}>거래 데이터 암복호화 지연 시간 및 CI/CD 인프라 파이프라인 연동 오류</td>
                                    <td style={{ padding: '0.8vw' }}>공개키 캐싱 적용으로 암호화 부하 완화, 빌드/배포 워크플로우 최적화 및 리팩토링 수립</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>6주차<br/>(05.28~06.03)</td>
                                    <td style={{ padding: '0.8vw' }}>임시 RAG 탑재, 모니터링 로그 수집기 연결, 대출 SSE 심사 기능 개발 완료</td>
                                    <td style={{ padding: '0.8vw' }}>UI 컴포넌트 난립, 이체 트랜잭션 도메인 경계 모호, Log 데이터 유실 현상</td>
                                    <td style={{ padding: '0.8vw' }}>이체 프로세스 코어 뱅킹 이관 논의 개시, Fluent Bit 로그 수집 세부 조정, 멱등성 보장 도입</td>
                                </tr>
                                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>7주차<br/>(06.04~06.10)</td>
                                    <td style={{ padding: '0.8vw' }}>logback AOP 연동, UI 컴포넌트 공통화/의존성 통일, AWS 클라우드 배포 진행</td>
                                    <td style={{ padding: '0.8vw' }}>배포 환경 로그인 실패, CloudFront SSL 인증서, VPN 연결 터널링 오작동</td>
                                    <td style={{ padding: '0.8vw' }}>쿠키 세션 CORS 이슈 수정, WireGuard 터널링 라우팅 테이블 재설정으로 On-Premises 연동 해결</td>
                                </tr>
                                <tr>
                                    <td style={{ padding: '0.8vw', fontWeight: 'bold' }}>8주차<br/>(06.11~06.17)</td>
                                    <td style={{ padding: '0.8vw' }}>단위 및 통합 테스팅 진행, 프론트엔드 코드 리팩토링, 발표 자료 제작 및 최종 문서화</td>
                                    <td style={{ padding: '0.8vw' }}>배포용 도메인 인증서 갱신 오류, 서버 빌드 시 인스턴스 메모리 및 디스크 용량 한계</td>
                                    <td style={{ padding: '0.8vw' }}>임시 빌드 파일 정리 자동화 스크립트 작성, 빌드 프로세스 메모리 상한선 조정으로 무한 재빌드 해결</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </Item>
            </Section>

            <Section title={'VISUAL'}>
                <Item subTitle={'실제 서비스 메인 화면'}>
                    <p>우체국/상호금융 창구 직원이 다수 은행의 BaaS API를 처리하는 중계 플랫폼 화면과 로그/메트릭을 수집해 관제하는 모니터링 시스템 화면입니다.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2vw', marginTop: '1vw' }}>
                        <div>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '0.95em' }}>💻 중계 플랫폼 대행 단말 메인</h4>
                            <ProjectImage src={'/img/projectImg/BankBridge/platform_main.png'} alt='중계 플랫폼 메인 화면' />
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '0.95em' }}>📊 실시간 로그/메트릭 관제 메인</h4>
                            <ProjectImage src={'/img/projectImg/BankBridge/monitoring_main.png'} alt='모니터링 메인 화면' />
                        </div>
                    </div>
                </Item>
                <Item subTitle={'구현 페이지 및 실제 서비스 시연 동영상'}>
                    <p>창구 단말 화면 및 관리자 대시보드 구동 영상입니다.</p>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2vw', marginTop: '2vw' }}>
                        
                        {/* 계좌 조회 및 이체 */}
                        <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1vw', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '1.1em' }}>🎬 계좌 조회 & 이체 서비스</h4>
                            <video controls muted playsInline style={{ width: '100%', borderRadius: '6px', marginBottom: '1vw' }}>
                                <source src="https://github.com/user-attachments/assets/67e48fdb-0f1e-4501-aa3d-783009f5824c" type="video/mp4" />
                                브라우저가 비디오를 지원하지 않습니다.
                            </video>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                수취인 계좌 실시간 조회, 핀패드 모달을 통한 비밀번호 2차 인증, 타행 이체 비동기 폴링 처리와 결과 영수증 PDF 출력 과정을 담은 데모입니다.
                            </p>
                        </div>

                        {/* 출금 및 대출 */}
                        <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1vw', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '1.1em' }}>🎬 출금 & 대출 신청 (SSE 실시간 심사)</h4>
                            <video controls muted playsInline style={{ width: '100%', borderRadius: '6px', marginBottom: '1vw' }}>
                                <source src="https://github.com/user-attachments/assets/eeb1aace-28dd-4856-be3a-fd172db2237f" type="video/mp4" />
                                브라우저가 비디오를 지원하지 않습니다.
                            </video>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                대출 서류 제출 및 SSE 기반 실시간 비동기 심사 수신, 금리/한도별 대출 상품 비교 및 약관 강제 스크롤 동의 플로우 시연입니다.
                            </p>
                        </div>

                        {/* 모니터링 로그 및 관제 */}
                        <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1vw', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '1.1em' }}>🎬 모니터링 관제 & 로그 추적</h4>
                            <video controls muted playsInline style={{ width: '100%', borderRadius: '6px', marginBottom: '1vw' }}>
                                <source src="https://github.com/user-attachments/assets/8e98a283-d927-4e09-8b03-bc81de6cb7ab" type="video/mp4" />
                                브라우저가 비디오를 지원하지 않습니다.
                            </video>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                전체 거래 로그의 Trace-ID 기반 실시간 통합 검색, 이상 거래(위험도 별 필터링 및 색상 코드) 추적, 그리고 대시보드 관제 동작 시연입니다.
                            </p>
                        </div>

                        {/* 업무 보조 AI 챗봇 */}
                        <div style={{ background: 'rgba(0,0,0,0.02)', padding: '1vw', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.04)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '1.1em' }}>🎬 RAG 기반 업무 지원 AI 챗봇</h4>
                            <video controls muted playsInline style={{ width: '100%', borderRadius: '6px', marginBottom: '1vw' }}>
                                <source src="https://github.com/user-attachments/assets/bb126781-ce40-4d11-8caf-13f4b7bb8beb" type="video/mp4" />
                                브라우저가 비디오를 지원하지 않습니다.
                            </video>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                대리 대행기관 직원이 복잡한 금융 약관이나 가이드를 즉시 파악할 수 있도록 제공하는 RAG 기반 실시간 대출 규정 Q&A 기능입니다.
                            </p>
                        </div>

                    </div>
                </Item>
            </Section>

            <Section title={'FLOWCHART'}>
                <Item subTitle={'AWS 하이브리드 아키텍처 설계 (운영 / 테스트 격리)'}>
                    <p>
                        본 서비스는 AWS 클라우드 인프라(중계 플랫폼 및 모니터링)와 온프레미스 망(은행 코어 시스템)이 WireGuard VPN 기반 내부 터널로 안전하게 연결된 구조입니다.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2vw', marginTop: '1vw', marginBottom: '1.5vw' }}>
                        <div>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '0.9em' }}>AWS 운영(Production) 아키텍처</h4>
                            <ProjectImage src={'/img/projectImg/BankBridge/prod_architecture.png'} alt='AWS 운영 아키텍처' />
                        </div>
                        <div>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '0.9em' }}>AWS 테스트(Test) 아키텍처</h4>
                            <ProjectImage src={'/img/projectImg/BankBridge/test_architecture.png'} alt='AWS 테스트 아키텍처' />
                        </div>
                    </div>
                </Item>
                <Item subTitle={'전체 비즈니스 프로세스 모델 및 트랜잭션 보안 설계'}>
                    <p>
                        단말(대행기관)에서 중계 플랫폼을 거쳐 시중은행 코어 원장까지 연동되는 전체 서비스 아키텍처 및 데이터 보호 모델입니다.
                    </p>
                    <ProjectImage
                        src={'/img/projectImg/BankBridge/비즈니스 프로세스 모델.png'}
                        alt='비즈니스 프로세스 모델'
                    />
                </Item>
                <Item subTitle={'시스템 3대 핵심 모듈의 구조적 역할 분리 (PM 설계 요건)'}>
                    <p>
                        금융 사고 시의 책임 면책 소명 자료 확보와 성능 부하 격리를 위해 시스템 아키텍처 상에서 3대 핵심 모듈을 물리적/논리적으로 엄격히 분리하도록 설계했습니다.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5vw', marginTop: '1vw' }}>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>🚀 BaaS 중계 플랫폼 (Platform)</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                창구 단말기 인증, JWS 서명 검증, 은행 BaaS API 중계를 담당합니다. 고객의 민감 정보를 절대 복호화하지 않고 암호문 그대로 은행에 전달하여 플랫폼 내부 유출 위험을 원천 차단(Zero-Knowledge)합니다.
                            </p>
                        </div>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>🏦 온프레미스 은행 코어 (Bank Core)</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                실제 원장 데이터를 관리하고 이체·출금·조회·대출 업무를 BaaS API 형태로 제공하는 핵심 시스템입니다. 중계 플랫폼이 전달한 암호문을 은행 내부 RSA 개인키로 안전하게 복호화하여 처리합니다.
                            </p>
                        </div>
                        <div style={{ padding: '1.2vw', border: '1px solid rgba(0,0,0,0.06)', borderRadius: '6px', backgroundColor: 'rgba(0,0,0,0.01)' }}>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', color: '#1a1b2f' }}>📊 독립 관제·모니터링 (Monitoring)</h4>
                            <p style={{ fontSize: '0.85em', color: '#666', lineHeight: '1.4' }}>
                                Prometheus·Grafana·Loki로 시스템 메트릭과 비즈니스 로그를 통합 관제합니다. 플랫폼 서버와 물리적으로 완전 격리 운영되어, 거래 트래픽 부하가 감사 로그 저장 및 조회 연산에 영향을 미치지 않도록 방지합니다.
                            </p>
                        </div>
                    </div>
                    <p style={{ marginTop: '1vw', fontSize: '0.9em', color: '#4e5066' }}>
                        💡 <strong>대행단말 ↔ 중계 플랫폼 ↔ 은행 Core ↔ 모니터링 시스템</strong>이 유기적으로 연동되어, 거래 요청부터 암호화 전달, 원장 기록, 그리고 AOP 로그 수집 및 Grafana 대시보드 표출까지의 전 라이프사이클이 하나의 금융 거래 체인으로 작동합니다.
                    </p>
                </Item>
            </Section>

            <Section title={'DATABASE'}>
                <Item subTitle={'플랫폼 및 은행 코어 DB 설계 (ERD)'}>
                    <p>플랫폼의 인증/토큰 관리 테이블 구조와 실제 원장 데이터베이스의 관계형 모델 스키마입니다.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2vw', marginTop: '1vw' }}>
                        <div>
                            <h4 style={{ fontWeight: 'bold', marginBottom: '0.5vw', fontSize: '0.9em' }}>DB ERD</h4>
                            <ProjectImage src={'/img/projectImg/BankBridge/erd.png'} alt='ERD' />
                        </div>
                    </div>
                </Item>
                <Item subTitle={'DB 암호화 기법 및 검색 효율화 (블라인드 인덱스)'}>
                    <p>
                        고객의 계좌번호, 주민번호 등 민감 정보를 DB에 저장할 때 강력한 <strong>AES-256-GCM 알고리즘</strong>을 적용해 보안성을 극대화했습니다.
                    </p>
                    <p>
                        매번 암호문이 바뀌는 AES-GCM 특성상 WHERE 절 검색이 제한되는 문제를 해결하고자, 계좌번호에 Salt를 부여하여 SHA-256 해싱한 <strong>블라인드 인덱스(Blind Index)</strong> 컬럼을 별도로 운용하여 검색 효율성을 보장하도록 기획했습니다.
                    </p>
                </Item>
            </Section>

            <Section title={'STRUCTURE'}>
                <Item subTitle={'Zero-Knowledge E2EE 암호화 설계 컨셉 및 면책 증명 원리'}>
                    <p>
                        PM으로서 중계 플랫폼 서버의 개인정보 유출 방지 및 법적 리스크 분리를 위해 정의한 <strong>E2EE(디지털 봉투) 설계 흐름</strong>입니다. 
                        단말에서 브라우저 Web Crypto API를 사용해 데이터를 직접 암호화한 뒤 은행의 RSA 공개키로 래핑하여 전송합니다.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1vw', marginTop: '1vw', marginBottom: '1.5vw' }}>
                        <div style={{ padding: '1vw', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '6px', fontSize: '0.85em' }}>
                            <strong>🔒 mTLS (구간 보안)</strong>
                            <p style={{ color: '#666', marginTop: '0.3vw' }}>플랫폼 ↔ 은행 서버 간 양방향 SSL 인증 과정을 거쳐, <strong>비인가 외부 서버의 원장 API 호출 시도를 원천 차단</strong>했음을 증명합니다.</p>
                        </div>
                        <div style={{ padding: '1vw', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '6px', fontSize: '0.85em' }}>
                            <strong>✍️ JWS (부인방지 서명)</strong>
                            <p style={{ color: '#666', marginTop: '0.3vw' }}>단말기 RSA 서명을 통해 <strong>"창구 직원이 전송한 요청 금액과 수취인 정보의 위변조가 통신 중에 전혀 발생하지 않았음"</strong>을 수학적으로 보장합니다.</p>
                        </div>
                        <div style={{ padding: '1vw', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '6px', fontSize: '0.85em' }}>
                            <strong>🏷️ E2EE 디지털 봉투 (Zero-Knowledge)</strong>
                            <p style={{ color: '#666', marginTop: '0.3vw' }}>중계 플랫폼은 복호화 키가 없어 원문을 열람할 수 없게 격리하여, <strong>"플랫폼 내부 직원에 의한 비밀번호/주민번호 유출이 구조적으로 불가능함"</strong>을 소명합니다.</p>
                        </div>
                    </div>
                    <Mermaid chart={`
sequenceDiagram
    participant FE as 창구 단말기
    participant PL as 중계 플랫폼
    participant BK as 은행 코어

    FE->>FE: 1회용 AES 세션키 생성<br/>민감 정보 AES 암호화<br/>AES 키를 은행 RSA 공개키로 래핑
    FE->>PL: 암호화된 페이로드 전송 (JWS 서명 추가)
    Note over PL: 중계 플랫폼은 데이터 복호화 불가<br/>(Zero-Knowledge Pass-through)
    PL->>BK: mTLS 보안 터널로 그대로 중계
    BK->>BK: 은행 RSA 개인키로 세션키 복호화<br/>AES 키로 고객 민감 정보 복호화 및 원장 처리
                    `} />
                </Item>
                <Item subTitle={'E2EE 디지털 봉투 생성 (Front-end 설계 규격)'}>
                    <p>
                        중계 플랫폼은 복호화 키가 없어 본문을 볼 수 없도록 보장하기 위해 클라이언트단에서 수행되는 하이브리드 암호화의 핵심 컨셉 설계입니다.
                    </p>
                    <Code language={'typescript'}>
                        {`
// 1. Web Crypto API로 일회용 AES 세션 키(CEK) 생성
const aesKey = await window.crypto.subtle.generateKey(
  { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']
);

// 2. 일회용 세션 키로 고객 민감 정보 암호화
const encryptedData = await window.crypto.subtle.encrypt(
  { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(header) },
  aesKey, new TextEncoder().encode(JSON.stringify(sensitiveData))
);

// 3. 세션 키 자체를 위탁은행의 RSA 공개키(RSA-OAEP-256)로 래핑하여 '디지털 봉투' 구성
const encryptedKey = await window.crypto.subtle.encrypt(
  { name: 'RSA-OAEP' }, bankPublicKey,
  await window.crypto.subtle.exportKey('raw', aesKey)
);
                        `}
                    </Code>
                </Item>
            </Section>

            <Section title={'TROUBLE SHOOTING'}>
                <Item subTitle={'1. 계좌 내역 조회 화면 에러 배너 불일치 리팩토링 (프론트엔드 공통화)'}>
                    <p><strong>[문제 상황]</strong> 계좌 조회, 이체, 출금 등 서로 다른 화면에서 서버 API 에러나 유효성 검증 실패 시, 에러 모달/배너의 형태 및 표출 위치가 불일치하여 UI/UX 일관성이 훼손되고 중복 코드가 대량 양산됨.</p>
                    <p><strong>[원인 분석]</strong> 프로젝트 초기에 전역적인 공통 에러 핸들링 레이어와 Notification 알림 컴포넌트가 통합되지 않고, 각 페이지 컴포넌트 내부에서 개별적으로 Alert 처리를 구현한 데 기인함.</p>
                    <p><strong>[해결 방법]</strong> Zustand 전역 상태 저장소를 활용한 Notification 공통 UI 컴포넌트를 설계하고, 모든 거래 관련 에러 메시지를 이 공통 컴포넌트 하나로 통합 처리하도록 코드를 리팩토링하여 중복 코드를 획기적으로 낮추고 일관성을 확보함.</p>
                </Item>
                <Item subTitle={'2. 이체 프로세스 중 분산 트랜잭션의 정합성 리스크 극복 (설계 구조 개선)'}>
                    <p><strong>[문제 상황]</strong> 타행 이체 처리 시, 당행 계좌 출금 성공 후 타행 입금 API 호출 중 네트워크 단절이나 상대 서버 타임아웃 발생 시, 두 은행 간 자금의 정합성이 깨져 이중 지급 또는 자금 증발 리스크가 존재함.</p>
                    <p><strong>[원인 분석]</strong> 초기 설계 시 중계 플랫폼에서 타행 입금 API와 당행 출금 API를 각각 개별 호출하여 분산 트랜잭션을 어플리케이션 레벨에서 매뉴얼로 제어하려 한 보안/설계 결함.</p>
                    <p><strong>[해결 방법]</strong> 실제 이체를 시작(출금)하는 시중은행 코어뱅킹이 전체 트랜잭션을 책임지고 제어하도록 아키텍처 변경. 출금 은행 내부 로직에서 출금을 실행한 후 비동기로 타행 입금 API를 직접 요청하고, 실패 시 9회 재시도 및 최종 실패 시 보상 트랜잭션(환불)까지 일괄 책임 수행하도록 변경하여 정합성을 보장함.</p>
                </Item>
                <Item subTitle={'3. 모호한 이체/입출금 거래 유형에 대한 데이터 모델링 및 조건부 렌더링 적용'}>
                    <p><strong>[문제 상황]</strong> 거래 내역을 조회할 때 입금과 출금 컬럼을 구분하여 화면에 렌더링해야 하나, '이체'의 경우 보내는 이에게는 출금이고 받는 이에게는 입금이 되는 등 단순 '이체 거래유형 코드' 단일 값만으로는 프론트엔드에서 입/출금을 이분법적으로 정확히 분기하기 모호함.</p>
                    <p><strong>[원인 분석]</strong> 고정된 거래 코드 분류 체계만으로는 복잡한 은행 거래의 실질 성격(예: 타행이체 출금 vs 타행이체 입금)을 판별하기 어려운 설계 한계.</p>
                    <p><strong>[해결 방법]</strong> 거래 원장 장표(Ledger) 저장 설계 규칙상 거래 금액 자체를 음수(-)와 양수(+)의 부호가 포함된 수치로 일관되게 기록하도록 데이터 모델 정의. 이후 프론트엔드가 이를 받아 금액의 부호만 판별하면 동적으로 입금(초록색)과 출금(빨간색) 컬럼에 나누어 렌더링될 수 있도록 리팩토링하여 해결함.</p>
                </Item>
            </Section>
        </div>
    );
}
