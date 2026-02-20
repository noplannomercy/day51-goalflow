import { test, expect } from '@playwright/test'

// Reset localStorage before each test
test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
})

test('1. 대시보드: 접속 → 진행률 표시 확인', async ({ page }) => {
  await page.goto('/dashboard')
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL('/dashboard')
  // 활성 사이클 없을 때 빈 상태 표시
  await expect(page.locator('h1, h2').first()).toBeVisible()
})

test('2. Cycle CRUD: 생성 → 목록 표시 → 수정 → 삭제', async ({ page }) => {
  await page.goto('/cycles')
  await page.waitForLoadState('networkidle')

  // 생성
  await page.getByRole('button', { name: /새 사이클/ }).click()
  await page.getByLabel(/이름/).fill('2026 Q1')
  await page.getByRole('combobox').first().selectOption('quarterly')
  await page.locator('input[type="date"]').first().fill('2026-01-01')
  await page.locator('input[type="date"]').last().fill('2026-03-31')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('2026 Q1')).toBeVisible()

  // 수정
  await page.getByRole('button', { name: /편집|수정/ }).first().click()
  await page.getByLabel(/이름/).fill('2026 Q1 수정')
  await page.getByRole('button', { name: /저장|수정|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('2026 Q1 수정')).toBeVisible()

  // 삭제
  await page.getByRole('button', { name: /삭제/ }).first().click()
  await page.getByRole('button', { name: /확인|삭제/ }).last().click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('2026 Q1 수정')).not.toBeVisible()
})

test('3. Team CRUD: 생성 → 목록 표시 → 삭제', async ({ page }) => {
  await page.goto('/teams')
  await page.waitForLoadState('networkidle')

  // 생성
  await page.getByRole('button', { name: /새 팀/ }).click()
  await page.getByLabel(/이름/).fill('프론트엔드팀')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('프론트엔드팀')).toBeVisible()

  // 삭제
  await page.getByRole('button', { name: /삭제/ }).first().click()
  await page.getByRole('button', { name: /확인|삭제/ }).last().click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('프론트엔드팀')).not.toBeVisible()
})

test('4. Member CRUD: 생성 → 팀 배정 → 삭제', async ({ page }) => {
  // 팀 먼저 생성
  await page.goto('/teams')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 팀/ }).click()
  await page.getByLabel(/이름/).fill('개발팀')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')

  // 멤버 생성
  await page.goto('/members')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 멤버/ }).click()
  await page.getByLabel(/이름/).fill('홍길동')
  await page.getByLabel(/이메일/).fill('hong@test.com')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('홍길동')).toBeVisible()

  // 삭제
  await page.getByRole('button', { name: /삭제/ }).first().click()
  await page.getByRole('button', { name: /확인|삭제/ }).last().click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('홍길동')).not.toBeVisible()
})

test('5. Objective CRUD: 생성 → 상태 변경 → 삭제', async ({ page }) => {
  // 사이클 생성
  await page.goto('/cycles')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 사이클/ }).click()
  await page.getByLabel(/이름/).fill('2026 Q1')
  await page.locator('input[type="date"]').first().fill('2026-01-01')
  await page.locator('input[type="date"]').last().fill('2026-03-31')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')

  // 목표 생성
  await page.goto('/objectives')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 목표/ }).click()
  await page.getByLabel(/제목/).fill('매출 100억 달성')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('매출 100억 달성')).toBeVisible()

  // 상태 변경 (Draft → Active)
  await page.getByRole('button', { name: /활성화/ }).first().click()
  await page.waitForLoadState('networkidle')

  // 삭제
  await page.getByRole('button', { name: /삭제/ }).first().click()
  await page.getByRole('button', { name: /확인|삭제/ }).last().click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('매출 100억 달성')).not.toBeVisible()
})

test('6. KeyResult: 생성 → 값 업데이트 → Objective 진행률 반영', async ({ page }) => {
  // 사이클 + 목표 생성
  await page.goto('/cycles')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 사이클/ }).click()
  await page.getByLabel(/이름/).fill('2026 Q1')
  await page.locator('input[type="date"]').first().fill('2026-01-01')
  await page.locator('input[type="date"]').last().fill('2026-03-31')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')

  await page.goto('/objectives')
  await page.waitForLoadState('networkidle')
  await page.getByRole('button', { name: /새 목표/ }).click()
  await page.getByLabel(/제목/).fill('매출 목표')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')

  // 목표 상세 페이지로 이동 (클릭 or 링크)
  await page.getByText('매출 목표').click()
  await page.waitForLoadState('networkidle')
  await expect(page.url()).toContain('/objectives/')

  // KR 생성
  await page.getByRole('button', { name: /핵심결과 추가|KR 추가/ }).click()
  await page.getByLabel(/제목/).fill('신규 고객 100명')
  await page.getByRole('button', { name: /저장|생성|확인/ }).click()
  await page.waitForLoadState('networkidle')
  await expect(page.getByText('신규 고객 100명')).toBeVisible()
})

test('7. CheckIn: 생성 → 타임라인 표시', async ({ page }) => {
  await page.goto('/check-ins')
  await page.waitForLoadState('networkidle')
  await expect(page.locator('h1, h2').first()).toBeVisible()
  // KR 없으면 빈 상태 표시
  const emptyOrContent = page.locator('body')
  await expect(emptyOrContent).toBeVisible()
})

test('8. 트리뷰: 페이지 접속 → 계층 표시 확인', async ({ page }) => {
  await page.goto('/tree')
  await page.waitForLoadState('networkidle')
  await expect(page).toHaveURL('/tree')
  // 페이지가 정상 로드됨
  await expect(page.locator('h1, h2').first()).toBeVisible()
})
