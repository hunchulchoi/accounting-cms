# 개발자 인수인계 문서

## 1. 시스템 구성

```
┌─────────────┐   fetch(REST, 'use cache' + cacheTag)   ┌──────────────────┐
│ web/        │ ─────────────────────────────────────── │ cms/             │
│ Next.js 16  │                                         │ Strapi 5.57      │
│ App Router  │ ◄── webhook entry.* → /api/revalidate ─ │ (admin :1337)    │
└──────┬──────┘                                         └───────┬──────────┘
       │                                                        │
       │ next/image proxy                                       ├─ postgres_default ─ accounting_cms (shared PG)
       ▼                                                        └─ minio_default ─── accounting-cms bucket (S3)
 accounting.devfor.link (Cloudflare Tunnel → Traefik → Sablier)
```

- **web/**: Next.js 16.4 + React 18 + TS + Tailwind v4. `cacheComponents` +
  `partialPrefetching` 활성 — 모든 CMS fetch는 `'use cache'` +
  `cacheTag(insights|members|histories|popups)` + `cacheLife('minutes')`.
- **cms/**: Strapi v5.57. 스키마 `cms/src/api/{insight,member,history,popup}`.
  부트스트랩 2개: `src/bootstrap/public-permissions.ts`(Public role read
  권한 자동 부여), `revalidate-webhook.ts`(REVALIDATE_URL 설정 시 ISR
  웹훅 자동 등록).
- **배포**: Forgejo push(main) → repo webhook → Portainer 스택(id 51)
  git rebuild (`compose.deploy.yaml`) → Traefik 라우트 + Sablier 절전 +
  Cloudflare Tunnel + Let's Encrypt.
- **인프라 공유**: PostgreSQL/MinIO는 stage.devfor.link 공용 인프라 —
  docker 네트워크 별칭 `postgres`, `minio` 사용.

## 2. 환경 변수

| 변수 | 위치 | 용도 |
|------|------|------|
| `DATABASE_*` | cms, root | shared PG 접속 |
| `APP_KEYS`, `*_SECRET`, `*_SALT` | cms | Strapi 시크릿 |
| `AWS_*`, `S3_ROOT_PATH` | cms | S3 클라이언트 (internal `minio:9000`) |
| `S3_PUBLIC_BASE_URL` | cms | DB에 저장되는 미디어 URL prefix |
| `NEXT_PUBLIC_STRAPI_URL` | web (build arg) | CMS API base |
| `NEXT_PUBLIC_SITE_URL` | web (build arg) | canonical/OG/sitemap base |
| `REVALIDATE_URL` / `REVALIDATE_SECRET` | cms + web | ISR 웹훅 |

스택 env는 Portainer 스택 설정에 저장 (리포 미포함 — 재배포 시 재입력 불필요).

## 3. 로컬 개발

```bash
cd cms && npm ci && npm run develop   # strapi dev :1337 (hot reload)
cd web && npm ci && npm run dev       # next dev :3000
node --test web/tests/*.test.ts       # 단위 테스트
cd cms && node --test tests/*.test.js && npx tsc
```

로컬 .env는 `cms/.env`, `web/.env.local`, 루트 `.env` (gitignore됨).

## 4. 캐시 / ISR 동작

- 정적 페이지의 CMS 데이터는 build 시점 스냅샷 + `cacheLife('minutes')` 경과 후
  백그라운드 재검증 → CMS 발행 후 최대 ~1분 반영.
- 즉시 반영: Strapi 콘텐츠 변경 → `entry.*` 웹훅 → `POST /api/revalidate`
  (`x-revalidate-secret` 헤더) → `revalidateTag(tag,'max')`.
- sitemap도 `insights` 태그로 연동되어 새 글 발행 시 자동 갱신.

## 5. 새 컬렉션/API 추가 절차 (확장 가이드)

1. `cms/src/api/<name>/` 에 content-type schema + controller/service/router
   boilerplate (`strapi generate` 또는 기존 폴더 복사).
2. `cms/src/bootstrap/public-permissions.ts` 의 `PUBLIC_ACTIONS`에
   `<name>` 추가 → 재부팅 시 Public read 자동 부여.
3. `web/src/lib/strapi.ts` 에 타입 + fetcher (`strapiGetList` 등).
4. `web/src/lib/revalidate-map.ts` 의 `MODEL_TAGS`에 매핑 → ISR 웹훅 연동.
5. `web/tests/strapi.test.ts` 등에 테스트 추가 (TDD 원칙).
6. `npm run build`(cms) → push(main) → 자동 배포.

## 6. 알려진 제약 / 운영 노트

- **soft-404**: cacheComponents+PPR 에서 존재하지 않는 동적 슬러그는
  브랜드 404 UI가 스트리밍되지만 HTTP 200. 완전한 404는 정적 라우트만.
- **Sablier 절전**: 유휴 시 컨테이너가 내려가고 첫 방문자는 wakeup 페이지를
  봅니다 (수초 후 자동 접속).
- **미디어 URL**: `S3_PUBLIC_BASE_URL`이 tailnet(`stage.devfor.link:9000`)
  경로이므로 브라우저 직접 접속은 tailnet만 가능 — 공개 사이트는
  `next/image` 프록시로 서빙됨. 리치텍스트 `<img>`는 우회 불가하니 주의.
- **업로드**: MinIO는 `PutObjectAcl` 미지원 → provider `ACL: undefined` 유지.
- **시드 데이터**: 데모용으로 인사이트 1·구성원 2·연혁 3·팝업 1건 등록됨 —
  운영 전 삭제 또는 교체.
- **관리자**: 데모 계정 `demo@firm.kr` / `Demo1234!` (한국어 UI 설정됨, super admin 권한으로 콘텐츠 읽기 및 수정 가능, 사이트 푸터에 모달 연동됨).
  운영 이전에 비밀번호 변경 또는 실제 관리자 계정으로 교체 필요. 추가
  관리자 발급은 Settings → Administration Panel.

## 7. 잔여 이슈

- Plane #3 Figma 시안 (디자이너 작업 필요 — 현재 DESIGN.md+토큰으로 대체).
- 클라이언트 공식 도메인 연결 (도메인/DNS 정보 확보 후 tunnel+traefik에
  추가하면 됨).
- OpenSearch 검색 (#16-18) — Nori 인덱스·색인 워커·검색 UI.


## 2026-10-26 런타임 보안 패치

- CMS와 웹의 빌드·실행 Node.js 이미지를 `22.23.4-alpine`으로 고정했다.
- CMS 실행 이미지에는 컴파일용 `vips-dev` 대신 `vips`, `vips-cpp` 실행 라이브러리만 설치한다. 기존 이미지에 들어 있던 불필요한 보조 Python 3.14.8 및 개발 의존성을 실행 환경에서 제외한다. 빌드 단계의 개발 라이브러리는 유지한다.
- 배포 후 Node 버전·헬스체크와 Sharp의 PNG 생성 동작을 확인한다.


### 2026-10-26 추가 의존성 보안 패치

- 웹: Next.js 16.4.3 및 sanitize-html 2.18.1. 운영 npm audit 0건.
- Strapi 5.57.0을 유지하고 CMS 간접 의존성의 MCP server 2.3.1, Axios 1.20.0, DOMPurify 3.4.17, Handlebars 4.7.10, markdown-it 14.3.3, Sharp 0.35.5, Undici 6.29.1, Vite 6.4.5, Zod 4.x 4.6.7, fast-uri 3.1.9를 고정했다.
- Nodemailer 10.2.1은 Node >=20을 요구하는 변경 및 CJS/ESM 동시 배포를 확인했다. 현재 Node 22.23.4와 호환된다. webpack-dev-middleware 7.4.6은 Node >=18.12 및 memfs 4 요구 사항을 확인했다. 기존 Webpack 5 및 Node 22를 유지한다. 실제 CMS 빌드는 재배포에서 확인한다.
- 상위 라이브러리의 호환 수정이 필요한 잔여 항목: Strapi가 사용하는 Zod 3.25.76의 큰 컬렉션 메모리 소진(high), React Router 6.30.6의 라우팅/SSR 항목(moderate), stream-json 1.9.1(moderate). 최신 Strapi 5.59.0도 koa-body/koa-session의 Zod 3, React Router 6 및 stream-json 1.9.1을 유지함을 공식 패키지 메타데이터에서 확인했다. Strapi 내부 Zod 3를 Zod 4로 강제 대체하지 않았다. 따라서 CMS 전체 취약점 0건을 의미하지 않는다.
- 공식 npm bulk advisory API로 운영 잠금 파일을 직접 재점검해 잔여 3개 패키지를 확인했다. npm audit의 큰 Strapi 메타 취약점 계산은 장시간 응답이 없어 종료했다.
- 호환성 검토 자료: https://github.com/nodemailer/nodemailer/releases/tag/v10.0.0 및 https://github.com/webpack/webpack-dev-middleware/releases/tag/v7.0.0.

#### Sharp의 보안 라이브러리 사용 고정

Alpine 3.24의 vips 8.18.2/librsvg 2.62.3 대신 Sharp 0.35.5의 musl용 보안 번들(libvips 패키지 1.3.4, librsvg 2.63.2)을 사용한다. 빌드의 `vips-dev`와 런타임의 `vips`/`vips-cpp` 설치를 제거하고 npm 설치에 `SHARP_IGNORE_GLOBAL_LIBVIPS=1`을 지정했다. 별도의 vips CLI 사용은 없다. 배포 후 Sharp의 librsvg 버전과 PNG/SVG 변환, 보조 Python 부재를 실제 컨테이너에서 확인해야 한다.

CMS 설치와 prune에는 `--no-audit --no-fund`를 적용했다. 의존성 감사는 위에 기록한 공식 bulk advisory API 및 잠금 파일 점검으로 수행하며, 이미지 빌드에서 대규모 Strapi 메타 취약점 계산을 중복 실행하지 않는다.
