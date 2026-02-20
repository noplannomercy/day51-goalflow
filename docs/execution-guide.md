# Day 51 실행 가이드 - GoalFlow

## Day 50 교훈 반영
- ❌ plan approval → 폴링 지연, 강제 불가 → 제거
- ❌ documenter (Sonnet) → 멈춤, 리드가 직접 처리 → 제거
- ✅ da 사후 리뷰 유지
- ✅ IMPLEMENTATION.md 태스크 그대로 사용
- ✅ Wave별 팀 분리 (compact 0 달성)
- ✅ 빌드 먼저 확인 후 다음 Wave

---

## 세션 1: Phase A - 계획 (Plan Mode)

```
docs/requirements.md를 읽고 IMPLEMENTATION.md를 작성해줘.

Wave 단위로 구분:
- Wave 1: 공통 기반 (레이아웃, 타입, localStorage 서비스)
- Wave 2: 기본 CRUD (Cycle, Team, Member, Objective)
- Wave 3: 고급 기능 (KeyResult, CheckIn, Alignment, 대시보드, 트리뷰)

각 Wave별로:
- 생성할 파일 목록
- 파일별 담당 역할
- 의존성
- 태스크 분해 (팀원당 5-6개)

코드 작성하지 마. 계획만.
```

→ 사람 리뷰/승인 → 세션 종료

---

## 세션 1.5: Phase B - 문서화 (단독 세션)

```
docs/requirements.md와 docs/IMPLEMENTATION.md를 읽고 다음을 생성해줘:

1. CLAUDE.md (60줄 이내)
   - 프로젝트 개요, 기술 스택, 빌드 명령어
   - 파일 구조 규칙, 코딩 컨벤션
   - localStorage 사용 패턴

2. docs/ARCHITECTURE.md
   - 프로젝트 구조, 라우팅, 상태관리
   - 데이터 모델 관계도 (Mermaid)
   - localStorage 서비스 설계 패턴

코드 작성하지 마. 문서만.
```

→ 사람 확인 → 세션 종료

---

## 세션 2: Phase C - Wave 1 (DB + 공통 기반)

```
먼저 npm run build로 상태를 확인해줘. 실패하면 수정 후 진행.

CLAUDE.md와 docs/ 문서를 읽고 Wave 1를 실행해.
docs/IMPLEMENTATION.md의 Wave 1 태스크 분해를 그대로 TaskCreate해.
태스크를 새로 식별하지 마. 문서에 정의된 것만 사용해.

에이전트 팀을 만들어줘:

팀원:
- architect (Opus): Next.js 초기화, 타입 시스템, 라우팅
- developer (Opus): localStorage 서비스, 공통 유틸리티
- ux-designer (Opus): 레이아웃, 네비게이션, shadcn/ui 초기화

코딩 팀원은 plan approval 없이 자율 구현.

파일 소유권:
- architect: app/layout.tsx, types/, lib/constants.ts, next.config.ts
- developer: lib/storage/, lib/utils/
- ux-designer: components/layout/, components/ui/, app/page.tsx

Wave 1 범위만 TaskCreate해. 팀원당 5-6개 태스크.
완료되면 npm run build 검증 후 TeamDelete.
```

→ Shift+Tab delegate mode → 빌드 확인 → 세션 종료

---

## 세션 3: Phase C - Wave 2 (기본 CRUD)

```
먼저 npm run build로 Wave 1 상태를 확인해줘. 실패하면 수정 후 진행.

CLAUDE.md와 docs/ 문서를 읽고 Wave 2를 실행해.
docs/IMPLEMENTATION.md의 Wave 2 태스크 분해를 그대로 TaskCreate해.
태스크를 새로 식별하지 마. 문서에 정의된 것만 사용해.

에이전트 팀을 만들어줘:

팀원:
- developer-a (Opus): Cycle CRUD + Team CRUD (API + 페이지)
- developer-b (Opus): Member CRUD + Objective CRUD (API + 페이지)
- da (Opus): 각 기능 완료 시 코드 리뷰 + npm run build 검증.
  이슈 발견 시 담당 팀원에게 SendMessage. 읽기만, 코드 수정 안 함.

코딩 팀원은 plan approval 없이 자율 구현.
da는 완료된 코드를 사후 리뷰.

파일 소유권:
- developer-a: app/cycles/, app/teams/, lib/storage/cycle*, lib/storage/team*
- developer-b: app/members/, app/objectives/, lib/storage/member*, lib/storage/objective*
- da: 읽기만, 코드 수정 안 함.

기존 Wave 1 코드를 수정하지 마. 파일 소유권을 벗어나는 변경도 금지.
Wave 2 범위만 TaskCreate해. 팀원당 5-6개 태스크.
완료되면 npm run build 검증 후 TeamDelete.
```

