---
title: 소개
description: WorkTwin이 무엇이고 이 문서를 어떻게 읽으면 좋은지 안내합니다.
---

# WorkTwin

![메일함에서 개인 WorkTwin과 웹 에이전트 협업을 거쳐 사람의 공식 결정으로 이어지는 전체 제품 개요](/img/generated/intro-infographic.png)

**WorkTwin**은 내 이메일함을 학습 데이터로 삼아 나의 업무 페르소나와 처리 방식을 재현하는 개인용 에이전트를 만들고, 동료들의 에이전트와 함께 사전 리뷰와 의사결정 시뮬레이션을 수행하는 프로젝트입니다.

한 줄로 요약하면 이렇습니다.

> 수년간 쌓인 내 메일함으로 **나를 대신할 수 있는 에이전트(WorkTwin)** 를 만들고, 사람과 만나기 전에 서로의 WorkTwin과 먼저 협업하자.

WorkTwin은 두 개의 연결된 제품 면으로 구성됩니다.

- **WorkTwin 데스크톱 앱**은 [Tauri](https://tauri.app/) 기반으로 구상하고 있습니다. 받은 메일함을 로컬 DB와 RAG(Retrieval-Augmented Generation) 벡터 DB로 색인하고, 보낸 메일함에서 답장 스타일·판단 기준·업무 역할을 추출해 개인 에이전트와 역할별 서브에이전트를 만드는 것이 목표입니다.
- **WorkTwin 웹**은 각 사용자가 공유하기로 선택한 WorkTwin 에이전트들이 모이는 협업 공간으로 설계하고 있습니다. 사용자가 동료나 리더 에이전트를 선택해 보고서, 기획안, 의사결정 안건을 대화형으로 사전 리뷰받는 흐름을 목표로 합니다.

목표는 사람을 AI로 대체하는 것이 아닙니다. 반복적인 배경 설명과 1차 검토를 에이전트와 먼저 수행해, 실제 회의에서는 중요한 쟁점과 최종 결정에 집중하도록 돕는 것입니다.

:::info 이 사이트의 성격
이 사이트는 WorkTwin의 **제품 구상, 설계 원칙, 인터랙티브 콘셉트와 개발 계획**을 정리한 문서/발표 자료입니다. 현재 저장소에는 제품 앱 코드가 포함되어 있지 않으며, 첫 화면의 사전 리뷰는 제안된 경험을 보여주는 정적 데이터 기반 프로토타입입니다. 최초 아이디어의 출발점은 저장소의 [`draft.txt`](https://github.com/geniuskey/WorkTwin/blob/main/draft.txt)에서 확인할 수 있습니다.
:::

## 이 문서를 읽는 순서

이 문서는 아래 흐름으로 읽으면 가장 자연스럽습니다.

1. **[배경과 문제의식](./background-motivation.md)** — 왜 메일함을 다시 들여다봐야 하는가
2. **[핵심 개념](./core-concept.md)** — WorkTwin이라는 개념을 한 문장으로
3. **[아키텍처](./architecture.md)** — 로컬 데스크톱 앱과 웹 협업 공간을 잇는 데이터 흐름
4. **핵심 기능** — [메일함 동기화·RAG 색인](./features/mailbox-sync-rag.md), [보낸 메일함 페르소나 분석](./features/sent-mail-persona-analysis.md), [자동 답장 스킬](./features/auto-reply-skill.md), [역할 추출과 서브에이전트](./features/role-extraction-subagents.md), [메일함 챗봇 검색](./features/chatbot-inbox-search.md), [웹 에이전트 협업과 사전 리뷰](./features/web-agent-collaboration.md)
5. **[로컬 우선·프라이버시](./privacy-local-first.md)** — 민감한 이메일 데이터를 다루는 원칙
6. **[개발 범위와 로드맵](./roadmap.md)** — 제안된 기능과 구현 우선순위
7. **[발표 노트](./talk-notes.md)** — 위 내용을 발표 흐름으로 재구성한 버전 (바로 띄울 수 있는 [슬라이드](pathname:///slides/)와 [10분 축약 버전](pathname:///slides/10min.html)도 함께 제공)

발표를 준비 중이라면 6번까지 훑어본 뒤 7번 발표 노트만 봐도 전체 맥락을 따라갈 수 있도록 구성했습니다.
