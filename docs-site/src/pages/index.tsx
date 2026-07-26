import type {ReactNode} from 'react';
import {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

type AgentId = 'teamLead' | 'director' | 'finance';

type Agent = {
  id: AgentId;
  name: string;
  role: string;
  initials: string;
  color: string;
  status: string;
};

const agents: Agent[] = [
  {
    id: 'teamLead',
    name: '김민준 WorkTwin',
    role: '제품개발 팀장',
    initials: '김',
    color: '#8f7cff',
    status: '실행 가능성',
  },
  {
    id: 'director',
    name: '박서연 WorkTwin',
    role: '전략기획 본부장',
    initials: '박',
    color: '#2bd9c0',
    status: '전략 정합성',
  },
  {
    id: 'finance',
    name: '이도윤 WorkTwin',
    role: '재무 책임자',
    initials: '이',
    color: '#ffbd66',
    status: '투자 효율',
  },
];

const feedback: Record<
  AgentId,
  {headline: string; detail: string; question: string; confidence: string}
> = {
  teamLead: {
    headline: '출시 일정의 버퍼가 부족합니다.',
    detail:
      '과거 유사 프로젝트에서는 외부 연동 검증에 평균 3주가 더 필요했습니다. 2단계 출시안을 함께 제시하는 편이 설득력이 높습니다.',
    question: '핵심 기능만 1차 출시할 경우 고객 가치가 유지되나요?',
    confidence: '근거 8건 · 높은 확신',
  },
  director: {
    headline: '전사 전략과 연결되는 한 문장이 필요합니다.',
    detail:
      '비용 절감보다 의사결정 리드타임 단축을 핵심 효과로 제시해왔습니다. 이번 안건도 같은 기준으로 성공 지표를 정렬해보세요.',
    question: '이 투자가 올해 조직의 최우선 과제를 어떻게 앞당기나요?',
    confidence: '근거 12건 · 높은 확신',
  },
  finance: {
    headline: '중단 기준과 회수 시점을 명확히 해주세요.',
    detail:
      '현재 안에는 낙관 시나리오만 있습니다. 6개월 뒤 성과가 기준 미달일 때 축소하거나 중단하는 조건을 수치로 제시해야 합니다.',
    question: '최악의 경우 손실 상한은 어디까지인가요?',
    confidence: '근거 6건 · 보통 확신',
  },
};

const useCases = [
  {
    number: '01',
    title: '리더 보고 전 리뷰',
    description:
      '보고 자리에서 나올 질문을 미리 확인하고 기본적인 누락과 논리의 빈틈을 먼저 보완합니다.',
    accent: '보완',
  },
  {
    number: '02',
    title: '부서 간 의사결정',
    description:
      '전략·재무·실무 관점의 충돌을 한 화면에서 비교해 실제 회의의 쟁점을 선명하게 만듭니다.',
    accent: '정렬',
  },
  {
    number: '03',
    title: '기획안 레드팀 리뷰',
    description:
      '찬성 의견뿐 아니라 반대 논리와 실패 조건까지 수집해 의사결정의 내구성을 높입니다.',
    accent: '검증',
  },
  {
    number: '04',
    title: '새로운 리더와 협업',
    description:
      '메일에 남은 판단 패턴을 토대로 선호하는 보고 방식과 중요하게 보는 기준을 빠르게 파악합니다.',
    accent: '적응',
  },
];

function ArrowIcon(): ReactNode {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  );
}

function ShieldIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.6 2.8 8.1 7 10 4.2-1.9 7-5.4 7-10V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function HeroProduct(): ReactNode {
  return (
    <div className={styles.heroProduct} aria-label="WorkTwin 사전 리뷰 화면 예시">
      <div className={styles.productTopbar}>
        <div className={styles.windowControls} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className={styles.productTitle}>신규 프로젝트 투자안 · 사전 리뷰</span>
        <span className={styles.liveBadge}>리뷰 중</span>
      </div>
      <div className={styles.productBody}>
        <aside className={styles.productSidebar}>
          <div className={styles.miniLogo}>W</div>
          <span className={styles.sideIconActive}>⌁</span>
          <span className={styles.sideIcon}>□</span>
          <span className={styles.sideIcon}>◇</span>
          <span className={styles.sideIcon}>⋯</span>
        </aside>
        <div className={styles.productContent}>
          <div className={styles.documentRow}>
            <div className={styles.documentIcon}>PDF</div>
            <div>
              <strong>Project_Nova_투자안.pdf</strong>
              <span>18페이지 · 의사결정 3건</span>
            </div>
            <span className={styles.documentReady}>분석 완료</span>
          </div>
          <div className={styles.reviewerRow}>
            <span>리뷰어</span>
            <div className={styles.avatarStack}>
              {agents.map((agent) => (
                <span
                  key={agent.id}
                  className={styles.stackAvatar}
                  style={{'--avatar-color': agent.color} as React.CSSProperties}>
                  {agent.initials}
                </span>
              ))}
            </div>
            <strong>3명의 WorkTwin</strong>
          </div>
          <div className={styles.heroInsight}>
            <div className={styles.insightHeader}>
              <span className={styles.insightSpark}>✦</span>
              <strong>공통 쟁점이 발견됐습니다</strong>
              <span>3 / 3</span>
            </div>
            <p>
              투자 효과는 명확하지만, <b>6개월 이후의 중단 기준</b>과{' '}
              <b>단계별 출시 계획</b>이 필요합니다.
            </p>
            <div className={styles.insightTags}>
              <span>ROI 기준</span>
              <span>출시 버퍼</span>
              <span>중단 조건</span>
            </div>
          </div>
          <div className={styles.heroQuestion}>
            <span className={styles.questionAvatar}>박</span>
            <div>
              <strong>박서연 WorkTwin</strong>
              <p>이 투자가 올해 조직의 최우선 과제를 어떻게 앞당기나요?</p>
            </div>
          </div>
          <div className={styles.fakeComposer}>
            <span>보완 내용을 입력하거나 다시 검토받으세요</span>
            <button type="button" tabIndex={-1} aria-hidden="true">
              ↑
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewDemo(): ReactNode {
  const [selected, setSelected] = useState<AgentId[]>([
    'teamLead',
    'director',
    'finance',
  ]);
  const [activeAgent, setActiveAgent] = useState<AgentId>('director');

  const toggleAgent = (id: AgentId) => {
    setSelected((current) => {
      if (current.includes(id)) {
        if (current.length === 1) return current;
        const next = current.filter((item) => item !== id);
        if (activeAgent === id) setActiveAgent(next[0]);
        return next;
      }
      setActiveAgent(id);
      return [...current, id];
    });
  };

  const active = agents.find((agent) => agent.id === activeAgent) ?? agents[0];
  const activeFeedback = feedback[active.id];
  const selectedAgents = agents.filter((agent) => selected.includes(agent.id));

  return (
    <div className={styles.demoShell}>
      <div className={styles.demoToolbar}>
        <div>
          <span className={styles.demoLabel}>WORKTWIN REVIEW ROOM</span>
          <strong>Project Nova · 투자 의사결정</strong>
        </div>
        <div className={styles.secureStatus}>
          <ShieldIcon />
          조직 전용 세션
        </div>
      </div>
      <div className={styles.demoGrid}>
        <div className={styles.demoSetup}>
          <span className={styles.stepLabel}>01 · 리뷰어 선택</span>
          <Heading as="h3">누구의 관점이 필요한가요?</Heading>
          <p>에이전트를 선택해 의견을 합치거나, 한 사람의 판단을 깊게 탐색하세요.</p>
          <div className={styles.agentList}>
            {agents.map((agent) => {
              const isSelected = selected.includes(agent.id);
              return (
                <button
                  key={agent.id}
                  type="button"
                  className={`${styles.agentCard} ${
                    isSelected ? styles.agentCardSelected : ''
                  }`}
                  aria-pressed={isSelected}
                  onClick={() => toggleAgent(agent.id)}>
                  <span
                    className={styles.agentAvatar}
                    style={{'--avatar-color': agent.color} as React.CSSProperties}>
                    {agent.initials}
                  </span>
                  <span className={styles.agentMeta}>
                    <strong>{agent.name}</strong>
                    <small>{agent.role}</small>
                  </span>
                  <span className={styles.agentLens}>{agent.status}</span>
                  <span className={styles.checkmark}>{isSelected ? '✓' : '+'}</span>
                </button>
              );
            })}
          </div>
          <div className={styles.documentBrief}>
            <div className={styles.documentBriefIcon}>N</div>
            <div>
              <strong>검토 자료</strong>
              <span>신규 협업 플랫폼 투자안 · v4</span>
            </div>
            <span className={styles.pageCount}>18p</span>
          </div>
        </div>

        <div className={styles.demoResults}>
          <div className={styles.resultSummary}>
            <span className={styles.stepLabel}>02 · 관점별 리뷰</span>
            <div className={styles.resultHeading}>
              <div>
                <Heading as="h3">예상 질문과 판단 기준</Heading>
                <p>{selectedAgents.length}명의 WorkTwin이 검토했습니다.</p>
              </div>
              <span className={styles.reviewComplete}>사전 리뷰 완료</span>
            </div>
            <div className={styles.agentTabs} role="tablist" aria-label="리뷰어별 의견">
              {selectedAgents.map((agent) => (
                <button
                  key={agent.id}
                  type="button"
                  role="tab"
                  aria-selected={activeAgent === agent.id}
                  className={activeAgent === agent.id ? styles.activeTab : ''}
                  onClick={() => setActiveAgent(agent.id)}>
                  {agent.name.replace(' WorkTwin', '')}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.feedbackPanel} aria-live="polite">
            <div className={styles.feedbackAuthor}>
              <span
                className={styles.agentAvatar}
                style={{'--avatar-color': active.color} as React.CSSProperties}>
                {active.initials}
              </span>
              <div>
                <strong>{active.name}</strong>
                <span>{active.role}의 관점</span>
              </div>
              <small>{activeFeedback.confidence}</small>
            </div>
            <div className={styles.feedbackMessage}>
              <span className={styles.feedbackType}>핵심 보완</span>
              <Heading as="h4">{activeFeedback.headline}</Heading>
              <p>{activeFeedback.detail}</p>
            </div>
            <div className={styles.expectedQuestion}>
              <span>예상 질문</span>
              <p>“{activeFeedback.question}”</p>
            </div>
            <div className={styles.evidenceRow}>
              <span>판단 근거</span>
              <span>과거 리뷰</span>
              <span>의사결정 메일</span>
              <span>역할별 기준</span>
            </div>
          </div>
          <div className={styles.aggregateStrip}>
            <span className={styles.aggregateIcon}>✦</span>
            <div>
              <strong>여러 관점을 종합하면</strong>
              <p>
                단계별 출시 계획과 손실 상한을 추가한 뒤, 전략 목표와의 연결을
                첫 페이지에서 명확히 설명하세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="업무 에이전트가 만나는 사전 협업 공간"
      description="메일함에서 나의 업무 페르소나를 만들고, 동료와 리더의 WorkTwin 에이전트에게 보고서와 의사결정 안건을 사전 리뷰받는 협업 시스템입니다.">
      <main className={styles.landing}>
        <section className={styles.hero}>
          <div className={styles.heroGlow} aria-hidden="true" />
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <div className={styles.eyebrow}>
                <span>NEW</span>
                조직의 판단을 미리 만나는 AI 협업 공간
              </div>
              <Heading as="h1">
                실제 회의 전에,
                <br />
                <span>리더의 WorkTwin</span>에게
                <br />
                먼저 리뷰받으세요.
              </Heading>
              <p className={styles.heroDescription}>
                메일함에 축적된 업무 맥락과 판단 방식을 개인 에이전트로 만들고,
                보고서와 의사결정 안건을 동료들의 관점에서 미리 검토합니다.
              </p>
              <div className={styles.heroActions}>
                <a className={styles.primaryAction} href="#review-demo">
                  사전 리뷰 체험하기
                  <ArrowIcon />
                </a>
                <Link className={styles.secondaryAction} to="/docs/intro">
                  작동 방식 보기
                </Link>
              </div>
              <div className={styles.heroProof}>
                <div className={styles.proofAvatars} aria-hidden="true">
                  {agents.map((agent) => (
                    <span
                      key={agent.id}
                      style={{'--avatar-color': agent.color} as React.CSSProperties}>
                      {agent.initials}
                    </span>
                  ))}
                </div>
                <p>
                  반복 설명은 줄이고
                  <strong>사람의 시간은 중요한 결정에</strong>
                </p>
              </div>
            </div>
            <HeroProduct />
          </div>
        </section>

        <section className={styles.valueBand} aria-label="WorkTwin 핵심 가치">
          <div>
            <span>BEFORE</span>
            <strong>회의에서 처음 질문을 마주하고</strong>
            <p>배경 설명과 기본 보완에 시간을 씁니다.</p>
          </div>
          <ArrowIcon />
          <div className={styles.valueCenter}>
            <span>WORKTWIN</span>
            <strong>동료의 관점으로 먼저 검토하고</strong>
            <p>예상 질문과 판단 기준을 문서에 반영합니다.</p>
          </div>
          <ArrowIcon />
          <div>
            <span>AFTER</span>
            <strong>사람은 핵심 쟁점에 집중합니다</strong>
            <p>실제 회의는 토론과 최종 결정의 자리가 됩니다.</p>
          </div>
        </section>

        <section className={styles.demoSection} id="review-demo">
          <div className={styles.sectionIntro}>
            <span className={styles.sectionKicker}>INTERACTIVE PREVIEW</span>
            <Heading as="h2">
              필요한 관점을 선택하고,
              <br />
              <span>회의 전에 답을 준비하세요.</span>
            </Heading>
            <p>
              아래 에이전트를 직접 선택해보세요. 같은 문서도 역할과 책임에 따라
              전혀 다른 질문을 만듭니다.
            </p>
          </div>
          <ReviewDemo />
        </section>

        <section className={styles.howSection}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionKicker}>HOW IT WORKS</span>
            <Heading as="h2">
              메일함에서 태어난 업무 페르소나가
              <br />
              <span>조직의 사전 협업 네트워크</span>가 됩니다.
            </Heading>
          </div>
          <div className={styles.flowGrid}>
            <article className={styles.flowCard}>
              <span className={styles.flowNumber}>01</span>
              <div className={styles.flowVisual}>
                <div className={styles.mailStack}>
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <Heading as="h3">로컬에서 업무 패턴 학습</Heading>
              <p>받은·보낸 메일에서 지식, 답장 방식과 역할별 판단 기준을 추출합니다.</p>
            </article>
            <article className={styles.flowCard}>
              <span className={styles.flowNumber}>02</span>
              <div className={styles.flowVisual}>
                <div className={styles.twinVisual}>
                  <span>W</span>
                  <i>✦</i>
                </div>
              </div>
              <Heading as="h3">개인·역할별 WorkTwin 생성</Heading>
              <p>프로젝트 리드, 리뷰어, 재무 담당 등 역할마다 다른 에이전트를 만듭니다.</p>
            </article>
            <article className={styles.flowCard}>
              <span className={styles.flowNumber}>03</span>
              <div className={styles.flowVisual}>
                <div className={styles.permissionVisual}>
                  <ShieldIcon />
                  <span>승인된 범위</span>
                </div>
              </div>
              <Heading as="h3">공유 범위를 직접 승인</Heading>
              <p>원본 메일함이 아니라 사용자가 허용한 페르소나와 지식만 웹에 연결합니다.</p>
            </article>
            <article className={styles.flowCard}>
              <span className={styles.flowNumber}>04</span>
              <div className={styles.flowVisual}>
                <div className={styles.collabVisual}>
                  {agents.map((agent) => (
                    <span
                      key={agent.id}
                      style={{'--avatar-color': agent.color} as React.CSSProperties}>
                      {agent.initials}
                    </span>
                  ))}
                </div>
              </div>
              <Heading as="h3">여러 관점으로 사전 리뷰</Heading>
              <p>예상 질문, 공통 쟁점과 관점 충돌을 통합해 실제 회의를 준비합니다.</p>
            </article>
          </div>
        </section>

        <section className={styles.trustSection}>
          <div className={styles.trustCopy}>
            <span className={styles.sectionKicker}>TRUST BY DESIGN</span>
            <Heading as="h2">
              나를 닮은 에이전트일수록
              <br />
              <span>경계는 더 명확해야 합니다.</span>
            </Heading>
            <p>
              WorkTwin은 로컬 우선과 최소 공유를 기본값으로 삼습니다. 에이전트의
              답변은 실제 사람을 대신한 결재가 아니라, 더 나은 대화를 준비하는
              시뮬레이션입니다.
            </p>
            <Link to="/docs/privacy-local-first" className={styles.textLink}>
              프라이버시 원칙 자세히 보기
              <ArrowIcon />
            </Link>
          </div>
          <div className={styles.trustPanel}>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>01</span>
              <div>
                <strong>원본 메일은 로컬 우선</strong>
                <p>동기화·색인·페르소나 분석은 개인 PC에서 처리합니다.</p>
              </div>
              <span className={styles.trustState}>LOCAL</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>02</span>
              <div>
                <strong>에이전트마다 공유 범위 지정</strong>
                <p>조직·팀·프로젝트 단위의 접근 권한과 지식 범위를 관리합니다.</p>
              </div>
              <span className={styles.trustState}>CONTROLLED</span>
            </div>
            <div className={styles.trustItem}>
              <span className={styles.trustIcon}>03</span>
              <div>
                <strong>가상 승인과 공식 승인 분리</strong>
                <p>에이전트의 의견, 버전과 확신 수준을 모든 결과에 표시합니다.</p>
              </div>
              <span className={styles.trustState}>EXPLICIT</span>
            </div>
          </div>
        </section>

        <section className={styles.useCaseSection}>
          <div className={styles.sectionIntro}>
            <span className={styles.sectionKicker}>USE CASES</span>
            <Heading as="h2">
              사람이 만나기 전,
              <br />
              <span>준비할 수 있는 모든 대화.</span>
            </Heading>
          </div>
          <div className={styles.useCaseGrid}>
            {useCases.map((useCase) => (
              <article key={useCase.number} className={styles.useCaseCard}>
                <div>
                  <span className={styles.useCaseNumber}>{useCase.number}</span>
                  <span className={styles.useCaseAccent}>{useCase.accent}</span>
                </div>
                <Heading as="h3">{useCase.title}</Heading>
                <p>{useCase.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.finalCta}>
          <div className={styles.ctaOrb} aria-hidden="true">
            W
          </div>
          <span className={styles.sectionKicker}>WORKTWIN</span>
          <Heading as="h2">
            반복 설명은 에이전트에게.
            <br />
            <span>사람의 시간은 중요한 결정에.</span>
          </Heading>
          <p>
            내 업무 맥락을 이해하는 에이전트와 함께,
            <br />
            더 짧고 깊이 있는 회의를 준비하세요.
          </p>
          <div className={styles.heroActions}>
            <Link
              className={styles.primaryAction}
              to="/docs/features/web-agent-collaboration">
              웹 협업 시나리오 보기
              <ArrowIcon />
            </Link>
            <Link className={styles.secondaryAction} to="pathname:///slides/">
              발표 슬라이드 보기
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