→ Shift+Tab delegate mode → 빌드 확인 → 세션 종료

---

## 세션 4: Phase C - Wave 3 (고급 기능)

```
먼저 npm run build로 Wave 2 상태를 확인해줘. 실패하면 수정 후 진행.

CLAUDE.md와 docs/ 문서를 읽고 Wave 3를 실행해.
docs/IMPLEMENTATION.md의 Wave 3 태스크 분해를 그대로 TaskCreate해.
태스크를 새로 식별하지 마. 문서에 정의된 것만 사용해.

에이전트 팀을 만들어줘:

팀원:
- developer-a (Opus): KeyResult CRUD + CheckIn CRUD (API + 페이지)
- developer-b (Opus): Alignment CRUD + 대시보드 + 트리뷰 (API + 페이지)
- da (Opus): 각 기능 완료 시 코드 리뷰 + npm run build 검증.
  이슈 발견 시 담당 팀원에게 SendMessage. 읽기만, 코드 수정 안 함.

코딩 팀원은 plan approval 없이 자율 구현.
da는 완료된 코드를 사후 리뷰.

파일 소유권:
- developer-a: app/check-ins/, lib/storage/keyresult*, lib/storage/checkin*
- developer-b: app/tree/, app/dashboard/, lib/storage/alignment*, lib/storage/dashboard*, lib/storage/tree*
- da: 읽기만, 코드 수정 안 함.

기존 Wave 1-2 코드를 수정하지 마. 파일 소유권을 벗어나는 변경도 금지.
Wave 3 범위만 TaskCreate해. 팀원당 5-6개 태스크.
완료되면 npm run build 검증 후 TeamDelete.
```

→ Shift+Tab delegate mode → 빌드 확인 → 세션 종료

---

## 세션 5: Phase D - QA (단독 세션)

```
npm run build 확인. 실패하면 수정 우선.

스모크 테스트 (코드 읽기):
- 모든 페이지 라우팅 확인
- import 누락, 타입 에러 확인
- 발견된 이슈 즉시 수정

npm run dev 실행 후 webapp-testing 스킬로 E2E 테스트:

테스트 시나리오:
1. 대시보드: 접속 → 진행률 표시 확인
2. Cycle CRUD: 생성 → 목록 표시 → 수정 → 삭제
3. Team CRUD: 생성 → 멤버 추가 → 삭제
4. Member CRUD: 생성 → 팀 배정 → 삭제
5. Objective CRUD: 생성 → 상태 변경 → 삭제
6. KeyResult: 생성 → 값 업데이트 → Objective 진행률 반영 확인
7. CheckIn: 생성 → 타임라인 표시 확인
8. 트리뷰: Alignment 연결 → 계층 표시 확인

테스트 파일: tests/goalflow.spec.ts에 저장.
실행 후 실패하면 수정 → 재실행.
최종 npm run build 확인.

금지사항:
- 테스트 파일 2개 이상 만들지 마
- 시나리오 8개 초과 추가하지 마
```

---

## Day 50 vs 51 비교 체크리스트

| 항목 | Day 50 | Day 51 |
|------|--------|--------|
| 앱 | JobTools (프론트만) | GoalFlow (프론트만) |
| DB | localStorage | localStorage |
| 팀원/Wave | 4-5명 | 3명 |
| plan approval | ✅ (실패) | ❌ (제거) |
| documenter | ✅ (멈춤) | ❌ (제거) |
| da | Wave 2-3만 | Wave 2-3 |
| 총 소요시간 | ~53분 | ___분 |
| compact | 0 | 목표: 0 |
| 피처 수 | 10 | ~25 |