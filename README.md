# Panda Frontend

## 실행 방법

```bash
npm install
npm run dev
```

## 환경변수

`.env` 파일을 만들고 아래 값을 설정하세요.

- `VITE_API_BASE_URL` (예: `http://localhost:9111`)
- `VITE_NAVER_MAP_CLIENT_ID` (네이버 지도 API 클라이언트 ID)

## Codex Cloud (Linux)

검증한 런타임은 Node.js 24.22.3, npm 11.19.1, 시스템 Chromium 156입니다.
저장소 루트에서 다음 명령으로 lockfile의 의존성을 설치합니다.

```bash
bash scripts/setup-codex-cloud.sh
```

개발 서버와 빌드에 로컬 값만 사용하려면 실행할 셸에서 다음 환경변수를 설정합니다.

```bash
export VITE_API_BASE_URL=http://localhost:9111
export VITE_NAVER_MAP_CLIENT_ID=
npm run dev -- --host localhost --port 5173 --strictPort
```

별도 셸에서 빌드할 때도 같은 환경변수를 설정한 뒤 `npm run build`를 실행합니다.
지도와 매물 데이터를 직접 사용하려면 로컬 API와 개발용 지도 클라이언트 ID가 필요합니다.

개발 서버를 종료한 뒤 E2E 테스트를 실행합니다. Playwright가 5173 포트에
테스트 서버를 시작하고, 테스트가 지도 SDK와 매물 API 응답을 모의 처리합니다.

```bash
XDG_CACHE_HOME="$PWD/.codex-cache/chromium-cache" \
XDG_CONFIG_HOME="$PWD/.codex-cache/chromium-config" \
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH="$(command -v chromium)" \
npm run test:e2e -- --output=.codex-cache/test-results
```

시스템 Chromium이 없는 환경에서는 `npx playwright install chromium`을 실행하고
`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`를 생략합니다. 저장소에 lint 명령은 없습니다.
