# udongq-site

pnpm + Turborepo 모노레포. DB와 로그인은 없습니다.

## 구조

```
apps/site        Next.js (App Router, TypeScript, Tailwind v4, next-intl)
packages/ui      공용 컴포넌트 + 디자인 토큰 (tokens.json)
packages/i18n    로케일 목록과 번역 메시지 (messages/*.json)
```

## 명령어

- `pnpm install` — 의존성 설치
- `pnpm dev` — 개발 서버 (http://localhost:3000)
- `pnpm build` — 전체 빌드
- `pnpm typecheck` — 타입 검사
- `pnpm --filter @udongq/ui tokens` — `tokens.json`으로 `packages/ui/src/tokens.css` 다시 생성 (dev/build 전에 자동 실행)

## 규칙 (반드시 지킬 것)

### 1. 색·글꼴·간격은 `tokens.json` 값만 쓰기
- 원본은 `packages/ui/tokens.json` 하나뿐입니다. 새 값이 필요하면 여기에 먼저 추가하세요.
- Tailwind 기본 색·글꼴·간격은 꺼져 있습니다. `bg-primary`, `p-4`, `font-sans`처럼 토큰에서 나온 클래스만 씁니다.
- 금지: `#hex`·`rgb()` 직접 쓰기, `p-[13px]` 같은 임의값, 인라인 `style`의 색/크기 값.
- `packages/ui/src/tokens.css`는 자동 생성 파일이므로 직접 고치지 않습니다.

### 2. 캔버스 코드는 참고만 하고 컴포넌트로 다시 쓰기
- 디자인 캔버스/목업에서 받은 HTML·CSS·JSX는 그대로 붙여 넣지 않습니다.
- 구조와 의도만 참고해 `packages/ui`(공용) 또는 `apps/site/src/components`(사이트 전용)에 React 컴포넌트로 다시 작성합니다.
- 다시 쓸 때 규칙 1(토큰)과 규칙 3(번역 키)을 함께 적용합니다.

### 3. 화면 문구는 번역 키로만 쓰기
- 사용자에게 보이는 모든 문구(버튼, 제목, alt, aria-label, 메타데이터 포함)는 `useTranslations` / `getTranslations`로 가져옵니다.
- JSX에 한국어·영어 문자열을 직접 쓰지 않습니다.
- 새 키는 `packages/i18n/messages/`의 **모든** 로케일 파일(`ko.json`, `en.json`)에 같은 구조로 추가합니다.

### 4. '바로 시작하기' 주소는 `NEXT_PUBLIC_PARTNER_URL` 값으로 받기
- 주소를 코드에 직접 쓰지 않습니다. `apps/site/src/lib/env.ts`의 `partnerUrl`을 통해서만 사용합니다.
- 로컬에서는 `apps/site/.env.example`을 `apps/site/.env.local`로 복사해 값을 넣습니다.
- 버튼 문구는 번역 키 `Common.startNow`를 씁니다.
