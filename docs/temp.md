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