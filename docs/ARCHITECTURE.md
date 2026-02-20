# GoalFlow — ARCHITECTURE.md

## 프로젝트 구조

```
day51-goalflow/
├── CLAUDE.md
├── IMPLEMENTATION.md
├── docs/
│   ├── requirements.md
│   └── ARCHITECTURE.md        ← 이 파일
└── src/
    ├── types/index.ts          ← 전체 엔티티 타입 정의
    ├── lib/
    │   ├── storage.ts          ← localStorage CRUD 래퍼
    │   ├── utils.ts            ← 공통 유틸리티
    │   ├── seed.ts             ← 개발용 시드 데이터
    │   └── services/           ← 비즈니스 로직 레이어
    ├── components/
    │   ├── layout/             ← Sidebar, Header
    │   ├── shared/             ← 재사용 UI 컴포넌트
    │   └── <entity>/           ← 엔티티별 컴포넌트
    └── app/                    ← Next.js App Router 페이지
```

---

## 라우팅

| 경로 | 페이지 | 설명 |
|------|--------|------|
| `/` | page.tsx | `/dashboard`로 redirect |
| `/dashboard` | dashboard/page.tsx | 활성 사이클 요약, 팀 진행도, 최근 체크인, 위험 목표 |
| `/cycles` | cycles/page.tsx | 사이클 CRUD, 활성화 전환 |
| `/objectives` | objectives/page.tsx | 목표 목록, 필터/정렬 |
| `/objectives/[objectiveId]` | objectives/[objectiveId]/page.tsx | 목표 상세 + KR CRUD |
| `/check-ins` | check-ins/page.tsx | 체크인 목록 + 추가 |
| `/teams` | teams/page.tsx | 팀 CRUD |
| `/members` | members/page.tsx | 멤버 CRUD |
| `/tree` | tree/page.tsx | OKR 계층 트리뷰 |
| `/settings` | settings/page.tsx | 데이터 초기화 / 시드 로드 |

레이아웃: `src/app/layout.tsx`에서 모든 페이지를 `Sidebar + Header + main` 구조로 감싼다.

---

## 상태 관리

**전역 상태 관리 라이브러리 없음.** 각 페이지 컴포넌트가 `useState` + `useEffect`로 직접 서비스 함수를 호출한다.

- **읽기**: `useEffect` 내에서 서비스 함수 호출 → `useState`에 저장
- **쓰기**: 이벤트 핸들러 → 서비스 함수 → 로컬 state 갱신 (localStorage는 서비스 내부에서 처리)
- **공유 데이터** (활성 사이클명 등): `Header.tsx`가 독립적으로 localStorage에서 읽음
- **연쇄 업데이트**: 서비스 레이어에서 처리 — UI는 최종 결과만 반영

---

## 데이터 모델 관계도

```mermaid
erDiagram
    Cycle {
        string id PK
        string name
        string type
        string startDate
        string endDate
        string status
        string createdAt
    }
    Team {
        string id PK
        string name
        string description
        string color
        string createdAt
    }
    Member {
        string id PK
        string name
        string email
        string role
        string teamId FK
        string createdAt
    }
    Objective {
        string id PK
        string title
        string cycleId FK
        string ownerId FK
        string teamId FK
        string parentId FK
        string status
        number progress
        string createdAt
    }
    KeyResult {
        string id PK
        string title
        string objectiveId FK
        string ownerId FK
        string type
        number startValue
        number targetValue
        number currentValue
        string unit
        number progress
        string createdAt
    }
    CheckIn {
        string id PK
        string keyResultId FK
        string authorId FK
        number previousValue
        number newValue
        string confidence
        string note
        string createdAt
    }
    Alignment {
        string id PK
        string parentObjectiveId FK
        string childObjectiveId FK
        string createdAt
    }

    Team ||--o{ Member : "has"
    Cycle ||--o{ Objective : "contains"
    Team ||--o{ Objective : "owns"
    Member ||--o{ Objective : "owns"
    Objective ||--o{ KeyResult : "has"
    KeyResult ||--o{ CheckIn : "tracks"
    Objective ||--o{ Alignment : "parent of"
    Objective ||--o{ Alignment : "child of"
    Objective ||--o| Objective : "parentId (self-ref)"
```

### 상태 전이

**Objective status**
```
Draft → Active → Closed
           ↕
        At Risk
```
- `Draft`: 초기 생성 상태
- `Active`: 진행 중 (수동 전환)
- `At Risk`: 위험 상태 (수동 태깅, Active에서 전환 가능)
- `Closed`: 완료

**Progress 자동 계산 흐름**
```
CheckIn 생성
  → KR.currentValue 갱신
  → KR.progress 재계산 (type별 공식)
  → Objective.progress = mean(KR.progress 목록)
```

---

## localStorage 서비스 설계 패턴

### 스토리지 키 규칙
```
goalflow_cycles
goalflow_teams
goalflow_members
goalflow_objectives
goalflow_key_results
goalflow_check_ins
goalflow_alignments
```

### 저장 구조
각 키에는 `Record<string, Entity>` (id → 객체 맵)를 JSON으로 저장한다.

```
localStorage["goalflow_cycles"] = {
  "id_abc": { id: "id_abc", name: "2026 Q1", ... },
  "id_xyz": { id: "id_xyz", name: "2026 Q2", ... }
}
```

### storage.ts 인터페이스

| 함수 | 시그니처 | 설명 |
|------|----------|------|
| `getAll<T>` | `(key) => T[]` | 전체 목록 반환 |
| `getById<T>` | `(key, id) => T \| null` | 단건 조회 |
| `create<T>` | `(key, item) => T` | 생성 (id, createdAt 자동 부여) |
| `update<T>` | `(key, id, partial) => T \| null` | 부분 업데이트 |
| `remove` | `(key, id) => void` | 단건 삭제 |
| `clearAll` | `(key?) => void` | 전체 또는 키별 초기화 |

### 서비스 레이어 패턴

- 각 서비스 파일은 storage.ts만 import한다 (다른 서비스 직접 import 가능하나 순환 참조 금지)
- 비즈니스 규칙 (활성 사이클 1개 제약, 순환 Alignment 방지 등)은 서비스 함수 내부에서 처리
- 연쇄 업데이트는 하위 서비스가 상위 서비스를 호출하는 단방향 흐름 유지
  - `checkIns.ts` → `keyResults.ts` → `objectives.ts` (단방향)

### KR progress 계산 공식

| type | 계산식 |
|------|--------|
| `percent` | `currentValue` |
| `number` | `(currentValue - startValue) / (targetValue - startValue) × 100` |
| `currency` | `(currentValue - startValue) / (targetValue - startValue) × 100` |
| `boolean` | `currentValue >= 1 ? 100 : 0` |

결과는 `Math.min(100, Math.max(0, value))`로 0~100 범위로 클램핑한다.
