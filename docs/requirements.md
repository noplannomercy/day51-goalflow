# GoalFlow - OKR 목표 관리 시스템

## 기술 스택
- Next.js 16 + TypeScript (App Router)
- localStorage (클라이언트 저장)
- Tailwind CSS + shadcn/ui
- Recharts (차트)
- lucide-react (아이콘)

## 엔티티

### Cycle (사이클)
- id, name, type(quarterly/half/annual), startDate, endDate, status(active/closed), createdAt

### Team (팀)
- id, name, description, color, createdAt

### Member (멤버)
- id, name, email, role(admin/manager/member), teamId(FK), avatar, createdAt

### Objective (목표)
- id, title, description, cycleId(FK), ownerId(FK→Member), teamId(FK), parentId(FK→self, nullable), status(draft/active/at_risk/closed), progress(0-100, 자동계산), createdAt

### KeyResult (핵심 결과)
- id, title, objectiveId(FK), ownerId(FK→Member), type(percent/number/currency/boolean), startValue, targetValue, currentValue, unit, progress(0-100, 자동계산), createdAt

### CheckIn (체크인)
- id, keyResultId(FK), authorId(FK→Member), previousValue, newValue, confidence(on_track/at_risk/off_track), note, createdAt

### Alignment (목표 정렬)
- id, parentObjectiveId(FK), childObjectiveId(FK), createdAt

## 페이지 및 피처

### 1. 대시보드 (/dashboard)
- 활성 사이클 요약 (전체 진행률)
- 팀별 진행률 바 차트
- 최근 체크인 목록 (5개)
- 위험 목표 알림 (at_risk 상태)

### 2. 사이클 관리 (/cycles)
- 사이클 CRUD (생성/조회/수정/삭제)
- 활성 사이클 전환 (한 번에 1개만 active)
- 사이클별 목표 수/진행률 표시

### 3. 목표 관리 (/objectives)
- 목표 CRUD
- 상태 전이: Draft → Active → Closed (At Risk는 수동 태깅)
- 목표별 핵심결과 인라인 표시
- 필터: 사이클별, 팀별, 상태별, 담당자별
- 정렬: 진행률순, 최신순

### 4. 핵심결과 관리 (목표 상세 내)
- KR CRUD (목표 상세 페이지에서)
- 타입별 진행률 자동계산:
  - percent: currentValue 그대로
  - number/currency: (current - start) / (target - start) × 100
  - boolean: 0 또는 100
- KR 진행률 평균 → Objective progress 자동 업데이트

### 5. 체크인 (/check-ins)
- 체크인 생성: KR 선택 → 새 값 입력 → 신뢰도 선택 → 메모
- 체크인 이력 타임라인
- 주간 체크인 리마인더 표시

### 6. 팀 관리 (/teams)
- 팀 CRUD
- 팀별 멤버 관리 (추가/제거)
- 팀별 OKR 진행률 요약

### 7. 멤버 관리 (/members)
- 멤버 CRUD
- 멤버별 담당 목표/KR 목록
- 역할 관리 (admin/manager/member)

### 8. OKR 트리뷰 (/tree)
- 계층 시각화 (Company → Team → Individual)
- Alignment 연결선 표시
- 노드 클릭 → 상세 패널
- 진행률 색상 (초록/노랑/빨강)

### 9. 목표 정렬 (Alignment)
- 상위 목표 ↔ 하위 목표 연결/해제
- 정렬 관계 CRUD
- 트리뷰에서 시각적 연결

### 10. 설정 (/settings)
- 앱 설정 (사이클 기본값, 체크인 주기)
- 데이터 초기화

## 데이터 서비스 (~25개 함수)

### Cycle (4)
- getCycles, createCycle, updateCycle, deleteCycle

### Team (4)
- getTeams, createTeam, updateTeam, deleteTeam

### Member (4)
- getMembers, createMember, updateMember, deleteMember

### Objective (5)
- getObjectives, getObjectiveById, createObjective, updateObjective, deleteObjective

### KeyResult (4)
- getKeyResults(objectiveId), createKeyResult, updateKeyResult, deleteKeyResult

### CheckIn (3)
- getCheckIns(keyResultId), createCheckIn, deleteCheckIn

### Alignment (3)
- getAlignments(objectiveId), createAlignment, deleteAlignment

### Dashboard (1)
- getDashboardData (전체 요약 데이터)

### Tree (1)
- getTreeData (계층 구조 데이터)