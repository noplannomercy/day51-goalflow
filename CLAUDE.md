# GoalFlow — CLAUDE.md

## 프로젝트 개요
OKR(Objective & Key Results) 목표 관리 시스템. 사이클 단위로 팀/개인 목표를 설정하고
핵심결과(KR) 진행도를 체크인으로 추적한다. 백엔드 없이 localStorage만 사용한다.

## 기술 스택
- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (컴포넌트)
- **localStorage** (클라이언트 영속성, 서버 없음)
- **Recharts** (차트), **lucide-react** (아이콘), **nanoid** (ID 생성)

## 빌드 명령어
```
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드
npm run lint     # ESLint
```

## 파일 구조 규칙
- 타입: `src/types/index.ts` — 모든 인터페이스/열거형 한 곳에
- 스토리지 래퍼: `src/lib/storage.ts` — localStorage 직접 접근 금지, 반드시 래퍼 사용
- 서비스: `src/lib/services/<entity>.ts` — 비즈니스 로직만, UI 없음
- 컴포넌트: `src/components/<entity>/` — 엔티티별 폴더 분리
- 공유 컴포넌트: `src/components/shared/` — 재사용 UI 요소
- 레이아웃: `src/components/layout/` — Sidebar, Header
- 경로 alias: `@/*` → `src/*`

## 코딩 컨벤션
- 컴포넌트: PascalCase 파일명, named export
- 서비스 함수: camelCase, 순수 함수 (부작용은 storage 호출뿐)
- Props 타입: 파일 내 인라인 interface, `export` 불필요
- 열거형 값: snake_case 문자열 리터럴 (`'at_risk'`, `'on_track'`)
- 날짜: ISO 8601 문자열 (`YYYY-MM-DD`)로 저장, 표시 시 formatDate() 사용

## localStorage 사용 패턴
- 키 네이밍: `goalflow_<entity>` (예: `goalflow_cycles`, `goalflow_objectives`)
- 저장 형식: `Record<string, Entity>` — id를 키로 하는 객체 맵
- 접근 방법: `storage.ts`의 `getAll<T>()` / `getById<T>()` / `create<T>()` / `update<T>()` / `remove()` 사용
- 연쇄 업데이트: CheckIn 생성 → KR currentValue/progress 갱신 → Objective progress 갱신 순서 준수
- 활성 사이클 제약: `createCycle`/`updateCycle`에서 active 전환 시 기존 active → closed 처리
