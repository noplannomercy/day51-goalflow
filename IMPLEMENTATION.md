# GoalFlow IMPLEMENTATION.md

## 기술 스택
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS + shadcn/ui
- localStorage (client-side persistence)
- Recharts (차트), lucide-react (아이콘)

## 전체 디렉터리 구조

```
src/
├── types/index.ts
├── lib/
│   ├── storage.ts
│   ├── utils.ts
│   ├── seed.ts
│   └── services/
│       ├── cycles.ts
│       ├── teams.ts
│       ├── members.ts
│       ├── objectives.ts
│       ├── keyResults.ts
│       ├── checkIns.ts
│       ├── alignments.ts
│       ├── dashboard.ts
│       └── tree.ts
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── shared/
│   │   ├── ProgressBar.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── ConfidenceBadge.tsx
│   │   ├── EmptyState.tsx
│   │   ├── PageHeader.tsx
│   │   └── DeleteConfirmDialog.tsx
│   ├── cycles/
│   │   ├── CycleCard.tsx
│   │   └── CycleForm.tsx
│   ├── teams/
│   │   ├── TeamCard.tsx
│   │   └── TeamForm.tsx
│   ├── members/
│   │   ├── MemberCard.tsx
│   │   └── MemberForm.tsx
│   ├── objectives/
│   │   ├── ObjectiveCard.tsx
│   │   ├── ObjectiveForm.tsx
│   │   └── ObjectiveFilters.tsx
│   ├── keyResults/
│   │   ├── KeyResultItem.tsx
│   │   └── KeyResultForm.tsx
│   ├── checkIns/
│   │   ├── CheckInForm.tsx
│   │   ├── CheckInCard.tsx
│   │   └── CheckInTimeline.tsx
│   ├── alignment/
│   │   └── AlignmentSelector.tsx
│   ├── dashboard/
│   │   ├── ActiveCycleSummary.tsx
│   │   ├── TeamProgressBars.tsx
│   │   ├── RecentCheckIns.tsx
│   │   └── AtRiskGoals.tsx
│   └── tree/
│       ├── TreeNode.tsx
│       ├── TreeView.tsx
│       └── DetailPanel.tsx
└── app/
    ├── layout.tsx
    ├── page.tsx                          (→ /dashboard redirect)
    ├── dashboard/page.tsx
    ├── cycles/page.tsx
    ├── objectives/
    │   ├── page.tsx
    │   └── [objectiveId]/page.tsx
    ├── check-ins/page.tsx
    ├── teams/page.tsx
    ├── members/page.tsx
    ├── tree/page.tsx
    └── settings/page.tsx
```

---

## Wave 1 — 공통 기반 (팀원 3명)

### 목표
프로젝트 초기화, 공통 타입, localStorage 서비스, 레이아웃, 공유 컴포넌트를 완성한다.
Wave 2/3가 이 Wave에 전적으로 의존하므로 반드시 먼저 완료해야 한다.

### 파일 목록 & 역할

| 파일 | 역할 |
|------|------|
| `package.json` | 의존성 정의 (next, react, typescript, tailwindcss, shadcn/ui, recharts, lucide-react) |
| `next.config.ts` | Next.js 설정 |
| `tsconfig.json` | TypeScript 경로 alias (`@/*` → `src/*`) |
| `tailwind.config.ts` | Tailwind + shadcn CSS 변수 설정 |
| `src/types/index.ts` | 7개 엔티티 전체 인터페이스 + 공통 열거형 |
| `src/lib/storage.ts` | localStorage CRUD 래퍼 (get/set/update/remove, 타입 제네릭) |
| `src/lib/utils.ts` | cn(), generateId(), formatDate(), calculateProgress(), formatValue() |
| `src/lib/seed.ts` | 개발용 시드 데이터 (cycle 2, team 3, member 5, objective 8) |
| `src/app/layout.tsx` | Root layout — 폰트, Sidebar, Header, Toaster 포함 |
| `src/components/layout/Sidebar.tsx` | 8개 메뉴 링크, 아이콘, active state (usePathname) |
| `src/components/layout/Header.tsx` | 페이지 제목, 활성 사이클 배지 |
| `src/app/page.tsx` | /dashboard로 redirect |
| `src/app/settings/page.tsx` | 데이터 초기화 + 시드 데이터 로드 버튼 |
| `src/components/shared/ProgressBar.tsx` | 0-100 진행도 바, 색상 코딩 (≥70 green, ≥40 yellow, red) |
| `src/components/shared/StatusBadge.tsx` | draft/active/at_risk/closed 배지 |
| `src/components/shared/ConfidenceBadge.tsx` | on_track/at_risk/off_track 배지 |
| `src/components/shared/EmptyState.tsx` | 빈 목록 상태 (아이콘 + 메시지 + CTA) |
| `src/components/shared/PageHeader.tsx` | 페이지 제목 + 우측 CTA 버튼 슬롯 |
| `src/components/shared/DeleteConfirmDialog.tsx` | 삭제 확인 모달 (shadcn Dialog) |

