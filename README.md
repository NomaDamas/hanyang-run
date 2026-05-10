# 한양런 (Hanyang-Run) — 과거시험 보러 가는 길

> 부산 동래에서 한양까지 영남대로 397km를 30일 안에 키로 앱 러닝 기록으로 완주하는 사극 챌린지.
> 🔗 **라이브**: [https://hanyang.nomadamas.org](https://hanyang.nomadamas.org)

## Setup

1. `bun install`
2. `.env.local.example`을 `.env.local`로 복사 후 `KYRO_TOKEN` 입력
3. `START_DATE`를 챌린지 시작일로 설정 (KST, ISO 8601)

## Run

```bash
bun run dev      # 개발 서버 http://localhost:3000
bun run build    # 프로덕션 빌드
bun run start    # 프로덕션 서버
```

## Image Generation (1회만 실행)

```bash
bun run images           # 18장 생성 (이미 있으면 skip)
bun run images -- --force  # 강제 재생성
bun run images -- --only=hanyang  # 특정 체크포인트만
```

## QA

```bash
bun run qa  # Playwright agent QA (6 시나리오)
```

## Architecture

```
src/
  app/page.tsx          # RSC 메인 페이지 (키로 fetch + 상태 계산)
  lib/
    kyro.ts             # 키로 REST 클라이언트 (server-only)
    challenge.ts        # computeResult 순수 함수
    checkpoints.ts      # 영남대로 17개 체크포인트 정적 데이터
    config.ts           # 환경변수 + 상수
    units.ts            # metersToKm 변환
    time.ts             # KST 기반 날짜 계산
  components/           # UI 컴포넌트 (모두 Server Components)
  types/index.ts        # KyroRun, Checkpoint, ChallengeResult 타입
scripts/
  generate-images.ts    # GTI 이미지 생성 (빌드 타임 1회)
public/images/          # GTI 생성 이미지 (커밋됨)
qa/
  qa.spec.ts            # Playwright 시나리오
  mocks/kyro-server.ts  # Bun mock 서버
```

## Deployment (Vercel)

- `KYRO_TOKEN`: Production Secret으로 설정 (절대 공개 금지)
- `START_DATE`, `DEADLINE_DAYS`, `TOTAL_DISTANCE_KM`: Environment Variables
- `NEXT_PUBLIC_` 접두사 절대 사용 금지

## Tech Stack

- **Framework**: Next.js 15 (App Router, React Server Components)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3 + 조선시대 수묵화 팔레트
- **Font**: Noto Serif KR (Google Fonts)
- **API**: Kyro Running App REST API
- **Images**: GTI (god-tibo-imagen) 빌드 타임 생성
- **QA**: Playwright (6 시나리오)
- **Hosting**: Cloudflare Tunnel → nomadamas.org