### 의존성
- 없음 (Wave 1이 기반)

### 태스크 분해

#### Member A — 인프라 & 타입
| # | 태스크 | 산출물 |
|---|--------|--------|
| A1 | Next.js 16 프로젝트 초기화 + 의존성 설치 | package.json, next.config.ts, tsconfig.json, tailwind.config.ts |
| A2 | shadcn/ui init + 컴포넌트 추가 (button, dialog, input, select, badge, card, form, textarea, dropdown-menu, toast) | components/ui/ |
| A3 | `src/types/index.ts` — 7개 엔티티 인터페이스, CycleType/Status/MemberRole/KRType/Confidence 열거형 | types/index.ts |
| A4 | `src/lib/storage.ts` — getAll\<T\>(), getById\<T\>(), create\<T\>(), update\<T\>(), remove(), clearAll() | storage.ts |
| A5 | `src/lib/utils.ts` — cn(), generateId() (nanoid), formatDate(), calculateKRProgress(), formatValue() | utils.ts |
| A6 | `src/lib/seed.ts` — 시드 데이터 생성 함수 (loadSeedData, clearAllData) | seed.ts |

#### Member B — 레이아웃 & 네비게이션
| # | 태스크 | 산출물 |
|---|--------|--------|
| B1 | `src/app/layout.tsx` — Root layout, Geist 폰트, Sidebar+Header 래핑, Toaster | app/layout.tsx |
| B2 | `src/components/layout/Sidebar.tsx` — 8개 메뉴 (Dashboard, Cycles, Objectives, Check-ins, Teams, Members, Tree, Settings), lucide 아이콘, active 하이라이트 | Sidebar.tsx |
| B3 | `src/components/layout/Header.tsx` — 페이지 제목(pathname 기반), 활성 사이클명 배지 | Header.tsx |
| B4 | `src/app/page.tsx` — `/dashboard` redirect (Next.js redirect()) | page.tsx |
| B5 | `src/app/settings/page.tsx` — 데이터 초기화 버튼, 시드 데이터 로드 버튼, 위험 경고 UI | settings/page.tsx |

#### Member C — 공유 컴포넌트
| # | 태스크 | 산출물 |
|---|--------|--------|
| C1 | `src/components/shared/ProgressBar.tsx` — 숫자/퍼센트 표시, 3단계 색상, label prop | ProgressBar.tsx |
| C2 | `src/components/shared/StatusBadge.tsx` — Objective 상태 4종, 색상 매핑 | StatusBadge.tsx |
| C3 | `src/components/shared/ConfidenceBadge.tsx` — CheckIn confidence 3종, 색상 매핑 | ConfidenceBadge.tsx |
| C4 | `src/components/shared/EmptyState.tsx` — icon, title, description, actionLabel, onAction props | EmptyState.tsx |
| C5 | `src/components/shared/PageHeader.tsx` — title, description, children(CTA 슬롯) props | PageHeader.tsx |
| C6 | `src/components/shared/DeleteConfirmDialog.tsx` — shadcn AlertDialog 래핑, itemName prop, onConfirm callback | DeleteConfirmDialog.tsx |

---

## Wave 2 — 기본 CRUD (팀원 3명)

### 목표
Cycle, Team, Member, Objective 4개 엔티티의 서비스 함수와 UI 페이지를 완성한다.

### 파일 목록 & 역할

| 파일 | 역할 |
|------|------|
| `src/lib/services/cycles.ts` | getCycles, createCycle, updateCycle, deleteCycle — 활성 사이클 1개 제약 포함 |
| `src/components/cycles/CycleCard.tsx` | 사이클 카드 (이름, 타입, 기간, 상태, 목표 수) |
| `src/components/cycles/CycleForm.tsx` | 생성/수정 폼 (이름, type, startDate, endDate) |
| `src/app/cycles/page.tsx` | 사이클 목록 + CRUD, 활성화 버튼 |
| `src/lib/services/teams.ts` | getTeams, createTeam, updateTeam, deleteTeam |
| `src/components/teams/TeamCard.tsx` | 팀 카드 (이름, 색상 인디케이터, 멤버 수, 목표 수) |
| `src/components/teams/TeamForm.tsx` | 생성/수정 폼 (이름, 설명, 색상 선택) |
| `src/app/teams/page.tsx` | 팀 목록 + CRUD, 팀별 OKR 요약 |
| `src/lib/services/members.ts` | getMembers, createMember, updateMember, deleteMember |
| `src/components/members/MemberCard.tsx` | 멤버 카드 (이름, 이메일, 역할, 팀명) |
| `src/components/members/MemberForm.tsx` | 생성/수정 폼 (이름, 이메일, 역할, 팀 선택) |
| `src/app/members/page.tsx` | 멤버 목록 + CRUD, 역할 관리 |
| `src/lib/services/objectives.ts` | getObjectives, getObjectiveById, createObjective, updateObjective, deleteObjective — progress 자동 계산 |
| `src/components/objectives/ObjectiveCard.tsx` | 목표 카드 (제목, 상태 배지, 진행도 바, 담당자, 팀) |
| `src/components/objectives/ObjectiveForm.tsx` | 생성/수정 폼 (제목, 설명, cycleId, ownerId, teamId, parentId 선택) |
| `src/components/objectives/ObjectiveFilters.tsx` | 필터 바 (사이클, 팀, 상태, 담당자) + 정렬 (진행도/날짜) |
| `src/app/objectives/page.tsx` | 목표 목록 + CRUD + 필터/정렬 |

### 의존성
- Wave 1 완료 필수 (types, storage, shared components)
- Member 서비스는 Team 서비스 완료 후 (teamId FK)
- Objective 서비스는 Cycle/Team/Member 서비스 완료 후 (cycleId, ownerId, teamId FK)

### 태스크 분해

#### Dev A — Cycle + Team
| # | 태스크 | 산출물 |
|---|--------|--------|
| DA1 | `src/lib/services/cycles.ts` — getCycles(), createCycle(), updateCycle() (활성화 시 기존 active→closed 처리), deleteCycle() | cycles.ts |
| DA2 | `src/components/cycles/CycleCard.tsx` — 카드 UI + 활성화/비활성화 버튼, 삭제 버튼 | CycleCard.tsx |
| DA3 | `src/components/cycles/CycleForm.tsx` — shadcn Form + 날짜 입력 (input[type=date]), 타입 선택 | CycleForm.tsx |
| DA4 | `src/app/cycles/page.tsx` — 목록 페이지, 추가 모달, 인라인 편집/삭제 | cycles/page.tsx |
| DA5 | `src/lib/services/teams.ts` — 4개 함수 | teams.ts |
| DA6 | `src/components/teams/TeamCard.tsx` + `TeamForm.tsx` + `src/app/teams/page.tsx` | teams 3파일 |

#### Dev B — Member + Objective
| # | 태스크 | 산출물 |
|---|--------|--------|
| DB1 | `src/lib/services/members.ts` — 4개 함수 | members.ts |
| DB2 | `src/components/members/MemberCard.tsx` + `MemberForm.tsx` + `src/app/members/page.tsx` | members 3파일 |
| DB3 | `src/lib/services/objectives.ts` — 5개 함수, progress = mean(KR progress들), status 전환 (Draft→Active→Closed) | objectives.ts |
| DB4 | `src/components/objectives/ObjectiveCard.tsx` — 카드 UI, ProgressBar 임베드, StatusBadge | ObjectiveCard.tsx |
| DB5 | `src/components/objectives/ObjectiveForm.tsx` — 폼 (cycleId/ownerId/teamId/parentId를 Select로 선택) | ObjectiveForm.tsx |
| DB6 | `src/components/objectives/ObjectiveFilters.tsx` + `src/app/objectives/page.tsx` | filters + page |

#### QA — Wave 2 검증
| # | 태스크 | 검증 내용 |
|---|--------|-----------|
| QA1 | Cycle CRUD 검증 | 활성 사이클 1개 제약 (2개 동시 active 불가), 날짜 범위 유효성, 삭제 시 확인 모달 |
| QA2 | Team CRUD 검증 | 팀 삭제 시 멤버의 teamId null 처리 또는 경고, 색상 저장/로드 |
| QA3 | Member CRUD 검증 | 팀 연결, 역할 변경, 삭제 시 연결된 Objective의 ownerId 처리 |
| QA4 | Objective CRUD 검증 | 상태 전환 Draft→Active→Closed, progress 계산 (KR 없을 때 0), parentId 자기참조 불가 |
| QA5 | 필터/정렬 검증 | 4개 필터 조합, 진행도/날짜 정렬, 필터 초기화 |
| QA6 | localStorage 무결성 | 새로고침 후 데이터 유지, FK 참조 댕글링 없음 |

---

## Wave 3 — 고급 기능 (팀원 3명)

### 목표
KeyResult, CheckIn, Alignment 서비스와 대시보드, 트리뷰를 완성한다.

### 파일 목록 & 역할

| 파일 | 역할 |
|------|------|
| `src/lib/services/keyResults.ts` | getKeyResults(objectiveId), createKeyResult, updateKeyResult, deleteKeyResult — type별 progress 계산, Objective progress 연쇄 업데이트 |
| `src/components/keyResults/KeyResultItem.tsx` | KR 아이템 (제목, type 아이콘, 현재값/목표값, 진행도 바, 편집/삭제) |
| `src/components/keyResults/KeyResultForm.tsx` | KR 폼 (제목, type 선택, startValue/targetValue/unit, ownerId) |
| `src/app/objectives/[objectiveId]/page.tsx` | 목표 상세 페이지 — Objective 헤더, KR 목록 + CRUD, 상태 전환 버튼 |
| `src/lib/services/checkIns.ts` | getCheckIns(keyResultId), createCheckIn, deleteCheckIn — KR currentValue 업데이트 트리거 |
| `src/components/checkIns/CheckInForm.tsx` | 체크인 폼 (KR 선택 → 값 입력 → confidence → 노트) |
| `src/components/checkIns/CheckInCard.tsx` | 체크인 카드 (작성자, 날짜, 이전값→현재값, confidence 배지, 노트) |
| `src/components/checkIns/CheckInTimeline.tsx` | 체크인 목록 타임라인 (날짜순 정렬) |
| `src/app/check-ins/page.tsx` | 체크인 목록 + 추가 폼, KR별 타임라인 |
| `src/lib/services/alignments.ts` | getAlignments(objectiveId), createAlignment, deleteAlignment — 순환 참조 방지 |
| `src/components/alignment/AlignmentSelector.tsx` | 부모 목표 선택 모달 (검색, 현재 선택된 부모 표시) |
| `src/lib/services/dashboard.ts` | getDashboardData() — 활성 사이클 요약, 팀별 진행도, 최근 체크인 5개, at-risk 목표 |
| `src/components/dashboard/ActiveCycleSummary.tsx` | 활성 사이클 이름, 기간, 전체 진행도 |
| `src/components/dashboard/TeamProgressBars.tsx` | 팀별 목표 진행도 바 목록 |
| `src/components/dashboard/RecentCheckIns.tsx` | 최근 체크인 5개 카드 |
| `src/components/dashboard/AtRiskGoals.tsx` | at_risk 상태 목표 목록 |
| `src/app/dashboard/page.tsx` | 대시보드 4개 섹션 조합 |
| `src/lib/services/tree.ts` | getTreeData() — Company→Team→Individual 계층 구조 반환 |
| `src/components/tree/TreeNode.tsx` | 트리 노드 (이름, 진행도 색상, 클릭 → detail panel) |
| `src/components/tree/TreeView.tsx` | 전체 트리 렌더링, 들여쓰기 레벨, Alignment 연결선 표시 |
| `src/components/tree/DetailPanel.tsx` | 선택 노드 상세 패널 (오른쪽 사이드바) |
| `src/app/tree/page.tsx` | TreeView + DetailPanel 레이아웃 |

### 의존성
- Wave 1 + Wave 2 완료 필수
- KeyResult 서비스 → CheckIn 서비스 (KR currentValue 업데이트 필요)
- 모든 서비스 → Dashboard 서비스 (집계 데이터)
- Objective 서비스 → Tree 서비스 (계층 데이터)
- AlignmentSelector는 Objective 목록 필요

### KR progress 계산 로직 (타입별)
| type | 계산식 |
|------|--------|
| percent | currentValue |
| number | (currentValue - startValue) / (targetValue - startValue) × 100 |
| currency | (currentValue - startValue) / (targetValue - startValue) × 100 |
| boolean | currentValue ≥ 1 ? 100 : 0 |

### 태스크 분해

#### Dev A — KeyResult + CheckIn
| # | 태스크 | 산출물 |
|---|--------|--------|
| DA1 | `src/lib/services/keyResults.ts` — 4개 함수, type별 progress 계산, 저장 시 Objective progress 재계산 호출 | keyResults.ts |
| DA2 | `src/components/keyResults/KeyResultItem.tsx` — type별 값 표시 포맷, ProgressBar, 편집/삭제 | KeyResultItem.tsx |
| DA3 | `src/components/keyResults/KeyResultForm.tsx` — type 선택 시 폼 필드 동적 변경 (unit 표시/숨김) | KeyResultForm.tsx |
| DA4 | `src/app/objectives/[objectiveId]/page.tsx` — 목표 헤더, KR 목록, 인라인 CRUD, 상태 전환 | [objectiveId]/page.tsx |
| DA5 | `src/lib/services/checkIns.ts` — 3개 함수, createCheckIn 시 KR.currentValue 업데이트 → KR.progress 재계산 → Objective.progress 재계산 연쇄 | checkIns.ts |
| DA6 | `src/components/checkIns/CheckInForm.tsx` + `CheckInCard.tsx` + `CheckInTimeline.tsx` + `src/app/check-ins/page.tsx` | checkIns 4파일 |

#### Dev B — Alignment + Dashboard + Tree
| # | 태스크 | 산출물 |
|---|--------|--------|
| DB1 | `src/lib/services/alignments.ts` (순환 참조 방지 포함) + `src/components/alignment/AlignmentSelector.tsx` | alignments.ts + AlignmentSelector.tsx |
| DB2 | `src/lib/services/dashboard.ts` — getDashboardData() 집계 | dashboard.ts |
| DB3 | `src/components/dashboard/ActiveCycleSummary.tsx` + `TeamProgressBars.tsx` | 대시보드 2컴포넌트 |
| DB4 | `src/components/dashboard/RecentCheckIns.tsx` + `AtRiskGoals.tsx` + `src/app/dashboard/page.tsx` | 대시보드 2컴포넌트 + 페이지 |
| DB5 | `src/lib/services/tree.ts` — getTreeData() + `src/components/tree/TreeNode.tsx` + `DetailPanel.tsx` | tree 서비스 + 2컴포넌트 |
| DB6 | `src/components/tree/TreeView.tsx` + `src/app/tree/page.tsx` | TreeView + 페이지 |

#### QA — Wave 3 검증
| # | 태스크 | 검증 내용 |
|---|--------|-----------|
| QA1 | KR progress 계산 검증 | 4가지 type별 계산식, 경계값 (0%, 100%, 초과) |
| QA2 | CheckIn 연쇄 업데이트 검증 | CheckIn 생성 → KR.currentValue 반영 → KR.progress 재계산 → Objective.progress 재계산 |
| QA3 | Alignment 검증 | 연결/해제, 순환 참조 방지 (A→B→A), 트리뷰 반영 |
| QA4 | Dashboard 집계 검증 | 활성 사이클 없을 때 빈 상태, 팀 진행도 평균 계산, 최근 5개 제한 |
| QA5 | Tree 뷰 검증 | 계층 순서 (Company→Team→Individual), 색상 코딩 (≥70/≥40/<40), 상세 패널 클릭 |
| QA6 | 통합 시나리오 | Cycle 생성 → Objective 추가 → KR 추가 → CheckIn 작성 → Dashboard 반영 전체 흐름 |

---

## 검증 방법

### Wave 1
- `npm run dev` 실행 후 레이아웃 렌더링 확인
- `/settings`에서 시드 데이터 로드 후 localStorage 확인 (DevTools)
- 공유 컴포넌트 Storybook 또는 간단한 테스트 페이지에서 시각 확인

### Wave 2
- 각 CRUD 페이지에서 생성→조회→수정→삭제 순서 동작 확인
- 새로고침 후 데이터 유지 확인
- 활성 사이클 중복 생성 불가 확인
- Objective 필터 조합 동작 확인

### Wave 3
- KR 추가 후 Objective progress 자동 변경 확인
- CheckIn 작성 후 KR 현재값 및 progress 변경 확인
- Dashboard에 활성 사이클 데이터 반영 확인
- Tree 뷰에서 전체 계층 구조 표시 확인
- Alignment 연결 후 Tree 뷰 업데이트 확인
